from django.db import models
from django.db.models import Avg, Count
from accounts.models import User
from bookings.models import Booking


class Review(models.Model):
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, related_name='reviews')
    reviewer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='given_reviews')
    reviewee = models.ForeignKey(User, on_delete=models.CASCADE, related_name='received_reviews')
    rating = models.PositiveSmallIntegerField()
    comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('booking', 'reviewer')
        verbose_name = "نظر"
        verbose_name_plural = "نظرات"

    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        agg = Review.objects.filter(reviewee=self.reviewee).aggregate(
            avg=Avg('rating'), cnt=Count('id')
        )
        user = self.reviewee
        user.average_rating = round(agg['avg'] or 0, 2)
        user.rating_count = agg['cnt'] or 0
        user.save(update_fields=['average_rating', 'rating_count'])