from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    ROLE_CHOICES=(
        ('guest','مهمان'),
        ('host','میزبان'),
        ('both','هردو'),   
    )
    role =models.CharField(max_length=10,choices=ROLE_CHOICES,default='guest')
    phone=models.CharField(max_length=11,blank=True)
    is_verified=models.BooleanField(default=False)
    avatar=models.ImageField(upload_to='avatars/',blank=True,null=True)
    average_rating=models.FloatField(default=0.0)
    rating_count=models.IntegerField(default=0)
    
    def __str__(self):
        return self.username