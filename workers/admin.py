from django.contrib import admin
from .models import (
    Category,
    BusinessProfile,
    CustomerProfile,
    WorkerProfile,
    WorkerPortfolio
)

admin.site.register(Category)
admin.site.register(BusinessProfile)
admin.site.register(CustomerProfile)
admin.site.register(WorkerProfile)
admin.site.register(WorkerPortfolio)