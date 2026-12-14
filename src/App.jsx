import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

import Home from "./page/Home";
import Cadastro from "./page/Cadastro";
import CadastroAdmin from "./page/CadastroAdmin";
import LoginAdmin from "./page/LoginAdmin";
import Login from "./page/Login";
import DetalheProduto from './page/DetalheProduto';
import Admin from "./page/Admin";
import CategoriaProdutos from "./page/CategoriaProdutos";

function ScrollManager() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const target = document.getElementById(hash.replace('#', ''));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                return;
            }
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
    }, [pathname, hash]);

    return null;
}

function App() {
    return (
        <BrowserRouter>
            <ScrollManager />
            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                <Route path="/cadastro" element={<Cadastro />} />

                <Route path="/adminlogin" element={<LoginAdmin />} />

                <Route path="/admincadastro" element={<CadastroAdmin />} />

                <Route path="/admin" element={<Admin />} />

                <Route path="/produto" element={<DetalheProduto />} />

                <Route path="/produto/:slug" element={<DetalheProduto />} />

                <Route path="/categoria/:categoria" element={<CategoriaProdutos />} />

                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
