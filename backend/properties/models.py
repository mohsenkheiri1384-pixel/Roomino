from django.db import models
from accounts.models import User


class Province(models.Model):
    name = models.CharField(max_length=50, unique=True)

    class Meta:
        verbose_name = "استان"
        verbose_name_plural = "استان‌ها"

    def __str__(self):
        return self.name


class City(models.Model):
    province = models.ForeignKey(Province, on_delete=models.CASCADE, related_name='cities')
    name = models.CharField(max_length=50)

    class Meta:
        unique_together = ('province', 'name')
        verbose_name = "شهر"
        verbose_name_plural = "شهرها"

    def __str__(self):
        return f"{self.name} - {self.province.name}"


class Property(models.Model):
    host = models.ForeignKey(User, on_delete=models.CASCADE, related_name='properties')
    title = models.CharField(max_length=200)
    city = models.ForeignKey(City, on_delete=models.SET_NULL, null=True, blank=True)
    description = models.TextField()
    amenities = models.JSONField(default=list)
    price_per_night = models.DecimalField(max_digits=10, decimal_places=0)
    max_guests = models.PositiveIntegerField(default=2)
    contact_phone = models.CharField(max_length=15)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = "آگهی خانه"
        verbose_name_plural = "آگهی‌های خانه"

    def __str__(self):
        return self.title


class PropertyImage(models.Model):
    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='properties/')
    is_cover = models.BooleanField(default=False)

    class Meta:
        verbose_name = "تصویر"
        verbose_name_plural = "تصاویر"

    def __str__(self):
        return f"تصویر {self.property.title}"