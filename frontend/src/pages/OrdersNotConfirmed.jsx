import React, { useEffect, useState } from 'react'
import AdminLayout from '../Components/AdminLayout'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Database, SquareChartGantt } from 'lucide-react'

const OrdersNotConfirmed = () => {
    const [orders, setOrders] = useState([])
    const adminUser = localStorage.getItem('adminUser');
    const navigate = useNavigate()

    useEffect(() => {

        if (!adminUser) {
            navigate('/admin-login');
            return;
        }


        fetch('http://127.0.0.1:8000/api/orders-not-confirmed/')
            .then(res => res.json())
            .then(data => {
                setOrders(data)

            })
    }, [])


    return (
        <AdminLayout>

            {/* Header */}
            <div className="py-3 px-5 shadow-sm bg-white">
                <p className='text-2xl sm:text-xl text-black flex items-center justify-center gap-2 font-bold'>
                    <SquareChartGantt color='blue' />
                    Detial Of Order Not Confirmed
                </p>
            </div>

            {/* Top Info */}
            <div className='flex flex-row-reverse gap-3 items-center m-6'>
                <p className='bg-green-600 px-2 py-1 rounded text-white text-sm text-center'>
                    {orders.length}
                </p>
                <p className='text-md flex items-center gap-2 text-black font-semibold'>
                    <Database size={20} /> Total Not Confirm orders
                </p>
            </div>

            {/* Main Content */}
            <div className="container px-4">


                {/* Table */}
                <div className="table-responsive mt-3">
                    <table className="table table-hover table-bordered shadow-sm">

                        <thead className="table-dark text-center">
                            <tr>
                                <th>Sr.No</th>
                                <th>Order Number</th>
                                <th>Order Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody className="text-center">
                            {orders.map((order, index) => (
                                <tr key={order.id}>
                                    <td>{index + 1}</td>
                                    <td>{order.order_number}</td>
                                    <td>
                                        {order.order_time
                                            ? new Date(order.order_time).toLocaleString()
                                            : "N/A"}
                                    </td>
                                    <td className="d-flex justify-content-center gap-2">
                                        <a href={`/admin-view-order-detial/${order.order_number}`} className="btn btn-sm btn-info">
                                            View Detials
                                        </a>
                                        
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>

            </div>

        </AdminLayout>
    )
}

export default OrdersNotConfirmed