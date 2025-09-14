import React, { useEffect, useState } from 'react';
import { getPackages } from '../services/packageService';
import { getDestinations } from '../services/destinationService';

function TouristPanel() {
    const [packages, setPackages] = useState([]);
    const [destinations, setDestinations] = useState([]);

    useEffect(() => {
        fetchPackages();
        fetchDestinations();
    }, []);

    const fetchPackages = async () => {
        const data = await getPackages();
        setPackages(data);
    };

    const fetchDestinations = async () => {
        const data = await getDestinations();
        setDestinations(data);
    };

    return (
        <div>
            <h2>Tourist Panel</h2>

            <h3>Packages</h3>
            <ul>
                {packages.map(p => (
                    <li key={p._id}>
                        {p.name} - {p.price}
                        {p.image && <img src={`http://localhost:5000/images/${p.image}`} alt={p.name} width={100} />}
                    </li>
                ))}
            </ul>

            <h3>Destinations</h3>
            <ul>
                {destinations.map(d => (
                    <li key={d._id}>
                        <strong>{d.name}</strong>: {d.description}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TouristPanel;
