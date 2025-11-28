import axios from "axios";

const API_URL = "http://localhost:8080/api/v1/fondo/usuario";

const userService = {
  /**
   * @param {Object} data
   * @returns {Promise<Object>}
   */

  async createUser(data) {
    try {
      const response = await axios.post(API_URL, data);
      return response.data;
    } catch (error) {
      if (error.response) {
        throw {
            message:
                error.response.data.message || "Error al crear el usuario. Intenta nuevamente.",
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

  async loginUser(data) {
    try {
      const response = await axios.post(API_URL + "/login", data);
      return response.data;
    } catch (error) {
      if (error.response) {
        throw {
            message:
                error.response.data.message || "Error al iniciar sesión. Intenta nuevamente.",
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

  async getUserProfile(id) {
    try {
      const response = await axios.get(API_URL + "/me/" + id);
      return response.data;      
    } catch (error) {
      if (error.response) {
        throw {
            message:
                error.response.data.message || "Error al obtener el perfil del usuario.",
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

}

export default userService;