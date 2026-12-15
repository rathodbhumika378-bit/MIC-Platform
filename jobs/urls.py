from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import JobViewSet, BookingViewSet, ReviewViewSet
router = DefaultRouter()
router.register("posts", JobViewSet, basename="job")
router.register("bookings", BookingViewSet, basename="booking")
router.register("reviews", ReviewViewSet, basename="review")
urlpatterns = [path("", include(router.urls))]
