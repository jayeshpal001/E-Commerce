import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:4000/user/login', formData);
      setMessage('Login successful!');
      alert('Login successful!');
      console.log(res.data);
      navigate('/'); // Redirect to home or dashboard
    } catch (error) {
      setMessage(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-white pt-10 px-4 md:px-16">
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        {/* Left: Image */}
        <div className="w-full">
          <img
            src="/images/signUpPhone.jpg"
            alt="Login Visual"
            className="w-full object-contain"
          />
        </div>

        {/* Right: Form */}
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-semibold mb-2">Log in to your account</h2>
          <p className="text-sm text-gray-600 mb-6">Welcome back! Please enter your details.</p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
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
              Login
            </button>

            <button
              type="button"
              className="w-full border border-gray-300 py-3 rounded-sm flex items-center justify-center gap-2"
            >
              <img src="/images/icons8-google.svg" alt="Google" className="w-5 h-5" />
              <span className="text-sm text-gray-700">Sign in with Google</span>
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

export default Login;
