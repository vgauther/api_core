import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Favoris() {
  const [lesFavoris, setLesFavoris] = useState([]);

  useEffect(() => {
    const fetchFavoris = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/favoris");
        setLesFavoris(response.data);
      } catch (error) {
        console.error("Erreur favoris:", error);
      }
    };
    fetchFavoris();
  }, []);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Mes Prénoms Favoris</h2>
      {lesFavoris.length === 0 ? (
        <p>Aucun favori pour le moment.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {lesFavoris.map((f) => (
            <li
              key={f.id}
              style={{
                background: "#333",
                margin: "10px auto",
                padding: "10px",
                width: "200px",
                borderRadius: "8px",
              }}
            >
              {f.prenom}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
