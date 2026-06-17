import React from 'react'
import {BrowserRouter, Routes,Route} from 'react-router-dom'
import Home from './pages/home'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import AddCategory from './pages/AddCategory'
import ManageCategory from './pages/ManageCategory'
import AddFood from './pages/AddFood'
import ManageFood from './pages/ManageFood'
import SearchPage from './pages/SearchPage'
import Register from './Components/Register'
import Login from './Components/Login'
import FoodDetial from './pages/FoodDetial'
import Cart from './pages/Cart'
import PaymentPage from './pages/PaymentPage'
import MyOrders from './pages/myOrders'
import OrderDetials from './pages/OrderDetials'
import ProfilePage from './pages/ProfilePage'
import ChangePassword from './pages/ChangePassword'
import OrdersNotConfirmed from './pages/OrdersNotConfirmed'
import OrderConfiremd from './pages/OrderConfirmed'
import FoodbeingPrepared from './pages/FoodbeingPrepared'
import FoodPickup from './pages/FoodPickup'
import OrderCanclled from './pages/OrdersCanclled'
import AllOrders from './pages/AllOrders'
import FoodBeingsDelivered from './pages/FoodBeingsDelivered'
import OrderReport from './pages/OrderReport'
import ViewDetials from './pages/ViewDetials'
import ViewFoodOrder from './pages/ViewFoodOrder'


const App = () => {
  return (
    <>
    <Routes>

       <Route path='/' element={<Home/>} ></Route>
       <Route path='/admin-login' element={<AdminLogin/>} ></Route>
       <Route path='/admin-dashboard' element={<AdminDashboard/>}></Route>
       <Route path='/add-category' element={<AddCategory/>}></Route>
       <Route path='/manage-category' element={<ManageCategory/>}></Route>
       <Route path='/add-food' element={<AddFood/>}></Route>
       <Route path='/manage-food' element={<ManageFood/>}></Route>
       
       
       <Route path='/search' element={<SearchPage/>}></Route>
        <Route path='/register' element={<Register/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/food/:id' element={<FoodDetial/>}></Route>-
        <Route path='/cart' element={<Cart/>}></Route>
        <Route path='/payment' element={<PaymentPage/>}></Route>
        <Route path='/my-orders' element={<MyOrders/>}></Route>
        <Route path='/order-detials/:order_number' element={<OrderDetials/>}></Route>
        <Route path='/profile' element={<ProfilePage/>}></Route>
        <Route path='/change-password' element={<ChangePassword/>}></Route>

        <Route path='/order-not-confirm' element={<OrdersNotConfirmed/>}></Route>
        <Route path='/order-confirm' element={<OrderConfiremd/>}></Route>
        <Route path='/food-beings-prapered' element={<FoodbeingPrepared/>}></Route>
        <Route path='/food-pickup' element={<FoodPickup/>}></Route>
        <Route path='/order-canclled' element={<OrderCanclled/>}></Route>
        <Route path='/all-order' element={<AllOrders/>}></Route>
        <Route path='/food-being-delivered' element={<FoodBeingsDelivered/>}></Route>
        <Route path='/order-report' element={<OrderReport/>}></Route>
        <Route path='/admin-view-order-detial/:orderNumber' element={<ViewFoodOrder/>}></Route>


        


        
    </Routes>
    
    
    </>
  )
}

export default App