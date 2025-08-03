from django.urls import path
from .views import EnquiryCreateView, PackageListView, PackageDetailView,BannerListView,EnquiryListView

urlpatterns = [
    path('enquiries/', EnquiryCreateView.as_view(), name='enquiry'),
    path('enquiry/list/',EnquiryListView.as_view(),name='enquiry_list'),
    path('packages/', PackageListView.as_view(), name='package_list'),
    path('packages/<int:pk>/', PackageDetailView.as_view(), name='package_detail'),
    path('banners/',BannerListView.as_view(),name='banner'),        
]