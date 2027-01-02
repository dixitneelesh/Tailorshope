from django.contrib.auth.models import User
from django.db import models


class UserProfile(models.Model):
    ROLE_CHOICES = [
        ("customer", "Customer"),
        ("tailor", "Women Tailor"),
        ("admin", "Admin"),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="profile")
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default="customer")
    phone = models.CharField(max_length=20, blank=True)

    def __str__(self) -> str:
        return f"{self.user.username} ({self.role})"


class Design(models.Model):
    CATEGORY_CHOICES = [
        ("Blouse", "Blouse"),
        ("Kurti", "Kurti"),
        ("Suit & Salwar", "Suit & Salwar"),
        ("Lehenga", "Lehenga"),
    ]

    slug = models.SlugField(unique=True)
    title = models.CharField(max_length=150)
    category = models.CharField(max_length=40, choices=CATEGORY_CHOICES)
    style_tag = models.CharField(max_length=80)
    base_price = models.PositiveIntegerField()
    turnaround_days = models.PositiveIntegerField(default=4)
    description = models.TextField()
    gradient_class = models.CharField(max_length=30, default="blouse")

    def __str__(self) -> str:
        return f"{self.title} (₹{self.base_price})"


class TailorProfile(models.Model):
    slug = models.SlugField(unique=True)
    user = models.OneToOneField(
        User, on_delete=models.SET_NULL, null=True, blank=True, related_name="tailor_profile"
    )
    name = models.CharField(max_length=120)
    city = models.CharField(max_length=80)
    experience_years = models.PositiveIntegerField(default=1)
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=4.8)
    review_count = models.PositiveIntegerField(default=0)
    completed_orders = models.PositiveIntegerField(default=0)
    starting_price = models.PositiveIntegerField(default=500)
    available = models.BooleanField(default=True)
    verified = models.BooleanField(default=False)
    specialties = models.JSONField(default=list)
    bio = models.TextField(blank=True)

    def __str__(self) -> str:
        return f"{self.name} - {self.city}"


class Measurement(models.Model):
    customer = models.OneToOneField(
        User, on_delete=models.CASCADE, related_name="measurements"
    )
    bust = models.CharField(max_length=20, default="34")
    waist = models.CharField(max_length=20, default="28")
    hip = models.CharField(max_length=20, default="38")
    shoulder = models.CharField(max_length=20, default="14.5")
    sleeve = models.CharField(max_length=20, default="15")
    length = models.CharField(max_length=20, default="42")
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self) -> str:
        return f"Measurements for {self.customer.username}"


class Order(models.Model):
    STAGE_CHOICES = [
        ("Pickup Scheduled", "Pickup Scheduled"),
        ("Measurement Taken", "Measurement Taken"),
        ("Stitching in Progress", "Stitching in Progress"),
        ("Quality Check", "Quality Check"),
        ("Out for Delivery", "Out for Delivery"),
        ("Delivered", "Delivered"),
    ]
    PAYMENT_METHOD_CHOICES = [("Razorpay", "Razorpay"), ("UPI", "UPI")]
    PAYMENT_STATUS_CHOICES = [("Paid", "Paid"), ("Pending", "Pending")]
    CHANNEL_CHOICES = [("WhatsApp", "WhatsApp"), ("SMS", "SMS")]

    order_code = models.CharField(max_length=20, unique=True)
    customer = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True, related_name="orders"
    )
    customer_name = models.CharField(max_length=120)
    tailor = models.ForeignKey(
        TailorProfile, on_delete=models.CASCADE, related_name="orders"
    )
    design = models.ForeignKey(
        Design, on_delete=models.CASCADE, related_name="orders"
    )
    amount = models.PositiveIntegerField()
    payment_method = models.CharField(
        max_length=20, choices=PAYMENT_METHOD_CHOICES, default="UPI"
    )
    payment_status = models.CharField(
        max_length=20, choices=PAYMENT_STATUS_CHOICES, default="Paid"
    )
    stage = models.CharField(
        max_length=40, choices=STAGE_CHOICES, default="Pickup Scheduled"
    )
    pickup_date = models.CharField(max_length=40)
    delivery_date = models.CharField(max_length=40)
    notification_channel = models.CharField(
        max_length=20, choices=CHANNEL_CHOICES, default="WhatsApp"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.order_code} - {self.customer_name}"
