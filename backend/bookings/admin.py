from django.contrib import admin
from .models import Booking

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display=('id','property','guest','start_date','end_date','total_price','service_fee','status')
    list_filter=('status',)