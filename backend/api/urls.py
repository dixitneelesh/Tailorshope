from django.urls import path
from . import views

urlpatterns = [
    path("health/", views.health_check, name="health-check"),
    path("auth/login/", views.auth_login, name="auth-login"),
    path("auth/register/", views.auth_register, name="auth-register"),
    path("designs/", views.design_list, name="design-list"),
    path("tailors/", views.tailor_list, name="tailor-list"),
    path("tailors/<slug:slug>/", views.tailor_detail, name="tailor-detail"),
    path("tailors/<slug:slug>/verify/", views.tailor_verify, name="tailor-verify"),
    path("orders/", views.order_list_create, name="order-list-create"),
    path("orders/<int:pk>/advance/", views.order_advance_stage, name="order-advance"),
    path("measurements/", views.measurement_detail, name="measurement-detail"),
    path("admin/summary/", views.admin_summary, name="admin-summary"),
]
