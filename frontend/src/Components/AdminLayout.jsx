import React, { useEffect, useState } from 'react'
import AdminSidebar from './AdminSidebar'
import AdminHeader from './AdminHeader'


const AdminLayout = ({children}) => {

  
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useEffect (()=>{
    const handledResize = () =>{
      if(window.innerWidth < 768){
        setSidebarOpen(false) //mobile view
      }else{
        setSidebarOpen(true) //destop view
      }
    }
    handledResize()//initial check.

    window.addEventListener('resize',handledResize);
    return () => window.removeEventListener('resize',handledResize)
  },[])

  const toggleSidebar = () =>setSidebarOpen(prev=>!prev)
  

  return (
    <div className='flex'>

        {sidebarOpen && <AdminSidebar/>
}
        <div className='flex-1'>
            <AdminHeader toggleSidebar={toggleSidebar} sidebarOpen={sidebarOpen}/>
            <div className='mt-4 text-blue-500'>
                {children}
            </div>
        </div>
    </div>
  )
}

export default AdminLayout