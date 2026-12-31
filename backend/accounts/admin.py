from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    fieldsets=UserAdmin.fieldsets+(
        ('اطلاعات اضافه',{'fields':('role','phone','is_verified','avatar','average_rating','rating_count')}),
    )
    list_display=('username','role','phone','is_verified','average_rating')
    list_filter=('role','is_verified')
    
