import React, { useState } from 'react'
import { MdDashboard } from "react-icons/md";
import { FaChevronDown, FaChevronUp, FaFile, FaSackXmark, FaUsersGear } from "react-icons/fa6";
import { FaCommentAlt, FaEdit } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { MdReviews } from "react-icons/md";
import { Link } from 'react-router-dom';
import { BsBorderStyle } from "react-icons/bs";
import { FaList } from 'react-icons/fa6';


const AdminSidebar = () => {


   const [openMenus, setOpenMenus] = useState({
    category :false,
    food:false,
    orders:false
   })

   const toggleMenu = (menu) =>{
     setOpenMenus((prev)=>({...prev ,[menu]:!prev[menu]}));

   }






  return (
    <>
    <div className='bg-gray-900 text-white  w-2/10 min-h-screen h-aoto '>
        
        <div className='flex flex-col justify-center p-3'>
            <div className='text-center flex flex-col justify-center items-center'>
                <img src="/images/dc_ph.jpg" className='h-20 w-20 items-center justify-center rounded-full' alt="" />
                 <h5 className='mt-3'>Admin</h5>
            </div>

             <hr />
            
            <div className=''>
                <div className='flex items-center  mb-3  gap-2'>
                    <i><MdDashboard/></i>
                    <Link className='text-sm cursor-pointer text-white no-underline'>Dashboard</Link>
                </div>
                 <div className='flex items-center mb-3 gap-2'>
                    <i><FaUsersGear/></i>
                    <Link  className='text-sm cursor-pointer text-white no-underline'>Register User</Link>
                </div>

                <div className='mb-2 flex flex-col'>
                    <div className='flex  mb-1  gap-2'>
                        <i><FaEdit/></i>
                        <span onClick={()=>toggleMenu('category')} className='text-sm cursor-pointer flex items-center gap-1'>Food Category{openMenus.category ? <FaChevronUp size={10}/> : <FaChevronDown size={10}/>}</span>
                    </div>
                   {
                    openMenus.category && (
                         <div className='text-sm mt-0 ml-8'>
                           <Link to="/add-category" className='mb-1 text-white no-underline'>Add Category</Link>
                           <Link to="/manage-category"><p className='pt-1 mb-2 text-white no-underline'>Manage Category</p></Link>
                        </div>
                    )
                   }
                </div>

                 <div className='mb-2 flex flex-col'>
                    <div className='flex items-center mb-1  gap-2'>
                        <i><FaEdit/></i>
                        <span onClick={()=>toggleMenu('food')} className='text-sm cursor-pointer flex items-center gap-1'>Food Menu {openMenus.food ? <FaChevronUp size={10}/> : <FaChevronDown size={10}/>}</span>
                    </div>
                    {
                        openMenus.food && ( 
                        <div className='text-sm mt-0 ml-8'>
                            <Link to="/add-food" className='mb-1 text-white no-underline'>Add Food Item</Link>
                            <Link to="/manage-food"><p className='pt-1 mb-2 text-white no-underline'>Manage Food Item</p></Link>
                        </div>)
                    }
                </div>



                 <div className='mb-2 flex flex-col'>
                    <div className='flex items-center mb-1  gap-2'>
                        <i><FaList/></i>
                        <span onClick={()=>toggleMenu('orders')} className='text-sm cursor-pointer flex items-center gap-1'>Orders {openMenus.orders ? <FaChevronUp size={10}/> : <FaChevronDown size={10}/>}</span>
                    </div>
                    {
                        openMenus.orders && ( 
                        <div className='text-sm flex flex-col mt-0 ml-8'>
                            <Link to="/order-confirm" className='mb-1 text-white no-underline'>Orders Confirm</Link>
                            <Link to="/order-not-confirm" className='mb-1 text-white no-underline'>Not Confirm</Link>
                            <Link to="/food-beings-prapered" className='mb-1 text-white no-underline'>Beings Prepared</Link>
                            <Link to="/food-pickup" className='mb-1 text-white no-underline'>Food Pickup</Link>
                            <Link to="/food-being-delivered" className='mb-1 text-white no-underline'>Delivered</Link>
                            <Link to="/order-canclled" className='mb-1 text-white no-underline'>Canclled</Link>
                            <Link to="/all-order" className='pt-1 mb-2 text-white no-underline'>All Orders</Link>
                        </div>
                        )
                    }
                </div>

                <Link to='/order-report' style={{color:'white'}} className='flex items-center mb-3  gap-2'>
                    <i><FaFile/></i>
                    <span className='text-sm cursor-pointer'>B/W Dates Report</span>
                </Link>

                <div className='flex items-center mb-3  gap-2'>
                    <i><IoSearch/></i>
                    <span className='text-sm cursor-pointer'>Search</span>
                </div>

                 <div className='flex items-center mb-3 gap-2'>
                    <i><FaCommentAlt size={15}/></i>
                    <span className='text-sm cursor-pointer'>Manage Reviews</span>
                </div>
                
            </div>
        </div>
        
    </div>
    
    
    
    
    
    </>
  )
}

export default AdminSidebar