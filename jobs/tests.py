
from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase
from rest_framework import status

from workers.models import Category, WorkerProfile
from .models import Job, Booking, Review

User = get_user_model()


class JobAPITests(APITestCase):

    def setUp(self):
        self.customer = User.objects.create_user(
            username="job_customer",
            email="jobcustomer@example.com",
            password="Test@123456",
            role="customer"
        )

        self.other_customer = User.objects.create_user(
            username="other_customer",
            email="othercustomer@example.com",
            password="Test@123456",
            role="customer"
        )

        self.worker_user = User.objects.create_user(
            username="job_worker",
            email="jobworker@example.com",
            password="Test@123456",
            role="worker"
        )

        self.other_worker_user = User.objects.create_user(
            username="other_worker",
            email="otherworker@example.com",
            password="Test@123456",
            role="worker"
        )

        self.category = Category.objects.create(name="Job Test Carpenter")

        self.worker = WorkerProfile.objects.create(
            user=self.worker_user,
            category=self.category,
            city="Ahmedabad",
            is_available=True
        )

        self.other_worker = WorkerProfile.objects.create(
            user=self.other_worker_user,
            category=self.category,
            city="Ahmedabad",
            is_available=True
        )

        self.job = Job.objects.create(
            customer=self.customer,
            category=self.category,
            title="Carpenter Required",
            description="Furniture repair work",
            address="Ahmedabad",
            city="Ahmedabad",
            pincode="380001"
        )

        self.other_job = Job.objects.create(
            customer=self.other_customer,
            category=self.category,
            title="Another Carpenter Job",
            description="Door repair work",
            address="Ahmedabad",
            city="Ahmedabad",
            pincode="380002"
        )

    def test_jobs_are_public(self):
        response = self.client.get("/api/jobs/posts/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_customer_can_create_job(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            "/api/jobs/posts/",
            {
                "category": self.category.id,
                "title": "New Test Job",
                "description": "Testing job creation",
                "address": "Ahmedabad",
                "city": "Ahmedabad",
                "pincode": "380001"
            },
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_worker_cannot_create_job(self):
        self.client.force_authenticate(user=self.worker_user)

        response = self.client.post(
            "/api/jobs/posts/",
            {
                "category": self.category.id,
                "title": "Worker Job",
                "description": "Testing",
                "address": "Ahmedabad",
                "city": "Ahmedabad"
            },
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_customer_cannot_edit_other_customer_job(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.patch(
            f"/api/jobs/posts/{self.other_job.id}/",
            {"title": "Unauthorized Edit"},
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_customer_cannot_delete_other_customer_job(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.delete(
            f"/api/jobs/posts/{self.other_job.id}/"
        )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        self.assertTrue(Job.objects.filter(id=self.other_job.id).exists())

    def test_customer_can_create_booking_for_own_job(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            "/api/jobs/bookings/",
            {
                "job": self.job.id,
                "worker": self.worker.id,
                "message": "Please do this work."
            },
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(
            Booking.objects.filter(
                job=self.job,
                worker=self.worker,
                customer=self.customer
            ).exists()
        )

    def test_customer_cannot_book_another_customer_job(self):
        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            "/api/jobs/bookings/",
            {
                "job": self.other_job.id,
                "worker": self.worker.id,
                "message": "Testing unauthorized booking"
            },
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_worker_can_accept_own_booking(self):
        booking = Booking.objects.create(
            job=self.job,
            worker=self.worker,
            customer=self.customer
        )

        self.client.force_authenticate(user=self.worker_user)

        response = self.client.patch(
            f"/api/jobs/bookings/{booking.id}/",
            {"status": "accepted"},
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        booking.refresh_from_db()
        self.job.refresh_from_db()

        self.assertEqual(booking.status, "accepted")
        self.assertEqual(self.job.status, "assigned")

    def test_worker_cannot_update_other_workers_booking(self):
        booking = Booking.objects.create(
            job=self.job,
            worker=self.worker,
            customer=self.customer
        )

        self.client.force_authenticate(user=self.other_worker_user)

        response = self.client.patch(
            f"/api/jobs/bookings/{booking.id}/",
            {"status": "accepted"},
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_customer_cannot_accept_booking(self):
        booking = Booking.objects.create(
            job=self.job,
            worker=self.worker,
            customer=self.customer
        )

        self.client.force_authenticate(user=self.customer)

        response = self.client.patch(
            f"/api/jobs/bookings/{booking.id}/",
            {"status": "accepted"},
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_invalid_booking_status_transition_rejected(self):
        booking = Booking.objects.create(
            job=self.job,
            worker=self.worker,
            customer=self.customer,
            status="requested"
        )

        self.client.force_authenticate(user=self.worker_user)

        response = self.client.patch(
            f"/api/jobs/bookings/{booking.id}/",
            {"status": "completed"},
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_review_only_allowed_after_completed_booking(self):
        booking = Booking.objects.create(
            job=self.job,
            worker=self.worker,
            customer=self.customer,
            status="accepted"
        )

        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            "/api/jobs/reviews/",
            {
                "booking": booking.id,
                "rating": 5,
                "comment": "Good work"
            },
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_customer_can_review_completed_booking(self):
        booking = Booking.objects.create(
            job=self.job,
            worker=self.worker,
            customer=self.customer,
            status="completed"
        )

        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            "/api/jobs/reviews/",
            {
                "booking": booking.id,
                "rating": 5,
                "comment": "Excellent work"
            },
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(Review.objects.filter(booking=booking).exists())

    def test_rating_above_five_rejected(self):
        booking = Booking.objects.create(
            job=self.job,
            worker=self.worker,
            customer=self.customer,
            status="completed"
        )

        self.client.force_authenticate(user=self.customer)

        response = self.client.post(
            "/api/jobs/reviews/",
            {
                "booking": booking.id,
                "rating": 6,
                "comment": "Invalid rating"
            },
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
