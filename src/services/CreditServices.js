import axios from "axios";

const API_URL = "http://localhost:8080/api/v1/fondo";

const creditServices = {

    async createCredit(data){
        try {
            const response = await axios.post(API_URL + "/credito", data);
            return response.data;
        } catch (error){
            if (error.response){
                throw {
                    message:
                        error.response.data.message || "Error al guardar el credito. Intenta nuevamente.",
                    status:
                        error.response.status
                };
            } else if (error.request) {
                throw { message: "No se pudo conectar con el servidor." };
            } else {
                throw { message: "Error desconocido. Intenta nuevamente." };
            }
        }
    },

    async getCreditList(userId){
        try {
            const {data} = await axios.get(API_URL + "/usuario/" + userId + "/creditos");
            return data;
        } catch (error){
            if (error.response) {
                throw {
                    message:
                        error.response.data.message || "Error al obtener la lista de creditos.",
                    status:
                        error.response.status
                };
            } else if (error.request) {
                throw { message: "No se pudo conectar con el servidor." };
            } else {
                throw { message: "Error desconocido. Intenta nuevamente." };
            }
        }
    }


};

export default creditServices;