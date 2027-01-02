from rest_framework import serializers
from .models import Design, Measurement, Order, TailorProfile


class DesignSerializer(serializers.ModelSerializer):
    class Meta:
        model = Design
        fields = "__all__"


class TailorProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = TailorProfile
        fields = "__all__"


class MeasurementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Measurement
        fields = ["id", "bust", "waist", "hip", "shoulder", "sleeve", "length", "updated_at"]


class OrderSerializer(serializers.ModelSerializer):
    tailor_name = serializers.CharField(source="tailor.name", read_only=True)
    design_title = serializers.CharField(source="design.title", read_only=True)
    category = serializers.CharField(source="design.category", read_only=True)

    class Meta:
        model = Order
        fields = [
            "id",
            "order_code",
            "customer_name",
            "tailor",
            "tailor_name",
            "design",
            "design_title",
            "category",
            "amount",
            "payment_method",
            "payment_status",
            "stage",
            "pickup_date",
            "delivery_date",
            "notification_channel",
            "created_at",
        ]
