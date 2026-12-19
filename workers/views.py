
from rest_framework import viewsets, permissions, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.exceptions import PermissionDenied
from rest_framework.parsers import MultiPartParser, FormParser

from .models import (
    Category,
    WorkerProfile,
    CustomerProfile,
    BusinessProfile,
    WorkerPortfolio
)

from .serializers import (
    CategorySerializer,
    WorkerProfileSerializer,
    CustomerProfileSerializer,
    BusinessProfileSerializer,
    WorkerPortfolioSerializer
)

from .permissions import IsOwnerOrReadOnly


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all().order_by("name")
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]


class WorkerProfileViewSet(viewsets.ModelViewSet):
    queryset = WorkerProfile.objects.select_related(
        "user", "category"
    ).filter(user__is_active=True)

    serializer_class = WorkerProfileSerializer

    filter_backends = [filters.SearchFilter]
    search_fields = [
        "user__username",
        "category__name",
        "skills",
        "city",
        "pincode"
    ]

    def get_queryset(self):
        queryset = super().get_queryset()

        category = self.request.query_params.get("category")
        city = self.request.query_params.get("city")
        available = self.request.query_params.get("available")
        verified = self.request.query_params.get("is_verified")

        if category:
            queryset = queryset.filter(category_id=category)

        if city:
            queryset = queryset.filter(city__icontains=city)

        if available is not None:
            queryset = queryset.filter(
                is_available=available.lower() == "true"
            )

        if verified is not None:
            queryset = queryset.filter(
                is_verified=verified.lower() == "true"
            )

        return queryset

    def get_permissions(self):
        if self.action in ["list", "retrieve", "nearby"]:
            return [permissions.AllowAny()]

        return [
            permissions.IsAuthenticated(),
            IsOwnerOrReadOnly()
        ]

    def perform_create(self, serializer):
        if self.request.user.role != "worker":
            raise PermissionDenied(
                "Only worker accounts can create worker profiles."
            )

        serializer.save(user=self.request.user)

    def perform_update(self, serializer):
        user = self.request.user

        is_admin = user.is_superuser or user.is_staff

        if is_admin:
            # Admin can change verification status only.
            allowed_fields = {"is_verified"}

            if not set(serializer.validated_data.keys()).issubset(
                allowed_fields
            ):
                raise PermissionDenied(
                    "Admin can only update worker verification status."
                )

        serializer.save()

    @action(
        detail=False,
        methods=["get"],
        permission_classes=[permissions.AllowAny],
        authentication_classes=[]
    )
    def nearby(self, request):
        city = request.query_params.get("city")
        pincode = request.query_params.get("pincode")

        queryset = self.get_queryset().filter(is_available=True)

        if city:
            queryset = queryset.filter(city__icontains=city)

        if pincode:
            queryset = queryset.filter(pincode=pincode)

        serializer = self.get_serializer(queryset, many=True)

        return Response(serializer.data)


class CustomerProfileViewSet(viewsets.ModelViewSet):
    serializer_class = CustomerProfileSerializer
    permission_classes = [
        permissions.IsAuthenticated,
        IsOwnerOrReadOnly
    ]

    def get_queryset(self):
        return CustomerProfile.objects.filter(
            user=self.request.user
        )

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class BusinessProfileViewSet(viewsets.ModelViewSet):
    serializer_class = BusinessProfileSerializer
    permission_classes = [
        permissions.IsAuthenticated,
        IsOwnerOrReadOnly
    ]

    def get_queryset(self):
        return BusinessProfile.objects.filter(
            user=self.request.user
        )

    def perform_create(self, serializer):
        if self.request.user.role != "business":
            raise PermissionDenied(
                "Only business accounts can create business profiles."
            )

        serializer.save(user=self.request.user)


class PortfolioViewSet(viewsets.ModelViewSet):
    serializer_class = WorkerPortfolioSerializer
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def get_queryset(self):
        return WorkerPortfolio.objects.filter(
            worker__user=self.request.user
        )

    def perform_create(self, serializer):
        if self.request.user.role != "worker":
            raise PermissionDenied(
                "Only workers can upload portfolio images."
            )

        try:
            profile = WorkerProfile.objects.get(
                user=self.request.user
            )
        except WorkerProfile.DoesNotExist:
            raise PermissionDenied(
                "Please create your worker profile first."
            )

        serializer.save(worker=profile)
