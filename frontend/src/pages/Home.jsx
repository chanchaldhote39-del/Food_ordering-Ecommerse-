import React, { useEffect, useState } from 'react'
import PublicLayout from '../Components/PublicLayout'
import '../styles/home.css';
import { Link } from 'react-router-dom';
import { FaTimesCircle } from 'react-icons/fa';
import { LuShoppingBasket } from 'react-icons/lu';

const Home = () => {


  const [foods, setFoods] = useState([]);
  
  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/random_foods`)
      .then(res => res.json())
      .then(data => setFoods(data))
  }, [])  // Dependency array should be here

  return (
    <PublicLayout>

      <section className='hero py-5' style={{ backgroundImage: "url('/images/food_image3.jpg')" }}>
        <div style={{ backgroundColor: "rgba(0,0,0,0.5)", padding: "30px 10px", borderRadius: "10px" }}>
          <h1 className='display-4'>Quick and hot food deliver to you</h1>
          <p className='lead text-center'>Craving something tasty? Let's get it to your door!</p>
          <form method='GET' action='/search' className='d-flex mt-3' style={{ maxWidth: "600px", margin: "0 auto" }}>
            <input type="text" name='q' placeholder='I would like to eat...' className='form-control'
              style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
            />
            <button className='btn btn-warning px-4'>Search</button>
          </form>
        </div>
      </section>

      <section>

        <h2 className='mt-10 text-lg' style={{ color: 'blue', textAlign: 'center', margin: 20, }}>Most Love Dishes This Month <span className='py-1.5 text-lg rounded px-3 font-bold curser-pointer bg-red-600 text-white'>Top Picks</span></h2>

        <div className="container mt-10 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Single Card */}
          {foods.length === 0 ? (
            <p className='text-3xl text-center '>
              No Foods found
            </p>
          ) : (
            foods.map((food, index) => (
              <div
                key={food.id || index}
                style={{ boxShadow: "0 4px 6px rgba(0,0,0,0.3)" }}
                className="bg-white shadow-lg rounded-lg overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-xl"
              >
                {/* Image */}
                <img
                  src={`http://127.0.0.1:8000${food.image}`}
                  alt={food.item_name}
                  className="w-full h-35 object-cover"
                />

                {/* Content */}
                <div className="p-4 pt-0 flex flex-col justify-between h-25" >
                  <div className='mb-0'>
                    <Link
                      to={`/food/${food.id}`}
                      className="text-lg font-semibold text-gray-800 hover:text-blue-500"
                    >
                      {food.item_name}
                    </Link>
                    <p className="text-sm text-gray-600 mt-1">
                      {food.item_description?.slice(0, 40)}....
                    </p>
                  </div>
                </div>

                {/* Price & Button */}
                <div className="flex items-center justify-between px-4 pb-2">
                  <p className="text-lg font-semibold text-black">
                    ₹ {food.item_price}
                  </p>

                  {food.is_available ? (
                    <Link to={`/food/${food.id}`}
                      style={{ fontSize: 15 }}
                      className="border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white flex items-center gap-2 py-1 px-3 rounded transition-colors duration-300"
                    >
                      <LuShoppingBasket className="text-base" />
                      Order Now
                    </Link>
                  ) : (
                    <button
                      style={{ fontSize: 15 }} title='This food currently unavaible try again later'
                      className="border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white flex items-center gap-2 py-0 px-2 rounded transition-colors duration-300"
                    >
                      <FaTimesCircle className="text-base" />
                      Now Unavailable
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>


      <section className='py-5 bg-dark mt-20 text-white'>
        <div className='container text-center'>
          <h2>Ordering in 3 simple Steps</h2>
          <div className='row  mt-4'>
            <div className='col-md-4'>
              <h4>1. pick a dish you love</h4>
              <p>Explore hundreds of mouth-watering options and choose what youcr</p>
            </div>

            <div className='col-md-4'>
              <h4>2. Share Your Location</h4>
              <p>Tell us where you are, and we'll handle the rest</p>
            </div>

            <div className='col-md-4'>
              <h4>3. Enjoy doorstep delivery</h4>
              <p>Relax while your meal arrives fast ad fresh - pay when it's delivered</p>
            </div>

          </div>

          <p className='mt-15'>Pay easily with cash on delivery - hassle-free!</p>

        </div>

      </section>


      <section className='py-5 bg-warning text-dark text-center'>
            <h4>Ready to Satisfy Hunger?</h4>
            <Link to='' className='btn btn-dark btn-lg'>Browser Full Menu</Link>
      </section>

    </PublicLayout>
  )
}

export default Home