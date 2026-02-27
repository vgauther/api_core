import axios from "axios";

// On récupère le token stocké lors du login
const token = localStorage.getItem("token");

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    Authorization: `Bearer ${token}`, // On ajoute le token ici
  },
});

export const getRandomPrenom = async (genre = "") => {
  try {
    // Cela générera une URL comme : /prenom/aleatoire?genre=garcon
    const response = await api.get("/prenom/aleatoire", {
      params: { genre: genre },
    });
    return response.data;
  } catch (error) {
    console.error("Erreur API :", error);
    throw error;
  }
};

export const saveFavori = async (prenom) => {
  try {
    const response = await api.post("/favoris/ajouter", { prenom: prenom });
    return response.data;
  } catch (error) {
    console.error("Erreur lors de la sauvegarde :", error);
    throw error;
  }
};
