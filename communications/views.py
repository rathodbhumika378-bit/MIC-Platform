from rest_framework import generics, permissions
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from .models import Message
from .serializers import MessageSerializer


class MessageListCreateView(generics.ListCreateAPIView):
    serializer_class = MessageSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        other = self.request.query_params.get("with")

        qs = (
            Message.objects.filter(sender=self.request.user)
            | Message.objects.filter(receiver=self.request.user)
        )

        if other:
            qs = (
                qs.filter(sender_id=other, receiver=self.request.user)
                | qs.filter(sender=self.request.user, receiver_id=other)
            )

        return qs.select_related("sender", "receiver")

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

        serializer.save(sender=self.request.user)

class UnreadMessageCountView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        count = Message.objects.filter(
            receiver=request.user,
            is_read=False
        ).count()

        return Response({"unread_count": count})