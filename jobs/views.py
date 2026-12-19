from rest_framework import viewsets, permissions
from rest_framework.exceptions import PermissionDenied, ValidationError
from rest_framework.response import Response

from .models import Job, Booking, Review
from .serializers import JobSerializer, BookingSerializer, ReviewSerializer
from communications.models import Notification


def sync_job_status(job):
    bookings = job.bookings.all()

    if bookings.filter(status__in=["accepted", "in_progress"]).exists():
        new_job_status = "assigned"

    elif bookings.filter(status="completed").exists():
        new_job_status = "completed"

    else:
        new_job_status = "open"

    if job.status != new_job_status:
        job.status = new_job_status
        job.save(update_fields=["status"])


class JobViewSet(viewsets.ModelViewSet):
    serializer_class = JobSerializer

    def get_queryset(self):
        qs = Job.objects.select_related("customer", "category")

        if self.request.user.is_staff or self.request.user.is_superuser:
            return qs

        if self.request.user.is_authenticated:
            return qs.filter(
                customer=self.request.user
            ) | qs.filter(status="open")

        return qs.filter(status="open")

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [permissions.AllowAny()]

        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):
        if self.request.user.role != "customer":
            raise PermissionDenied(
                "Only customers can post jobs."
            )

        serializer.save(customer=self.request.user)

    def perform_update(self, serializer):
        if serializer.instance.customer_id != self.request.user.id:
            raise PermissionDenied(
                "You can update only your own jobs."
            )

        serializer.save()

    def perform_destroy(self, instance):
        if instance.customer_id != self.request.user.id:
            raise PermissionDenied(
                "You can delete only your own jobs."
            )

        instance.delete()


class BookingViewSet(viewsets.ModelViewSet):
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]
    http_method_names = ["get", "post", "patch", "head", "options"]

    def get_queryset(self):
        user = self.request.user

        if user.is_staff or user.is_superuser:
            return Booking.objects.all().select_related(
                "job", "customer", "worker"
            )

        if user.role == "worker":
            return Booking.objects.filter(
                worker__user=user
            ).select_related("job", "customer", "worker")

        return Booking.objects.filter(
            customer=user
        ).select_related("job", "customer", "worker")

    def perform_create(self, serializer):
        if self.request.user.role != "customer":
            raise PermissionDenied(
                "Only customers can request a booking."
            )

        job = serializer.validated_data["job"]
        worker = serializer.validated_data["worker"]

        if job.customer_id != self.request.user.id:
            raise PermissionDenied(
                "You can only book a worker for your own job."
            )

        if job.status != "open":
            raise ValidationError("This job is not open.")

        if not worker.is_available:
            raise ValidationError("This worker is not available.")

        serializer.save(customer=self.request.user)

        Notification.objects.create(
            recipient=worker.user,
            sender=self.request.user,
            notification_type="booking_request",
            title="New Booking Request",
            message=f"{self.request.user.username} has requested your service."
        )

    def partial_update(self, request, *args, **kwargs):
        booking = self.get_object()
        new_status = request.data.get("status")

        if request.user.role == "customer":
            if booking.customer_id != request.user.id:
                raise PermissionDenied(
                    "You can cancel only your own bookings."
                )

            if new_status != "cancelled":
                raise PermissionDenied(
                    "Customers can only cancel bookings."
                )

            if booking.status not in ["requested", "accepted"]:
                raise ValidationError(
                    "This booking can no longer be cancelled."
                )

            booking.status = "cancelled"
            booking.save(update_fields=["status"])

            sync_job_status(booking.job)

            Notification.objects.create(
                recipient=booking.worker.user,
                sender=request.user,
                notification_type="job_update",
                title="Booking Cancelled",
                message="The customer has cancelled the booking."
            )

            return Response(self.get_serializer(booking).data)

        if request.user.role != "worker":
            raise PermissionDenied(
                "Only the customer or assigned worker can update this booking."
            )

        if booking.worker.user_id != request.user.id:
            raise PermissionDenied(
                "You can update only your own bookings."
            )

        transitions = {
            "requested": ["accepted", "rejected"],
            "accepted": ["in_progress", "cancelled"],
            "in_progress": ["completed"],
        }

        if new_status not in transitions.get(booking.status, []):
            raise ValidationError(
                {"status": "Invalid booking status transition."}
            )

        booking.status = new_status
        booking.save(update_fields=["status"])

        sync_job_status(booking.job)

        notification_details = {
            "accepted": (
                "booking_accepted",
                "Booking Accepted",
                "Your booking request has been accepted."
            ),
            "rejected": (
                "booking_rejected",
                "Booking Rejected",
                "Your booking request has been rejected."
            ),
            "in_progress": (
                "job_update",
                "Work Started",
                "Your booked work is now in progress."
            ),
            "completed": (
                "job_update",
                "Work Completed",
                "Your booked work has been completed."
            ),
            "cancelled": (
                "job_update",
                "Booking Cancelled",
                "The worker has cancelled the booking."
            ),
        }

        if new_status in notification_details:
            notification_type, title, message = notification_details[new_status]

            Notification.objects.create(
                recipient=booking.customer,
                sender=request.user,
                notification_type=notification_type,
                title=title,
                message=message
            )

        return Response(self.get_serializer(booking).data)


class ReviewViewSet(viewsets.ModelViewSet):
    serializer_class = ReviewSerializer
    http_method_names = ["get", "post", "head", "options"]

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [permissions.AllowAny()]

        return [permissions.IsAuthenticated()]

    def get_queryset(self):
        queryset = Review.objects.select_related(
            "customer", "worker", "booking"
        )

        worker_id = self.request.query_params.get("worker")

        if worker_id:
            queryset = queryset.filter(worker_id=worker_id)

        booking_id = self.request.query_params.get("booking")

        if booking_id:
            queryset = queryset.filter(booking_id=booking_id)

        return queryset

    def perform_create(self, serializer):
        if self.request.user.role != "customer":
            raise PermissionDenied(
                "Only customers can submit reviews."
            )

        booking = serializer.validated_data["booking"]

        if booking.customer_id != self.request.user.id:
            raise PermissionDenied(
                "You can review only your own booking."
            )

        if booking.status != "completed":
            raise ValidationError(
                "You can review only completed bookings."
            )

        serializer.save(
            customer=self.request.user,
            worker=booking.worker
        )