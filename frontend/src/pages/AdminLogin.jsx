import React, { useState } from 'react';
import { FaUser } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PublicLayout from '../Components/PublicLayout';
import { Bold } from 'lucide-react';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://127.0.0.1:8000/api/admin-login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (response.status === 200) {
        toast.success(data.message);
        localStorage.setItem('adminUser', username);
        setTimeout(() => {
          window.location.href = '/admin-dashboard';
        }, 2000);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Something went wrong!");
      console.error(error);
    }
  };

  return (
    <PublicLayout>
      <ToastContainer position='top-center' autoClose={2000} toastStyle={{fontSize: '14px', width: '320px', minHeight: '50px'}}/>

      <div
        style={{ backgroundImage: "url('/images/food_image3.jpg')" }}
        className='min-h-screen flex items-center justify-center bg-cover bg-center px-4'
      >
        {/* Outer Box */}
        <div className='w-full max-w-md bg-white/20 border border-white/30 backdrop-blur-md rounded-3xl shadow-2xl p-8 mx-2'>
          {/* Header */}
          <div className='flex items-center justify-center gap-2 mb-6 text-2xl font-semibold text-white'>
            <FaUser size={24} />
            <span>Admin Login</span>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin}>
            <div className='mb-2'>
              <div className='flex items-center gap-2 mb-0 text-white'>
                <FaUser size={20} />
                <label className='text-lg'>Username</label>
              </div>
              <input
              style={{fontSize:30, padding:1 , fontSize:20,marginBottom:0}}
                type="text"
                className='w-full px-3 py-2 rounded text-cyan-950 font-medium focus:outline-none border-2 border-cyan-600 focus:ring-2 focus:ring-cyan-500'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className='mb-2'>
              <div className='flex items-center gap-2 mb-0 text-white'>
                <RiLockPasswordFill size={20} />
                <label className='text-lg'>Password</label>
              </div>
              <input
              style={{fontSize:30, padding:1 , fontSize:20,marginBottom:0}}
                type="password"
                className='w-full px-3 border-2 border-cyan-600 py-2 rounded font-medium focus:outline-none focus:ring-2 focus:ring-cyan-400'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit" style={{fontSize:30, textAlign:'center', fontWeight:Bold}}
              className=' bg-cyan-600 py-0 text-white w-full rounded text:[1rem] hover:bg-cyan-700  transition'
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </PublicLayout>
  );
};

export default AdminLogin;