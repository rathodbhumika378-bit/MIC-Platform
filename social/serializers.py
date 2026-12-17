
from rest_framework import serializers
from .models import Post, Reel, Like, Comment


class PostSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(
        source="user.username",
        read_only=True
    )
    total_likes = serializers.SerializerMethodField()
    total_comments = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = "__all__"
        read_only_fields = ["user", "created_at", "updated_at"]

    def get_total_likes(self, obj):
        return obj.likes.count()

    def get_total_comments(self, obj):
        return obj.comments.count()


class ReelSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(
        source="user.username",
        read_only=True
    )
    total_likes = serializers.SerializerMethodField()
    total_comments = serializers.SerializerMethodField()

    class Meta:
        model = Reel
        fields = "__all__"
        read_only_fields = ["user", "created_at"]

    def get_total_likes(self, obj):
        return obj.likes.count()

    def get_total_comments(self, obj):
        return obj.comments.count()


class LikeSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(
        source="user.username",
        read_only=True
    )

    class Meta:
        model = Like
        fields = "__all__"
        read_only_fields = ["user", "created_at"]


class CommentSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(
        source="user.username",
        read_only=True
    )

    class Meta:
        model = Comment
        fields = "__all__"
        read_only_fields = ["user", "created_at"]


from .models import Report, Block


class ReportSerializer(serializers.ModelSerializer):
    reporter_name = serializers.CharField(
        source="reporter.username",
        read_only=True
    )

    class Meta:
        model = Report
        fields = "__all__"
        read_only_fields = [
            "reporter",
            "status",
            "created_at"
        ]


class BlockSerializer(serializers.ModelSerializer):
    blocker_name = serializers.CharField(
        source="blocker.username",
        read_only=True
    )
    blocked_name = serializers.CharField(
        source="blocked.username",
        read_only=True
    )

    class Meta:
        model = Block
        fields = "__all__"
        read_only_fields = ["blocker", "created_at"]
