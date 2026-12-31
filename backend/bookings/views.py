from rest_framework import generics,permissions
from django.db.models import Q
from .models import Booking
from .serializers import BookingSerializer
from rest_framework.response import Response
from rest_framework import status

class BookingListCreateView(generics.ListCreateAPIView):
    serializer_class=BookingSerializer
    permission_classes=[permissions.IsAuthenticated]
    
    def get_queryset(self):
        user=self.request.user
        return Booking.objects.filter(
            Q(guest=user) | Q(property__host=user)
        ).select_related('property','guest').order_by('-created_at')
        
    def perform_create(self,seriallizer):
        seriallizer.save(guest=self.request.user)
        
class BookingDetailView(generics.RetrieveUpdateAPIView):
    serializer_class=BookingSerializer
    permission_classes=[permissions.IsAuthenticated]
    
    def get_queryset(self):
        user=self.request.user
        return Booking.objects.filter(Q(guest=user) | Q(property__host=user))
    
class BookingStatusUpdateView(generics.UpdateAPIView):
    serializer_class=BookingSerializer
    permission_classes=[permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Booking.objects.filter(property__host=self.request.user)
    
    def update(self, request, *args, **kwargs):
        instance = self.get_object()
        new_status = request.data.get('status')
        if new_status not in ('confirmed', 'rejected', 'completed', 'cancelled'):
            return Response({'detail': 'وضعیت نامعتبر است.'}, status=status.HTTP_400_BAD_REQUEST)
        
        instance.status = new_status
        instance.save(update_fields=['status'])
        return Response({'status': instance.status}, status=status.HTTP_200_OK)