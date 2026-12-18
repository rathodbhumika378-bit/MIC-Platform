
from rest_framework import serializers
from .models import Job, Booking, Review


class JobSerializer(serializers.ModelSerializer):
    customer_name = serializers.CharField(
        source="customer.username",
        read_only=True
    )

    class Meta:
        model = Job
        fields = "__all__"
        read_only_fields = [
            "customer",
            "status",
            "created_at"
        ]


class BookingSerializer(serializers.ModelSerializer):
    worker_name = serializers.CharField(
        source="worker.user.username",
        read_only=True
    )

    class Meta:
        model = Booking
        fields = "__all__"
        read_only_fields = [
            "customer",
            "status",
            "created_at"
        ]


class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = "__all__"
        read_only_fields = [
            "customer",
            "worker",
            "created_at"
        ]

    def validate_rating(self, value):
        if value < 1 or value > 5:
            raise serializers.ValidationError(
                "Rating must be from 1 to 5."
            )
        return value
