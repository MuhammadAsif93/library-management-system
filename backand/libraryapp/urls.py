from django.contrib import admin
from django.urls import path

from libraryapp.views import *

urlpatterns = [

    path('admin/', admin.site.urls),

    # ADMIN LOGIN
    path(
        "api/admin/login/",
        admin_login_api
    ),

    # CATEGORY APIs
    path(
        "api/categories/",
        get_categories
    ),

    path(
        "api/categories/add/",
        add_category
    ),

   path(
    "api/update_category/<int:id>/",
      update_category
      ),

  path(
    "api/delete_category/<int:id>/",
      delete_category
      ),

    # AUTHOR APIs
    path(
        "api/authors/add/",
        add_author
    ),

    path(
        "api/authors/",
        list_authors
    ),

    path(
        "api/update_author/<int:id>/",
        update_author
    ),

    path(
        "api/delete_author/<int:id>/",
        delete_author
    ),

    # BOOK APIs
    path(
        "api/books/add/",
        add_book
    ),

    path(
        "api/books/",
        list_books
    ),

    path(
        "api/update_book/<int:id>/",
        update_book
    ),

    path(
        "api/delete_book/<int:id>/",
        delete_book
    ),
    
     path(
        "api/admin/change-password/",
        admin_change_password
    ),
    
     path(
         "api/user/signup/",
         user_signup
     ),
     
     path(
         "api/user/login/",
         user_login
     ),
     
     path(
         "api/user/dashboard/",
         user_dashboard
     ),
     
     path(
       "api/user/books/",
        user_list_book
    ),
     path(
         "api/user/profile/",
         user_profile
     ),
     path("api/user/change_password/",
            user_change_password
         ),
     path(
      "api/admin/students/",
      list_registered_student
         ),

      path(
       "api/admin/block_student/<int:id>/",
        block_student
        ),

     path(
      "api/admin/activate_student/<int:id>/",
       activate_student
         ),
    # urls.py

        path(
    "api/students/by-id/",
    get_student_by_student_id
        ),

      path(
    "api/books/lookup/",
    lookup_book_for_issue
        ),

      path(
    "api/issue_lookup/",
    issue_book
    ), 
      
      path(
    "api/issued-books/",
    get_all_issued_books
     ),
      
      path("api/issued-books/<int:pk>/",
           get_issued_book_detail),
      
     path("api/issued-books/<int:pk>/return/",
          return_issued_book),
     
     path(
    "api/students/<str:student_id>/history/",
    get_student_issued_history
      ),
     
     path("api/dashboard/stats/",
          get_dashboard_stats),
     
     path(
    "api/students/<str:student_id>/my-issued-books/",
    get_my_issued_books
),
     
]