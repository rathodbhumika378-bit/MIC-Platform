from rest_framework import viewsets, permissions
from rest_framework.exceptions import PermissionDenied, ValidationError
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Job, Booking, Review
from .serializers import JobSerializer, BookingSerializer, ReviewSerializer
from workers.models import WorkerProfile

class JobViewSet(viewsets.ModelViewSet):
    serializer_class = JobSerializer
    def get_queryset(self):
        qs = Job.objects.select_related("customer", "category")
        if self.request.user.is_staff: return qs
        if self.request.user.is_authenticated:
            return qs.filter(customer=self.request.user) | qs.filter(status="open")
        return qs.filter(status="open")
    def get_permissions(self):
        if self.action in ["list", "retrieve"]: return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]
    def perform_create(self, serializer):
        if self.request.user.role != "customer":
            raise PermissionDenied("Only customers can post jobs.")
        serializer.save(customer=self.request.user)

class BookingViewSet(viewsets.ModelViewSet):
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self):
        user = self.request.user
        if user.role == "worker":
            return Booking.objects.filter(worker__user=user).select_related("job","customer","worker")
        return Booking.objects.filter(customer=user).select_related("job","customer","worker")
    def perform_create(self, serializer):
        if self.request.user.role != "customer":
            raise PermissionDenied("Only customers can request a booking.")
        job = serializer.validated_data["job"]
        worker = serializer.validated_data["worker"]
        if job.customer_id != self.request.user.id:
            raise PermissionDenied("You can only book a worker for your own job.")
        serializer.save(customer=self.request.user)
    def update(self, request, *args, **kwargs):
        booking = self.get_object()
        if request.user.role != "worker" or booking.worker.user_id != request.user.id:
            raise PermissionDenied("Only the assigned worker can update this booking.")
        new_status = request.data.get("status")
        allowed = ["accepted", "rejected", "in_progress", "completed"]
        if new_status not in allowed: raise ValidationError({"status":"Invalid status."})
        booking.status = new_status
        booking.save(update_fields=["status"])
        return Response(self.get_serializer(booking).data)
    partial_update = update

class ReviewViewSet(viewsets.ModelViewSet):
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticated]
    http_method_names = ["get", "post", "head", "options"]
    def get_queryset(self): return Review.objects.filter(worker__user=self.request.user)
    def perform_create(self, serializer):
        booking = serializer.validated_data["booking"]
        if booking.customer_id != self.request.user.id or booking.status != "completed":
            raise PermissionDenied("Only a customer can review their completed booking.")
        serializer.save(customer=self.request.user, worker=booking.worker)
