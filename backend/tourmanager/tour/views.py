from rest_framework.generics import CreateAPIView,ListAPIView,RetrieveAPIView
from .models import Enquiry,TourPackage,Banner
from .serializers import EnquirySerializer,PackageSerializer,BannerSerializer

class EnquiryCreateView(CreateAPIView):
    queryset = Enquiry.objects.all()
    serializer_class = EnquirySerializer

class EnquiryListView(ListAPIView):
    queryset = Enquiry.objects.all().order_by('-created_at')
    serializer_class = EnquirySerializer

class PackageListView(ListAPIView):
    queryset = TourPackage.objects.all()
    serializer_class = PackageSerializer

class PackageDetailView(RetrieveAPIView):
    queryset = TourPackage.objects.all()
    serializer_class = PackageSerializer

class BannerListView(ListAPIView):
    queryset = Banner.objects.all().order_by('-created_at')

    def get_serializer_context(self):
        return {'request': self.request}

    serializer_class = BannerSerializer
