from django.shortcuts import render,get_list_or_404
from rest_framework.decorators import api_view
from django.contrib.auth import authenticate
from rest_framework.response import Response
from rest_framework import status
from .models import *
from .serializers import *
# Create your views here.

@api_view(['POST'])
def admin_login_api(request):
    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(username=username,password=password)

    if user is not None and user.is_staff:
        return Response({'message':"login successful" ,"username":username},status=status.HTTP_200_OK)
    return Response({"message":"invalid Credentials"},status=status.HTTP_401_UNAUTHORIZED)


@api_view(['POST'])
def add_category(request):
    category_name = request.data.get('category_name')
    
    Category.objects.create(category_name= category_name)
    return Response({"message":"Category has been created"  },status=status.HTTP_201_CREATED)


@api_view(['GET'])
def list_category(request):
    categories = Category.objects.all()
    serializer = CategorySerializer(categories,many=True)
    return Response(serializer.data)


from rest_framework.decorators import parser_classes
from rest_framework.parsers import MultiPartParser, FormParser
from .serializers import FoodSerializer

@api_view(['POST'])
@parser_classes([MultiPartParser,FormParser])
def add_food_item(request):
    serializer = FoodSerializer(data= request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"message" : "food item has been added"},status=201)

    return Response({"message":"someting went wrong"  },status=400)


@api_view(['GET'])
def list_foods(request):
    food = Food.objects.all()
    serializer = FoodSerializer(food, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def food_search(request):
    query = request.GET.get("q",'')
    food = Food.objects.filter(item_name__icontains=query)
    serializer = FoodSerializer(food, many=True)
    return Response(serializer.data)

from django.db.models import Count
from random import sample

@api_view(['GET'])
def random_foods(request):
    foods_count = Food.objects.count()
    if foods_count <= 9:
        limited_foods = Food.objects.all()
    else:
        random_ids = sample(list(Food.objects.values_list('id', flat=True)), 9)
        limited_foods = Food.objects.filter(id__in=random_ids)
    
    serializer = FoodSerializer(limited_foods, many=True)
    return Response(serializer.data)

from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth.hashers import make_password,check_password
from .models import User
from django.db.models import Q

@api_view(['POST'])
def register_user(request):

    first_name = request.data.get('firstname')
    last_name = request.data.get('lastname')
    email = request.data.get('email')
    phone_no = request.data.get('phoneno')
    password = request.data.get('password')

    if User.objects.filter(email=email).exists() or User.objects.filter(mobile=phone_no).exists():

        return Response(
            {"message": "Email or Mobile No already registered"},
            status=400
        )

    User.objects.create(
        first_name=first_name,
        last_name=last_name,
        email=email,
        password=make_password(password),
        mobile=phone_no
    )

    return Response( {"message": "User registered successfully"},status=201)



@api_view(['POST'])
def login_user(request):
    identifire = request.data.get('emailcont')
    password = request.data.get('password')

    try:
        user = User.objects.get(Q(email=identifire) |  Q(mobile=identifire))
        if check_password(password,user.password):
            return Response({"message":"Login Successful","userId":user.id,"userName":f"{user.first_name} {user.last_name}"},status=200)
        else:
            return Response({"message":"Invalid credentials"},status=401)
    
    except:
        return Response({"message":"Invalid credentials"},status=401)

from django.shortcuts import get_object_or_404

@api_view(['GET'])
def single_food_detail(request, id):
    food = get_object_or_404(Food, id=id)
    serializer = FoodSerializer(food)
    return Response(serializer.data)
    
@api_view(['POST'])
def add_to_cart(request):
    user_id = request.data.get('userId')
    food_id = request.data.get('foodId')

    try:
        user = User.objects.get(id=user_id)
        food = Food.objects.get(id=food_id)

        order, created = Order.objects.get_or_create(
            user=user,
            food=food,
            is_order_placed=False,
            defaults={'quantity': 1}
        )

        if not created:
            order.quantity += 1
            order.save()

        return Response(
            {"message": "Food added to cart successfully"},
            status=200
        )

    except Exception as e: return Response( {"message": str(e)},status=404)


@api_view(['GET'])
def get_cart_items(request,user_id):
    orders=Order.objects.filter(user_id=user_id,is_order_placed=False).select_related('food')
    serializer = CartOrderSerializers(orders,many=True)
    return Response(serializer.data)


@api_view(['PUT'])
def update_cart_quantity(request):
    order_id = request.data.get('orderId')
    quantity = request.data.get('quantity')

    try:
        order = Order.objects.get(id=order_id, is_order_placed=False)
        order.quantity = quantity
        order.save()

        return Response({"message:quantity update succesfully"}, status=200)
        

    except :
        return Response( {"something went wrong"},status=404)

@api_view(['DELETE'])
def delete_cart_item(request,order_id):
    try:
        order = Order.objects.get(id=order_id, is_order_placed=False)
        order.delete()

        return Response({"message:Item deleted form cart"}, status=400)
    except :
        return Response( {"something went wrong"},status=404)
    
import random


def make_unique_order_number():
    while True:
        num = str(random.randint(1000000000,9999999999)) 
        if not OrderAddress.objects.filter(order_number=num).exists():
            return num
            
@api_view(['POST'])
def place_order(request):
    user_id = request.data.get('userId')
    address = request.data.get('address')
    payment_mode = request.data.get('paymentMode')
    card_number = request.data.get('cardNumber')
    expiry = request.data.get('expiry')
    cvv = request.data.get('cvv')

    try:
        order = Order.objects.filter(user_id=user_id, is_order_placed=False)
        order_number = make_unique_order_number()

        order.update(order_number=order_number,is_order_placed=True)

        OrderAddress.objects.create(
            user_id=user_id,
            order_number=order_number,
            address=address,
            
            
        )

        PaymentDetail.objects.create(
            user_id = user_id,
            order_number = order_number,
            payment_mode = payment_mode,
            card_number = card_number if payment_mode == 'online' else None,
            expiry_date = expiry if payment_mode == 'online' else None,
            cvv = cvv if payment_mode == 'online' else None,


        )

        return Response({"message":f"oerder placed succefully! order no :{order_number}"},status=201)

    except Exception as e:
        print("ERROR =", e)
        return Response(
            {"message": str(e)},
            status=400
        )


@api_view(['GET'])
def user_order(request, user_id):
    orders = OrderAddress.objects.filter(user_id=user_id).order_by('-id')
    serializer = MyOrdersListSerializer(orders, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def order_by_order_number(request,order_number):
    orders = Order.objects.filter(order_number=order_number, is_order_placed=True).select_related('food')
    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def get_order_address(request, order_number):
    address = OrderAddress.objects.get(order_number=order_number)
    serializer = OrderAddressSerializer(address)
    return Response(serializer.data)

from django.shortcuts import render
def generate_invoice(request,order_number):
    orders = Order.objects.filter(order_number=order_number, is_order_placed=True).select_related('food')
    address = OrderAddress.objects.get(order_number=order_number)
    
    grand_total = 0
    order_data = []

    for order in orders:
        total_price =order.food.item_price * order.quantity
        grand_total+=total_price
        order_data.append({
            'food' :order.food,
            'quantity' :order.quantity,
            'total_price' :total_price
        })
    return render(request, 'invoice.html',{
        'order_number':order_number,
        'address':address,
        'grand_total':grand_total,
        'orders':order_data
    })


@api_view(['GET'])
def get_user_profile(request,user_id):
    user = User.objects.get(id=user_id)
    serializer = UserSerializer(user)
    return Response(serializer.data)


@api_view(['PUT'])
def update_user_profile(request,user_id):
    user = User.objects.get(id=user_id)
    serializer = UserSerializer(user, data= request.data,partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response({"message:profile updated succefully!"}, status=200)
    return Response(serializer.error,status=400)
@api_view(['PUT'])
def change_user_password(request, user_id):
    current_pass = request.data.get('currentPassword')
    new_pass = request.data.get('newPassword')

    if not current_pass or not new_pass:
        return Response({"message": "Both current and new password are required"}, status=400)

    try:
        user = User.objects.get(id=user_id)

        if not check_password(current_pass, user.password):
            return Response({"message": "Current password is incorrect"}, status=400)

        # Hash and save the new password
        user.password = make_password(new_pass)
        user.save()

        return Response({"message": "Password changed successfully!"}, status=200)

    except User.DoesNotExist:
        return Response({"message": "User not found"}, status=404)
    

@api_view(['GET'])
def orders_not_confirmed(request):
    orders = OrderAddress.objects.filter(order_final_status__isnull=True).order_by('-order_time')
    serializer = OrderSummarySerializer(orders, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def orders_confirmed(request):
    orders = OrderAddress.objects.filter(order_final_status = "Order Confiremd").order_by('-order_time')
    serializer = OrderSummarySerializer(orders, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def food_being_prapered(request):
    orders = OrderAddress.objects.filter(order_final_status= "Food Being Prapered").order_by('-order_time')
    serializer = OrderSummarySerializer(orders, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def food_pickup(request):
    orders = OrderAddress.objects.filter(order_final_status= "Food Pickcup").order_by('-order_time')
    serializer = OrderSummarySerializer(orders, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def food_delivered(request):
    orders = OrderAddress.objects.filter(order_final_status= "Food Delivered").order_by('-order_time')
    serializer = OrderSummarySerializer(orders, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def order_canclled(request):
    orders = OrderAddress.objects.filter(order_final_status= "Ordered Canclled").order_by('-order_time')
    serializer = OrderSummarySerializer(orders, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def all_orders(request):
    orders = OrderAddress.objects.all().order_by('-order_time')
    serializer = OrderSummarySerializer(orders)
    return Response(serializer.data)

@api_view(['POST'])
def order_between_dates(request):
    from_date = request.data.get('from_date')
    to_date = request.data.get('to_date')
    status = request.data.get('status')

    # Filter orders by date range
    orders = OrderAddress.objects.filter(order_time__date__range=[from_date, to_date])

    # Filter by status
    if status == 'not_confirmed':
        orders = orders.filter(order_final_status__isnull=True)
    elif status != 'all':
        orders = orders.filter(order_final_status=status)

    # Serialize queryset
    serializer = OrderSummarySerializer(orders.order_by('-order_time'), many=True)
    return Response(serializer.data, status=200)


@api_view(['GET'])
def view_order_detials(request,order_number):
    try:
        order_address = OrderAddress.objects.select_related('user').get(order_number=order_number)
        ordered_foods = Order.objects.select_related('food').filter(order_number=order_number).first()
        tracking = FoodTracking.objects.filter(order_number=order_number)
   
    except Exception as e:
      print("ERROR =>", e)
      return Response({'error': str(e)}, status=404)

    return Response({
        'order' :OrderDetialSerializer(order_address).data,
        'foods' : OrderFoodSerializer(ordered_foods,many=True).data,
        'tracking': FoodTrackingSerializer(tracking,many=True).data
    })

