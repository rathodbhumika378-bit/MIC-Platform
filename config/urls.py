
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework_simplejwt.views import TokenRefreshView
from accounts.views import LoginView

urlpatterns = [
    path("admin/", admin.site.urls),

    path("api/auth/", include("accounts.urls")),
    path("api/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),

    path("api/workers/", include("workers.urls")),
    path("api/jobs/", include("jobs.urls")),
    path("api/communications/", include("communications.urls")),
    path("api/social/", include("social.urls")),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
