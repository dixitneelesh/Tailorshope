from django.contrib import admin
from .models import Design, Measurement, Order, TailorProfile, UserProfile

admin.site.register(UserProfile)
admin.site.register(Design)
admin.site.register(TailorProfile)
admin.site.register(Measurement)
admin.site.register(Order)
