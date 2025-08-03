from rest_framework import serializers
from . models import Enquiry,PackageSchedule,TourPackage, Banner

class EnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Enquiry
        fields = "__all__"

        
class ScheduleSerializer(serializers.ModelSerializer):
    class Meta:
        model = PackageSchedule
        exclude = ['tour_package']

class PackageSerializer(serializers.ModelSerializer):
    source_country_name = serializers.CharField(source='source_country.country_name', read_only=True)
    source_city_name = serializers.CharField(source='source_city.city_name', read_only=True)
    destination_country_name = serializers.CharField(source='destination_country.country_name', read_only=True)
    destination_city_name = serializers.CharField(source='destination_city.city_name', read_only=True)
    
    schedules = ScheduleSerializer(many=True, read_only=True)

    class Meta:
        model = TourPackage
        fields = [
            'id', 'title', 'description', 'terms', 'photo',
            'source_country', 'source_country_name',
            'source_city', 'source_city_name',
            'destination_country', 'destination_country_name',
            'destination_city', 'destination_city_name',
            'schedules' 
        ]

class BannerSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = Banner
        fields = ['id', 'title', 'image', 'created_at']

    def get_image(self, obj):
        request = self.context.get('request')
        if obj.image and hasattr(obj.image, 'url'):
            return request.build_absolute_uri(obj.image.url)
        return None