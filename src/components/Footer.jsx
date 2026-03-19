import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone, Heart } from 'lucide-react';

export default function Footer() {
    const platformLinks = [
        { label: 'Servicios', path: '/consulta' },
        { label: 'Herramientas', path: '/herramientas' },
        { label: 'Recetas', path: '/recetas' },
        { label: 'Blog', path: '/blog' },
        { label: 'FAQ', path: '/faq' },
    ];

    const accountLinks = [
        { label: 'Mi Perfil', path: '/perfil' },
        { label: 'Iniciar Sesión', path: '/login' },
        { label: 'Crear Cuenta', path: '/registro' },
    ];

    const contactLinks = [
        { label: 'Sobre Mí', path: '/sobre-mi' },
        { label: 'Consulta', path: '/consulta' },
        { label: 'Agenda', path: '/agenda' },
        { label: 'Contacto', path: '/contacto' },
    ];

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand */}
                    <div className="footer-brand">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                            <img src="/logo.jpeg" alt="Logo" style={{ height: 40, width: 40, borderRadius: '50%', objectFit: 'cover' }} />
                            <span className="brand-title">Fabiola Narvaez</span>
                        </div>
                        <p style={{ marginTop: '1rem' }}>
                            Transformando tu relación con la comida con ciencia, amor y atención personalizada.
                        </p>
                        <div className="footer-social">
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                <Instagram size={18} />
                            </a>
                            <a href="mailto:contacto@fabiolanarvaez.com" aria-label="Email">
                                <Mail size={18} />
                            </a>
                            <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                                <Phone size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Platform */}
                    <div className="footer-col">
                        <h4>Plataforma</h4>
                        <ul>
                            {platformLinks.map(link => (
                                <li key={link.path}>
                                    <Link to={link.path}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Account */}
                    <div className="footer-col">
                        <h4>Mi Cuenta</h4>
                        <ul>
                            {accountLinks.map(link => (
                                <li key={link.path}>
                                    <Link to={link.path}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer-col">
                        <h4>Contacto</h4>
                        <ul>
                            {contactLinks.map(link => (
                                <li key={link.path}>
                                    <Link to={link.path}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                        <div style={{ marginTop: '1rem' }}>
                            <a href="mailto:contacto@fabiolanarvaez.com" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>
                                contacto@fabiolanarvaez.com
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    © {new Date().getFullYear()} Fabiola Narvaez. Hecho con{' '}
                    <Heart size={12} style={{ display: 'inline', verticalAlign: 'middle', color: 'var(--color-rose)' }} />{' '}
                    Todos los derechos reservados.
                </div>
            </div>
        </footer>
    );
}
