import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import "./styles/global.css";
import App from "./App.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

const root = document.getElementById("root");
const app = <StrictMode><ThemeProvider><App /></ThemeProvider></StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
