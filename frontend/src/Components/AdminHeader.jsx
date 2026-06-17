import React, { useState } from 'react'
import { IoIosLogOut } from "react-icons/io";
import { ImSpoonKnife } from "react-icons/im";
import { FaBell, FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { FaBars } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';
import { useRef } from 'react';


const AdminHeader = ({toggleSidebar, sidebarOpen}) => {

    const navigate = useNavigate()


    const handleLogout = () =>{
        localStorage.removeItem('adminUser')
        navigate("/admin-login")
    }



    return (
        <>
            <div className=''>
                <div className='bg-gray-100 w-full p-2 flex justify-between items-center border-b-2 border-b-gray-200'>

                    

                    <div className='flex gap-2 items-center'>
                        <button className='border-2 p-2 outline-none' onClick={toggleSidebar}>
                        {sidebarOpen ? <FaChevronLeft/> : <FaChevronRight/>}
                    </button>

                        <i ><ImSpoonKnife className='mb-2' size={20}  /></i>
                        <p className='text-sm pt-1 font-semibold'>Food Ordering System</p>
                       
                    </div>

                 
                    <div className='flex  items-center gap-3'>
                        <button className='lg:hidden'>
                        <FaBars size={22} />
                    </button>
                        <button className='p-1.5 lg:flex  hidden rounded border-2 outline-none hover:bg-gray-500  border-gray-200'><FaBell size={20}  color='grey'/></button>
                        <button
                            onClick={handleLogout} 
                            className='p-1 gap-1 lg:flex text-lg hidden rounded flex items-center border-2 border-red-400 hover:text-white text-red-600 font-40  hover:bg-red-700 px-3 '>
                            <IoIosLogOut color='red' className='hover:text-white' />
                            Logout
                       </button>
                       
                    </div>
                </div>

            </div>


        </>
    )
}

export default AdminHeader