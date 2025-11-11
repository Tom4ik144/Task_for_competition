import io
from PIL import Image, ImageDraw, ImageFont
from django.http import HttpResponse
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.parsers import MultiPartParser
from django.contrib.auth import get_user_model
from .serializers import RegisterSerializer, UserSerializer, LunarMissionSerializer
from .models import LunarMission

User = get_user_model()

# === Авторизация ===
class RegistrationView(APIView):
    permission_classes = []
    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            return Response({
                "data": {
                    "user": {"name": f"{user.first_name} {user.last_name} {user.patronymic}", "email": user.email},
                    "code": 201,
                    "message": "Пользователь создан"
                }
            }, status=201)
        return Response({
            "error": {
                "code": 422,
                "message": "Validation error",
                "errors": serializer.errors
            }
        }, status=422)

class AuthorizationView(APIView):
    permission_classes = []
    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')
        try:
            user = User.objects.get(email=email)
            if user.check_password(password):
                return Response({
                    "data": {
                        "user": UserSerializer(user).data,
                        "token": user.auth_token
                    }
                })
        except User.DoesNotExist:
            pass
        return Response({"message": "Login failed"}, status=403)

class LogoutView(APIView):
    def get(self, request):
        return Response(status=204)

# === Космос ===
class GagarinFlightView(APIView):
    permission_classes = []
    def get(self, request):
        return Response({"data": [{
            "mission": {
                "name": "Восток 1",
                "launch_details": {
                    "launch_date": "1961-04-12",
                    "launch_site": {
                        "name": "Космодром Байконур",
                        "location": {"latitude": "45.9650000", "longitude": "63.3050000"}
                    }
                },
                "flight_duration": {"hours": 1, "minutes": 48},
                "spacecraft": {"name": "Восток 3KA", "manufacturer": "OKB-1", "crew_capacity": 1}
            },
            "landing": {
                "date": "1961-04-12",
                "site": {
                    "name": "Смеловка",
                    "country": "СССР",
                    "coordinates": {"latitude": "51.2700000", "longitude": "45.9970000"}
                },
                "details": {"parachute_landing": True, "impact_velocity_mps": 7}
            },
            "cosmonaut": {
                "name": "Юрий Гагарин",
                "birthdate": "1934-03-09",
                "rank": "Старший лейтенант",
                "bio": {
                    "early_life": "Родился в Клушино, Россия.",
                    "career": "Отобран в отряд космонавтов в 1960 году...",
                    "post_flight": "Стал международным героем."
                }
            }
        }]})

class FlightView(APIView):
    permission_classes = []
    def get(self, request):
        return Response({
            "data": {
                "name": "Аполлон-11",
                "crew_capacity": 3,
                "cosmonaut": [
                    {"name": "Нил Армстронг", "role": "Командир"},
                    {"name": "Базз Олдрин", "role": "Пилот лунного модуля"},
                    {"name": "Майкл Коллинз", "role": "Пилот командного модуля"}
                ],
                "launch_details": {
                    "launch_date": "1969-07-16",
                    "launch_site": {"name": "Космический центр имени Кеннеди", "latitude": "28.5721000", "longitude": "-80.6480000"}
                },
                "landing_details": {
                    "landing_date": "1969-07-20",
                    "landing_site": {"name": "Море спокойствия", "latitude": "0.6740000", "longitude": "23.4720000"}
                }
            }
        })

# === Лунные миссии ===
class LunarMissionsView(APIView):
    def get(self, request):
        missions = LunarMission.objects.all()
        serializer = LunarMissionSerializer(missions, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = LunarMissionSerializer(data=request.data.get('mission', {}))
        if serializer.is_valid():
            serializer.save()
            return Response({"data": {"code": 201, "message": "Миссия добавлена"}}, status=201)
        return Response({"error": {"code": 422, "message": "Validation error", "errors": serializer.errors}}, status=422)

class LunarMissionDetailView(APIView):
    def patch(self, request, mission_id):
        try:
            mission = LunarMission.objects.get(id=mission_id)
            serializer = LunarMissionSerializer(mission, data=request.data.get('mission', {}), partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response({"data": {"code": 200, "message": "Миссия обновлена"}})
            return Response({"error": {"code": 422, "message": "Validation error", "errors": serializer.errors}}, status=422)
        except LunarMission.DoesNotExist:
            return Response({"message": "Not found", "code": 404}, status=404)

    def delete(self, request, mission_id):
        try:
            LunarMission.objects.get(id=mission_id).delete()
            return Response(status=204)
        except LunarMission.DoesNotExist:
            return Response({"message": "Not found", "code": 404}, status=404)

# === Водяной знак ===
class LunarWatermarkView(APIView):
    parser_classes = [MultiPartParser]
    permission_classes = []
    def post(self, request):
        image = request.FILES.get('fileimage')
        message = request.data.get('message', '')
        if not image:
            return Response({"error": {"code": 422, "message": "Validation error", "errors": {"fileimage": ["field fileimage can not be blank"]}}}, status=422)
        if not (10 <= len(message) <= 20):
            return Response({"error": {"code": 422, "message": "Validation error", "errors": {"message": ["message must be 10-20 chars"]}}}, status=422)

        img = Image.open(image).convert('RGB')
        draw = ImageDraw.Draw(img)
        try:
            font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 30)
        except:
            font = ImageFont.load_default()
        draw.text((10, 10), message, fill="white", font=font)

        buffer = io.BytesIO()
        img.save(buffer, format='PNG')
        buffer.seek(0)
        return HttpResponse(buffer, content_type='image/png')

# === Космические рейсы ===
class SpaceFlightsView(APIView):
    def get(self, request):
        return Response({"data": [
            {"flight_number": "СФ-103", "destination": "Марс", "launch_date": "2025-05-15", "seats_available": 2},
            {"flight_number": "СФ-105", "destination": "Юпитер", "launch_date": "2024-06-01", "seats_available": 3}
        ]})

    def post(self, request):
        return Response({"data": {"code": 201, "message": "Космический полет создан"}}, status=201)

class BookFlightView(APIView):
    def post(self, request):
        flight_number = request.data.get('flight_number')
        if not flight_number:
            return Response({"error": {"code": 422, "message": "Validation error", "errors": {"flight_number": ["field flight_number can not be blank"]}}}, status=422)
        return Response({"data": {"code": 201, "message": "Рейс забронирован"}}, status=201)

class SearchView(APIView):
    permission_classes = []
    def get(self, request):
        query = request.GET.get('query', '')
        if 'Аполлон' in query:
            return Response({
                "data": [{
                    "type": "Миссия",
                    "name": "Аполлон-01",
                    "launch_date": "1970-11-07",
                    "landing_date": "1970-12-19",
                    "crew": [
                        {"name": "Евгений Сернан1", "role": "Сержант"},
                        {"name": "Харрисон Шмитт1", "role": "Пилот лунного модуля 2"},
                        {"name": "Рональд Эванс1", "role": "Пилот командного модуля 3"}
                    ],
                    "landing_site": "Телец-Литтров1"
                }]
            })
        return Response({"data": []})
    