from rest_framework import generics, permissions
from .models import Review
from .serializers import ReviewSerializer


class ReviewCreateView(generics.CreateAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        booking = serializer.validated_data['booking']
        user = self.request.user

        if user not in (booking.guest, booking.property.host):
            raise permissions.ValidationError("شما در این قرارداد دخیل نیستید.")

        reviewee = booking.property.host if user == booking.guest else booking.guest
        serializer.save(reviewer=user, reviewee=reviewee)


class UserReviewsView(generics.ListAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return Review.objects.filter(
            reviewee_id=self.kwargs['user_id']
        ).order_by('-created_at')