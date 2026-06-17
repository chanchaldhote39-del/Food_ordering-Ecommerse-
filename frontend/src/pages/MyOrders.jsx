import React, { useEffect, useState } from "react";
import PublicLayout from "../Components/PublicLayout";
import { Link, useNavigate } from "react-router-dom";
import { FaBoxOpen, FaInfoCircle, FaMapMarkedAlt } from "react-icons/fa";

const MyOrders = () => {
    const userId = localStorage.getItem("userId");
    const [orders, setOrders] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (!userId) {
            navigate("/login");
            return;
        }

        fetch(`http://127.0.0.1:8000/api/orders/${userId}/`)
            .then((res) => res.json())
            .then((data) => setOrders(data))
            .catch((err) => console.error("Error fetching orders:", err));
    }, [userId, navigate]);

    return (
        <PublicLayout>
            <div
                className="container py-3 fs-2">
                {/* Header */}
                <div className="d-flex justify-content-center align-items-center gap-3 mb-5">
                    <FaBoxOpen size={50} className="text-warning" />
                    <h1 className="fw-bold mb-0">My Orders</h1>
                </div>

                {/* Empty State */}
                {orders.length === 0 ? (
                    <div className="text-center py-3">
                        <FaBoxOpen
                            size={50}
                            className="text-secondary mb-3"
                        />

                        <h3 className="fw-bold">No Orders Found</h3>

                        <p className="text-muted">
                            You haven't placed any orders yet.
                        </p>
                    </div>
                ) : (
                    orders.map((order, index) => (
                        <div
                            key={index}
                            className="card border-0 shadow-sm rounded-4 mb-4"
                            style={{
                                transition: "0.3s ease"
                            }}
                        >
                            <div className="card-body p-4">
                                <div className="d-flex flex-column flex-lg-row align-items-center justify-content-between gap-4">

                                    {/* Left Section */}
                                    <div className="d-flex align-items-center gap-4 flex-grow-1">

                                        <div
                                            className="rounded-circle d-flex justify-content-center align-items-center"
                                            style={{
                                                width: "60px",
                                                height: "60px",
                                                backgroundColor: "#FFF3CD",
                                                minWidth: "50px"
                                            }}
                                        >
                                            <FaBoxOpen
                                                size={40}
                                                className="text-warning"
                                            />
                                        </div>

                                        <div>
                                            <h4 className="fw-bold mb-2">
                                                Order #{order.order_number}
                                            </h4>

                                            <p className="text-muted mb-3 " style={{ fontSize: "18px" }}>
                                                Ordered On :{" "}
                                                {new Date(
                                                    order.order_time
                                                ).toLocaleString()}
                                            </p>

                                            <span
                                                className="badge px-3 py-2"
                                                style={{
                                                    fontSize:12,
                                                    backgroundColor: "#FFC107",
                                                    color: "#000",
                                                    borderRadius: "10px"
                                                }}
                                            >
                                                {order.order_final_status ||
                                                    "Waiting for Restaurant Confirmation"}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Right Buttons */}
                                    <div className="d-flex gap-3">

                                        <Link
                                            to="#"
                                            className="btn btn-outline-primary px-3 py-2 rounded-3"
                                            style={{ fontSize: "16px" }}
                                        >
                                            <FaMapMarkedAlt className="me-2" />
                                            Track
                                        </Link>

                                        <Link
                                            to={`/order-detials/${order.order_number}`}
                                            className="btn btn-dark px-3 py-2 rounded-3"
                                            style={{ fontSize: "16px" }}
                                        >
                                            <FaInfoCircle className="me-2"  />
                                            view  Details
                                        </Link>

                                    </div>

                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </PublicLayout>
    );
};

export default MyOrders;