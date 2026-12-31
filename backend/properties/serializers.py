from rest_framework import serializers
from .models import Province, City, Property, PropertyImage


class ProvinceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Province
        fields = ('id', 'name')


class CitySerializer(serializers.ModelSerializer):
    class Meta:
        model = City
        fields = ('id', 'name', 'province')


class PropertyImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = PropertyImage
        fields = ('id', 'image', 'is_cover')


class PropertySerializer(serializers.ModelSerializer):
    images = PropertyImageSerializer(many=True, read_only=True)
    host_username = serializers.CharField(source='host.username', read_only=True)
    host_rating = serializers.FloatField(source='host.average_rating', read_only=True)
    city_name = serializers.SerializerMethodField()
    province_name = serializers.SerializerMethodField()

    class Meta:
        model = Property
        fields = '__all__'
        read_only_fields = ('host', 'created_at')

    def get_city_name(self, obj):
        return obj.city.name if obj.city else ''

    def get_province_name(self, obj):
        return obj.city.province.name if obj.city else ''


class PropertyCreateSerializer(serializers.ModelSerializer):
    uploaded_images = serializers.ListField(
        child=serializers.ImageField(),
        write_only=True,
        min_length=2,
        max_length=10,
    )

    class Meta:
        model = Property
        fields = (
            'title', 'city', 'description', 'amenities',
            'price_per_night', 'max_guests', 'contact_phone', 'uploaded_images'
        )

    def create(self, validated_data):
        images = validated_data.pop('uploaded_images')
        user = self.context['request'].user

        if user.role not in ('host', 'both'):
            raise serializers.ValidationError("فقط میزبان می‌تواند آگهی ثبت کند.")
        if not user.is_verified:
            raise serializers.ValidationError("حساب شما هنوز احراز هویت نشده است.")

        prop = Property.objects.create(host=user, **validated_data)
        for i, img in enumerate(images):
            PropertyImage.objects.create(property=prop, image=img, is_cover=(i == 0))
        return prop