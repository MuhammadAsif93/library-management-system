from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view, parser_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework.parsers import MultiPartParser, FormParser
from django.db.models import Q
from .models import *
from .serializers import *
from django.utils import timezone


# =========================================
# ADMIN LOGIN API
# =========================================
@api_view(["POST"])
def admin_login_api(request):
    username = request.data.get("username")
    password = request.data.get("password")
    user = authenticate(username=username, password=password)
    if user is not None and user.is_staff:
        return Response({"success": True, "message": "Login successful", "username": username}, status=200)
    else:
        return Response({"success": False, "message": "Invalid credentials"}, status=401)


# =========================================
# GET CATEGORIES API
# =========================================
@api_view(["GET"])
def get_categories(request):
    categories = Category.objects.all().order_by("-id")
    serializer = CategorySerializer(categories, many=True)
    return Response({"success": True, "categories": serializer.data}, status=status.HTTP_200_OK)


# =========================================
# ADD CATEGORY API
# =========================================
@api_view(["POST"])
def add_category(request):
    name = request.data.get("name")
    category_status = request.data.get("status", "1")
    is_active = True if str(category_status) == "1" else False
    category = Category.objects.create(name=name, is_active=is_active)
    serializer = CategorySerializer(category)
    return Response({"success": True, "message": "Category has been created", "category": serializer.data}, status=status.HTTP_201_CREATED)


# =========================================
# UPDATE CATEGORY API
# =========================================
@api_view(["PUT"])
def update_category(request, id):
    category = get_object_or_404(Category, id=id)
    name = request.data.get("name")
    category_status = request.data.get("status")
    is_active = True if str(category_status) == "1" else False
    category.name = name
    category.is_active = is_active
    category.save()
    serializer = CategorySerializer(category)
    return Response({"success": True, "message": "Category has been updated", "category": serializer.data}, status=status.HTTP_200_OK)


# =========================================
# DELETE CATEGORY API
# =========================================
@api_view(["DELETE"])
def delete_category(request, id):
    category = get_object_or_404(Category, id=id)
    category.delete()
    return Response({"success": True, "message": "Category deleted successfully"}, status=status.HTTP_200_OK)


# =========================================
# ADD AUTHOR API
# =========================================
@api_view(["POST"])
def add_author(request):
    name = request.data.get("name")
    author = Author.objects.create(name=name)
    serializer = AuthorSerializer(author)
    return Response({"success": True, "message": "Author has been created", "author": serializer.data}, status=status.HTTP_201_CREATED)


# =========================================
# LIST AUTHORS API
# =========================================
@api_view(["GET"])
def list_authors(request):
    authors = Author.objects.all().order_by("-id")
    serializer = AuthorSerializer(authors, many=True)
    return Response({"success": True, "authors": serializer.data}, status=status.HTTP_200_OK)


# =========================================
# UPDATE AUTHOR API
# =========================================
@api_view(["PUT"])
def update_author(request, id):
    author = get_object_or_404(Author, id=id)
    name = request.data.get("name")
    author.name = name
    author.save()
    serializer = AuthorSerializer(author)
    return Response({"success": True, "message": "Author has been updated", "author": serializer.data}, status=status.HTTP_200_OK)


# =========================================
# DELETE AUTHOR API
# =========================================
@api_view(["DELETE"])
def delete_author(request, id):
    author = get_object_or_404(Author, id=id)
    author.delete()
    return Response({"success": True, "message": "Author deleted successfully"}, status=status.HTTP_200_OK)


# =========================================
# ADD BOOK API
# =========================================
@api_view(["POST"])
@parser_classes([MultiPartParser, FormParser])
def add_book(request):
    try:
        title = request.data.get("title")
        isbn = request.data.get("isbn")
        price = request.data.get("price")
        quantity = request.data.get("quantity")
        author_id = request.data.get("author")
        category_id = request.data.get("category")
        cover_image = request.FILES.get("cover_image")

        if not title:
            return Response({"success": False, "message": "Title is required"}, status=400)
        if not isbn:
            return Response({"success": False, "message": "ISBN is required"}, status=400)
        if Book.objects.filter(isbn=isbn).exists():
            return Response({"success": False, "message": "ISBN already exists"}, status=400)

        author = get_object_or_404(Author, id=author_id)
        category = get_object_or_404(Category, id=category_id)

        book = Book.objects.create(
            title=title, isbn=isbn, price=price, quantity=quantity,
            author=author, category=category, cover_image=cover_image
        )
        serializer = BookSerializer(book, context={"request": request})
        return Response({"success": True, "message": "Book added successfully", "book": serializer.data}, status=status.HTTP_201_CREATED)

    except Exception as e:
        return Response({"success": False, "message": str(e)}, status=500)


# =========================================
# LIST BOOKS API
# =========================================
@api_view(["GET"])
def list_books(request):
    books = Book.objects.select_related("author", "category").order_by("-id")
    serializer = BookSerializer(books, many=True, context={"request": request})
    return Response({"success": True, "books": serializer.data}, status=status.HTTP_200_OK)


# =========================================
# UPDATE BOOK API
# =========================================
@api_view(["PUT"])
@parser_classes([MultiPartParser, FormParser])
def update_book(request, id):
    try:
        book = get_object_or_404(Book, id=id)
        title = request.data.get("title")
        isbn = request.data.get("isbn")
        price = request.data.get("price")
        quantity = request.data.get("quantity")
        author_id = request.data.get("author")
        category_id = request.data.get("category")
        cover_image = request.FILES.get("cover_image")

        if Book.objects.exclude(id=id).filter(isbn=isbn).exists():
            return Response({"success": False, "message": "ISBN already exists"}, status=400)

        author = get_object_or_404(Author, id=author_id)
        category = get_object_or_404(Category, id=category_id)

        book.title = title
        book.isbn = isbn
        book.price = price
        book.quantity = quantity
        book.author = author
        book.category = category
        if cover_image:
            book.cover_image = cover_image
        book.save()

        serializer = BookSerializer(book, context={"request": request})
        return Response({"success": True, "message": "Book updated successfully", "book": serializer.data}, status=status.HTTP_200_OK)

    except Exception as e:
        return Response({"success": False, "message": str(e)}, status=500)


# =========================================
# DELETE BOOK API
# =========================================
@api_view(["DELETE"])
def delete_book(request, id):
    book = get_object_or_404(Book, id=id)
    book.delete()
    return Response({"success": True, "message": "Book deleted successfully"}, status=status.HTTP_200_OK)


# =========================================
# ADMIN CHANGE PASSWORD API
# =========================================
@api_view(["POST"])
def admin_change_password(request):
    username = request.data.get("username")
    current_password = request.data.get("current_password")
    new_password = request.data.get("new_password")
    confirm_password = request.data.get("confirm_password")

    if not username or not current_password:
        return Response({"success": False, "message": "Username & current password required"}, status=400)
    if not new_password or not confirm_password:
        return Response({"success": False, "message": "New password required"}, status=400)
    if new_password != confirm_password:
        return Response({"success": False, "message": "Passwords do not match"}, status=400)

    user = authenticate(username=username, password=current_password)
    if user is None or not user.is_staff:
        return Response({"success": False, "message": "Invalid current credentials"}, status=401)

    user.set_password(new_password)
    user.save()
    return Response({"success": True, "message": "Password updated successfully"}, status=200)


# =========================================
# USER SIGNUP API
# =========================================
@api_view(["POST"])
def user_signup(request):
    full_name = request.data.get("full_name")
    mobile = request.data.get("mobile")
    email = request.data.get("email")
    password = request.data.get("password")
    confirm_password = request.data.get("confirm_password")

    if not full_name:
        return Response({"success": False, "message": "Full name is required"}, status=400)
    if not mobile:
        return Response({"success": False, "message": "Mobile number is required"}, status=400)
    if not email:
        return Response({"success": False, "message": "Email is required"}, status=400)
    if not password or not confirm_password:
        return Response({"success": False, "message": "Password fields are required"}, status=400)
    if len(password) < 6:
        return Response({"success": False, "message": "Password must be at least 6 characters"}, status=400)
    if password != confirm_password:
        return Response({"success": False, "message": "Passwords do not match"}, status=400)
    if Student.objects.filter(email=email).exists():
        return Response({"success": False, "message": "Email already exists"}, status=400)

    last = Student.objects.order_by("-id").first()
    next_id = (last.id + 1) if last else 1
    student_id = f"STU{next_id:04d}"

    student = Student.objects.create(
        student_id=student_id,
        full_name=full_name,
        email=email,
        mobile=mobile,
        password=password,
    )

    return Response(
        {
            "success": True,
            "message": "User registered successfully",
            "user": {
                "id": student.id,
                "student_id": student.student_id,
                "full_name": student.full_name,
                "email": student.email
            }
        },
        status=201
    )


# =========================================
# USER LOGIN API
# =========================================
@api_view(["POST"])
def user_login(request):
    email = request.data.get("email")
    password = request.data.get("password")

    if not email or not password:
        return Response({"success": False, "message": "Email and password required"}, status=400)

    try:
        student = Student.objects.get(email=email, password=password)
    except Student.DoesNotExist:
        return Response({"success": False, "message": "Invalid credentials"}, status=401)

    return Response(
        {
            "success": True,
            "message": "Login successful",
            "user": {
                "id": student.id,
                "student_id": student.student_id,
                "full_name": student.full_name,
                "email": student.email
            }
        },
        status=200
    )


# =========================================
# USER DASHBOARD API
# =========================================
@api_view(["GET"])
def user_dashboard(request):
    student_id = request.query_params.get("student_id")

    if not student_id:
        return Response({"success": False, "message": "student_id required"}, status=400)

    student = get_object_or_404(Student, id=student_id)

    total_book = Book.objects.count()
    total_issued = Issuedbook.objects.filter(student=student).count()
    not_returned = Issuedbook.objects.filter(student=student, is_returned=False).count()

    return Response(
        {
            "success": True,
            "student": {
                "id": student.id,
                "name": student.full_name,
                "email": student.email
            },
            "stats": {
                "total_book": total_book,
                "total_issued": total_issued,
                "not_returned": not_returned
            }
        },
        status=200
    )


# =========================================
# MY LIBRARY API
# =========================================
@api_view(["GET"])
def user_list_book(request):
    books = Book.objects.select_related(
        'author', 'category'
    ).prefetch_related('issued_record').order_by("title")
    serializer = BookListSerializer(books, many=True, context={"request": request})
    return Response(serializer.data, status=status.HTTP_200_OK)
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.shortcuts import get_object_or_404

from rest_framework.decorators import api_view, parser_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework.parsers import MultiPartParser, FormParser
from django.db.models import Q

from .models import *
from .serializers import *


# =========================================
# ADMIN LOGIN API
# =========================================
@api_view(["POST"])
def admin_login_api(request):
    username = request.data.get("username")
    password = request.data.get("password")
    user = authenticate(username=username, password=password)
    if user is not None and user.is_staff:
        return Response({"success": True, "message": "Login successful", "username": username}, status=200)
    else:
        return Response({"success": False, "message": "Invalid credentials"}, status=401)


# =========================================
# GET CATEGORIES API
# =========================================
@api_view(["GET"])
def get_categories(request):
    categories = Category.objects.all().order_by("-id")
    serializer = CategorySerializer(categories, many=True)
    return Response({"success": True, "categories": serializer.data}, status=status.HTTP_200_OK)


# =========================================
# ADD CATEGORY API
# =========================================
@api_view(["POST"])
def add_category(request):
    name = request.data.get("name")
    category_status = request.data.get("status", "1")
    is_active = True if str(category_status) == "1" else False
    category = Category.objects.create(name=name, is_active=is_active)
    serializer = CategorySerializer(category)
    return Response({"success": True, "message": "Category has been created", "category": serializer.data}, status=status.HTTP_201_CREATED)


# =========================================
# UPDATE CATEGORY API
# =========================================
@api_view(["PUT"])
def update_category(request, id):
    category = get_object_or_404(Category, id=id)
    name = request.data.get("name")
    category_status = request.data.get("status")
    is_active = True if str(category_status) == "1" else False
    category.name = name
    category.is_active = is_active
    category.save()
    serializer = CategorySerializer(category)
    return Response({"success": True, "message": "Category has been updated", "category": serializer.data}, status=status.HTTP_200_OK)


# =========================================
# DELETE CATEGORY API
# =========================================
@api_view(["DELETE"])
def delete_category(request, id):
    category = get_object_or_404(Category, id=id)
    category.delete()
    return Response({"success": True, "message": "Category deleted successfully"}, status=status.HTTP_200_OK)


# =========================================
# ADD AUTHOR API
# =========================================
@api_view(["POST"])
def add_author(request):
    name = request.data.get("name")
    author = Author.objects.create(name=name)
    serializer = AuthorSerializer(author)
    return Response({"success": True, "message": "Author has been created", "author": serializer.data}, status=status.HTTP_201_CREATED)


# =========================================
# LIST AUTHORS API
# =========================================
@api_view(["GET"])
def list_authors(request):
    authors = Author.objects.all().order_by("-id")
    serializer = AuthorSerializer(authors, many=True)
    return Response({"success": True, "authors": serializer.data}, status=status.HTTP_200_OK)


# =========================================
# UPDATE AUTHOR API
# =========================================
@api_view(["PUT"])
def update_author(request, id):
    author = get_object_or_404(Author, id=id)
    name = request.data.get("name")
    author.name = name
    author.save()
    serializer = AuthorSerializer(author)
    return Response({"success": True, "message": "Author has been updated", "author": serializer.data}, status=status.HTTP_200_OK)


# =========================================
# DELETE AUTHOR API
# =========================================
@api_view(["DELETE"])
def delete_author(request, id):
    author = get_object_or_404(Author, id=id)
    author.delete()
    return Response({"success": True, "message": "Author deleted successfully"}, status=status.HTTP_200_OK)


# =========================================
# ADD BOOK API
# =========================================
@api_view(["POST"])
@parser_classes([MultiPartParser, FormParser])
def add_book(request):
    try:
        title = request.data.get("title")
        isbn = request.data.get("isbn")
        price = request.data.get("price")
        quantity = request.data.get("quantity")
        author_id = request.data.get("author")
        category_id = request.data.get("category")
        cover_image = request.FILES.get("cover_image")

        if not title:
            return Response({"success": False, "message": "Title is required"}, status=400)
        if not isbn:
            return Response({"success": False, "message": "ISBN is required"}, status=400)
        if Book.objects.filter(isbn=isbn).exists():
            return Response({"success": False, "message": "ISBN already exists"}, status=400)

        author = get_object_or_404(Author, id=author_id)
        category = get_object_or_404(Category, id=category_id)

        book = Book.objects.create(
            title=title, isbn=isbn, price=price, quantity=quantity,
            author=author, category=category, cover_image=cover_image
        )
        serializer = BookSerializer(book, context={"request": request})
        return Response({"success": True, "message": "Book added successfully", "book": serializer.data}, status=status.HTTP_201_CREATED)

    except Exception as e:
        return Response({"success": False, "message": str(e)}, status=500)


# =========================================
# LIST BOOKS API
# =========================================
@api_view(["GET"])
def list_books(request):
    books = Book.objects.select_related("author", "category").order_by("-id")
    serializer = BookSerializer(books, many=True, context={"request": request})
    return Response({"success": True, "books": serializer.data}, status=status.HTTP_200_OK)


# =========================================
# UPDATE BOOK API
# =========================================
@api_view(["PUT"])
@parser_classes([MultiPartParser, FormParser])
def update_book(request, id):
    try:
        book = get_object_or_404(Book, id=id)
        title = request.data.get("title")
        isbn = request.data.get("isbn")
        price = request.data.get("price")
        quantity = request.data.get("quantity")
        author_id = request.data.get("author")
        category_id = request.data.get("category")
        cover_image = request.FILES.get("cover_image")

        if Book.objects.exclude(id=id).filter(isbn=isbn).exists():
            return Response({"success": False, "message": "ISBN already exists"}, status=400)

        author = get_object_or_404(Author, id=author_id)
        category = get_object_or_404(Category, id=category_id)

        book.title = title
        book.isbn = isbn
        book.price = price
        book.quantity = quantity
        book.author = author
        book.category = category
        if cover_image:
            book.cover_image = cover_image
        book.save()

        serializer = BookSerializer(book, context={"request": request})
        return Response({"success": True, "message": "Book updated successfully", "book": serializer.data}, status=status.HTTP_200_OK)

    except Exception as e:
        return Response({"success": False, "message": str(e)}, status=500)


# =========================================
# DELETE BOOK API
# =========================================
@api_view(["DELETE"])
def delete_book(request, id):
    book = get_object_or_404(Book, id=id)
    book.delete()
    return Response({"success": True, "message": "Book deleted successfully"}, status=status.HTTP_200_OK)


# =========================================
# ADMIN CHANGE PASSWORD API
# =========================================
@api_view(["POST"])
def admin_change_password(request):
    username = request.data.get("username")
    current_password = request.data.get("current_password")
    new_password = request.data.get("new_password")
    confirm_password = request.data.get("confirm_password")

    if not username or not current_password:
        return Response({"success": False, "message": "Username & current password required"}, status=400)
    if not new_password or not confirm_password:
        return Response({"success": False, "message": "New password required"}, status=400)
    if new_password != confirm_password:
        return Response({"success": False, "message": "Passwords do not match"}, status=400)

    user = authenticate(username=username, password=current_password)
    if user is None or not user.is_staff:
        return Response({"success": False, "message": "Invalid current credentials"}, status=401)

    user.set_password(new_password)
    user.save()
    return Response({"success": True, "message": "Password updated successfully"}, status=200)


# =========================================
# USER SIGNUP API
# =========================================
@api_view(["POST"])
def user_signup(request):
    full_name = request.data.get("full_name")
    mobile = request.data.get("mobile")
    email = request.data.get("email")
    password = request.data.get("password")
    confirm_password = request.data.get("confirm_password")

    if not full_name:
        return Response({"success": False, "message": "Full name is required"}, status=400)
    if not mobile:
        return Response({"success": False, "message": "Mobile number is required"}, status=400)
    if not email:
        return Response({"success": False, "message": "Email is required"}, status=400)
    if not password or not confirm_password:
        return Response({"success": False, "message": "Password fields are required"}, status=400)
    if len(password) < 6:
        return Response({"success": False, "message": "Password must be at least 6 characters"}, status=400)
    if password != confirm_password:
        return Response({"success": False, "message": "Passwords do not match"}, status=400)
    if Student.objects.filter(email=email).exists():
        return Response({"success": False, "message": "Email already exists"}, status=400)

    last = Student.objects.order_by("-id").first()
    next_id = (last.id + 1) if last else 1
    student_id = f"STU{next_id:04d}"

    student = Student.objects.create(
        student_id=student_id,
        full_name=full_name,
        email=email,
        mobile=mobile,
        password=password,
    )

    return Response(
        {
            "success": True,
            "message": "User registered successfully",
            "user": {
                "id": student.id,
                "student_id": student.student_id,
                "full_name": student.full_name,
                "email": student.email
            }
        },
        status=201
    )


# =========================================
# USER LOGIN API
# =========================================
@api_view(["POST"])
def user_login(request):
    identifier = request.data.get("identifier")  # email ya student_id
    password = request.data.get("password")

    if not identifier or not password:
        return Response(
            {"success": False, "message": "Email/Student ID and password required"},
            status=400
        )

    try:
        # pehle email try karo
        student = Student.objects.get(email=identifier, password=password)
    except Student.DoesNotExist:
        try:
            # phir student_id try karo
            student = Student.objects.get(student_id=identifier, password=password)
        except Student.DoesNotExist:
            return Response(
                {"success": False, "message": "Invalid credentials"},
                status=401
            )

    return Response(
        {
            "success": True,
            "message": "Login successful",
            "user": {
                "id": student.id,
                "student_id": student.student_id,
                "full_name": student.full_name,
                "email": student.email
            }
        },
        status=200
    )

# =========================================
# USER DASHBOARD API
# =========================================
@api_view(["GET"])
def user_dashboard(request):
    student_id = request.query_params.get("student_id")

    if not student_id:
        return Response({"success": False, "message": "student_id required"}, status=400)

    student = get_object_or_404(Student, id=student_id)

    total_book = Book.objects.count()
    total_issued = Issuedbook.objects.filter(student=student).count()
    not_returned = Issuedbook.objects.filter(student=student, is_returned=False).count()

    return Response(
        {
            "success": True,
            "student": {
                "id": student.id,
                "name": student.full_name,
                "email": student.email
            },
            "stats": {
                "total_book": total_book,
                "total_issued": total_issued,
                "not_returned": not_returned
            }
        },
        status=200
    )


# =========================================
# MY LIBRARY API
# =========================================
@api_view(["GET"])
def user_list_book(request):
    books = Book.objects.select_related(
        'author', 'category'
    ).prefetch_related('issued_record').order_by("title")
    serializer = BookListSerializer(books, many=True, context={"request": request})
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(["GET", "PUT"])
def user_profile(request):

    student_id = request.query_params.get("student_id") or request.data.get("student_id")

    if not student_id:
        return Response(
            {"success": False, "message": "student_id is required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        # FIX: id= ki jagah student_id= use karo (STU0001 format)
        student = Student.objects.get(student_id=student_id)

    except Student.DoesNotExist:
        return Response(
            {"success": False, "message": "Student not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    # GET PROFILE
    if request.method == "GET":
        serializer = StudentProfileSerializer(student)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # UPDATE PROFILE
    elif request.method == "PUT":
        serializer = StudentProfileSerializer(
            student,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "success": True,
                    "message": "Profile updated successfully",
                    "data": serializer.data
                },
                status=status.HTTP_200_OK
            )

        return Response(
            {"success": False, "errors": serializer.errors},
            status=status.HTTP_400_BAD_REQUEST
        )
# USER CHANGE PASSWORD API
# =========================================

@api_view(["PUT"])
def user_change_password(request):

    student_id = request.data.get("student_id")
    current_password = request.data.get("current_password")
    new_password = request.data.get("new_password")

    # VALIDATION
    if not student_id:
        return Response(
            {
                "success": False,
                "message": "Student ID is required"
            },
            status=400
        )

    if not current_password or not new_password:
        return Response(
            {
                "success": False,
                "message": "All password fields are required"
            },
            status=400
        )

    if len(new_password) < 6:
        return Response(
            {
                "success": False,
                "message": "New password must be at least 6 characters"
            },
            status=400
        )

    try:

        # FIND STUDENT
        student = Student.objects.get(
            student_id=student_id
        )

    except Student.DoesNotExist:

        return Response(
            {
                "success": False,
                "message": "Student not found"
            },
            status=404
        )

    # CHECK CURRENT PASSWORD
    if student.password != current_password:

        return Response(
            {
                "success": False,
                "message": "Current password is incorrect"
            },
            status=400
        )

    # UPDATE PASSWORD
    student.password = new_password
    student.save()

    return Response(
        {
            "success": True,
            "message": "Password changed successfully"
        },
        status=200
    )
    
    
@api_view(["GET"])
def list_registered_student(request):

    students = Student.objects.all().order_by("-id")

    serializer = StudentSerializer(
        students,
        many=True
    )

    return Response(
        serializer.data,
        status=status.HTTP_200_OK
    )


@api_view(["POST"])
def block_student(request, id):

    student = get_object_or_404(
        Student,
        id=id
    )

    student.is_active = False
    student.save()

    return Response(
        {
            "success": True,
            "message": "Student has been blocked",
            "student": StudentSerializer(student).data
        },
        status=status.HTTP_200_OK
    )


@api_view(["POST"])
def activate_student(request, id):

    student = get_object_or_404(
        Student,
        id=id
    )

    student.is_active = True
    student.save()

    return Response(
        {
            "success": True,
            "message": "Student has been activated",
            "student": StudentSerializer(student).data
        },
        status=status.HTTP_200_OK
    )
    
    
@api_view(["GET"])
def get_student_by_student_id(request):

    student_id = request.query_params.get("student_id")

    if not student_id:
        return Response(
            {
                "success": False,
                "message": "Student ID is required"
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        student = Student.objects.get(student_id=student_id)

        serializer = StudentSerializer(student)

        return Response(
            {
                "success": True,
                "student": serializer.data
            },
            status=status.HTTP_200_OK
        )

    except Student.DoesNotExist:

        return Response(
            {
                "success": False,
                "message": "Student not found"
            },
            status=status.HTTP_404_NOT_FOUND
        )


# =========================================
# LOOKUP BOOK FOR ISSUE
# =========================================
@api_view(["GET"])
def lookup_book_for_issue(request):

    query = request.query_params.get("query")

    if not query:
        return Response(
            {
                "success": False,
                "message": "ISBN or Title is required"
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    book = Book.objects.filter(isbn__iexact=query).first()

    if not book:
        book = Book.objects.filter(title__icontains=query).first()

    if not book:
        return Response(
            {
                "success": False,
                "message": "Book not found"
            },
            status=status.HTTP_404_NOT_FOUND
        )

    # ✅ request context pass karo
    serializer = BookSerializer(book, context={"request": request})

    return Response(
        {
            "success": True,
            "book": serializer.data
        },
        status=status.HTTP_200_OK
    )

# =========================================
# ISSUE BOOK
# =========================================
@api_view(["POST"])
def issue_book(request):

    student_id = request.data.get("student_id")
    book_id = request.data.get("book_id")
    remark = request.data.get("remark", "")

    # =========================
    # CHECK STUDENT
    # =========================
    try:
        student = Student.objects.get(
            student_id=student_id
        )

    except Student.DoesNotExist:

        return Response(
            {
                "success": False,
                "message": "Student not found"
            },
            status=status.HTTP_404_NOT_FOUND
        )

    # =========================
    # CHECK BOOK
    # =========================
    try:
        book = Book.objects.get(id=book_id)

    except Book.DoesNotExist:

        return Response(
            {
                "success": False,
                "message": "Book not found"
            },
            status=status.HTTP_404_NOT_FOUND
        )

    # =========================
    # CHECK QUANTITY
    # =========================
    if book.quantity <= 0:

        return Response(
            {
                "success": False,
                "message": "No copies available"
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    # =========================
    # CREATE ISSUE
    # =========================
    issued_book = Issuedbook.objects.create(
        student=student,
        book=book,
        remark=remark,
        fine=0,
        is_returned=False
    )

    # =========================
    # UPDATE BOOK
    # =========================
    book.quantity -= 1

    if book.quantity == 0:
        book.is_issued = True

    book.save()

    return Response(
        {
            "success": True,
            "message": "Book issued successfully",
            "issued_book_id": issued_book.id
        },
        status=status.HTTP_201_CREATED
    )# =========================================
# GET ALL ISSUED BOOKS (Manage List)
# =========================================
# =========================================
# GET ALL ISSUED BOOKS
# =========================================
@api_view(["GET"])
def get_all_issued_books(request):

    try:

        issued_books = Issuedbook.objects.select_related(
            "student", "book"
        ).order_by("-issued_at")

        serializer = IssuedBookSerializer(
            issued_books,
            many=True,
            context={"request": request}
        )

        return Response(
            {
                "success": True,
                "issued_books": serializer.data
            },
            status=status.HTTP_200_OK
        )

    except Exception as e:

        # Terminal mein exact error dikhega
        print("ERROR in get_all_issued_books:", str(e))

        return Response(
            {
                "success": False,
                "message": str(e)
            },
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
        
        
        # =========================================
# GET ISSUED BOOK DETAIL
# =========================================
@api_view(["GET"])
def get_issued_book_detail(request, pk):

    try:

        issued = Issuedbook.objects.select_related(
            "student", "book"
        ).get(id=pk)

        serializer = IssuedBookSerializer(
            issued,
            context={"request": request}
        )

        return Response(
            {
                "success": True,
                "issued_book": serializer.data
            },
            status=status.HTTP_200_OK
        )

    except Issuedbook.DoesNotExist:

        return Response(
            {
                "success": False,
                "message": "Record not found"
            },
            status=status.HTTP_404_NOT_FOUND
        )

    except Exception as e:

        print("ERROR in get_issued_book_detail:", str(e))

        return Response(
            {
                "success": False,
                "message": str(e)
            },
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


# =========================================
# RETURN BOOK + UPDATE FINE
# =========================================
from django.utils import timezone  # ✅ import karo top pe

@api_view(["POST"])
def return_issued_book(request, pk):

    try:
        issued = Issuedbook.objects.select_related("book").get(id=pk)
    except Issuedbook.DoesNotExist:
        return Response({"success": False, "message": "Record not found"}, status=status.HTTP_404_NOT_FOUND)

    if issued.is_returned:
        return Response({"success": False, "message": "Book already returned"}, status=status.HTTP_400_BAD_REQUEST)

    fine = request.data.get("fine", 0)

    issued.is_returned = True
    issued.fine        = fine
    issued.returned_at = timezone.now()  # ✅ exact return time save
    issued.save()

    book           = issued.book
    book.quantity += 1
    book.is_issued = False
    book.save()

    return Response({"success": True, "message": "Book returned successfully"}, status=status.HTTP_200_OK)

# =========================================
# GET STUDENT ISSUED BOOK HISTORY
# =========================================
@api_view(["GET"])
def get_student_issued_history(request, student_id):

    print("STUDENT ID RECEIVED:", student_id)  # ✅ terminal mein dekho

    try:
        student = Student.objects.get(student_id=student_id)
        print("STUDENT FOUND:", student)

    except Student.DoesNotExist:
        print("STUDENT NOT FOUND")
        return Response(
            {"success": False, "message": "Student not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    issued_books = Issuedbook.objects.select_related(
        "book"
    ).filter(student=student).order_by("-issued_at")

    print("ISSUED BOOKS COUNT:", issued_books.count())

    serializer = IssuedBookSerializer(
        issued_books,
        many=True,
        context={"request": request}
    )

    return Response(
        {
            "success":      True,
            "student":      {
                "student_id": student.student_id,
                "full_name":  student.full_name,
                "email":      student.email,
                "mobile":     student.mobile,
            },
            "issued_books": serializer.data
        },
        status=status.HTTP_200_OK
    )
    
    
    # =========================================
# ADMIN DASHBOARD STATS
# =========================================
@api_view(["GET"])
def get_dashboard_stats(request):

    try:

        total_students  = Student.objects.count()
        active_students = Student.objects.filter(is_active=True).count()
        blocked_students = Student.objects.filter(is_active=False).count()

        total_books     = Book.objects.count()
        available_books = Book.objects.filter(quantity__gt=0).count()
        out_of_stock    = Book.objects.filter(quantity=0).count()

        total_issued    = Issuedbook.objects.count()
        currently_issued = Issuedbook.objects.filter(is_returned=False).count()
        returned        = Issuedbook.objects.filter(is_returned=True).count()

        total_categories = Category.objects.filter(is_active=True).count()
        total_authors    = Author.objects.count()

        return Response(
            {
                "success": True,
                "stats": {
                    "students": {
                        "total":   total_students,
                        "active":  active_students,
                        "blocked": blocked_students,
                    },
                    "books": {
                        "total":        total_books,
                        "available":    available_books,
                        "out_of_stock": out_of_stock,
                    },
                    "issued": {
                        "total":            total_issued,
                        "currently_issued": currently_issued,
                        "returned":         returned,
                    },
                    "categories": {
                        "total": total_categories,
                    },
                    "authors": {
                        "total": total_authors,
                    },
                }
            },
            status=status.HTTP_200_OK
        )

    except Exception as e:
        print("DASHBOARD ERROR:", str(e))
        return Response(
            {"success": False, "message": str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
        # =========================================
# STUDENT — MY ISSUED BOOKS
# =========================================
@api_view(["GET"])
def get_my_issued_books(request, student_id):

    try:
        student = Student.objects.get(student_id=student_id)

    except Student.DoesNotExist:
        return Response(
            {"success": False, "message": "Student not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    issued_books = Issuedbook.objects.select_related(
        "book"
    ).filter(student=student).order_by("-issued_at")

    serializer = IssuedBookSerializer(
        issued_books,
        many=True,
        context={"request": request}
    )

    # STATS
    total_issued     = issued_books.count()
    not_returned_yet = issued_books.filter(is_returned=False).count()
    total_fine       = sum(
        item.fine for item in issued_books if item.fine
    )

    return Response(
        {
            "success":         True,
            "total_issued":    total_issued,
            "not_returned_yet": not_returned_yet,
            "total_fine":      total_fine,
            "issued_books":    serializer.data
        },
        status=status.HTTP_200_OK
    )
        