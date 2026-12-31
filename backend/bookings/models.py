from django.db import models
from accounts.models import User
from properties.models import Property

class Booking(models.Model):
    STATUS=(
        ('pending','در انتظار تایید'),
        ('confirmed','تایید شده'),
        ('rejected','رد شده'),
        ('completed','پایان یافته'),
        ('cancelled','لغو شده'),
    )
    property=models.ForeignKey(Property,on_delete=models.CASCADE,related_name='bookings')
    guest = models.ForeignKey(User,on_delete=models.CASCADE,related_name='bookings')
    start_date=models.DateField()
    end_date=models.DateField()
    nights=models.PositiveIntegerField(default=0)
    total_price=models.DecimalField(max_digits=12,decimal_places=0,default=0)
    service_fee=models.DecimalField(max_digits=10,decimal_places=0,default=0)
    status=models.CharField(max_length=15,choices=STATUS,default='pending')
    created_at=models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering=['-created_at']
        verbose_name='رزرو'
        verbose_name_plural='رزرو ها'
        
    def save(self,*args,**kwargs):
        delta=(self.end_date - self.start_date).days
        self.nights=max(delta,0)
        self.total_price=self.nights*self.property.price_per_night
        self.service_fee=round(int(self.total_price)*5/100)
        super().save(*args,**kwargs)
    
    def __str__(self):
        return f"{self.guest.username} -> {self.property.title}"
    