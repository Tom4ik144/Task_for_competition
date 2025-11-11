from django.db import models
from django.contrib.auth.models import AbstractUser
import secrets

class User(AbstractUser):
    birth_date = models.DateField(null=True, blank=True)
    patronymic = models.CharField(max_length=100, blank=True)
    auth_token = models.CharField(max_length=64, blank=True)

def create_auth_token(sender, instance, created, **kwargs):
    if created:
        instance.auth_token = secrets.token_hex(32)
        instance.save()

models.signals.post_save.connect(create_auth_token, sender=User)

class LunarMission(models.Model):
    name = models.CharField(max_length=100)
    launch_date = models.DateField()
    launch_site_name = models.CharField(max_length=100)
    launch_latitude = models.FloatField()
    launch_longitude = models.FloatField()
    landing_date = models.DateField()
    landing_site_name = models.CharField(max_length=100)
    landing_latitude = models.FloatField()
    landing_longitude = models.FloatField()
    command_module = models.CharField(max_length=100)
    lunar_module = models.CharField(max_length=100)