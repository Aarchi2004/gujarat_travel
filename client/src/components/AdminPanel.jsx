import React, { useEffect, useState } from 'react';
import { getAgents, addAgent } from '../services/adminService';
import { getPackages } from '../services/packageService';
import { getDestinations } from '../services/destinationService';

function AdminPanel() {
    const [agents, setAgents] = useState([]);
    const [packages, setPackages] = useState([]);
    const [destinations, setDestinations] = useState([]);
    const [newAgentName, setNewAgentName] = useState('');
    const [newAgentEmail, setNewAgentEmail] = useState('');

    useEffect(() => {
        fetchAgents();
        fetchPackages();
        fetchDestinations();
    }, []);

    const fetchAgents = async () => {
        const data = await getAgents();
        setAgents(data);
    };

    const fetchPackages = async () => {
        const data = await getPackages();
        setPackages(data);
    };

    const fetchDestinations = async () => {
        const data = await getDestinations();
        setDestinations(data);
    };

    const handleAddAgent = async () => {
        if (!newAgentName || !newAgentEmail) return alert('Name and Email required');
        await addAgent({ name: newAgentName, email: newAgentEmail });
        setNewAgentName('');
        setNewAgentEmail('');
        fetchAgents();
    };

    return (
        <div>
            <h2>Admin Panel</h2>

            <h3>Agents</h3>
            <input placeholder="Name" value={newAgentName} onChange={e => setNewAgentName(e.target.value)} />
            <input placeholder="Email" value={newAgentEmail} onChange={e => setNewAgentEmail(e.target.value)} />
            <button onClick={handleAddAgent}>Add Agent</button>
            <ul>{agents.map(a => <li key={a._id}>{a.name} - {a.email}</li>)}</ul>

            <h3>Packages</h3>
            <ul>{packages.map(p => <li key={p._id}>{p.name} - {p.price}</li>)}</ul>

            <h3>Destinations</h3>
            <ul>{destinations.map(d => <li key={d._id}>{d.name}</li>)}</ul>
        </div>
    );
}

export default AdminPanel;
