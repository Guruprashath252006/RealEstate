from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from listings.models import Listing
from realtors.models import Realtor
from django.utils import timezone
from datetime import datetime

User = get_user_model()

from django.core.files import File
from pathlib import Path

class Command(BaseCommand):
    help = 'Seeds the database with initial data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding data...')
        
        # Define image paths
        # We downloaded to backend/media/seed/
        media_seed_dir = Path('media/seed')

        # Create Admin User
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'admin@example.com', 'password123')
            self.stdout.write('Created superuser: admin')

        # Create Realtors
        self.stdout.write('Creating realtors...')
        Realtor.objects.all().delete()
        
        realtor_jenny = Realtor.objects.create(
            name='Jenny Wilson',
            phone='(555) 555-5555',
            email='jenny@luxeestate.com',
            description='Jenny is a top-performing agent with over 10 years of experience in the luxury market.',
            is_mvp=True,
            hire_date=datetime.now()
        )
        
        realtor_mark = Realtor.objects.create(
            name='Mark Hudson',
            phone='(444) 444-4444',
            email='mark@luxeestate.com',
            description='Mark specializes in modern architectural homes and investment properties.',
            is_mvp=False,
            hire_date=datetime.now()
        )

        # Create Listings
        self.stdout.write('Clearing existing listings...')
        Listing.objects.all().delete()
        
        # Helper to get file content
        def get_image_file(filename):
            path = media_seed_dir / filename
            if path.exists():
                return File(open(path, 'rb'))
            return None

        listings_data = [
            {
                'realtor': realtor_jenny,
                'title': 'Luxury Apartment in Bandra',
                'address': '45 Hill Road',
                'city': 'Mumbai',
                'state': 'Maharashtra',
                'zipcode': '400050',
                'description': 'Stunning sea-facing apartment with modern amenities.',
                'price': 45000000,
                'bedrooms': 3,
                'bathrooms': 3.0,
                'garage': 1,
                'sqft': 1800,
                'lot_size': 0.0,
                'is_published': True,
                'list_date': timezone.now(),
                'photo_main': 'home1.jpg'
            },
            {
                'realtor': realtor_mark,
                'title': 'Spacious Villa in Whitefield',
                'address': '88 ITPL Main Rd',
                'city': 'Bangalore',
                'state': 'Karnataka',
                'zipcode': '560066',
                'description': 'Gated community villa with private garden and clubhouse access.',
                'price': 32000000,
                'bedrooms': 4,
                'bathrooms': 4.0,
                'garage': 2,
                'sqft': 3200,
                'lot_size': 0.1,
                'is_published': True,
                'list_date': timezone.now(),
                'photo_main': 'home2.jpg'
            },
             {
                'realtor': realtor_jenny,
                'title': 'Modern Flat in South Delhi',
                'address': 'B-Block, Greater Kailash',
                'city': 'New Delhi',
                'state': 'Delhi',
                'zipcode': '110048',
                'description': 'Newly renovated flat near metro station and markets.',
                'price': 28000000,
                'bedrooms': 3,
                'bathrooms': 3.0,
                'garage': 1,
                'sqft': 1500,
                'lot_size': 0.0,
                'is_published': True,
                'list_date': timezone.now(),
                'photo_main': 'home3.jpg'
            },
             {
                'realtor': realtor_mark,
                'title': 'Premium Condo in Pune',
                'address': 'Koregaon Park',
                'city': 'Pune',
                'state': 'Maharashtra',
                'zipcode': '411001',
                'description': 'Exclusive condo with panoramic views.',
                'price': 15000000,
                'bedrooms': 2,
                'bathrooms': 2.0,
                'garage': 1,
                'sqft': 1200,
                'lot_size': 0.0,
                'is_published': True,
                'list_date': timezone.now(),
                'photo_main': 'home4.jpg'
            },
        ]

        for item in listings_data:
            img_filename = item.pop('photo_main')
            listing = Listing(**item)
            img_file = get_image_file(img_filename)
            if img_file:
                listing.photo_main.save(img_filename, img_file, save=True)
            else:
                listing.save()
        
        self.stdout.write(f'Created {len(listings_data)} listings')

        self.stdout.write('Data seeding complete.')
