from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import CategoryViewSet, WorkerProfileViewSet, CustomerProfileViewSet, BusinessProfileViewSet, PortfolioViewSet
router = DefaultRouter()
router.register("categories", CategoryViewSet)
router.register("profiles", WorkerProfileViewSet, basename="worker-profile")
router.register("customers", CustomerProfileViewSet, basename="customer-profile")
router.register("businesses", BusinessProfileViewSet, basename="business-profile")
router.register("portfolio", PortfolioViewSet, basename="portfolio")
urlpatterns = [path("", include(router.urls))]
