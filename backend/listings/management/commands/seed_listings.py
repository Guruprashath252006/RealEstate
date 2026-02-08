from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from listings.models import Listing
from django.utils import timezone

User = get_user_model()

class Command(BaseCommand):
    help = 'Seeds the database with initial data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding data...')

        # Create Users
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'admin@example.com', 'password123')
            self.stdout.write('Created superuser: admin')

        if not User.objects.filter(username='agent').exists():
            agent = User.objects.create_user('agent', 'agent@example.com', 'password123')
            agent.is_agent = True
            agent.save()
            self.stdout.write('Created agent: agent')
        else:
            agent = User.objects.get(username='agent')

        # Create Listings
        if not Listing.objects.exists():
            listings = [
                Listing(
                    realtor=agent,
                    title='Modern Apartment in Downtown',
                    address='123 Main St',
                    city='New York',
                    state='NY',
                    zipcode='10001',
                    description='Beautiful modern apartment with city views.',
                    price=1500000,
                    bedrooms=2,
                    bathrooms=2.0,
                    garage=1,
                    sqft=1200,
                    lot_size=0.0,
                    is_published=True,
                    list_date=timezone.now()
                ),
                Listing(
                    realtor=agent,
                    title='Cozy House in Suburbs',
                    address='456 Maple Ave',
                    city='Los Angeles',
                    state='CA',
                    zipcode='90001',
                    description='Perfect family home with a large backyard.',
                    price=850000,
                    bedrooms=3,
                    bathrooms=2.5,
                    garage=2,
                    sqft=1800,
                    lot_size=0.2,
                    is_published=True,
                    list_date=timezone.now()
                ),
                 Listing(
                    realtor=agent,
                    title='Luxury Villa',
                    address='789 Ocean Dr',
                    city='Miami',
                    state='FL',
                    zipcode='33101',
                    description='Stunning oceanfront villa with private pool.',
                    price=3500000,
                    bedrooms=5,
                    bathrooms=4.0,
                    garage=3,
                    sqft=4500,
                    lot_size=0.5,
                    is_published=True,
                    list_date=timezone.now()
                ),
            ]
            Listing.objects.bulk_create(listings)
            self.stdout.write(f'Created {len(listings)} listings')
        else:
            self.stdout.write('Listings already exist')

        self.stdout.write('Data seeding complete.')
