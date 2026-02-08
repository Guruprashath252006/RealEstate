from rest_framework import generics, permissions, filters
from .models import Listing
from .serializers import ListingSerializer, ListingDetailSerializer
from datetime import datetime, timezone, timedelta

class ListingsView(generics.ListAPIView):
    queryset = Listing.objects.order_by('-list_date').filter(is_published=True)
    permission_classes = (permissions.AllowAny,)
    serializer_class = ListingSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'description', 'city', 'state', 'zipcode', 'price']

class ListingDetailView(generics.RetrieveAPIView):
    queryset = Listing.objects.filter(is_published=True)
    serializer_class = ListingDetailSerializer
    lookup_field = 'pk'

class SearchView(generics.ListAPIView):
    permission_classes = (permissions.AllowAny,)
    serializer_class = ListingSerializer

    def get_queryset(self):
        queryset = Listing.objects.order_by('-list_date').filter(is_published=True)
        
        keywords = self.request.query_params.get('keywords')
        if keywords:
            queryset = queryset.filter(description__icontains=keywords)
            
        city = self.request.query_params.get('city')
        if city:
            queryset = queryset.filter(city__iexact=city)
            
        state = self.request.query_params.get('state')
        if state:
            queryset = queryset.filter(state__iexact=state)
            
        bedrooms = self.request.query_params.get('bedrooms')
        if bedrooms:
            queryset = queryset.filter(bedrooms__gte=bedrooms)
            
        price = self.request.query_params.get('price')
        if price:
            queryset = queryset.filter(price__lte=price)
            
        return queryset
