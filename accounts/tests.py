from django.urls import reverse
from rest_framework.test import APITestCase
from rest_framework import status


class AccountAPITests(APITestCase):

    def setUp(self):
        self.register_url = "/api/auth/register/"
        self.login_url = "/api/auth/login/"
        self.me_url = "/api/auth/me/"

        self.user_data = {
            "username": "testuser",
            "email": "testuser@example.com",
            "password": "Test@123456",
            "role": "customer"
        }

    def test_customer_registration(self):
        response = self.client.post(
            self.register_url,
            self.user_data,
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_successful_login(self):
        self.client.post(
            self.register_url,
            self.user_data,
            format="json"
        )

        response = self.client.post(
            self.login_url,
            {
                "email": "testuser@example.com",
                "password": "Test@123456"
            },
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("access", response.data)

    def test_wrong_password_login(self):
        self.client.post(
            self.register_url,
            self.user_data,
            format="json"
        )

        response = self.client.post(
            self.login_url,
            {
                "email": "testuser@example.com",
                "password": "WrongPassword123"
            },
            format="json"
        )

        self.assertNotEqual(response.status_code, status.HTTP_200_OK)

    def test_me_requires_authentication(self):
        response = self.client.get(self.me_url)

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED
        )