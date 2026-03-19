import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const { user, isLoggedIn, isAdmin, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const isMobile = useMediaQuery(768);

    function handleLogout() {
        logout();
        setMobileMenuOpen(false);
        navigate('/');
    }

    const navLinks = [
        { name: 'Inicio', path: '/' },
        { name: 'Servicios', path: '/consulta' },
        { name: 'Agendar', path: '/agenda' },
        { name: 'Recetas', path: '/recetas' },
        { name: 'Sobre Mí', path: '/sobre-mi' },
        { name: 'Contacto', path: '/contacto' },
        ...(isAdmin ? [{ name: 'Admin', path: '/admin' }] : []),
    ];

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand" onClick={() => setMobileMenuOpen(false)}>
                    <span className="brand-title">Fabiola Narvaez</span>
                </Link>

                {/* Desktop Menu — hidden on mobile */}
                {!isMobile && (
                    <div className="navbar-menu">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                )}

                {/* Desktop Actions — hidden on mobile */}
                {!isMobile && (
                    <div className="navbar-actions">
                        {isLoggedIn ? (
                            <>
                                <Link to="/perfil" className="navbar-user" style={{ textDecoration: 'none' }}>
                                    Hola, {user?.name?.split(' ')[0] || 'Usuario'}
                                </Link>
                                <button onClick={handleLogout} className="btn btn-ghost btn-sm">
                                    Salir
                                </button>
                            </>
                        ) : (
                            <>
                                <button onClick={() => navigate('/login')} className="btn btn-ghost btn-sm">
                                    Iniciar Sesión
                                </button>
                                <button onClick={() => navigate('/registro')} className="btn btn-primary btn-sm">
                                    Comenzar
                                </button>
                            </>
                        )}
                    </div>
                )}

                {/* Mobile Menu Button — shown only on mobile */}
                {isMobile && (
                    <button
                        className="mobile-menu-btn"
                        style={{ display: 'flex' }}
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                )}

                {/* Mobile Menu Dropdown */}
                {isMobile && (
                    <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem', marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {isLoggedIn ? (
                                <>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', textAlign: 'center' }}>
                                        Hola, {user?.name || 'Usuario'}
                                    </div>
                                    <button onClick={handleLogout} className="btn btn-secondary" style={{ width: '100%' }}>
                                        Cerrar Sesión
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button onClick={() => { navigate('/login'); setMobileMenuOpen(false); }} className="btn btn-secondary" style={{ width: '100%' }}>
                                        Iniciar Sesión
                                    </button>
                                    <button onClick={() => { navigate('/registro'); setMobileMenuOpen(false); }} className="btn btn-primary" style={{ width: '100%' }}>
                                        Comenzar
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
