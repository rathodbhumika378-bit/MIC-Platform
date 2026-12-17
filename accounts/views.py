
import random
import hashlib

from django.core.cache import cache
from django.core.mail import send_mail
from django.contrib.auth import authenticate, get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError

from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from rest_framework_simplejwt.tokens import RefreshToken, TokenError
from rest_framework_simplejwt.token_blacklist.models import (
    OutstandingToken,
    BlacklistedToken,
)

from .serializers import RegisterSerializer, UserSerializer

User = get_user_model()


# =================================
# SECURITY HELPER FUNCTIONS
# =================================

def blacklist_user_tokens(user):
    """
    Blacklist all outstanding refresh tokens of a user.
    """
    tokens = OutstandingToken.objects.filter(user=user)

    for token in tokens:
        BlacklistedToken.objects.get_or_create(token=token)


def get_request_ip(request):
    return request.META.get("REMOTE_ADDR", "unknown")


def make_cache_key(prefix, value):
    hashed_value = hashlib.sha256(
        str(value).encode()
    ).hexdigest()

    return f"{prefix}_{hashed_value}"


# =================================
# REGISTER
# =================================

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]


# =================================
# MY PROFILE
# =================================

class MeView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user


# =================================
# LOGIN
# =================================

class LoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):

        email = (request.data.get("email") or "").lower().strip()
        password = request.data.get("password") or ""

        if not email or not password:
            return Response(
                {"detail": "Email and password are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        ip = get_request_ip(request)

        login_key = make_cache_key(
            "login_attempts",
            f"{email}_{ip}"
        )

        attempts = cache.get(login_key, 0)

        if attempts >= 5:
            return Response(
                {
                    "detail": "Too many failed login attempts. Please try again after 15 minutes."
                },
                status=status.HTTP_429_TOO_MANY_REQUESTS
            )

        user = authenticate(
            request,
            username=email,
            password=password
        )

        if not user:
            cache.set(
                login_key,
                attempts + 1,
                timeout=900
            )

            return Response(
                {"detail": "Invalid email or password."},
                status=status.HTTP_400_BAD_REQUEST
            )

        cache.delete(login_key)

        refresh = RefreshToken.for_user(user)

        return Response({
            "access": str(refresh.access_token),
            "refresh": str(refresh),
            "user": UserSerializer(user).data,
        })


# =================================
# FORGOT PASSWORD
# =================================

class ForgotPasswordView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):

        email = request.data.get("email", "").lower().strip()

        if not email:
            return Response(
                {"detail": "Email is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        ip = get_request_ip(request)

        request_key = make_cache_key(
            "otp_requests",
            f"{email}_{ip}"
        )

        requests_count = cache.get(request_key, 0)

        if requests_count >= 3:
            return Response(
                {
                    "detail": "Too many OTP requests. Please try again later."
                },
                status=status.HTTP_429_TOO_MANY_REQUESTS
            )

        cache.set(
            request_key,
            requests_count + 1,
            timeout=900
        )

        user = User.objects.filter(
            email__iexact=email
        ).first()

        if not user:
            return Response({
                "detail": "If the account exists, an OTP will be sent."
            })

        otp = str(
            random.SystemRandom().randint(100000, 999999)
        )

        cache.set(
            f"password_reset_{user.pk}",
            otp,
            timeout=300
        )

        cache.delete(
            f"password_reset_attempts_{user.pk}"
        )

        try:
            send_mail(
                "MIC Password Reset OTP",
                f"Your MIC password reset OTP is {otp}. "
                "It is valid for 5 minutes. Do not share it.",
                None,
                [user.email],
                fail_silently=False,
            )

        except Exception:
            cache.delete(f"password_reset_{user.pk}")

            return Response(
                {
                    "detail": "Email could not be sent. Please try again."
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

        return Response({
            "detail": "If the account exists, an OTP will be sent."
        })


# =================================
# RESET PASSWORD
# =================================

class ResetPasswordView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):

        email = request.data.get("email", "").lower().strip()
        otp = request.data.get("otp", "").strip()
        new_password = request.data.get("new_password", "")

        if not email or not otp or not new_password:
            return Response(
                {
                    "detail": "Email, OTP and new password are required."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        user = User.objects.filter(
            email__iexact=email
        ).first()

        if not user:
            return Response(
                {"detail": "Invalid or expired OTP."},
                status=status.HTTP_400_BAD_REQUEST
            )

        otp_key = f"password_reset_{user.pk}"
        attempts_key = f"password_reset_attempts_{user.pk}"

        saved_otp = cache.get(otp_key)

        if not saved_otp:
            return Response(
                {"detail": "Invalid or expired OTP."},
                status=status.HTTP_400_BAD_REQUEST
            )

        attempts = cache.get(attempts_key, 0)

        if attempts >= 5:
            cache.delete(otp_key)
            cache.delete(attempts_key)

            return Response(
                {
                    "detail": "Too many incorrect OTP attempts. Request a new OTP."
                },
                status=status.HTTP_429_TOO_MANY_REQUESTS
            )

        if saved_otp != otp:
            cache.set(
                attempts_key,
                attempts + 1,
                timeout=300
            )

            return Response(
                {"detail": "Invalid or expired OTP."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            validate_password(new_password, user)

        except DjangoValidationError as error:
            return Response(
                {"detail": error.messages},
                status=status.HTTP_400_BAD_REQUEST
            )

        user.set_password(new_password)
        user.save()

        # Invalidate old refresh tokens
        blacklist_user_tokens(user)

        cache.delete(otp_key)
        cache.delete(attempts_key)

        return Response({
            "detail": "Password reset successfully. Please login again."
        })


# =================================
# LOGOUT
# =================================

class LogoutView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):

        refresh_token = request.data.get("refresh")

        if not refresh_token:
            return Response(
                {"detail": "Refresh token is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            token = RefreshToken(refresh_token)

            token_user_id = str(token["user_id"])
            logged_in_user_id = str(request.user.pk)

            if token_user_id != logged_in_user_id:
                return Response(
                    {"detail": "This refresh token does not belong to you."},
                    status=status.HTTP_403_FORBIDDEN
                )

            token.blacklist()

            return Response({
                "detail": "Logout successful."
            })

        except (TokenError, KeyError):
            return Response(
                {"detail": "Invalid or expired refresh token."},
                status=status.HTTP_400_BAD_REQUEST
            )


# =================================
# CHANGE PASSWORD
# =================================

class ChangePasswordView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):

        old_password = request.data.get("old_password")
        new_password = request.data.get("new_password")

        if not old_password or not new_password:
            return Response(
                {
                    "detail": "Old password and new password are required."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        if not request.user.check_password(old_password):
            return Response(
                {"detail": "Old password is incorrect."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            validate_password(new_password, request.user)

        except DjangoValidationError as error:
            return Response(
                {"detail": list(error.messages)},
                status=status.HTTP_400_BAD_REQUEST
            )

        request.user.set_password(new_password)
        request.user.save()

        # Invalidate old refresh tokens
        blacklist_user_tokens(request.user)

        return Response({
            "detail": "Password changed successfully. Please login again."
        })
