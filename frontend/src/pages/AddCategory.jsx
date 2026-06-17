import React, { useState } from 'react'
import AdminLayout from '../Components/AdminLayout'
import { IoAddCircleSharp } from "react-icons/io5";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'

const AddCategory = () => {
  const [categoryName, setAddCategoryName] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch('http://127.0.0.1:8000/api/add-category/', 
        {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category_name: categoryName })
      })

      const data = await response.json()

      if (response.status === 201) {
        toast.success(data.message)
        setAddCategoryName('')
      } else {
        toast.error("something went wrong")
      }

    } catch (error) {
      console.log(error)
      toast.error("error connecting to server")
    }
  }

  return (
    <AdminLayout>
      <ToastContainer position="top-center" autoClose={2000} />

      <div className="py-1 px-5 shadow-sm">
        <p className='text-lg sm:text-xl text-black flex items-center justify-center gap-2 font-bold'>
          <IoAddCircleSharp color='blue' />
          Add Category
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className='flex justify-center items-center mt-10 px-4'>
          
          <div className='flex flex-col p-5 sm:p-7 w-full max-w-md border rounded-xl shadow bg-white'>
            
            <label className='mb-2 text-black'>Category Name</label>

            <input
              type="text"
              placeholder='Enter category name'
              value={categoryName}
              onChange={(e) => setAddCategoryName(e.target.value)}
              className='border rounded-lg px-3 text-black py-2 outline-none focus:ring-2 focus:ring-blue-500'
            />

            <button className='mt-5 py-2 w-full text-white bg-blue-500 rounded hover:bg-blue-700 transition'>
              Add Category
            </button>

          </div>
        </div>
      </form>
    </AdminLayout>
  )
}

export default AddCategory
