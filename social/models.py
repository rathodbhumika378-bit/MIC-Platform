
from django.conf import settings
from django.db import models
from django.db.models import Q


class Post(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="social_posts"
    )
    caption = models.TextField(blank=True)
    image = models.ImageField(
        upload_to="social/posts/",
        blank=True,
        null=True
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"Post by {self.user.username}"


class Reel(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="social_reels"
    )
    caption = models.TextField(blank=True)
    video = models.FileField(upload_to="social/reels/")
    thumbnail = models.ImageField(
        upload_to="social/reel_thumbnails/",
        blank=True,
        null=True
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"Reel by {self.user.username}"


class Like(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="social_likes"
    )
    post = models.ForeignKey(
        Post,
        on_delete=models.CASCADE,
        related_name="likes",
        null=True,
        blank=True
    )
    reel = models.ForeignKey(
        Reel,
        on_delete=models.CASCADE,
        related_name="likes",
        null=True,
        blank=True
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["user", "post"],
                condition=Q(post__isnull=False),
                name="unique_user_post_like"
            ),
            models.UniqueConstraint(
                fields=["user", "reel"],
                condition=Q(reel__isnull=False),
                name="unique_user_reel_like"
            ),
            models.CheckConstraint(
                condition=(
                    Q(post__isnull=False, reel__isnull=True) |
                    Q(post__isnull=True, reel__isnull=False)
                ),
                name="like_one_target"
            ),
        ]

    def __str__(self):
        return f"Like by {self.user.username}"


class Comment(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="social_comments"
    )
    post = models.ForeignKey(
        Post,
        on_delete=models.CASCADE,
        related_name="comments",
        null=True,
        blank=True
    )
    reel = models.ForeignKey(
        Reel,
        on_delete=models.CASCADE,
        related_name="comments",
        null=True,
        blank=True
    )
    text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["created_at"]
        constraints = [
            models.CheckConstraint(
                condition=(
                    Q(post__isnull=False, reel__isnull=True) |
                    Q(post__isnull=True, reel__isnull=False)
                ),
                name="comment_one_target"
            ),
        ]

    def __str__(self):
        return f"Comment by {self.user.username}"


class Report(models.Model):
    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("reviewed", "Reviewed"),
        ("resolved", "Resolved"),
        ("rejected", "Rejected"),
    ]

    REASON_CHOICES = [
        ("fake_profile", "Fake Profile"),
        ("fraud", "Fraud"),
        ("spam", "Spam"),
        ("abusive_content", "Abusive Content"),
        ("harassment", "Harassment"),
        ("other", "Other"),
    ]

    reporter = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="submitted_reports"
    )
    reported_user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="received_reports",
        null=True,
        blank=True
    )
    post = models.ForeignKey(
        Post,
        on_delete=models.CASCADE,
        null=True,
        blank=True
    )
    reel = models.ForeignKey(
        Reel,
        on_delete=models.CASCADE,
        null=True,
        blank=True
    )
    comment = models.ForeignKey(
        Comment,
        on_delete=models.CASCADE,
        null=True,
        blank=True
    )
    reason = models.CharField(max_length=30, choices=REASON_CHOICES)
    description = models.TextField(blank=True)
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="pending"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        constraints = [
            models.CheckConstraint(
                condition=(
                    Q(
                        reported_user__isnull=False,
                        post__isnull=True,
                        reel__isnull=True,
                        comment__isnull=True
                    ) |
                    Q(
                        reported_user__isnull=True,
                        post__isnull=False,
                        reel__isnull=True,
                        comment__isnull=True
                    ) |
                    Q(
                        reported_user__isnull=True,
                        post__isnull=True,
                        reel__isnull=False,
                        comment__isnull=True
                    ) |
                    Q(
                        reported_user__isnull=True,
                        post__isnull=True,
                        reel__isnull=True,
                        comment__isnull=False
                    )
                ),
                name="report_one_target"
            ),
        ]

    def __str__(self):
        return f"Report #{self.id} - {self.reason}"


class Block(models.Model):
    blocker = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="blocked_users"
    )
    blocked = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="blocked_by_users"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["blocker", "blocked"],
                name="unique_user_block"
            )
        ]

    def __str__(self):
        return f"{self.blocker} blocked {self.blocked}"
