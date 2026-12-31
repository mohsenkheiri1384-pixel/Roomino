from django.contrib import admin
from .models import Province,City,Property,PropertyImage

@admin.register(Province)
class ProvinceAdmin(admin.ModelAdmin):
    list_display=('id','name')
    
@admin.register(City)
class CityAdmin(admin.ModelAdmin):
    list_display=('id','name','province')
    list_filter=('province',)
    
class PropertyImageInline(admin.TabularInline):
    model=PropertyImage
    extra=2 #حداقل 2 جای خالی برای آپلود
    
@admin.register(Property)
class PropertyAdmin(admin.ModelAdmin):
    list_display=('id','title','host','price_per_night','is_active')
    list_filter=('is_active',)
    search_fields=('title','description','city')
    inlines=[PropertyImageInline]