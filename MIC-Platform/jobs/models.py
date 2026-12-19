from django.conf import settings
from django.db import models
from workers.models import Category, WorkerProfile

class Job(models.Model):
    STATUS = [("open","Open"),("assigned","Assigned"),("completed","Completed"),("cancelled","Cancelled")]
    customer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="posted_jobs")
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True)
    title = models.CharField(max_length=160)
    description = models.TextField()
    address = models.TextField()
    city = models.CharField(max_length=100)
    pincode = models.CharField(max_length=10, blank=True)
    preferred_date = models.DateField(null=True, blank=True)
    budget_min = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    budget_max = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    status = models.CharField(max_length=20, choices=STATUS, default="open")
    created_at = models.DateTimeField(auto_now_add=True)
    def __str__(self): return self.title

class Booking(models.Model):
    STATUS = [("requested","Requested"),("accepted","Accepted"),("rejected","Rejected"),
              ("in_progress","In Progress"),("completed","Completed"),("cancelled","Cancelled")]
    job = models.ForeignKey(Job, on_delete=models.CASCADE, related_name="bookings")
    worker = models.ForeignKey(WorkerProfile, on_delete=models.CASCADE, related_name="bookings")
    customer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="bookings")
    message = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS, default="requested")
    created_at = models.DateTimeField(auto_now_add=True)
    class Meta: unique_together = ("job", "worker")

class Review(models.Model):
    booking = models.OneToOneField(Booking, on_delete=models.CASCADE, related_name="review")
    customer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    worker = models.ForeignKey(WorkerProfile, on_delete=models.CASCADE, related_name="reviews")
    rating = models.PositiveSmallIntegerField()
    comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    def __str__(self): return f"{self.rating}/5"
