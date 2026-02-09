from rest_framework import generics, permissions, filters
from .models import Listing
from .serializers import ListingSerializer, ListingDetailSerializer
from datetime import datetime, timezone, timedelta

class ListingsView(generics.ListCreateAPIView):
    queryset = Listing.objects.order_by('-list_date').filter(is_published=True)
    permission_classes = (permissions.IsAuthenticatedOrReadOnly,)
    serializer_class = ListingSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'description', 'city', 'state', 'zipcode', 'price']

    def perform_create(self, serializer):
        serializer.save(realtor=self.request.user)

class ListingDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Listing.objects.all()
    serializer_class = ListingDetailSerializer
    lookup_field = 'pk'
    permission_classes = (permissions.IsAuthenticatedOrReadOnly,)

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
            
        if price:
            queryset = queryset.filter(price__lte=price)
            
        return queryset

class UserListingsView(generics.ListAPIView):
    serializer_class = ListingSerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_queryset(self):
        return Listing.objects.filter(realtor=self.request.user).order_by('-list_date')
