from rest_framework.authentication import BaseAuthentication
from rest_framework.exceptions import AuthenticationFailed
from .models import User

class BearerTokenAuthentication(BaseAuthentication):
    def authenticate(self, request):
        auth = request.META.get('HTTP_AUTHORIZATION', '')
        if not auth.startswith('Bearer '):
            return None
        token = auth.split(' ')[1]
        try:
            user = User.objects.get(auth_token=token)
            return (user, None)
        except User.DoesNotExist:
            raise AuthenticationFailed('Login failed')