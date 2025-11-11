from rest_framework import serializers
from .models import User, LunarMission
import re

def validate_password(value):
    if len(value) < 3:
        raise serializers.ValidationError("Пароль должен быть не короче 3 символов")
    if not re.search(r'[a-z]', value):
        raise serializers.ValidationError("Должна быть строчная буква")
    if not re.search(r'[A-Z]', value):
        raise serializers.ValidationError("Должна быть заглавная буква")
    if not re.search(r'\d', value):
        raise serializers.ValidationError("Должна быть цифра")

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'first_name', 'last_name', 'patronymic', 'email', 'birth_date']

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password])
    class Meta:
        model = User
        fields = ['first_name', 'last_name', 'patronymic', 'email', 'password', 'birth_date']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['email'],
            **validated_data
        )
        return user

class LunarMissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = LunarMission
        fields = '__all__'