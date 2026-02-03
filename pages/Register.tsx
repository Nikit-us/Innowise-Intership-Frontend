import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../api/auth';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    birthDate: '',
    email: '',
    login: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await authApi.register(formData);
      alert('Registration successful! Please login.');
      navigate('/login');
    } catch (err: any) {
      // Check if api error object has a message or if it is a string
      const msg = err.status === 409 ? 'User already exists' : (err.message || 'Registration failed');
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-10">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Register</h2>
        
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-3">
          <input name="name" placeholder="Name" onChange={handleChange} className="w-full border p-2 rounded" required />
          <input name="surname" placeholder="Surname" onChange={handleChange} className="w-full border p-2 rounded" required />
          <input name="birthDate" type="date" placeholder="Birth Date" onChange={handleChange} className="w-full border p-2 rounded" required />
          <input name="email" type="email" placeholder="Email" onChange={handleChange} className="w-full border p-2 rounded" required />
          <input name="login" placeholder="Login (min 6 chars)" onChange={handleChange} className="w-full border p-2 rounded" required minLength={6} />
          <input name="password" type="password" placeholder="Password (min 6 chars)" onChange={handleChange} className="w-full border p-2 rounded" required minLength={6} />
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white font-bold py-2 px-4 rounded hover:bg-blue-700 transition mt-4 disabled:opacity-50"
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <div className="mt-4 text-center text-sm">
          Already have an account? <Link to="/login" className="text-primary hover:underline">Login here</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
