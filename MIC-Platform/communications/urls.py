
from django.urls import path

from .views import (
    MessageListCreateView,
    UnreadMessageCountView,
    NotificationListView,
    UnreadNotificationCountView,
    MarkNotificationReadView,
    MarkAllNotificationsReadView
)

urlpatterns = [
    # Message APIs
    path("messages/", MessageListCreateView.as_view(), name="messages"),
    path("unread-count/", UnreadMessageCountView.as_view(), name="unread-count"),

    # Notification APIs
    path("notifications/", NotificationListView.as_view(), name="notifications"),
    path("notifications/unread-count/", UnreadNotificationCountView.as_view(), name="notification-unread-count"),
    path("notifications/<int:pk>/read/", MarkNotificationReadView.as_view(), name="notification-read"),
    path("notifications/mark-all-read/", MarkAllNotificationsReadView.as_view(), name="mark-all-notifications-read"),
]
