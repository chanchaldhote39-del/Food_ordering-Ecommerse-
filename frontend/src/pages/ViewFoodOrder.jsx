import React, { useEffect, useState } from 'react'
import AdminLayout from '../Components/AdminLayout'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { Database, SquareChartGantt } from 'lucide-react'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const ViewFoodOrder = () => {

    const {orderNumber} = useParams()
     const adminUser = localStorage.getItem('adminUser')
        const navigate = useNavigate()
        const [data, setData] = useState(null);
    
useEffect(() => {
    if (!adminUser) {
        navigate('/admin-login');
        return;
    }

    fetch(`http://127.0.0.1:8000/api/view-order-detial/${orderNumber}/`)
        .then(res => res.json())
        .then(data => {
            console.log(data);
            setData(data);
        });

}, [orderNumber, adminUser, navigate]);


   if (!data) {
    return (
        <AdminLayout>
            <p className='text-center mt-5'>Loading...</p>
        </AdminLayout>
    );
}

if (data.error) {
    return (
        <AdminLayout>
            <h4>{data.error}</h4>
        </AdminLayout>
    );
}

const { order, foods, tracking } = data;

    return (
        <AdminLayout>
            <ToastContainer position="top-center" autoClose={2000} toastStyle={{ fontSize: '14px', width: '320px', minHeight: '50px' }} />

            {/* Header */}
            <div className="container mt-4">
                <h3 className='text-center text-primary mb-4'>Order Detials #{orderNumber}</h3>
                 <div className='row'>
                    <div className='col-md-6'>
                        <h5>User Info</h5>
                        <table className='table table-bordered'>
                            <tbody>
                                <tr><th>First Name</th><td>{order.user_first_name}</td></tr>
                                <tr><th>Last Name</th><td>{order.user_last_name}</td></tr>
                                <tr><th>Email</th><td>{order.user_email}</td></tr>
                                <tr><th>Mobile</th><td>{order.user_mobile}</td></tr>
                                <tr><th>Delivery Address Name</th><td>{order.address}</td></tr>
                                <tr><th>Order Time</th><td>{new Date(order.order_time).toLocaleString()}</td></tr>
                                <tr><th>final status</th><td>{order.order_final_status || "pending"}</td></tr>
                            </tbody>

                        </table>
                    </div>



                    <div className='col-md-6'>
                        <h5>User Info</h5>
                        <table className='table table-bordered'>
                            <tbody>
                                <tr><th>First Name</th><td>{order.user_first_name}</td></tr>
                                <tr><th>Last Name</th><td>{order.user_last_name}</td></tr>
                                <tr><th>Email</th><td>{order.user_email}</td></tr>
                                <tr><th>Mobile</th><td>{order.user_mobile}</td></tr>
                                <tr><th>Delivery Address Name</th><td>{order.address}</td></tr>
                                <tr><th>Order Time</th><td>{new Date(order.order_time).toLocaleString()}</td></tr>
                                <tr><th>final status</th><td>{order.order_final_status || "pending"}</td></tr>
                            </tbody>

                        </table>
                    </div>
                 </div>
            
            </div>

        </AdminLayout>
    )
}

export default ViewFoodOrder