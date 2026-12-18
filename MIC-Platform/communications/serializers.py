
from rest_framework import serializers
from .models import Message, Notification


class MessageSerializer(serializers.ModelSerializer):
    sender_name = serializers.CharField(
        source="sender.username",
        read_only=True
    )

    class Meta:
        model = Message
        fields = "__all__"
        read_only_fields = ["sender", "is_read", "created_at"]


class NotificationSerializer(serializers.ModelSerializer):
    sender_name = serializers.CharField(
        source="sender.username",
        read_only=True,
        allow_null=True
    )

    class Meta:
        model = Notification
        fields = "__all__"
        read_only_fields = [
            "recipient",
            "sender",
            "notification_type",
            "title",
            "message",
            "is_read",
            "created_at"
        ]
