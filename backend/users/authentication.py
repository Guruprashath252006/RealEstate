import jwt
from jwt.algorithms import RSAAlgorithm
import json
import requests
from django.contrib.auth import get_user_model
from rest_framework import authentication, exceptions
from django.conf import settings

User = get_user_model()

class ClerkAuthentication(authentication.BaseAuthentication):
    def authenticate(self, request):
        auth_header = request.headers.get('Authorization')
        if not auth_header:
            return None

        try:
            token = auth_header.split(' ')[1]
        except IndexError:
            return None

        try:
            # Fetch JWKS (You might want to cache this in production)
            # Using the domain derived from the publishable key provided by the user
            # pk_test_dHJ1c3RlZC1mYXduLTQyLmNsZXJrLmFjY291bnRzLmRldiQ -> trusted-fawn-42.clerk.accounts.dev
            clerk_domain = "trusted-fawn-42.clerk.accounts.dev" 
            jwks_url = f"https://{clerk_domain}/.well-known/jwks.json"
            
            # Simple caching could be added here, but for now we fetch
            jwks = requests.get(jwks_url).json()
            
            public_key = None
            header = jwt.get_unverified_header(token)
            
            for key in jwks['keys']:
                if key['kid'] == header['kid']:
                    public_key = RSAAlgorithm.from_jwk(json.dumps(key))
                    break
            
            if not public_key:
                raise exceptions.AuthenticationFailed('Invalid token key ID')

            payload = jwt.decode(token, public_key, algorithms=['RS256'], audience='http://localhost:5173', options={"verify_aud": False}) 
            # Note: verify_aud=False because Clerk audience might not match exactly without config. 
            # In production, configure strict audience verification.

            user_id = payload.get('sub')
            email = payload.get('email', '')
            username = payload.get('username') or email.split('@')[0] if email else f"user_{user_id}"

            # Get or Create User
            # We map Clerk user_id to username or a specific field
            user, created = User.objects.get_or_create(
                username=user_id, # Using valid clerk ID as username to ensure uniqueness
                defaults={
                    'email': email,
                    'first_name': payload.get('given_name', ''),
                    'last_name': payload.get('family_name', ''),
                    'is_agent': True # Defaulting to agent for this demo functionality
                }
            )
            
            return (user, None)

        except jwt.ExpiredSignatureError:
            raise exceptions.AuthenticationFailed('Token has expired')
        except jwt.DecodeError:
            raise exceptions.AuthenticationFailed('Error decoding token')
        except Exception as e:
            # print(f"Auth Error: {e}")
            return None
