from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.db.models import Sum
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Design, Measurement, Order, TailorProfile, UserProfile
from .serializers import (
    DesignSerializer,
    MeasurementSerializer,
    OrderSerializer,
    TailorProfileSerializer,
)

STAGE_SEQUENCE = [
    "Pickup Scheduled",
    "Measurement Taken",
    "Stitching in Progress",
    "Quality Check",
    "Out for Delivery",
    "Delivered",
]


@api_view(["GET"])
def health_check(request):
    return Response({"status": "ok", "service": "Tailorshope Django API"})


@api_view(["POST"])
def auth_login(request):
    username_or_email = (request.data.get("email") or "").strip()
    password = request.data.get("password") or ""
    role = request.data.get("role", "customer")

    if not username_or_email or not password:
        return Response(
            {"detail": "Email and password are required."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    user = authenticate(username=username_or_email, password=password)
    if user is None:
        matched = User.objects.filter(email=username_or_email).first()
        if matched:
            user = authenticate(username=matched.username, password=password)

    if user is None:
        return Response(
            {"detail": "Invalid credentials."},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    token, _ = Token.objects.get_or_create(user=user)
    profile = getattr(user, "profile", None)
    return Response(
        {
            "token": token.key,
            "username": user.username,
            "email": user.email,
            "role": profile.role if profile else role,
        }
    )


@api_view(["POST"])
def auth_register(request):
    email = (request.data.get("email") or "").strip()
    password = request.data.get("password") or ""
    role = request.data.get("role", "customer")
    phone = request.data.get("phone", "")

    if not email or not password:
        return Response(
            {"detail": "Email and password are required."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    if User.objects.filter(username=email).exists():
        return Response(
            {"detail": "Account already exists."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    user = User.objects.create_user(username=email, email=email, password=password)
    UserProfile.objects.create(user=user, role=role, phone=phone)
    token, _ = Token.objects.get_or_create(user=user)
    return Response(
        {"token": token.key, "username": user.username, "role": role},
        status=status.HTTP_201_CREATED,
    )


@api_view(["GET"])
def design_list(request):
    qs = Design.objects.all()
    category = request.query_params.get("category")
    search = request.query_params.get("search")
    if category and category != "All":
        qs = qs.filter(category=category)
    if search:
        qs = qs.filter(title__icontains=search)
    return Response(DesignSerializer(qs, many=True).data)


@api_view(["GET"])
def tailor_list(request):
    qs = TailorProfile.objects.all()
    specialty = request.query_params.get("specialty")
    available = request.query_params.get("available")
    search = request.query_params.get("search")
    if available == "true":
        qs = qs.filter(available=True)
    if search:
        qs = qs.filter(name__icontains=search) | qs.filter(city__icontains=search)
    data = TailorProfileSerializer(qs, many=True).data
    if specialty and specialty != "All":
        data = [t for t in data if specialty in t.get("specialties", [])]
    return Response(data)


@api_view(["GET"])
def tailor_detail(request, slug):
    tailor = TailorProfile.objects.filter(slug=slug).first()
    if not tailor:
        return Response({"detail": "Tailor not found."}, status=status.HTTP_404_NOT_FOUND)
    return Response(TailorProfileSerializer(tailor).data)


@api_view(["PATCH"])
def tailor_verify(request, slug):
    tailor = TailorProfile.objects.filter(slug=slug).first()
    if not tailor:
        return Response({"detail": "Tailor not found."}, status=status.HTTP_404_NOT_FOUND)
    tailor.verified = bool(request.data.get("verified", True))
    tailor.save()
    return Response(TailorProfileSerializer(tailor).data)


@api_view(["GET", "POST"])
def order_list_create(request):
    if request.method == "GET":
        orders = Order.objects.select_related("tailor", "design").all()
        return Response(OrderSerializer(orders, many=True).data)

    tailor_id = request.data.get("tailor")
    design_id = request.data.get("design")
    tailor = TailorProfile.objects.filter(id=tailor_id).first()
    design = Design.objects.filter(id=design_id).first()

    if not tailor or not design:
        return Response(
            {"detail": "Valid tailor and design IDs are required."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    next_num = 1043 + Order.objects.count()
    order = Order.objects.create(
        order_code=f"ORD-{next_num}",
        customer=request.user if request.user.is_authenticated else None,
        customer_name=request.data.get("customer_name", "Customer"),
        tailor=tailor,
        design=design,
        amount=design.base_price,
        payment_method=request.data.get("payment_method", "UPI"),
        payment_status="Paid",
        stage="Pickup Scheduled",
        pickup_date=request.data.get("pickup_date", "2027-01-05"),
        delivery_date=f"Within {design.turnaround_days} days",
        notification_channel=request.data.get("notification_channel", "WhatsApp"),
    )
    return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


@api_view(["PATCH"])
def order_advance_stage(request, pk):
    order = Order.objects.filter(id=pk).first()
    if not order:
        return Response({"detail": "Order not found."}, status=status.HTTP_404_NOT_FOUND)
    idx = STAGE_SEQUENCE.index(order.stage) if order.stage in STAGE_SEQUENCE else 0
    order.stage = STAGE_SEQUENCE[min(idx + 1, len(STAGE_SEQUENCE) - 1)]
    order.save()
    return Response(OrderSerializer(order).data)


@api_view(["GET", "PUT"])
def measurement_detail(request):
    user = request.user if request.user.is_authenticated else User.objects.first()
    if not user:
        return Response({"detail": "No user found."}, status=status.HTTP_404_NOT_FOUND)
    measurement, _ = Measurement.objects.get_or_create(customer=user)
    if request.method == "PUT":
        serializer = MeasurementSerializer(measurement, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)
    return Response(MeasurementSerializer(measurement).data)


@api_view(["GET"])
def admin_summary(request):
    revenue = Order.objects.aggregate(total=Sum("amount"))["total"] or 0
    return Response(
        {
            "total_revenue": revenue,
            "total_orders": Order.objects.count(),
            "verified_tailors": TailorProfile.objects.filter(verified=True).count(),
            "pending_tailors": TailorProfile.objects.filter(verified=False).count(),
        }
    )
