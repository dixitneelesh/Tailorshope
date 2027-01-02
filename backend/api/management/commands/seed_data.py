from django.contrib.auth.models import User
from django.core.management.base import BaseCommand
from api.models import Design, Measurement, Order, TailorProfile, UserProfile


class Command(BaseCommand):
    help = "Seed initial Tailorshope designs, tailors, users, and sample orders."

    def handle(self, *args, **options):
        customer_user, _ = User.objects.get_or_create(
            username="ananya@tailorshope.in",
            defaults={"email": "ananya@tailorshope.in"},
        )
        customer_user.set_password("tailor123")
        customer_user.save()
        UserProfile.objects.get_or_create(
            user=customer_user, defaults={"role": "customer", "phone": "9876543210"}
        )
        Measurement.objects.get_or_create(customer=customer_user)

        designs_data = [
            ("d-blouse-1", "Royal Boat-Neck Zari Blouse", "Blouse", "Designer Festive", 850, 4, "Tailored boat-neck silhouette with princess cut, back keyhole, and custom piping.", "blouse"),
            ("d-kurti-1", "A-Line Chikankari Everyday Kurti", "Kurti", "Daily Comfort", 550, 3, "Breathable A-line cut with mandarin collar, side pockets, and neat French seams.", "kurti"),
            ("d-suit-1", "Patiala Suit & Dupatta Finishing", "Suit & Salwar", "Traditional Ethnic", 1200, 5, "Crisp pleated Patiala salwar paired with fitted kameez and picot-finished dupatta.", "suit"),
            ("d-lehenga-1", "Bridal Velvet Can-Can Lehenga", "Lehenga", "Bridal Couture", 3200, 10, "Heavy bridal lehenga stitching with double can-can layers, latkan, and fitted choli.", "lehenga"),
        ]
        designs = {}
        for slug, title, cat, tag, price, days, desc, grad in designs_data:
            obj, _ = Design.objects.get_or_create(
                slug=slug,
                defaults={
                    "title": title,
                    "category": cat,
                    "style_tag": tag,
                    "base_price": price,
                    "turnaround_days": days,
                    "description": desc,
                    "gradient_class": grad,
                },
            )
            designs[slug] = obj

        tailors_data = [
            ("sunita-sharma", "Sunita Sharma", "Jaipur", 9, 4.9, 142, 380, 550, True, True, ["Blouse", "Lehenga"], "Specialist in bridal blouses and heavy can-can lehengas."),
            ("rukhsar-begum", "Rukhsar Begum", "Lucknow", 12, 4.8, 198, 520, 500, True, True, ["Kurti", "Suit & Salwar"], "Master artisan specializing in Chikankari kurtis and Patiala suits."),
            ("meenakshi-devi", "Meenakshi Devi", "Varanasi", 8, 4.7, 45, 110, 600, True, False, ["Blouse", "Lehenga"], "Banarasi blouse and bridal lehenga specialist."),
        ]
        tailors = {}
        for slug, name, city, exp, rating, revs, orders_cnt, price, avail, ver, specs, bio in tailors_data:
            obj, _ = TailorProfile.objects.get_or_create(
                slug=slug,
                defaults={
                    "name": name,
                    "city": city,
                    "experience_years": exp,
                    "rating": rating,
                    "review_count": revs,
                    "completed_orders": orders_cnt,
                    "starting_price": price,
                    "available": avail,
                    "verified": ver,
                    "specialties": specs,
                    "bio": bio,
                },
            )
            tailors[slug] = obj

        Order.objects.get_or_create(
            order_code="ORD-1042",
            defaults={
                "customer": customer_user,
                "customer_name": "Ananya Rao",
                "tailor": tailors["sunita-sharma"],
                "design": designs["d-blouse-1"],
                "amount": 850,
                "payment_method": "UPI",
                "payment_status": "Paid",
                "stage": "Stitching in Progress",
                "pickup_date": "02 Jan 2027",
                "delivery_date": "06 Jan 2027",
                "notification_channel": "WhatsApp",
            },
        )

        self.stdout.write(self.style.SUCCESS("Seeded Tailorshope SQL database successfully."))
