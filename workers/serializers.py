from rest_framework import serializers
from django.db.models import Avg

from .models import (
    Category,
    WorkerProfile,
    CustomerProfile,
    BusinessProfile,
    WorkerPortfolio
)


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = "__all__"


class WorkerProfileSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(
        source="user.username",
        read_only=True
    )

    email = serializers.CharField(
        source="user.email",
        read_only=True
    )

    phone = serializers.CharField(
        source="user.phone",
        read_only=True
    )

    category_name = serializers.CharField(
        source="category.name",
        read_only=True
    )

    average_rating = serializers.SerializerMethodField()
    total_reviews = serializers.SerializerMethodField()

    class Meta:
        model = WorkerProfile
        fields = "__all__"
        read_only_fields = [
            "user",
            "created_at"
        ]

    def get_fields(self):
        fields = super().get_fields()

        request = self.context.get("request")

        is_admin = (
            request
            and request.user.is_authenticated
            and (
                request.user.is_superuser
                or request.user.is_staff
            )
        )

        if not is_admin:
            fields["is_verified"].read_only = True

        return fields

    def get_average_rating(self, obj):
        result = obj.reviews.aggregate(
            average=Avg("rating")
        )
        average = result["average"]

        if average is None:
            return 0.0

        return round(average, 1)

    def get_total_reviews(self, obj):
        return obj.reviews.count()


class CustomerProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomerProfile
        fields = "__all__"
        read_only_fields = ["user"]


class BusinessProfileSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(
        source="user.username",
        read_only=True
    )

    email = serializers.CharField(
        source="user.email",
        read_only=True
    )

    phone = serializers.CharField(
        source="user.phone",
        read_only=True
    )

    class Meta:
        model = BusinessProfile
        fields = "__all__"
        read_only_fields = ["user"]


class WorkerPortfolioSerializer(serializers.ModelSerializer):
    class Meta:
        model = WorkerPortfolio
        fields = "__all__"
        read_only_fields = ["worker"]