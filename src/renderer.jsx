import { createRoot } from "react-dom/client";

import './index.css';
import Navbar from "./component/Navbar";


const App = () => {
    return (
        <div className="h-screen w-screen bg-main-bg bg-cover bg-center bg-no-repeat overflow-hidden px-6">
            <Navbar />
        </div>

    );
}

const container = document.getElementById("root")
const root = createRoot(container)
root.render(<App />)