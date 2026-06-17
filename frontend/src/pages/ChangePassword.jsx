import React, { useEffect, useState } from 'react'
import PublicLayout from '../Components/PublicLayout'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import { FaMinus, FaPlus, FaShoppingCart, FaTrash } from 'react-icons/fa'


const ChangePassword = () => {
        const userId = localStorage.getItem("userId")
        const [formData, setFormData] = useState({
            currentPassword: '',
            newPassword: '',
            confirmPassword:''
           
    
        });
    
        const navigate = useNavigate();
    
        useEffect(() => {
            if (!userId) {
                navigate('/login')
                return
            }

    
        }, [])
    
        const handleChange = (e) => {
            setFormData({ ...formData, [e.target.name]: e.target.value })
        }
    
        const handleSubmit = async (e) => {
            e.preventDefault()
    
            try {

                if(formData.newPassword !== formData.confirmPassword){
                    toast.error("new pass and confirm pass does not match")
                    return
                }
    
                const response = await fetch(`http://127.0.0.1:8000/api/change_password/${userId}/`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ currentPassword: formData.currentPassword, newPassword: formData.newPassword })
                })
    
                const result = await response.json()
    
                if (response.status === 200) {
                    toast.success(result.message || 'password updated succefully')
    
    
                    localStorage.setItem(
                        "userName",
                        `${formData.currentPassword} ${formData.newPassword}`
                    );
    
    
                    setFormData({
                        first_name: '',
                        last_name: '',
                        email: '',
                        mobile: '',
                        register_date: '',
    
                    })
                    setTimeout(() => {
                        naviagate('/login')
                    }, 500)
    
    
                } else {
                    toast.error(result.message || "Something went wrong")
                }
    
            } catch (error) {
                console.log(error)
                toast.error("error connecting to server")
            }
        }
  return (
    <PublicLayout>
       
            <ToastContainer position="top-center" autoClose={2000} toastStyle={{ fontSize: '14px', width: '320px', minHeight: '50px' }} />
            <div className='container py-5'>
                <h3 className='text-center text-primary mb-4'><i className='fas fa-key6 me-1'></i>Update Password</h3>

                

                 <form onSubmit={handleSubmit} className='card p-4 shadow-sm border-0'>
                    <div className='row'>
                        <div className='col-md-6 mb-3'>
                            <label className='mb-1'>Current Password</label>
                            <input type="password" className='form-control' name="currentPassword" value={formData.currentPassword} onChange={handleChange} placeholder='Enter current password'/>

                        </div>

                        <div className='col-md-6 mb-3'>
                            <label className='mb-1'>new Password</label>
                            <input type="password" className='form-control' name="newPassword" value={formData.newPassword} onChange={handleChange} placeholder='Enter current password'/>

                        </div>

                        <div className='col-md-6 mb-3'>
                            <label className='mb-1'>Confirm Password</label>
                            <input type="password" className='form-control' name="confirmPassword" value={formData.confirmPassword} onChange={handleChange}  />

                        </div>

                    </div>

                    <button type='submit' className='btn btn-primary mt-3'>
                        <i className='fas fa-check-cicle me-2'></i>
                        Upadte Password
                    </button>

                </form>

            </div>

    </PublicLayout>
  )
}

export default ChangePassword