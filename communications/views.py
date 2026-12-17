
from django.db.models import Q

from rest_framework import generics, permissions
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Message, Notification
from .serializers import MessageSerializer, NotificationSerializer

from social.models import Block


def get_blocked_user_ids(user):
    relationships = Block.objects.filter(
        Q(blocker=user) | Q(blocked=user)
    )

    blocked_ids = set()

    for relationship in relationships:
        if relationship.blocker_id == user.id:
            blocked_ids.add(relationship.blocked_id)
        else:
            blocked_ids.add(relationship.blocker_id)

    return blocked_ids


def is_blocked(user1, user2):
    return Block.objects.filter(
        Q(blocker=user1, blocked=user2) |
        Q(blocker=user2, blocked=user1)
    ).exists()


# ---------------- MESSAGE APIs ----------------

class MessageListCreateView(generics.ListCreateAPIView):
    serializer_class = MessageSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        blocked_ids = get_blocked_user_ids(user)

        queryset = Message.objects.filter(
            Q(sender=user) | Q(receiver=user)
        )

        if blocked_ids:
            queryset = queryset.exclude(
                sender_id__in=blocked_ids
            ).exclude(
                receiver_id__in=blocked_ids
            )

        other = self.request.query_params.get("with")

        if other:
            queryset = queryset.filter(
                Q(sender_id=other, receiver=user) |
                Q(sender=user, receiver_id=other)
            )

        return queryset.select_related("sender", "receiver")

    def list(self, request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset())

        queryset.filter(
            receiver=request.user,
            is_read=False
        ).update(is_read=True)

        serializer = self.get_serializer(queryset, many=True)

        return Response(serializer.data)

    def perform_create(self, serializer):
        receiver = serializer.validated_data["receiver"]

        if receiver.id == self.request.user.id:
            raise PermissionDenied("You cannot message yourself.")

        if is_blocked(self.request.user, receiver):
            raise PermissionDenied(
                "You cannot message this user because one of you has blocked the other."
            )

        serializer.save(sender=self.request.user)

        Notification.objects.create(
            recipient=receiver,
            sender=self.request.user,
            notification_type="new_message",
            title="New Message",
            message=f"You received a new message from {self.request.user.username}."
        )


class UnreadMessageCountView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        blocked_ids = get_blocked_user_ids(request.user)

        queryset = Message.objects.filter(
            receiver=request.user,
            is_read=False
        )

        if blocked_ids:
            queryset = queryset.exclude(sender_id__in=blocked_ids)

        return Response({
            "unread_count": queryset.count()
        })


# ---------------- NOTIFICATION APIs ----------------

class NotificationListView(generics.ListAPIView):
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Notification.objects.filter(
            recipient=self.request.user
        ).select_related("sender")


class UnreadNotificationCountView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        count = Notification.objects.filter(
            recipient=request.user,
            is_read=False
        ).count()

        return Response({
            "unread_count": count
        })


class MarkNotificationReadView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, pk):
        try:
            notification = Notification.objects.get(
                id=pk,
                recipient=request.user
            )
        except Notification.DoesNotExist:
            return Response(
                {"detail": "Notification not found."},
                status=404
            )

        notification.is_read = True
        notification.save(update_fields=["is_read"])

        return Response({
            "detail": "Notification marked as read."
        })


class MarkAllNotificationsReadView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        updated = Notification.objects.filter(
            recipient=request.user,
            is_read=False
        ).update(is_read=True)

        return Response({
            "detail": "All notifications marked as read.",
            "updated_count": updated
        })
