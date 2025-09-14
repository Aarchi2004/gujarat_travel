import React, { useState, useEffect } from "react";
import { getPackages, createPackage, updatePackage, deletePackage } from "../services/packageService";

function AgentPanel() {
  const [packages, setPackages] = useState([]);
  const [newPackage, setNewPackage] = useState({ name: "", description: "", price: "", image: null });

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    const data = await getPackages();
    setPackages(data);
  };

  const handleAddPackage = async () => {
    await createPackage(newPackage);
    fetchPackages();
  };

  const handleDelete = async (id) => {
    await deletePackage(id);
    fetchPackages();
  };

  return (
    <div>
      <h2>Agent Panel - Manage Packages</h2>

      <input
        type="text"
        placeholder="Name"
        onChange={(e) => setNewPackage({ ...newPackage, name: e.target.value })}
      />
      <input
        type="text"
        placeholder="Description"
        onChange={(e) => setNewPackage({ ...newPackage, description: e.target.value })}
      />
      <input
        type="number"
        placeholder="Price"
        onChange={(e) => setNewPackage({ ...newPackage, price: e.target.value })}
      />
      <input
        type="file"
        onChange={(e) => setNewPackage({ ...newPackage, image: e.target.files[0] })}
      />
      <button onClick={handleAddPackage}>Add Package</button>

      <ul>
        {packages.map((pkg) => (
          <li key={pkg._id}>
            {pkg.name} - {pkg.price}₹
            <button onClick={() => handleDelete(pkg._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AgentPanel;
