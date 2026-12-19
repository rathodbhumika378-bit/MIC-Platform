
from rest_framework.routers import DefaultRouter

from .views import (
    PostViewSet,
    ReelViewSet,
    LikeViewSet,
    CommentViewSet,
    ReportViewSet,
    BlockViewSet
)

router = DefaultRouter()

router.register("posts", PostViewSet, basename="posts")
router.register("reels", ReelViewSet, basename="reels")
router.register("likes", LikeViewSet, basename="likes")
router.register("comments", CommentViewSet, basename="comments")
router.register("reports", ReportViewSet, basename="reports")
router.register("blocks", BlockViewSet, basename="blocks")

urlpatterns = router.urls
