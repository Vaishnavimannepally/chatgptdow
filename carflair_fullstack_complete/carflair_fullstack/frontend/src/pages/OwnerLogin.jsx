import React, { useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function OwnerLogin() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('adminpass');
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { username, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      nav('/owner/dashboard');
    } catch (err) {
      alert('Login failed');
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card login-card p-4">
            <h3 className="card-title text-center">Car Owner Portal</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label>Username</label>
                <input className="form-control" value={username} onChange={e => setUsername(e.target.value)} />
              </div>

              <div className="mb-3">
                <label>Password</label>
                <input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} />
              </div>

              <button className="btn btn-gradient w-100">Login</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}