from rest_framework import serializers
from .models import Review
from datetime import timedelta
from django.utils import timezone


class ReviewSerializer(serializers.ModelSerializer):
    reviewer_username = serializers.CharField(source='reviewer.username', read_only=True)

    class Meta:
        model = Review
        fields = (
            'id', 'booking', 'reviewer', 'reviewer_username',
            'reviewee', 'rating', 'comment', 'created_at'
        )
        read_only_fields = ('reviewer', 'reviewee', 'created_at')

    def validate_rating(self, value):
        if not 1 <= value <= 5:
            raise serializers.ValidationError("امتیاز باید بین ۱ تا ۵ باشد.")
        return value

    def validate_booking(self, booking):
        user = self.context['request'].user
        print("DEBUG BOOKING:", booking.id, "STATUS:", booking.status,
              "GUEST:", booking.guest.username,
              "HOST:", booking.property.host.username,
              "USER:", user.username)

        if user not in (booking.guest, booking.property.host):
            raise serializers.ValidationError("شما در این قرارداد دخیل نیستید.")
        if booking.status != 'completed':
            raise serializers.ValidationError("فقط بعد از پایان قرارداد می‌توانید نظر بدهید.")
        return booking

    def create(self, validated_data):
        reviewer = validated_data.pop('reviewer', None)
        reviewee = validated_data.pop('reviewee', None)
        if reviewer is None:
            reviewer = self.context['request'].user
        if reviewee is None:
            booking = validated_data.get('booking')
            if booking:
                reviewee = booking.property.host if reviewer == booking.guest else booking.guest
        return Review.objects.create(
            reviewer=reviewer,
            reviewee=reviewee,
            **validated_data
        )