import axios from "axios";

const API_URL = "http://localhost:8080/api/v1/fondo";

const savingServices = {

  async createSaving(data){
      try {
          const response = await axios.post(API_URL + "/inversion", data);
          return response.data;
      } catch (error) {
                if (error.response) {
          throw {
              message:
                  error.response.data.message || "Error al guardar la inversion. Intenta nuevamente.",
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


  async getSavingList(userId){
    try {
      const { data } = await axios.get(API_URL + "/usuario/" + userId + "/inversiones");
      return data;     
    } catch (error){
      if (error.response) {
        throw {
          message:
            error.response.data.message || "Error al obtener la lista de inversiones.",
          status:
            error.response.status
        };     
      } else if (error.request) {
        throw { message: "No se pudo conectar con el servidor." };
      } else {
        throw { message: "Error desconocido. Intenta nuevamente."
        };
      };
    };
  }


};

export default savingServices;