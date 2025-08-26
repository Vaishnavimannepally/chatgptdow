import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import CarCard from '../components/CarCard';

export default function OwnerDashboard(){
  const [cars, setCars] = useState([]);

  useEffect(() => { fetchCars(); }, []);

  async function fetchCars() {
    try {
      const res = await api.get('/cars/view');
      setCars(res.data);
    } catch (err) { console.error(err); }
  }

  return (
    <div className="container mt-4 mb-5">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div>
          <h2>CarFlair Owner</h2>
          <div className="text-muted">Welcome</div>
        </div>
        <div>
          <a href="/owner/add" className="btn btn-gradient">+ Add Car</a>
        </div>
      </div>

      <div className="row">
        {cars.map(car => (
          <div className="col-md-6 mb-4" key={car.id}>
            <CarCard car={car} />
          </div>
        ))}
      </div>
    </div>
  );
}