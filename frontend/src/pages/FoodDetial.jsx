import React, { useEffect, useState } from 'react'
import PublicLayout from '../Components/PublicLayout'
import '../styles/home.css';
import { Link, useNavigate } from 'react-router-dom';
import { FaTimesCircle } from 'react-icons/fa';
import { useParams } from 'react-router-dom';
import Zoom from 'react-medium-image-zoom'
import 'react-medium-image-zoom/dist/styles.css'
import { ToastContainer, toast } from 'react-toastify';

const FoodDetial = () => {

    const userId = localStorage.getItem("userId")
    const [food, setFood] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate()

    useEffect(() => {
        fetch(`http://127.0.0.1:8000/api/single_food/${id}`)
            .then(res => res.json())
            .then(data => setFood(data))
    }, [id])  // Dependency array should be here

    const handleAddToCart = async (e) => {
        if(!userId){
            navigate('/login')
        }

        
    
        try {
          const response = await fetch('http://127.0.0.1:8000/api/cart/add/', 
            {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
            userId: userId,
            foodId: food.id
            })
          })
    
          const data = await response.json()
    
          if (response.status === 200) {
            toast.success(data.message || "Item added to cart")
            setTimeout(()=>{
                navigate('/cart');
            },2000)

        } else {
            toast.error(data.message ||  "something went wrong")
          }
    
        } catch (error) {
          console.log(error)
          toast.error("error connecting to server")
        }
      }














    if (!food) return <div>Looding.............</div>
    
    
    
    
    
    
    
    return (
        <PublicLayout>
            <ToastContainer position="top-center" autoClose={2000} toastStyle={{fontSize: '14px', width: '320px', minHeight: '50px'}} />
            <div className='container py-5'>
                <div className='row'>
                    <div className='col-md-5 text-center'>
                       <Zoom>
                        <img
                            src={`http://127.0.0.1:8000${food.image}`}
                            alt={food.item_name}
                            style={{ width: '100%  ', height: '300px' }}
                        />
                        </Zoom>
                    </div>

                    <div className="col-md-7 text-blue-600 text-left">
                        <h2>{food.item_name}</h2>
                        <p className='text-muted'>{food.item_description}</p >
                        <p ><strong>Category:</strong>{food.category_name}</p >
                        <h4>₹{food.item_price}</h4>
                        <p className='mt-3'>Shipping:<strong>Free</strong></p>

                        {food.is_available ? (
                            <button 
                            onClick={handleAddToCart}
                                style={{ fontSize: 15 }}
                                className="btn btn-warning font-bold btn-lg mt-3"
                            >
                               <i className='fas fa-cart-plus me-1'></i>
                               Add to cart
                            </button>
                        ) : (
                           <div title='this food item not avaible right now please try again latter'>

                              <button
                                style={{ fontSize: 16 }} title='This food currently unavaible try again later'
                                className="border-2 font-bold border-red-500 text-red-500 hover:bg-red-500 hover:text-white flex items-center gap-2 py-1.5 px-2 rounded transition-colors duration-300"
                               >
                                <FaTimesCircle className="text-base" />
                                Now Unavailable
                               </button>
                           </div>

                        )}

                    </div>

                </div>

            </div>

        </PublicLayout>
    )
}

export default FoodDetial