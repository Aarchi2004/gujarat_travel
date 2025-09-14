import axios from 'axios';
const API_URL = 'http://localhost:5000/api/admin';

export const getAgents = async () => {
    const res = await axios.get(`${API_URL}/agents`);
    return res.data;
};

export const addAgent = async (agent) => {
    const res = await axios.post(`${API_URL}/agents`, agent);
    return res.data;
};
