from django.urls import path
from .views import (
    ProvinceListView,
    CityListView,
    PropertyListView,
    PropertyDetailView,
)

urlpatterns = [
    path('provinces/', ProvinceListView.as_view()),
    path('cities/', CityListView.as_view()),
    path('', PropertyListView.as_view()),
    path('<int:pk>/', PropertyDetailView.as_view()),
]