import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { UserProvider } from "../context/UserContext";
import { Header } from "../components/layout/Header";
import { ProtectedRoute } from "../components/layout/ProtectedRoute";
import LoginPage      from "../pages/LoginPage";
import RegisterPage   from "../pages/RegisterPage";
import HomePage       from "../pages/HomePage";
import PostDetailPage from "../pages/PostDetailPage";
import CreatePostPage from "../pages/CreatePostPage";
import ProfilePage    from "../pages/ProfilePage";

function ThemeLoader() {
  useEffect(() => {
    // Fuentes
    const fid = "gfonts-antisocial";
    if (!document.getElementById(fid)) {
      const l = document.createElement("link");
      l.id = fid; l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,400&display=swap";
      document.head.appendChild(l);
    }
    // Variables CSS del tema (fallback si antisocial.css no cargó)
    const sid = "antisocial-theme";
    if (!document.getElementById(sid)) {
      const s = document.createElement("style");
      s.id = sid;
      s.textContent = `
        :root {
          --as-bg:#080C09; --as-bg-card:#0F1510; --as-bg-input:#131A14; --as-bg-muted:#161E17;
          --as-text:#EDFAEE; --as-text-muted:#6B8A6D;
          --as-green:#00D166; --as-green-dim:rgba(0,209,102,0.12);
          --as-celeste:#00C2E0; --as-celeste-dim:rgba(0,194,224,0.12);
          --as-error:#FF3B3B; --as-error-dim:rgba(255,59,59,0.12);
          --as-border:rgba(0,209,102,0.13);
          --as-font-display:'Bricolage Grotesque',sans-serif;
          --as-font-body:'DM Sans',sans-serif;
          --as-radius:2px;
        }
        body { background:#080C09; color:#EDFAEE; font-family:'DM Sans',sans-serif; }
      `;
      document.head.appendChild(s);
    }
  }, []);
  return null;
}

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <ThemeLoader />
        <Header />
        <main>
          <Routes>
            {/* Públicas */}
            <Route path="/login"    element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protegidas */}
            <Route path="/home"   element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
            <Route path="/post/:id" element={<ProtectedRoute><PostDetailPage /></ProtectedRoute>} />
            <Route path="/crear"  element={<ProtectedRoute><CreatePostPage /></ProtectedRoute>} />
            <Route path="/perfil" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

            {/* Redirect raíz */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </main>
      </BrowserRouter>
    </UserProvider>
  );
}
