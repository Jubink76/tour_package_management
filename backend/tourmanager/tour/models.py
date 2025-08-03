from django.db import models

# Create your models here.
class Country(models.Model):
    country_name = models.CharField(max_length=100)

    class Meta:
        verbose_name = 'Country'
        verbose_name_plural = 'Countries'
        ordering = ['country_name']
    
    def __str__(self):
        return self.country_name

class City(models.Model):
    city_name = models.CharField(max_length=100)
    country = models.ForeignKey(Country,on_delete=models.CASCADE)

    class Meta:
        verbose_name = 'City'
        verbose_name_plural = 'Cities'
        ordering = ['city_name']

    def __str__(self):
        return self.city_name
    
class TourPackage(models.Model):
    title = models.CharField(max_length=100)
    source_country = models.ForeignKey(Country,related_name='source_country',on_delete=models.CASCADE)
    source_city = models.ForeignKey(City,related_name='source_city',on_delete=models.CASCADE)
    destination_country = models.ForeignKey(Country,related_name='destination_country',on_delete=models.CASCADE)
    destination_city = models.ForeignKey(City,related_name='destination_city',on_delete=models.CASCADE)
    description = models.TextField()
    terms = models.TextField()
    photo = models.ImageField(upload_to='package_photos/')

    class Meta:
        verbose_name = 'Tour package'
        verbose_name_plural = 'Tour packages'
        ordering = ['source_country']
    
    def __str__(self):
        return self.title
    
class PackageSchedule(models.Model):
    title = models.CharField(max_length=100)
    tour_package = models.ForeignKey(TourPackage,on_delete=models.CASCADE,related_name='schedules')
    from_date = models.DateField()
    to_date = models.DateField()
    amount = models.DecimalField(max_digits=10,decimal_places=2)
    description = models.TextField()
    photo = models.ImageField(upload_to='schedule_wise_photos/')

    class Meta:
        verbose_name = 'Package schedule'
        verbose_name_plural = 'Package schedules'
        ordering = ['from_date']

    def __str__(self):
        return f"{self.title} ({self.from_date}- {self.to_date})"
    

class Enquiry(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=15)
    message = models.TextField()
    package = models.ForeignKey(TourPackage,on_delete=models.CASCADE, null=True, blank=True)
    schedule = models.ForeignKey(PackageSchedule,on_delete=models.SET_NULL,null=True,blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'Enquiry'
        verbose_name_plural ='Enquiries'
        ordering = ['-created_at']
    
    def __str__(self):
        if self.schedule:
            return f"{self.name}-{self.schedule.title}"
        return f"{self.name}-General Enquiry"

class Banner(models.Model):
    image = models.ImageField(upload_to='banners/')
    title = models.CharField(max_length=100,blank=True)
    created_at = models.DateTimeField(auto_now_add = True)

    def __str__(self):
        return self.title or f"Banner {self.id}"
