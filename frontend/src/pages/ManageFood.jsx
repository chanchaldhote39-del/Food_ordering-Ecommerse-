import React, { useEffect, useState } from 'react'
import AdminLayout from '../Components/AdminLayout'
import { SquareChartGantt, Database } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CSVLink } from 'react-csv'


const ManageFood = () => {

    const [food, setFood] = useState([])
    const [allFood, setAllFood] = useState([])

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/foods/')
        .then(res => res.json())
        .then(data => {
            setFood(data)
            setAllFood(data) // important
        })
    }, [])

    // 🔍 Search Function
    const handleSearch = (value) => {
        const keyword = value.toLowerCase()

        if (!keyword){
          setFood(allFood)
        }

        else{
          const filtered = allFood.filter((c) =>
            c.item_name.toLowerCase().includes(keyword))
           setFood(filtered)
        }

       
    }

    return (
        <AdminLayout>

            {/* Header */}
            <div className="py-3 px-5 shadow-sm bg-white">
                <p className='text-2xl sm:text-xl text-black flex items-center justify-center gap-2 font-bold'>
                    <SquareChartGantt color='blue' />
                    Add Food Item
                </p>
            </div>

            {/* Top Info */}
            <div className='flex flex-row-reverse gap-3 items-center m-6'>
                <p className='bg-green-600 px-2 py-1 rounded text-white text-sm text-center'>
                    {allFood.length}
                </p>
                <p className='text-md flex items-center gap-2 text-black font-semibold'>
                    <Database size={20} /> Total FoodItems
                </p>
            </div>

            {/* Main Content */}
            <div className="container px-4">

                {/* Search Box */}
                <div className="d-flex justify-content-between gap-2 mb-4 w-full">
                    <input 
                        className="form-control w-50" 
                        type="search" 
                        placeholder="Search category..." 
                        onChange={(e)=>handleSearch(e.target.value)}
                    />
                    <CSVLink 
                    data = {food}
                    className="btn btn-outline-success"
                    filename = {'food_list'}
                    >
                        <i className='fas fa-file-csv me-2'></i>
                        Export to CSV
                    </CSVLink>
                </div>

                {/* Table */}
                <div className="table-responsive mt-3">
                    <table className="table table-hover table-bordered shadow-sm">

                        <thead className="table-dark text-center">
                            <tr>
                                <th>Sr.No</th>
                                <th>Category Name</th>
                                <th>FoodItem Name</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody className="text-center">
                            { allFood.map((food,index)=>(
                            <tr key={food.id}>
                                <td>{index+1}</td>
                                <td>{food.category_name}</td>
                                <td>{food.item_name}</td>
                                
                                <td className="d-flex justify-content-center gap-2">
                                    <Link className="btn btn-sm btn-warning">
                                        Edit
                                    </Link>
                                    <button className="btn btn-sm btn-danger">
                                        Delete
                                    </button>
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

export default ManageFood
