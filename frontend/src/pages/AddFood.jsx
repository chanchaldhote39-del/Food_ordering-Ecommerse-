import React, { useState, useEffect } from 'react'
import AdminLayout from '../Components/AdminLayout'
import { IoAddCircleSharp } from "react-icons/io5";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
import { CatIcon } from 'lucide-react';

const AddFood = () => {
    const [categories, setCategories] = useState([])
    const [formData, setFormData] = useState({
        category: '',
        item_name: "",
        item_price: '',
        item_description: "",
        image: 'null',
        item_quantity: ""

    })
    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/list-category/')
            .then(res => res.json())
            .then(data => {
                setCategories(data)

            })
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }


    const handleFileChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            image: e.target.files[0]
        }))
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        const data = new FormData();

        data.append("category", formData.category)
        data.append("item_name", formData.item_name)
        data.append("item_description", formData.item_description)
        data.append("item_quantity", formData.item_quantity)
        data.append("item_price", formData.item_price)
        data.append("image", formData.image)


        try {

            const response = await fetch('http://127.0.0.1:8000/api/add-food-item/', {
                method: 'POST',
                body: data,
            })

            const result = await response.json()

            if (response.status === 201) {
                toast.success(result.message)


                setFormData({
                    category: '',
                    item_name: "",
                    item_price: '',
                    item_description: "",
                    image: null,
                    item_quantity: ""
                })


            } else {
                toast.error(result.message)
            }

        } catch (error) {
            console.log(error)
            toast.error("error connecting to server")
        }
    }
    return (
        <>
            <AdminLayout>
                <ToastContainer position="top-center" autoClose={2000} />

                <div className="py-1 px-5 shadow-sm">
                    <p className='text-lg sm:text-xl text-black flex items-center justify-center gap-2 font-bold'>
                        <IoAddCircleSharp color='blue' />
                        Add Food Item
                    </p>
                </div>

                <form onSubmit={handleSubmit} encType='multipart/form-data'>
                    <div className='flex justify-center items-center mt-10 px-4'>

                        <div className='flex flex-col p-5 sm:p-7 w-full max-w-md border rounded-xl shadow bg-white'>

                            <label className='mb-2 text-black'>Category Name</label>

                            <select
                                type='form-select'
                                name='category'
                                value={formData.category}
                                onChange={handleChange}
                                className='border rounded-lg px-3 text-black py-2 outline-none focus:ring-2 focus:ring-blue-500'
                            >
                                <option value="">select Category</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>{cat.category_name}</option>
                                ))}
                            </select>

                            <label className='mt-2 text-black'>Food Item Name</label>
                            <input
                                name='item_name'
                                type='text'
                                className='border rounded-lg px-3 text-black py-2 outline-none focus:ring-2 focus:ring-blue-500'
                                placeholder='Enter the food name'
                                value={formData.item_name}
                                onChange={handleChange}
                            />

                            <label className='mt-2 text-black'>Description</label>
                            <textarea
                                name='item_description'
                                type='text'
                                className='border rounded-lg px-3 text-black py-2 outline-none focus:ring-2 focus:ring-blue-500'
                                placeholder='Enter  food deascription'
                                value={formData.item_description}
                                onChange={handleChange}
                            />

                            <label className='mt-2 text-black'>Quantity</label>
                            <input
                                name='item_quantity'
                                type='number'
                                className='border rounded-lg px-3 text-black py-2 outline-none focus:ring-2 focus:ring-blue-500'
                                placeholder='e.g 2 pcs / Large'
                                value={formData.item_quantity}
                                onChange={handleChange}
                                required
                            />

                            <label className='mt-2 text-black'>Price (₹)</label>
                            <input
                                name='item_price'
                                type='number'
                                className='border rounded-lg px-3 text-black py-2 outline-none focus:ring-2 focus:ring-blue-500'
                                placeholder='Enter  food deascription'
                                step={.01}
                                value={formData.item_price}
                                onChange={handleChange}
                                required
                            />

                            <label className='mt-2 text-black'>Image</label>
                            <input
                                name='image'
                                type='file'
                                accept='image/*'
                                className='border rounded-lg px-3 text-black py-2 outline-none focus:ring-2 focus:ring-blue-500'
                                placeholder='Enter  food deascription'
                                onChange={handleFileChange}
                                required
                            />


                            <button name='item-name' className='mt-5 py-2 w-full text-white bg-blue-500 rounded hover:bg-blue-700 transition'>
                                Add Food
                            </button>

                        </div>
                    </div>
                </form>
            </AdminLayout>

        </>
    )
}

export default AddFood