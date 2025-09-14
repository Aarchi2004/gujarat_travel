import axios from "axios";

const API_URL = "http://localhost:5000/api/agents"; // backend route

// Add new package (with image)
export const addPackage = async (formData) => {
    try {
        const res = await axios.post(`${API_URL}/packages`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return res.data;
    } catch (err) {
        console.error("Error adding package:", err);
        throw err;
    }
};

// Get all packages
export const getPackages = async () => {
    try {
        const res = await axios.get(`${API_URL}/packages`);
        return res.data;
    } catch (err) {
        console.error("Error fetching packages:", err);
        throw err;
    }
};

// Update package
export const updatePackage = async (id, formData) => {
    try {
        const res = await axios.put(`${API_URL}/packages/${id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return res.data;
    } catch (err) {
        console.error("Error updating package:", err);
        throw err;
    }
};

// Delete package
export const deletePackage = async (id) => {
    try {
        const res = await axios.delete(`${API_URL}/packages/${id}`);
        return res.data;
    } catch (err) {
        console.error("Error deleting package:", err);
        throw err;
    }
};
