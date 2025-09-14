import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

// Packages
export const getPackages = () => API.get("/packages");
export const createPackage = (formData) =>
    API.post("/packages", formData, {
        headers: { "Content-Type": "multipart/form-data" }
    });

// Destinations
export const getDestinations = () => API.get("/destinations");
