from rest_framework import serializers
from .models import Booking


class BookingSerializer(serializers.ModelSerializer):
    property_title = serializers.CharField(source='property.title', read_only=True)
    guest_username = serializers.CharField(source='guest.username', read_only=True)
    has_review=serializers.SerializerMethodField()
    
    class Meta:
        model = Booking
        fields = ('id', 'property', 'property_title', 'guest', 'guest_username',
                  'start_date', 'end_date', 'nights', 'total_price', 'service_fee',
                  'status', 'created_at','has_review')
        read_only_fields = ('guest', 'nights', 'total_price', 'service_fee', )
    
    def get_has_review(self,obj):
        user= self.context['request'].user
        if not user.is_authenticated:
            return False
        return obj.reviews.filter(reviewer=user).exists()
    
    def validate(self, attrs):
        user = self.context['request'].user
        if not user.is_verified:
            raise serializers.ValidationError("برای درخواست اجاره باید احراز هویت شوید.")
        if attrs['end_date'] <= attrs['start_date']:
            raise serializers.ValidationError("تاریخ پایان باید بعد از شروع باشد.")
        if attrs['property'].host == user:
            raise serializers.ValidationError("نمی‌توانید خانه خودتان را اجاره کنید.")
        return attrs