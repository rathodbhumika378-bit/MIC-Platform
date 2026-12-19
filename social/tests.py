from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile
from rest_framework.test import APITestCase
from rest_framework import status

from .models import Post, Reel, Like, Comment, Report, Block


User = get_user_model()


class SocialAPITests(APITestCase):

    def setUp(self):
        self.customer = User.objects.create_user(
            username="socialcustomer",
            email="socialcustomer@test.com",
            password="TestPass123!",
            role="customer"
        )

        self.worker = User.objects.create_user(
            username="socialworker",
            email="socialworker@test.com",
            password="TestPass123!",
            role="worker"
        )

        self.post = Post.objects.create(
            user=self.customer,
            caption="Customer test post"
        )

        self.worker_post = Post.objects.create(
            user=self.worker,
            caption="Worker test post"
        )

        self.post_url = "/api/social/posts/"
        self.reel_url = "/api/social/reels/"
        self.like_url = "/api/social/likes/"
        self.comment_url = "/api/social/comments/"
        self.report_url = "/api/social/reports/"
        self.block_url = "/api/social/blocks/"

    def test_post_list_public_access(self):
        response = self.client.get(self.post_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_customer_can_create_post(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            self.post_url,
            {"caption": "New test post"},
            format="multipart"
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(
            Post.objects.filter(
                user=self.customer,
                caption="New test post"
            ).exists()
        )

    def test_user_cannot_edit_other_users_post(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.patch(
            f"{self.post_url}{self.worker_post.id}/",
            {"caption": "Changed caption"},
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    def test_user_cannot_delete_other_users_post(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.delete(
            f"{self.post_url}{self.worker_post.id}/"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    def test_customer_can_create_reel(self):
        self.client.force_authenticate(user=self.customer)

        video = SimpleUploadedFile(
            "test.mp4",
            b"fake video content",
            content_type="video/mp4"
        )

        response = self.client.post(
            self.reel_url,
            {
                "caption": "Test reel",
                "video": video
            },
            format="multipart"
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(
            Reel.objects.filter(
                user=self.customer,
                caption="Test reel"
            ).exists()
        )

    def test_user_can_like_post(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            self.like_url,
            {"post": self.worker_post.id},
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(
            Like.objects.filter(
                user=self.customer,
                post=self.worker_post
            ).exists()
        )

    def test_duplicate_like_is_rejected(self):
        Like.objects.create(
            user=self.customer,
            post=self.post
        )

        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            self.like_url,
            {"post": self.post.id},
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

    def test_user_can_comment_on_post(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            self.comment_url,
            {
                "post": self.worker_post.id,
                "text": "Nice post"
            },
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(
            Comment.objects.filter(
                user=self.customer,
                post=self.worker_post,
                text="Nice post"
            ).exists()
        )

    def test_user_can_report_profile(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            self.report_url,
            {
                "reported_user": self.worker.id,
                "reason": "fake_profile",
                "description": "Test report"
            },
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(
            Report.objects.filter(
                reporter=self.customer,
                reported_user=self.worker
            ).exists()
        )

    def test_user_cannot_report_self(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            self.report_url,
            {
                "reported_user": self.customer.id,
                "reason": "other",
                "description": "Self report test"
            },
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

    def test_user_can_block_another_user(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            self.block_url,
            {"blocked": self.worker.id},
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(
            Block.objects.filter(
                blocker=self.customer,
                blocked=self.worker
            ).exists()
        )

    def test_user_cannot_block_self(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            self.block_url,
            {"blocked": self.customer.id},
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

    def test_duplicate_block_is_rejected(self):
        Block.objects.create(
            blocker=self.customer,
            blocked=self.worker
        )

        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            self.block_url,
            {"blocked": self.worker.id},
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )