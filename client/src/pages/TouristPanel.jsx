import React, { useEffect, useState } from 'react';
import api from '../api/axios';
//import EntityTable from '../components/EntityTable';

export default function TouristPanel() {
  const [packages, setPackages] = useState([]);
  useEffect(() => { api.get('/packages').then(r => setPackages(r.data)).catch(() => []); }, []);
  const data = packages.map(p => ({
    ...p,
    image: p.imageUrl ? <img src={`http://localhost:5000${p.imageUrl}`} alt="pkg" width="100" /> : 'No Image'
  }));
  return (
    <div style={{ padding: 20 }}>
      <h2>Tourist Panel - Browse Packages</h2>
      <EntityTable data={data} onEdit={() => { }} onDelete={() => { }} />
    </div>
  )
}
