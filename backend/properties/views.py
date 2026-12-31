from rest_framework import generics, permissions, filters
from .models import Province, City, Property
from .serializers import (
    ProvinceSerializer,
    CitySerializer,
    PropertySerializer,
    PropertyCreateSerializer,
)


class ProvinceListView(generics.ListAPIView):
    queryset = Province.objects.all()
    serializer_class = ProvinceSerializer
    permission_classes = [permissions.AllowAny]


class CityListView(generics.ListAPIView):
    serializer_class = CitySerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        qs = City.objects.all()
        province_id = self.request.query_params.get('province')
        if province_id:
            qs = qs.filter(province_id=province_id)
        return qs


class PropertyListView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'description']
    ordering_fields = ['price_per_night', 'created_at']

    def get_serializer_class(self):
        return PropertyCreateSerializer if self.request.method == 'POST' else PropertySerializer

    def get_queryset(self):
        qs = Property.objects.filter(is_active=True).select_related('host', 'city__province').prefetch_related('images')

        p = self.request.query_params
        if p.get('province'):
            qs = qs.filter(city__province__name=p['province'])
        if p.get('city'):
            qs = qs.filter(city__name=p['city'])
        if p.get('min_price'):
            qs = qs.filter(price_per_night__gte=p['min_price'])
        if p.get('max_price'):
            qs = qs.filter(price_per_night__lte=p['max_price'])
        return qs


class PropertyDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Property.objects.all()
    serializer_class = PropertySerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_update(self, serializer):
        if serializer.instance.host != self.request.user:
            raise permissions.PermissionDenied("شما صاحب این آگهی نیستید.")
        serializer.save()

    def perform_destroy(self, instance):
        if instance.host != self.request.user:
            raise permissions.PermissionDenied("شما صاحب این آگهی نیستید.")
        instance.delete()