from django.urls import path
from . import views

urlpatterns = [
    path('admin-login/',views.admin_login_api),
    path('add-category/',views.add_category),
    path('list-category/',views.list_category),
    path('add-food-item/',views.add_food_item),
    path('foods/',views.list_foods),
    path('food_search/',views.food_search),
    path('random_foods',views.random_foods),
    path('register/',views.register_user),
    path('login/',views.login_user),
    path('single_food/<int:id>/',views.single_food_detail),
    path('cart/add/',views.add_to_cart),
    path('cart/<int:user_id>/',views.get_cart_items),
    path('cart/update_quantity/', views.update_cart_quantity),
    path('cart/delete/<int:order_id>/', views.delete_cart_item),
    path('place_order/', views.place_order),
    path('orders/<int:user_id>/', views.user_order),
    path('orders/by_order_number/<str:order_number>/',views.order_by_order_number),
    path('order_address/<str:order_number>/',views.get_order_address),
    path('invoice/<str:order_number>/',views.generate_invoice),
    path('user/<int:user_id>/',views.get_user_profile),
    path('user/update/<int:user_id>/',views.update_user_profile),
    path('change_password/<int:user_id>/',views.change_user_password),
    path('orders-not-confirmed/',views.orders_not_confirmed),
    path('orders-confirmed/',views.orders_confirmed),
    path('food_being_prapered/',views.food_being_prapered),
    path('foodpickup/',views.food_pickup),
    path('orders-delivered/',views.food_delivered),
    path('orders_canclled/',views.order_canclled),
    path('all-foods/',views.all_orders),
    path('order-between-dates/',views.order_between_dates),
    path('view-order-detial/<str:order_number>/',views.view_order_detials),



]