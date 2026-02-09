from django.urls import path
from .views import ListingsView, ListingDetailView, SearchView, UserListingsView

urlpatterns = [
    path('', ListingsView.as_view(), name='listings'),
    path('search/', SearchView.as_view(), name='search'),
    path('my-listings/', UserListingsView.as_view(), name='my_listings'),
    path('<int:pk>/', ListingDetailView.as_view(), name='listing_detail'),
]
