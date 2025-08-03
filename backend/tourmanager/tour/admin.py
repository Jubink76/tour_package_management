from django.contrib import admin
from . models import Country,City,PackageSchedule,TourPackage,Enquiry,Banner
# Register your models here.
admin.site.register(Country)
admin.site.register(City)
admin.site.register(PackageSchedule)
admin.site.register(TourPackage)
admin.site.register(Enquiry)
admin.site.register(Banner)