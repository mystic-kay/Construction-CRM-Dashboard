import random
from django.core.management.base import BaseCommand
from core.models import Project
from decimal import Decimal

class Command(BaseCommand):
    help = 'Populates the database with dummy construction projects'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding data...')

        # clear existing data to avoid duplicates
        Project.objects.all().delete()

        titles = [
            "Lavington Mall Extension", "Karen Villa Renovation", "Westlands Office Fitout",
            "Mombasa Road Warehouse", "Kilimani Apartment Block", "Naivasha Holiday Home",
            "Thika Highway Roadworks", "Gigiri Embassy Upgrade", "Langata School Hall",
            "Ruiru Industrial Park"
        ]

        clients = [
            "Apex Construction Ltd", "Simba Corp", "Kenchic Holdings", 
            "Britam Insurance", "Safaricom PLC", "Private Developer",
            "County Government", "Green Energy Solutions"
        ]

        statuses = ['new', 'in_progress', 'completed', 'canceled']

        for i in range(15): # Create 15 projects
            project = Project.objects.create(
                title=random.choice(titles),
                client_name=random.choice(clients),
                budget=Decimal(random.randint(5000, 500000)),
                status=random.choice(statuses)
            )
        
        self.stdout.write(self.style.SUCCESS(f'Successfully created 15 projects!'))