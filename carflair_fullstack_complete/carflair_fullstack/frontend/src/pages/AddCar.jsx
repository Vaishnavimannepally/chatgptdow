import React, { useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function AddCar() {
  const [model, setModel] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const form = new FormData();
      const car = { model, regNumber, pricePerDay: parseFloat(price), availability: 'AVAILABLE' };
      form.append('car', new Blob([JSON.stringify(car)], { type: 'application/json' }));
      if (image) form.append('image', image);
      await api.post('/cars/add', form, { headers: { 'Content-Type': 'multipart/form-data' }});
      nav('/owner/dashboard');
    } catch (err) {
      alert('Add car failed');
    }
  };

  return (
    <div className="container mt-4">
      <div className="card p-4">
        <h4>Add Car</h4>
        <form onSubmit={submit}>
          <div className="mb-3">
            <label>Model</label>
            <input className="form-control" value={model} onChange={e=>setModel(e.target.value)} required/>
          </div>
          <div className="mb-3">
            <label>Registration Number</label>
            <input className="form-control" value={regNumber} onChange={e=>setRegNumber(e.target.value)} required/>
          </div>
          <div className="mb-3">
            <label>Price per day</label>
            <input type="number" className="form-control" value={price} onChange={e=>setPrice(e.target.value)} required/>
          </div>
          <div className="mb-3">
            <label>Image</label>
            <input type="file" className="form-control" onChange={e=>setImage(e.target.files[0])}/>
          </div>
          <button className="btn btn-gradient">Add Car</button>
        </form>
      </div>
    </div>
  );
}