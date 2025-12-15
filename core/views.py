from rest_framework import viewsets
from .models import Project
from .serializers import ProjectSerializer

# ViewSets are great: they give us List, Create, Update, Delete automatically
class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.all().order_by('-last_updated')
    serializer_class = ProjectSerializer