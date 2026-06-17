
import React, { useEffect, useState } from 'react'
import PublicLayout from './PublicLayout'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { FaSignInAlt, FaUserPlus } from 'react-icons/fa'


const Login = () => {

    const [formData, setFormData] = useState({
        emailcont: '',
        password: "",


    })

    const naviagate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }


    const handleSubmit = async (e) => {
        e.preventDefault()
        const { emailcont, password } = formData




        try {

            const response = await fetch('http://127.0.0.1:8000/api/login/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },

                body: JSON.stringify({ emailcont, password })
            })

            const result = await response.json()
            console.log(result)

            if (response.status === 200) {
                toast.success(result.message || 'You have Successfully Login')
                localStorage.setItem('userId', result.userId);
                localStorage.setItem('userName', result.userName);
                console.log(result)



                setFormData({
                    emailcont: '',
                    password: '',
                });
                setTimeout(() => {
                     navigate("/");
                }, 500)


            } else {
                toast.error(result.message || "Invalid Credentials")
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
                <div className='row align-items-center'>
                    <div className='col-md-6 p-4'>
                        <h3 className='text-center flex justify-center mb-4'>
                            <FaSignInAlt className='me-2' />
                            User Login
                        </h3>

                        <form className='card p-4 shadow' onSubmit={handleSubmit}>
                            <div className='mb-3'>

                                <input name="emailcont" type='text' className='form-control' value={formData.emailcont} onChange={handleChange} placeholder='Enter email' required />
                            </div>

                            <div className='mb-3'>

                                <input name="password" type='password' className='form-control' value={formData.password} onChange={handleChange} placeholder='Enter  password' required />
                            </div>


                            <div className='d-flex justify-content-between'>
                                <button className='btn d-flex align-items-center btn-primary' type='submit'>
                                    <FaSignInAlt className='me-2' />
                                    Login
                                </button>
                                <button className='btn d-flex align-items-center btn-outline-secondary' onClick={() => naviagate('/register')} type='submit'>
                                    <FaUserPlus className='me-2' />
                                    Register
                                </button>
                            </div>
                        </form>
                    </div>


                    <div className='col-md-6 d-flex align-items-center justify-content-center'>
                        <div className='p-4 '>
                            <img src="images/login2.jpg" className='img-fluid rounded-3 w-auto' style={{ height: '500px', objectFit: 'cover' }} alt="" />
                        </div>
                    </div>

                </div>

            </div>
        </PublicLayout>
    )
}

export default Login