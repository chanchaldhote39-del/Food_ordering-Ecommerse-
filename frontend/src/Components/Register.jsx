import React, { useEffect, useState } from 'react'
import PublicLayout from './PublicLayout'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Register = () => {

    const [formData, setFormData] = useState({
            firstname: '',
            lastname: "",
            phoneno: '',
            password: "",
            repeatpassword: '',
            email: ""
    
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
            const {firstname,lastname,email,phoneno,password,repeatpassword} = formData
    
            if(password !== repeatpassword){
                toast.error("password and confirm Password do not match ");
                return
            }
    
    
            try {
    
                const response = await fetch('http://127.0.0.1:8000/api/register/', {
                    method: 'POST',
                     headers:  {'Content-Type': 'application/json'},

                    body: JSON.stringify({firstname,lastname,email,phoneno,password})
                })
    
                const result = await response.json()
    
                if (response.status === 201) {
                    toast.success(result.message || 'You have Successfully registered')
    
    
                    setFormData({
                        firstname: '',
                        lastname: "",
                        email: '',
                        phoneno: "",
                        password: '',
                        repeatpassword: ""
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
         <ToastContainer position="top-center" autoClose={2000} toastStyle={{fontSize: '14px', width: '320px', minHeight: '50px'}} />
        <div className='container py-5'>
            <div className='row shadow-lg rounded-4'>
                <div className='col-md-6 p-4'>
                    <h3 className='text-center mb-4'>
                        <i className='fas fa-user-plus me-2'></i> 
                       User Registration
                    </h3>

                    <form onSubmit={handleSubmit}>
                        <div className='mb-3'>
                            
                            <input name="firstname" type='text' className='form-control' value={formData.firstname} onChange={handleChange} placeholder='first name' required />
                        </div>

                        <div className='mb-3'>
                            
                            <input name="lastname" type='text' className='form-control' value={formData.lastname} onChange={handleChange} placeholder='last name' required />
                        </div>

                        <div className='mb-3'>
                            
                            <input name="email" type='email' className='form-control'value={formData.email} onChange={handleChange} placeholder='Enter Email' required />
                        </div>

                        <div className='mb-3'>
                            
                            <input name="phoneno" type='text' className='form-control' value={formData.phoneno} onChange={handleChange} placeholder='Enter Phone No' required />
                        </div>

                        <div className='mb-3'>
                            
                            <input name="password" type='password' className='form-control' value={formData.password} onChange={handleChange} placeholder='Enter password' required />
                        </div>

                        <div className='mb-3'>
                            
                            <input name="repeatpassword" type='password' className='form-control' value={formData.repeatpassword} onChange={handleChange} placeholder='confirm Password' required />
                        </div>

                        

                        <button className='btn btn-primary w-100' type='submit'><i className='fas fa-user-check me-2'></i>
                            
                           submit
                        </button>
                    </form>
                </div>



                <div className='col-md-6 d-flex align-items-center justify-content-center'>
                   <div className='p-4 text-center'>
                     <img src="images/sign_up2.avif" className='img-fluid' style={{maxHeight:'400'}} alt="" />
                    <h5 className='mt-3 text-blue-700'>Registration is Fast, secure and Free.</h5>
                    <p className='text-muted small' style={{fontSize:13}}>Join our Food Family and Enjoy delicious food delivered to your Door!</p>
                   </div>
                </div>

            </div>

        </div>
    </PublicLayout>
  )
}

export default Register