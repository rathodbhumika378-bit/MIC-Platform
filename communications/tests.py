
from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase
from rest_framework import status

from .models import Message, Notification
from social.models import Block

User = get_user_model()


class CommunicationAPITests(APITestCase):

    def setUp(self):
        self.user1 = User.objects.create_user(
            username="comm_user1",
            email="commuser1@example.com",
            password="Test@123456",
            role="customer"
        )

        self.user2 = User.objects.create_user(
            username="comm_user2",
            email="commuser2@example.com",
            password="Test@123456",
            role="worker"
        )

        self.user3 = User.objects.create_user(
            username="comm_user3",
            email="commuser3@example.com",
            password="Test@123456",
            role="customer"
        )

        self.message = Message.objects.create(
            sender=self.user2,
            receiver=self.user1,
            text="Hello customer"
        )

        self.notification = Notification.objects.create(
            recipient=self.user1,
            sender=self.user2,
            notification_type="new_message",
            title="New Message",
            message="You received a message."
        )

    def test_messages_require_authentication(self):
        response = self.client.get(
            "/api/communications/messages/"
        )
        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED
        )

    def test_user_can_see_own_messages(self):
        self.client.force_authenticate(user=self.user1)

        response = self.client.get(
            "/api/communications/messages/"
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_message_list_marks_received_messages_read(self):
        self.client.force_authenticate(user=self.user1)

        self.client.get("/api/communications/messages/")

        self.message.refresh_from_db()
        self.assertTrue(self.message.is_read)

    def test_user_can_send_message(self):
        self.client.force_authenticate(user=self.user1)

        response = self.client.post(
            "/api/communications/messages/",
            {
                "receiver": self.user3.id,
                "text": "Hello there"
            },
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

        self.assertTrue(
            Message.objects.filter(
                sender=self.user1,
                receiver=self.user3,
                text="Hello there"
            ).exists()
        )

        self.assertTrue(
            Notification.objects.filter(
                recipient=self.user3,
                sender=self.user1,
                notification_type="new_message"
            ).exists()
        )

    def test_user_cannot_message_self(self):
        self.client.force_authenticate(user=self.user1)

        response = self.client.post(
            "/api/communications/messages/",
            {
                "receiver": self.user1.id,
                "text": "Self message"
            },
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    def test_blocked_user_cannot_receive_message(self):
        Block.objects.create(
            blocker=self.user1,
            blocked=self.user2
        )

        self.client.force_authenticate(user=self.user1)

        response = self.client.post(
            "/api/communications/messages/",
            {
                "receiver": self.user2.id,
                "text": "Blocked message"
            },
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    def test_unread_message_count(self):
        self.client.force_authenticate(user=self.user1)

        response = self.client.get(
            "/api/communications/unread-count/"
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["unread_count"], 1)

    def test_user_can_see_own_notifications(self):
        self.client.force_authenticate(user=self.user1)

        response = self.client.get(
            "/api/communications/notifications/"
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_user_cannot_read_other_users_notification(self):
        self.client.force_authenticate(user=self.user2)

        response = self.client.post(
            f"/api/communications/notifications/{self.notification.id}/read/"
        )

        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_user_can_mark_notification_read(self):
        self.client.force_authenticate(user=self.user1)

        response = self.client.post(
            f"/api/communications/notifications/{self.notification.id}/read/"
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.notification.refresh_from_db()
        self.assertTrue(self.notification.is_read)

    def test_user_can_mark_all_notifications_read(self):
        Notification.objects.create(
            recipient=self.user1,
            sender=self.user2,
            notification_type="booking_request",
            title="Booking Request",
            message="New booking"
        )

        self.client.force_authenticate(user=self.user1)

        response = self.client.post(
            "/api/communications/notifications/mark-all-read/"
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        unread = Notification.objects.filter(
            recipient=self.user1,
            is_read=False
        ).count()

        self.assertEqual(unread, 0)
