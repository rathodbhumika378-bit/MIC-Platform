from django.contrib import admin

from .models import Post, Reel, Like, Comment, Report, Block


@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "caption", "created_at")
    search_fields = ("user__username", "caption")
    list_filter = ("created_at",)


@admin.register(Reel)
class ReelAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "caption", "created_at")
    search_fields = ("user__username", "caption")
    list_filter = ("created_at",)


@admin.register(Like)
class LikeAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "post", "reel", "created_at")
    search_fields = ("user__username",)


@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "text", "post", "reel", "created_at")
    search_fields = ("user__username", "text")


@admin.register(Report)
class ReportAdmin(admin.ModelAdmin):
    list_display = (
        "id", "reporter", "reported_user",
        "reason", "status", "created_at"
    )
    list_filter = ("status", "reason", "created_at")
    search_fields = (
        "reporter__username",
        "reported_user__username",
        "description"
    )
    readonly_fields = ("reporter", "created_at")
    list_editable = ("status",)


@admin.register(Block)
class BlockAdmin(admin.ModelAdmin):
    list_display = ("id", "blocker", "blocked", "created_at")
    search_fields = ("blocker__username", "blocked__username")
    list_filter = ("created_at",)