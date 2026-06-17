import React, { useEffect, useState } from 'react'
import PublicLayout from '../Components/PublicLayout'
import { useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { FaMinus, FaPlus, FaShoppingCart, FaTrash } from 'react-icons/fa'

const Cart = () => {
    const userId = localStorage.getItem("userId")
    const [cartItems, setCartItems] = useState([]);
    const [grandTotal, setGrandTotal] = useState(0);
    const navigate = useNavigate()

    useEffect(() => {
        if (!userId) {
            navigate('/login')
            return
        }


        fetch(`http://127.0.0.1:8000/api/cart/${userId}`)
            .then(res => res.json())
            .then(data => {
                setCartItems(data)
                const total = data.reduce((sum, item) => sum + item.food.item_price * item.quantity, 0)
                setGrandTotal(total);

            })

    }, [userId])

    const updateQuantity = async (orderId, newQty) => {
        if (newQty < 1) return;

        try {
            const response = await fetch('http://127.0.0.1:8000/api/cart/update_quantity/',
                {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        orderId: orderId,
                        quantity: newQty
                    })
                })



            if (response.status === 200) {
                const res = await fetch(`http://127.0.0.1:8000/api/cart/${userId}`);
                const updatedCart = await res.json();
                setCartItems(updatedCart);
                const total = updatedCart.reduce((sum, item) => sum + item.food.item_price * item.quantity, 0);
                setGrandTotal(total);

            } else {
                toast.error(data.message || "something went wrong")
            }

        } catch (error) {
            console.log(error)
            toast.error("error connecting to server")
        }
    }





    const deleteCartItem = async (orderId) => {
        const confirmDelete = window.confirm("Are you sure you whant to remove this Item from cart!")
        if (!confirmDelete) return;

        try {
            const response = await fetch(`http://127.0.0.1:8000/api/cart/delete/${orderId}/`,
                {
                    method: 'DELETE',
                   
                })



            if (response.status === 200) {
                const res = await fetch(`http://127.0.0.1:8000/api/cart/${userId}`);
                const updatedCart = await res.json();
                setCartItems(updatedCart);
                const total = updatedCart.reduce((sum, item) => sum + item.food.item_price * item.quantity, 0);
                setGrandTotal(total);

            } else {
                toast.error(data.message || "something went wrong")
            }

        } catch (error) {
            console.log(error)
            toast.error("error connecting to server")
        }
    }





    return (
        <PublicLayout>
            <ToastContainer position="top-center" autoClose={2000} toastStyle={{ fontSize: '14px', width: '320px', minHeight: '50px' }} />
            <div className='container py-5'>
                <h2 className='mb-4 d-flex align-items-center text-center' style={{ color: 'blue', justifyContent: 'center' }}><FaShoppingCart className='me-2' />Your Cart</h2>
                {cartItems.length === 0 ? (
                    <p className='text-center text-muted'>Your cart  is empty</p>
                ) : (

                    <>
                        <div className='row'>

                            {cartItems.map((item) => (
                                <div className='col-md-6 mb-4'>
                                    <div className='card shadow-sm'>
                                        <div className='row'>
                                            <div className='col-md-4'>
                                                <img src={`http://127.0.0.1:8000${item.food.image}`} className='img-fluid rounded-start' style={{ minHeight: '190px' }} />

                                            </div>

                                            <div className='col-md-8'>
                                                <div className='card-body'>
                                                    <h5 className='cart-title'>{item.food.item_name}</h5>
                                                    <h5 className='cart-text text-muted small'>{item.food.item_description}</h5>
                                                    <h5 className='fw-bold text-success'>₹{item.food.item_price}</h5>

                                                    <div>
                                                        <button className='btn btn-sm btn-outline-secondary me-2' disabled={item.quantity <= 1} onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                                            <FaMinus />
                                                        </button>
                                                        <span className='fw-bold px-2'>{item.quantity}</span>
                                                        <button className='btn btn-sm btn-outline-secondary ms-2' onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                                            <FaPlus />
                                                        </button>
                                                    </div>

                                                    <button className='btn d-flex align-items-center mt-2 btn-sm btn-outline-danger ' onClick={() => deleteCartItem(item.id)} >
                                                        <FaTrash className='me-2' />Remove
                                                    </button>



                                                </div>

                                            </div>

                                        </div>

                                    </div>


                                </div>

                            ))}

                        </div>


                        <div className='card p-4 mt-4 shadow-sm justify-items-end border-0'>
                            <h4 className='text-end'>
                                Total :₹ {grandTotal.toFixed(2)}
                            </h4>
                            <div className='text-end justify-items-end' onClick={()=>navigate('/payment')}>
                                <button className='btn btn-primary justify-end d-flex align-items-center mt-3 px-4 py-2z' style={{ justifyItems: 'center' }}><FaShoppingCart className='me-2' /> Proceed to Payment</button>

                            </div>
                        </div>

                    </>



                )}

            </div>

        </PublicLayout>
    )
}

export default Cart