import axios from "axios";

// URL de la API
const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
    timeout: 5000,
});

// Obtener usuarios
export const getUsers = async () => {
    try {
        const response = await api.get("/users");
        return response.data;

    } catch (error) {
        console.log("Error obteniendo usuarios:", error);
        throw error;
    }
};

export default api;