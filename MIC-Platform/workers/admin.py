
from django.contrib import admin, messages

from .models import (
    Category,
    BusinessProfile,
    CustomerProfile,
    WorkerProfile,
    WorkerPortfolio
)


admin.site.register(Category)
admin.site.register(BusinessProfile)
admin.site.register(CustomerProfile)
admin.site.register(WorkerPortfolio)


@admin.register(WorkerProfile)
class WorkerProfileAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "user",
        "is_verified",
        "is_available",
    )

    list_display_links = ("user",)

    list_editable = (
        "is_verified",
        "is_available",
    )

    list_filter = (
        "is_verified",
        "is_available",
    )

    search_fields = (
        "user__username",
        "user__email",
    )

    actions = [
        "verify_selected_workers",
        "unverify_selected_workers",
    ]

    @admin.action(description="Verify selected workers")
    def verify_selected_workers(self, request, queryset):
        updated = queryset.update(is_verified=True)

        self.message_user(
            request,
            f"{updated} worker(s) successfully verified.",
            messages.SUCCESS
        )

    @admin.action(description="Unverify selected workers")
    def unverify_selected_workers(self, request, queryset):
        updated = queryset.update(is_verified=False)

        self.message_user(
            request,
            f"{updated} worker(s) successfully unverified.",
            messages.SUCCESS
        )
