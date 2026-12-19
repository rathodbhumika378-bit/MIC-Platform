
from rest_framework.permissions import BasePermission


class IsOwnerOrReadOnly(BasePermission):

    def has_object_permission(self, request, view, obj):

        if request.method in ("GET", "HEAD", "OPTIONS"):
            return True

        # Admin / Superuser can update any worker profile
        if request.user.is_authenticated and (
            request.user.is_superuser or request.user.is_staff
        ):
            return True

        # Normal users can update only their own profile
        return getattr(obj, "user_id", None) == request.user.id
