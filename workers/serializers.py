from rest_framework import serializers
from .models import Category, WorkerProfile, CustomerProfile, BusinessProfile, WorkerPortfolio

class CategorySerializer(serializers.ModelSerializer):
    class Meta: model = Category; fields = "__all__"

class WorkerProfileSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source="user.username", read_only=True)
    category_name = serializers.CharField(source="category.name", read_only=True)
    class Meta:
        model = WorkerProfile
        fields = "__all__"
        read_only_fields = ["user", "is_verified", "created_at"]

class CustomerProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomerProfile
        fields = "__all__"
        read_only_fields = ["user"]

class BusinessProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = BusinessProfile
        fields = "__all__"
        read_only_fields = ["user"]

class WorkerPortfolioSerializer(serializers.ModelSerializer):
    class Meta:
        model = WorkerPortfolio
        fields = "__all__"
        read_only_fields = ["worker"]
