import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiFetch } from '../lib/api';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';

/* Blueberry SVG */
function Blueberry({ size = 32, style = {}, rotate = 0 }) {
    const id = `bg${Math.random().toString(36).slice(2, 6)}`;
    return (
        <svg width={size} height={size * 1.1} viewBox="0 0 40 44" fill="none"
            style={{ ...style, transform: `rotate(${rotate}deg) ${style.transform || ''}` }}>
            <ellipse cx="20" cy="24" rx="17" ry="18" fill="var(--color-blueberry)" />
            <ellipse cx="20" cy="24" rx="17" ry="18" fill={`url(#${id})`} />
            <ellipse cx="14" cy="18" rx="5" ry="4" fill="rgba(255,255,255,0.22)" />
            <path d="M14 8 C14 4 17 2 20 5" stroke="var(--color-blueberry-light)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M20 5 C23 2 26 4 26 8" stroke="var(--color-blueberry-light)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <circle cx="17" cy="9" r="0.8" fill="var(--color-blueberry-dark)" opacity="0.5" />
            <circle cx="20" cy="8" r="0.8" fill="var(--color-blueberry-dark)" opacity="0.5" />
            <circle cx="23" cy="9" r="0.8" fill="var(--color-blueberry-dark)" opacity="0.5" />
            <defs>
                <radialGradient id={id} cx="0.35" cy="0.3" r="0.7">
                    <stop offset="0%" stopColor="rgba(155,142,196,0.4)" />
                    <stop offset="100%" stopColor="rgba(53,45,94,0.55)" />
                </radialGradient>
            </defs>
        </svg>
    );
}

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPw, setShowPw] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const data = await apiFetch('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password }),
            });
            login(data.user, data.token);
            navigate('/');
        } catch (err) {
            setError(err.message || 'Error al iniciar sesión');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-wrapper" style={{
            background: 'linear-gradient(160deg, var(--color-blueberry-dark) 0%, var(--color-blueberry) 40%, var(--color-berry) 100%)',
        }}>
            {/* Floating decorative blueberries */}
            <Blueberry size={80} style={{ position: 'absolute', top: '-2%', left: '-2%', opacity: 0.08 }} rotate={15} />
            <Blueberry size={50} style={{ position: 'absolute', top: '20%', right: '8%', opacity: 0.1 }} rotate={-20} />
            <Blueberry size={35} style={{ position: 'absolute', bottom: '15%', left: '10%', opacity: 0.12 }} rotate={25} />
            <Blueberry size={60} style={{ position: 'absolute', bottom: '-3%', right: '-2%', opacity: 0.07 }} rotate={-10} />
            <Blueberry size={25} style={{ position: 'absolute', top: '55%', left: '25%', opacity: 0.06 }} rotate={30} />
            <Blueberry size={20} style={{ position: 'absolute', top: '10%', right: '30%', opacity: 0.09 }} rotate={-5} />

            {/* Centered card */}
            <div className="auth-card">
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none', marginBottom: '1.5rem' }}>
                        <Blueberry size={26} />
                        <span style={{
                            fontFamily: "'Playfair Display', serif", fontSize: '1.4rem',
                            fontWeight: 700, color: 'var(--color-text-dark)',
                        }}>Fabiola Narvaez</span>
                    </Link>
                    <h1 style={{ fontSize: '1.6rem', marginBottom: '0.3rem' }}>Bienvenida de vuelta 🫐</h1>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', margin: 0 }}>
                        Ingresa para continuar tu transformación
                    </p>
                </div>

                {error && (
                    <div style={{
                        background: 'rgba(139,34,82,0.08)', color: '#8B2252',
                        padding: '0.75rem 1rem', borderRadius: 14, fontSize: '0.85rem', marginBottom: '1rem',
                        border: '1px solid rgba(139,34,82,0.12)',
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1.25rem' }}>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-medium)', marginBottom: 6 }}>Email</label>
                        <input className="form-input" type="email" placeholder="tu@email.com"
                            value={email} onChange={e => setEmail(e.target.value)} required
                            style={{
                                borderRadius: 14, border: '1.5px solid rgba(74,63,107,0.12)',
                                background: 'rgba(248,246,243,0.6)', padding: '0.85rem 1rem', fontSize: '0.95rem', width: '100%',
                            }}
                        />
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-medium)', marginBottom: 6 }}>Contraseña</label>
                        <div style={{ position: 'relative' }}>
                            <input className="form-input" type={showPw ? 'text' : 'password'} placeholder="••••••••"
                                value={password} onChange={e => setPassword(e.target.value)} required
                                style={{
                                    borderRadius: 14, border: '1.5px solid rgba(74,63,107,0.12)',
                                    background: 'rgba(248,246,243,0.6)', padding: '0.85rem 1rem', paddingRight: '3rem', fontSize: '0.95rem', width: '100%',
                                }}
                            />
                            <button type="button" onClick={() => setShowPw(!showPw)} style={{
                                position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                                background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)',
                            }}>
                                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-lg" disabled={loading} style={{
                        width: '100%',
                        background: 'linear-gradient(135deg, var(--color-blueberry), var(--color-blueberry-dark))',
                        color: '#fff', borderRadius: 16, fontSize: '1rem',
                        boxShadow: '0 6px 25px rgba(74,63,107,0.3)',
                        opacity: loading ? 0.7 : 1,
                    }}>
                        {loading ? 'Ingresando...' : 'Ingresar'} <ArrowRight size={16} />
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.88rem', color: 'var(--color-text-light)' }}>
                    ¿No tienes cuenta?{' '}
                    <Link to="/registro" style={{ color: 'var(--color-blueberry)', fontWeight: 600 }}>Crea una aquí</Link>
                </p>
            </div>
        </div>
    );
}
