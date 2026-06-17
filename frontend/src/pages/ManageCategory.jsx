import React, { useEffect, useState } from 'react'
import AdminLayout from '../Components/AdminLayout'
import { SquareChartGantt, Database } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CSVLink } from 'react-csv'


const ManageCategory = () => {

    const [categories, setCategories] = useState([])
    const [filteredCategories, setFilteredCategories] = useState([])

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/list-category/')
        .then(res => res.json())
        .then(data => {
            setCategories(data)
            setFilteredCategories(data) // important
        })
    }, [])

    // 🔍 Search Function
    const handleSearch = (value) => {
        const keyword = value.toLowerCase()

        const filtered = categories.filter((c) =>
            c.category_name.toLowerCase().includes(keyword)
        )

        setFilteredCategories(filtered)
    }

    return (
        <AdminLayout>

            {/* Header */}
            <div className="py-3 px-5 shadow-sm bg-white">
                <p className='text-2xl sm:text-xl text-black flex items-center justify-center gap-2 font-bold'>
                    <SquareChartGantt color='blue' />
                    Add Food Category
                </p>
            </div>

            {/* Top Info */}
            <div className='flex flex-row-reverse gap-3 items-center m-6'>
                <p className='bg-green-600 px-2 py-1 rounded text-white text-sm text-center'>
                    {filteredCategories.length}
                </p>
                <p className='text-md flex items-center gap-2 text-black font-semibold'>
                    <Database size={20} /> Total Categories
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
                    data = {categories}
                    className="btn btn-outline-success"
                    filename = {'categories_list'}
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
                                <th>Creation Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody className="text-center">
                            { filteredCategories.map((cat,index)=>(
                            <tr key={cat.id}>
                                <td>{index+1}</td>
                                <td>{cat.category_name}</td>
                                <td>
                                    {cat.creation_date 
                                      ? new Date(cat.creation_date).toLocaleString() 
                                      : "N/A"}
                                </td>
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

export default ManageCategory
