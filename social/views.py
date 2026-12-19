
from django.db.models import Q

from rest_framework import viewsets, permissions
from rest_framework.exceptions import ValidationError, PermissionDenied

from .models import Post, Reel, Like, Comment, Report, Block

from .serializers import (
    PostSerializer,
    ReelSerializer,
    LikeSerializer,
    CommentSerializer,
    ReportSerializer,
    BlockSerializer
)


def get_blocked_user_ids(user):
    if not user.is_authenticated:
        return set()

    relationships = Block.objects.filter(
        Q(blocker=user) | Q(blocked=user)
    ).values_list("blocker_id", "blocked_id")

    blocked_ids = set()

    for blocker_id, blocked_id in relationships:
        if blocker_id == user.id:
            blocked_ids.add(blocked_id)
        else:
            blocked_ids.add(blocker_id)

    return blocked_ids


def check_block(user1, user2):
    if user1.id == user2.id:
        return False

    return Block.objects.filter(
        Q(blocker=user1, blocked=user2) |
        Q(blocker=user2, blocked=user1)
    ).exists()


def prevent_blocked_interaction(user, target_user):
    if check_block(user, target_user):
        raise PermissionDenied(
            "You cannot interact with this user because one of you has blocked the other."
        )


class PostViewSet(viewsets.ModelViewSet):
    serializer_class = PostSerializer

    def get_queryset(self):
        queryset = Post.objects.select_related(
            "user"
        ).prefetch_related(
            "likes", "comments"
        )

        hidden_users = get_blocked_user_ids(self.request.user)

        if hidden_users:
            queryset = queryset.exclude(
                user_id__in=hidden_users
            )

        return queryset

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [permissions.AllowAny()]

        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    def perform_update(self, serializer):
        if serializer.instance.user_id != self.request.user.id:
            raise PermissionDenied(
                "You can update only your own posts."
            )

        serializer.save()

    def perform_destroy(self, instance):
        if instance.user_id != self.request.user.id:
            raise PermissionDenied(
                "You can delete only your own posts."
            )

        instance.delete()


class ReelViewSet(viewsets.ModelViewSet):
    serializer_class = ReelSerializer

    def get_queryset(self):
        queryset = Reel.objects.select_related(
            "user"
        ).prefetch_related(
            "likes", "comments"
        )

        hidden_users = get_blocked_user_ids(self.request.user)

        if hidden_users:
            queryset = queryset.exclude(
                user_id__in=hidden_users
            )

        return queryset

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [permissions.AllowAny()]

        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    def perform_update(self, serializer):
        if serializer.instance.user_id != self.request.user.id:
            raise PermissionDenied(
                "You can update only your own reels."
            )

        serializer.save()

    def perform_destroy(self, instance):
        if instance.user_id != self.request.user.id:
            raise PermissionDenied(
                "You can delete only your own reels."
            )

        instance.delete()


class LikeViewSet(viewsets.ModelViewSet):
    serializer_class = LikeSerializer
    http_method_names = [
        "get", "post", "delete", "head", "options"
    ]

    def get_permissions(self):
        if self.action == "list":
            return [permissions.AllowAny()]

        return [permissions.IsAuthenticated()]

    def get_queryset(self):
        queryset = Like.objects.select_related(
            "user", "post", "reel"
        )

        hidden_users = get_blocked_user_ids(self.request.user)

        if hidden_users:
            queryset = queryset.exclude(
                user_id__in=hidden_users
            )

        return queryset

    def perform_create(self, serializer):
        post = serializer.validated_data.get("post")
        reel = serializer.validated_data.get("reel")

        if (post is None and reel is None) or (
            post is not None and reel is not None
        ):
            raise ValidationError(
                "Like must belong to either a post or a reel."
            )

        lookup = {"user": self.request.user}

        if post is not None:
            lookup["post"] = post
            target_user = post.user
        else:
            lookup["reel"] = reel
            target_user = reel.user

        prevent_blocked_interaction(
            self.request.user,
            target_user
        )

        if Like.objects.filter(**lookup).exists():
            raise ValidationError(
                "You have already liked this content."
            )

        serializer.save(user=self.request.user)

    def perform_destroy(self, instance):
        if instance.user_id != self.request.user.id:
            raise PermissionDenied(
                "You can remove only your own likes."
            )

        instance.delete()


class CommentViewSet(viewsets.ModelViewSet):
    serializer_class = CommentSerializer
    http_method_names = [
        "get", "post", "patch", "delete", "head", "options"
    ]

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [permissions.AllowAny()]

        return [permissions.IsAuthenticated()]

    def get_queryset(self):
        queryset = Comment.objects.select_related(
            "user", "post", "reel"
        )

        post_id = self.request.query_params.get("post")
        reel_id = self.request.query_params.get("reel")

        if post_id:
            queryset = queryset.filter(post_id=post_id)

        if reel_id:
            queryset = queryset.filter(reel_id=reel_id)

        hidden_users = get_blocked_user_ids(self.request.user)

        if hidden_users:
            queryset = queryset.exclude(
                Q(user_id__in=hidden_users) &
                ~Q(user=self.request.user)
            )

        return queryset

    def perform_create(self, serializer):
        post = serializer.validated_data.get("post")
        reel = serializer.validated_data.get("reel")

        if (post is None and reel is None) or (
            post is not None and reel is not None
        ):
            raise ValidationError(
                "Comment must belong to either a post or a reel."
            )

        target_user = post.user if post is not None else reel.user

        prevent_blocked_interaction(
            self.request.user,
            target_user
        )

        serializer.save(user=self.request.user)

    def perform_update(self, serializer):
        if serializer.instance.user_id != self.request.user.id:
            raise PermissionDenied(
                "You can edit only your own comments."
            )

        serializer.save()

    def perform_destroy(self, instance):
        if instance.user_id != self.request.user.id:
            raise PermissionDenied(
                "You can delete only your own comments."
            )

        instance.delete()


class ReportViewSet(viewsets.ModelViewSet):
    serializer_class = ReportSerializer
    http_method_names = ["get", "post", "head", "options"]

    def get_permissions(self):
        return [permissions.IsAuthenticated()]

    def get_queryset(self):
        return Report.objects.filter(
            reporter=self.request.user
        ).select_related(
            "reporter", "reported_user"
        )

    def perform_create(self, serializer):
        reported_user = serializer.validated_data.get("reported_user")
        post = serializer.validated_data.get("post")
        reel = serializer.validated_data.get("reel")
        comment = serializer.validated_data.get("comment")

        targets = [reported_user, post, reel, comment]

        selected_targets = [
            item for item in targets if item is not None
        ]

        if len(selected_targets) != 1:
            raise ValidationError(
                "Report only one user or content at a time."
            )

        if reported_user is not None and reported_user == self.request.user:
            raise ValidationError(
                "You cannot report yourself."
            )

        serializer.save(reporter=self.request.user)


class BlockViewSet(viewsets.ModelViewSet):
    serializer_class = BlockSerializer
    http_method_names = [
        "get", "post", "delete", "head", "options"
    ]

    def get_permissions(self):
        return [permissions.IsAuthenticated()]

    def get_queryset(self):
        return Block.objects.filter(
            blocker=self.request.user
        ).select_related(
            "blocker", "blocked"
        )

    def perform_create(self, serializer):
        blocked_user = serializer.validated_data.get("blocked")

        if blocked_user == self.request.user:
            raise ValidationError(
                "You cannot block yourself."
            )

        if Block.objects.filter(
            blocker=self.request.user,
            blocked=blocked_user
        ).exists():
            raise ValidationError(
                "You have already blocked this user."
            )

        serializer.save(blocker=self.request.user)
