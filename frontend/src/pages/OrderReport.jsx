import React, { useEffect, useState } from 'react'
import AdminLayout from '../Components/AdminLayout'
import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import { SquareChartGantt } from 'lucide-react'

const OrderReport = () => {
    const [formData, setFormData] = useState({
        from_date: '',
        to_date: '',
        status: 'all',
    })
    const [orders, setOrders] = useState([])
    const adminUser = localStorage.getItem('adminUser')
    const navigate = useNavigate()

    useEffect(() => {
        if (!adminUser) {
            navigate('/admin-login')
        }
    }, [adminUser, navigate])

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await fetch(
                'http://127.0.0.1:8000/api/order-between-dates/',
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData),
                }
            )

            const data = await response.json()

            if (response.ok) {
                setOrders(data)
            } else {
                toast.error('Something went wrong')
            }
        } catch (error) {
            console.log(error)
            toast.error('Error connecting to server')
        }
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    return (
        <AdminLayout>
            <ToastContainer position="top-center" autoClose={2000} toastStyle={{ fontSize: '14px', width: '320px', minHeight: '50px' }}/>

            {/* Header */}
            <div className="py-3 px-5 shadow-sm bg-white">
                <p className="text-2xl sm:text-xl text-black flex items-center justify-center gap-2 font-bold">
                    <SquareChartGantt style={{ color: 'blue' }} />
                    Between Dates Report
                </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mb-4">
                <div className="row mb-3">
                    <div className="col-md-4">
                        <label>From Date</label>
                        <input
                            type="date"
                            name="from_date"
                            onChange={handleChange}
                            className="form-control"
                            required
                        />
                    </div>

                    <div className="col-md-4">
                        <label>To Date</label>
                        <input
                            type="date"
                            name="to_date"
                            onChange={handleChange}
                            className="form-control"
                            required
                        />
                    </div>

                    <div className="col-md-4">
                        <label>Status</label>
                        <select
                            name="status"
                            onChange={handleChange}
                            className="form-control"
                            required
                        >
                            <option value="all">All</option>
                            <option value="not_confirmed">Order Not Confirmed</option>
                            <option value="Order Confiremd">Order Confirmed</option>
                            <option value="Ordered Canclled">Order Canclled</option>
                            <option value="Food Delivered">Food Delivered</option>
                            <option value="Food Pickcup">Food Pickup</option>
                            <option value="Food Being Prapered">Food Beings Preparaed</option>
                        </select>
                    </div>
                </div>

                <div className="text-center">
                    <button className="btn btn-primary" type="submit">
                        Submit
                    </button>
                </div>
            </form>

            {/* Orders Table */}
            {orders.length > 0 && (
                <div className="container px-4">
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
                                                : 'N/A'}
                                        </td>
                                        <td className="d-flex justify-content-center gap-2">
                                            <a
                                                href={`/admin-view-order-detial/${order.order_number}`}
                                                className="btn btn-sm btn-info"
                                            >
                                                View Details
                                            </a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </AdminLayout>
    )
}

export default OrderReport