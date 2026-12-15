from django.contrib.auth import get_user_model
from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password

User = get_user_model()

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password])
    class Meta:
        model = User
        fields = ["id", "username", "email", "password", "phone", "role", "city"]
        read_only_fields = ["id"]
    def validate_role(self, value):
        if value == "admin":
            raise serializers.ValidationError("Admin accounts are created by an administrator.")
        return value
    def create(self, validated_data):
        password = validated_data.pop("password")
        return User.objects.create_user(password=password, **validated_data)

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email", "phone", "role", "city"]
        read_only_fields = ["id", "email", "role"]
