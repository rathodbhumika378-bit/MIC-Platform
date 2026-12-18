from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User
@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ("id", "email", "username", "role", "is_active", "is_staff")
    ordering = ("id",)
    fieldsets = UserAdmin.fieldsets + (("MIC details", {"fields": ("phone", "role", "city", "is_email_verified")}),)
    add_fieldsets = UserAdmin.add_fieldsets + (("MIC details", {"fields": ("email", "phone", "role", "city")}),)
