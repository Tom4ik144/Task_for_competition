from django.urls import path
from . import views

urlpatterns = [
    path('api-file/registration', views.RegistrationView.as_view()),
    path('api-file/authorization', views.AuthorizationView.as_view()),
    path('api-file/logout', views.LogoutView.as_view()),
    path('api/gagarin-flight', views.GagarinFlightView.as_view()),
    path('flight', views.FlightView.as_view()),
    path('lunar-missions', views.LunarMissionsView.as_view()),
    path('lunar-missions/<int:mission_id>', views.LunarMissionDetailView.as_view()),
    path('lunar-watermark', views.LunarWatermarkView.as_view()),
    path('space-flights', views.SpaceFlightsView.as_view()),
    path('book-flight', views.BookFlightView.as_view()),
    path('search', views.SearchView.as_view()),
]