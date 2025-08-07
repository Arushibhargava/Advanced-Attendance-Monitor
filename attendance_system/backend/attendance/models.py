from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    email = models.EmailField(unique=True)
    phone_number = models.CharField(max_length=15)
    name = models.CharField(max_length=100)

    REQUIRED_FIELDS = ['email', 'phone_number', 'name']
    USERNAME_FIELD = 'username'  # you can change this to 'email' if needed

    def __str__(self):
        return self.username
    

from django.db import models

class Student(models.Model):
    Dep = models.CharField(max_length=45, null=True, blank=True)
    Course = models.CharField(max_length=45, null=True, blank=True)
    Year = models.CharField(max_length=45, null=True, blank=True)
    Semester = models.CharField(max_length=45, null=True, blank=True)
    Student_id = models.CharField(max_length=45, primary_key=True)
    Name = models.CharField(max_length=45, null=True, blank=True)
    Division = models.CharField(max_length=45, null=True, blank=True)
    Roll = models.CharField(max_length=45, null=True, blank=True)
    Gender = models.CharField(max_length=45, null=True, blank=True)
    Dob = models.CharField(max_length=45, null=True, blank=True)
    Email = models.CharField(max_length=45, null=True, blank=True)
    Phone = models.CharField(max_length=45, null=True, blank=True)
    Address = models.CharField(max_length=45, null=True, blank=True)
    Teacher = models.CharField(max_length=45, null=True, blank=True)
    PhotoSample = models.CharField(max_length=45, null=True, blank=True)

    def __str__(self):
        return f"{self.Student_id} - {self.Name}"

