import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PublicLayout from "../Components/PublicLayout";

const OrderDetails = () => {
    const userId = localStorage.getItem("userId");
    const { order_number } = useParams();
    const navigate = useNavigate();

    const [orderItems, setOrderItems] = useState([]);
    const [orderAddress, setOrderAddress] = useState(null);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        if (!userId) {
            navigate("/login");
            return;
        }

        fetch(`http://127.0.0.1:8000/api/orders/by_order_number/${order_number}/`)
            .then((res) => res.json())
            .then((data) => {
                setOrderItems(data);
                const totalAmount = data.reduce(
                    (sum, item) => sum + item.food.item_price * item.quantity,
                    0
                );
                setTotal(totalAmount);
            })



        fetch(`http://127.0.0.1:8000/api/order_address/${order_number}/`)
            .then((res) => res.json())
            .then((data) => {
                setOrderAddress(data);

            })
    }, [order_number, userId, navigate]);



    return (
        <PublicLayout>
            <div className="container py-5">
                <h3 className="mb-4 text-primary">
                    <i className="fas fa-receipt me-2"></i> Order # {order_number} Delivered
                </h3>

                {orderAddress && (
                    <div className="mb-4">
                        <h5>Delivery Address:</h5>
                        <p>
                            {orderAddress.address_line}, {orderAddress.city}, {orderAddress.state} - {orderAddress.zip_code}
                        </p>
                    </div>
                )}

                <div className="row">
                    <div className="col-md-8">
                        {orderItems.length === 0 ? (
                            <p>No items found for this order.</p>
                        ) : (
                            orderItems.map((item, index) => (
                                <div key={index} className="card mb-3 shadow-sm">
                                    <div className="row g-0 align-items-center p-2">
                                        <div className="col-md-4">
                                            <img
                                                src={`http://127.0.0.1:8000${item.food.image}`}
                                                alt={item.food.name}
                                                className="img-fluid rounded"
                                            />
                                        </div>
                                        <div className="col-md-8">
                                            <div className="card-body">
                                                <h5 className="card-title">{item.food.item_name} ({item.food.item_quantity} plate)</h5>

                                                <p className="card-text mb-1">
                                                    {item.food.item_description}
                                                </p>
                                                <p className="card-text">
                                                    <strong>Price: </strong>₹{item.food.item_price * item.quantity}
                                                </p>
                                                <p className="card-text mb-1">
                                                    <strong>Quantity: </strong>{item.quantity}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="col-md-4">
                        {orderAddress && (
                            <div className="card p-3 shadow-sm border-0 bg-light">
                                <h5 className="fw-semibold mb-3">
                                    <i className="fas fa-map-marker-alt me-2 text-danger"></i> Delivery Detials
                                </h5>
                                <p><strong>Date:</strong> {new Date(orderAddress.order_time).toLocaleString()}</p>
                                <p><strong>Address:</strong> {orderAddress.address}</p>
                                <p><strong>Status:</strong> {orderAddress.order_final_status || "Waiting for restaurant details"}</p>
                                <p><strong>Payment Mode:</strong><span className="badge bg-info text-dark"></span></p>
                                <p><strong>Total</strong> ₹{total}</p>

                                <a href={`http://127.0.0.1:8000/api/invoice/${order_number}/`} target="_blank" className="btn btn-primary w-100 my-2">
                                    <i className="fas fa-file-invoice me-2"></i>
                                    Invoice
                                </a>

                                <a href=""  className="btn btn-danger w-100 my-2">
                                    <i className="fas fa-times-circle me-2"></i>
                                    Cancle order
                                </a>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
};

export default OrderDetails;