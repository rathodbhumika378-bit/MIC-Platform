from django.urls import path
from .views import MessageListCreateView, UnreadMessageCountView

urlpatterns = [
    path("messages/", MessageListCreateView.as_view(), name="messages"),
    path("unread-count/", UnreadMessageCountView.as_view(), name="unread-count"),
]