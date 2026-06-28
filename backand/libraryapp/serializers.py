from rest_framework import serializers
from .models import *


# =========================
# CATEGORY SERIALIZER
# =========================
class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Category
        fields = [
            'id',
            'name',
            'is_active',
            'created_at',
            'updated_at'
        ]


# =========================
# AUTHOR SERIALIZER
# =========================
class AuthorSerializer(serializers.ModelSerializer):

    class Meta:
        model = Author
        fields = [
            'id',
            'name',
            'created_at',
            'updated_at'
        ]


# =========================
# BOOK SERIALIZER
# =========================
class BookSerializer(serializers.ModelSerializer):

    author_name = serializers.CharField(source="author.name", read_only=True)
    category_name = serializers.CharField(source="category.name", read_only=True)
    author_id = serializers.IntegerField(source="author.id", read_only=True)
    category_id = serializers.IntegerField(source="category.id", read_only=True)
    cover_image = serializers.SerializerMethodField()

    class Meta:
        model = Book
        fields = [
            "id",
            "title",
            "isbn",
            "price",
            "quantity",

            "author",
            "author_id",
            "author_name",

            "category",
            "category_id",
            "category_name",

            "cover_image",
            "created_at",
            "updated_at"
        ]

    def get_cover_image(self, obj):
        request = self.context.get("request")
        if obj.cover_image and request:
            return request.build_absolute_uri(obj.cover_image.url)
        return None


# =========================
# MY LIBRARY SERIALIZER
# =========================
class BookListSerializer(serializers.ModelSerializer):

    author_name = serializers.CharField(source="author.name", read_only=True)
    category_name = serializers.CharField(source="category.name", read_only=True)
    available_quantity = serializers.SerializerMethodField()
    cover_image = serializers.SerializerMethodField()

    class Meta:
        model = Book
        fields = [
            "id",
            "title",
            "isbn",
            "price",
            "author_name",
            "category_name",
            "cover_image",
            "available_quantity",
        ]

    def get_cover_image(self, obj):
        request = self.context.get("request")
        if obj.cover_image and request:
            return request.build_absolute_uri(obj.cover_image.url)
        return None

    def get_available_quantity(self, obj):
        issued_count = obj.issued_record.filter(is_returned=False).count()
        available = obj.quantity - issued_count
        return available if available >= 0 else 0


# =========================
# STUDENT PROFILE SERIALIZER (NEW)
# =========================
class StudentProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = Student
        fields = [
            "id",
            "student_id",
            "full_name",
            "email",
            "mobile",
        ]
        # email aur student_id read-only rakhein — update nahi hone chahiye
        read_only_fields = ["id", "student_id", "email"]
        
        
class StudentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Student
        fields = [
            "id",
            "student_id",
            "full_name",
            "email",
            "mobile",
            "password",
            "is_active",
            "created_at",
            "updated_at",
        ]# =========================
# ISSUED BOOK SERIALIZER
# =========================
# =========================
# ISSUED BOOK SERIALIZER
## =========================
# ISSUED BOOK SERIALIZER
# =========================
class IssuedBookSerializer(serializers.ModelSerializer):

    student_name = serializers.CharField(source="student.full_name", read_only=True)
    student_id   = serializers.CharField(source="student.student_id", read_only=True)
    book_title   = serializers.CharField(source="book.title", read_only=True)
    book_isbn    = serializers.CharField(source="book.isbn", read_only=True)
    cover_image  = serializers.SerializerMethodField()
    returned_at  = serializers.SerializerMethodField()

    class Meta:
        model = Issuedbook
        fields = [
            "id",
            "student_name",
            "student_id",
            "book_title",
            "book_isbn",
            "cover_image",
            "issued_at",
            "is_returned",
            "returned_at",  # ✅
            "fine",
            "remark",
        ]

    def get_cover_image(self, obj):
        request = self.context.get("request")
        if obj.book.cover_image and request:
            return request.build_absolute_uri(obj.book.cover_image.url)
        return None

    # ✅ YEH METHOD ADD KARO — pehle missing tha
    def get_returned_at(self, obj):
        if obj.is_returned:
            if hasattr(obj, 'returned_at') and obj.returned_at:
                return obj.returned_at
            return obj.updated_at
        return None