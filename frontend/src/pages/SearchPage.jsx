import React, { useEffect, useState } from 'react';
import PublicLayout from '../Components/PublicLayout';
import { Link, useLocation } from 'react-router-dom';
import { LuShoppingBasket } from "react-icons/lu";
import { FaTimesCircle } from 'react-icons/fa';

const SearchPage = () => {
  const quary = new URLSearchParams(useLocation().search).get("q") || '';
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/food_search/?q=${quary}`)
      .then(res => res.json())
      .then(data => {
        setFoods(data)
      }, [quary])
  })
  return (
    <PublicLayout>
      {/* Page Title */}
      <div className="text-center text-2xl font-semibold mt-2 mb-2">
        Result For: <span className="text-blue-500">"{quary}"</span>
      </div>

      {/* Container */}
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
              <div className="p-4 pt-2 flex flex-col justify-between h-auto" >
                <div className='mb-0'>
                  <Link
                    to="#"
                    className="text-lg  font-semibold text-gray-800 hover:text-blue-500"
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
                  <button
                    style={{ fontSize: 13 }}
                    className="border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white flex items-center gap-2 py-1 px-3 rounded transition-colors duration-300"
                  >
                    <LuShoppingBasket className="text-base" />
                    Order Now
                  </button>
                ) : (
                  <button
                    style={{ fontSize: 13 }} title='This food currently unavaible try again later'
                    className="border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white flex items-center gap-2 py-1 px-2 rounded transition-colors duration-300"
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
    </PublicLayout>
  );
};

export default SearchPage;