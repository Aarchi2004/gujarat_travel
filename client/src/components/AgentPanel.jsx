import React, { useState, useEffect } from 'react';
import { createPackage, getPackages } from '../services/packageService';

function AgentPanel() {
    const [packages, setPackages] = useState([]);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [image, setImage] = useState(null);

    useEffect(() => {
        fetchPackages();
    }, []);

    const fetchPackages = async () => {
        const data = await getPackages();
        setPackages(data);
    };

    const handleAddPackage = async () => {
        if (!name || !price) return alert('Name and price required');

        const formData = new FormData();
        formData.append('name', name);
        formData.append('description', description);
        formData.append('price', price);
        if (image) formData.append('image', image);

        try {
            await createPackage(formData);
            alert('Package added successfully!');
            fetchPackages();
            setName('');
            setDescription('');
            setPrice('');
            setImage(null);
        } catch (err) {
            console.error(err);
            alert('Error adding package');
        }
    };

    return (
        <div>
            <h2>Agent Panel</h2>

            <div style={{ marginBottom: '20px' }}>
                <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
                <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
                <input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
                <input type="file" onChange={e => setImage(e.target.files[0])} />
                <button onClick={handleAddPackage}>Add Package</button>
            </div>

            <div>
                <h3>Existing Packages</h3>
                <ul>
                    {packages.map(p => (
                        <li key={p._id}>
                            <strong>{p.name}</strong> - {p.price}
                            {p.image && (
                                <div>
                                    <img src={`http://localhost:5000/images/${p.image}`} alt={p.name} width={100} />
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default AgentPanel;
