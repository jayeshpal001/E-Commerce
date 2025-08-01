import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  const navigate = useNavigate(); 
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:4000/user/register', formData);
      setMessage('Account created successfully!');
      alert("Account created successfully!")
      console.log(res.data);
      // optionally redirect to login page or dashboard
      navigate('/login'); 
    } catch (error) {
      setMessage(error.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="min-h-screen bg-white pt-10 px-4 md:px-16">
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        {/* Left: Image */}
        <div className="w-full">
          <img
            src="/images/signUpPhone.jpg"
            alt="Signup Visual"
            className="w-full object-contain"
          />
        </div>

        {/* Right: Form */}
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-semibold mb-2">Create an account</h2>
          <p className="text-sm text-gray-600 mb-6">Enter your details below</p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              required
              className="w-full border border-gray-300 p-3 rounded-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email or Phone Number"
              required
              className="w-full border border-gray-300 p-3 rounded-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="w-full border border-gray-300 p-3 rounded-sm focus:outline-none focus:ring-2 focus:ring-black"
            />

            <button
              type="submit"
              className="w-full bg-red-500 text-white py-3 rounded-sm hover:bg-red-600 transition"
            >
              Create Account
            </button>

            <button
              type="button"
              className="w-full border border-gray-300 py-3 rounded-sm flex items-center justify-center gap-2"
            >
              <img src="/images/icons8-google.svg" alt="Google" className="w-5 h-5" />
              <span className="text-sm text-gray-700">Sign up with Google</span>
            </button>

            {message && (
              <p className="text-sm text-center mt-4 text-red-600">{message}</p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
