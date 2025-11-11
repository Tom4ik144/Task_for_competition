from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('api-file/', include('mission_app.urls')),
    path('api/', include('mission_app.urls')),
]
