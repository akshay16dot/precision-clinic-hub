import SiteRecovery from "./components/SiteRecovery";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<SiteRecovery><App /></SiteRecovery>);
