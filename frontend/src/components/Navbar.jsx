import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  // On vérifie si l'utilisateur est connecté pour afficher ou non les favoris
  const token = localStorage.getItem("token");

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "1rem 2rem",
        background: "#222",
        borderBottom: "1px solid #444",
      }}
    >
      <div style={{ fontWeight: "bold", fontSize: "1.2rem" }}>
        <Link to="/">Générateur Lovson/Kamel</Link>
      </div>

      <ul
        style={{ display: "flex", gap: "20px", listStyle: "none", margin: 0 }}
      >
        <li>
          <Link to="/">Accueil</Link>
        </li>

        {/* On n'affiche "Mes Favoris" que si l'utilisateur a un token */}
        {token && (
          <li>
            <Link to="/favoris">Mes Favoris</Link>
          </li>
        )}

        <li>
          {token ? (
            <button
              onClick={() => {
                localStorage.removeItem("token");
                window.location.href = "/";
              }}
              style={{
                background: "none",
                border: "none",
                color: "red",
                cursor: "pointer",
              }}
            >
              Déconnexion
            </button>
          ) : (
            <Link to="/login">Connexion</Link>
          )}
        </li>
      </ul>
    </nav>
  );
}
