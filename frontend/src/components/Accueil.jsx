import React, { useState } from "react";
import axios from "axios";

const Accueil = () => {
  const [prenom, setPrenom] = useState("?");
  const [message, setMessage] = useState("");

  // Vérifie bien ce nom : genererNouveauPrenom
  const genererNouveauPrenom = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/prenom/aleatoire",
      );
      setPrenom(response.data.prenom);
      setMessage(""); // On efface les anciens messages
    } catch (error) {
      console.error("Erreur lors de la génération :", error);
    }
  };

  const sauvegarderFavori = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("Connectez-vous pour enregistrer des favoris !");
      return;
    }

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/favoris/ajouter",
        { prenom: prenom },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setMessage("Ajouté aux favoris !");
    } catch (error) {
      setMessage("Erreur lors de la sauvegarde.");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Générateur de Prénoms</h1>
      <h2 style={{ fontSize: "4rem", margin: "20px 0" }}>{prenom}</h2>

      {message && <p style={{ color: "#ffa500" }}>{message}</p>}

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        {/* L'appel ici doit être EXACTEMENT le même que le nom de la fonction en haut */}
        <button onClick={genererNouveauPrenom}>Générer</button>

        {prenom !== "?" && (
          <button
            onClick={sauvegarderFavori}
            style={{ backgroundColor: "#4CAF50" }}
          >
            Sauvegarder
          </button>
        )}
      </div>
    </div>
  );
};

export default Accueil;
