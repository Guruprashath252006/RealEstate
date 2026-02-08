from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User

class CustomUserAdmin(UserAdmin):
    list_display = ('username', 'email', 'is_agent', 'is_staff')
    fieldsets = UserAdmin.fieldsets + (
        (None, {'fields': ('is_agent', 'is_admin')}),
    )

admin.site.register(User, CustomUserAdmin)
