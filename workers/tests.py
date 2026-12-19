
from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework.test import APITestCase
from rest_framework import status

from .models import Category, WorkerProfile, CustomerProfile, WorkerPortfolio

User = get_user_model()


class WorkerAPITests(APITestCase):

    def setUp(self):
        self.customer = User.objects.create_user(
            username="customer_test",
            email="customer_test@example.com",
            password="Test@123456",
            role="customer"
        )

        self.worker = User.objects.create_user(
            username="worker_test",
            email="worker_test@example.com",
            password="Test@123456",
            role="worker"
        )

        self.other_worker = User.objects.create_user(
            username="worker_other",
            email="worker_other@example.com",
            password="Test@123456",
            role="worker"
        )

        self.category = Category.objects.create(name="Carpenter")

        self.worker_profile = WorkerProfile.objects.create(
            user=self.worker,
            category=self.category,
            city="Ahmedabad",
            pincode="380001",
            is_available=True,
            is_verified=False
        )

        self.other_profile = WorkerProfile.objects.create(
            user=self.other_worker,
            category=self.category,
            city="Ahmedabad"
        )

        self.portfolio = WorkerPortfolio.objects.create(
            worker=self.worker_profile,
            title="Carpenter Work"
        )

    def test_categories_are_public(self):
        response = self.client.get("/api/workers/categories/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_worker_profiles_are_public(self):
        response = self.client.get("/api/workers/profiles/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_nearby_workers_are_public(self):
        response = self.client.get(
            "/api/workers/profiles/nearby/?city=Ahmedabad"
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_customer_cannot_create_worker_profile(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            "/api/workers/profiles/",
            {
                "category": self.category.id,
                "city": "Ahmedabad"
            },
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_customer_cannot_edit_worker_profile(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.patch(
            f"/api/workers/profiles/{self.worker_profile.id}/",
            {"bio": "Unauthorized update"},
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_worker_can_edit_own_profile(self):
        self.client.force_authenticate(user=self.worker)

        response = self.client.patch(
            f"/api/workers/profiles/{self.worker_profile.id}/",
            {"bio": "Updated carpenter bio"},
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.worker_profile.refresh_from_db()
        self.assertEqual(
            self.worker_profile.bio,
            "Updated carpenter bio"
        )

    def test_worker_cannot_edit_other_worker_profile(self):
        self.client.force_authenticate(user=self.other_worker)

        response = self.client.patch(
            f"/api/workers/profiles/{self.worker_profile.id}/",
            {"bio": "Unauthorized update"},
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_worker_cannot_verify_own_profile(self):
        self.client.force_authenticate(user=self.worker)

        response = self.client.patch(
            f"/api/workers/profiles/{self.worker_profile.id}/",
            {"is_verified": True},
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.worker_profile.refresh_from_db()
        self.assertFalse(self.worker_profile.is_verified)

    def test_worker_cannot_edit_other_worker_portfolio(self):
        self.client.force_authenticate(user=self.other_worker)

        response = self.client.patch(
            f"/api/workers/portfolio/{self.portfolio.id}/",
            {"title": "Unauthorized edit"},
            format="multipart"
        )

        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_customer_cannot_create_business_profile(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            "/api/workers/businesses/",
            {
                "business_name": "Test Business",
                "city": "Ahmedabad"
            },
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
