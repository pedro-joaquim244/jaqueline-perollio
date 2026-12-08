import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import "./styles/global.css";
import App from "./App.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

hydrateRoot(document.getElementById("root"),
    <StrictMode>
        <ThemeProvider><App /></ThemeProvider>
    </StrictMode>
);
