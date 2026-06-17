
import React, { useEffect, useState } from 'react'
import PublicLayout from '../Components/PublicLayout'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import { FaMinus, FaPlus, FaShoppingCart, FaTrash } from 'react-icons/fa'


const ProfilePage = () => {
    const userId = localStorage.getItem("userId")
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        mobile: '',
        register_date: '',

    });

    const navigate = useNavigate();

    useEffect(() => {
        if (!userId) {
            navigate('/login')
            return
        }


        fetch(`http://127.0.0.1:8000/api/user/${userId}`)
            .then(res => res.json())
            .then(data => {
                setFormData(data)
            })

    }, [userId])

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {

            const response = await fetch(`http://127.0.0.1:8000/api/user/update/${userId}/`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ first_name: formData.first_name, last_name: formData.last_name })
            })

            const result = await response.json()

            if (response.status === 200) {
                toast.success(result.message || 'profile updated succefully')


                localStorage.setItem(
                    "userName",
                    `${formData.first_name} ${formData.last_name}`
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
                }, 2000)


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
                <h3 className='text-center text-primary mb-4'><i className='fas fa-user-circle me-1'></i>My Profile</h3>

                <form onSubmit={handleSubmit} className='card p-4 shadow-sm border-0'>
                    <div className='row'>
                        <div className='col-md-6 mb-3'>
                            <label className='mb-1'>First Name</label>
                            <input type="text" className='form-control' name="first_name" value={formData.first_name} onChange={handleChange} />

                        </div>

                        <div className='col-md-6 mb-3'>
                            <label className='mb-1'>Last Name</label>
                            <input type="text" className='form-control' name="last_name" value={formData.last_name} onChange={handleChange} />

                        </div>

                        <div className='col-md-6 mb-3'>
                            <label className='mb-1'>Email</label>
                            <input type="email" className='form-control' name="email" value={formData.email} disabled />

                        </div>

                        <div className='col-md-6 mb-3'>
                            <label className='mb-1'>Mobile No</label>
                            <input type="text" className='form-control' name="mobile" value={formData.mobile} disabled />

                        </div>

                        <div className='col-md-6 mb-3'>
                            <label className='mb-1'>Register date</label>
                            <input type="text" className='form-control' name="register_date" value={new Date(formData.register_date).toLocaleString()} disabled />

                        </div>

                    </div>

                    <button type='submit' className='btn btn-primary mt-3'>
                        <i className='fas fa-save me-2'></i>
                        Upadte Profile
                    </button>

                </form>
            </div>

        </PublicLayout>
    )
}

export default ProfilePage