import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Accueil from "./components/Accueil";
import Login from "./components/Login";
import Favoris from "./components/Favoris";

// Layout pour que la Navbar soit visible sur toutes les pages
const Layout = () => (
  <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
    <Navbar />
    <main
      style={{
        flex: 1,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Outlet />
    </main>
  </div>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Accueil /> },
      { path: "/login", element: <Login /> },
      { path: "/favoris", element: <Favoris /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
