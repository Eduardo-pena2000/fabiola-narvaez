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

export default function RegisterPage() {
    const [name, setName] = useState('');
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
        if (password.length < 6) { setError('La contraseña debe tener al menos 6 caracteres'); return; }
        setLoading(true);
        try {
            const data = await apiFetch('/auth/register', {
                method: 'POST',
                body: JSON.stringify({ name, email, password }),
            });
            login(data.user, data.token);
            navigate('/');
        } catch (err) {
            setError(err.message || 'Error al crear cuenta');
        } finally {
            setLoading(false);
        }
    }

    const inputStyle = {
        borderRadius: 14, border: '1.5px solid rgba(74,63,107,0.12)',
        background: 'rgba(248,246,243,0.6)', padding: '0.85rem 1rem', fontSize: '0.95rem', width: '100%',
    };

    return (
        <div className="auth-wrapper" style={{
            background: 'linear-gradient(160deg, var(--color-berry) 0%, var(--color-blueberry) 50%, var(--color-blueberry-dark) 100%)',
        }}>
            {/* Floating blueberries */}
            <Blueberry size={70} style={{ position: 'absolute', top: '-1%', right: '-1%', opacity: 0.08 }} rotate={20} />
            <Blueberry size={45} style={{ position: 'absolute', bottom: '20%', left: '6%', opacity: 0.1 }} rotate={-15} />
            <Blueberry size={30} style={{ position: 'absolute', top: '30%', left: '15%', opacity: 0.07 }} rotate={30} />
            <Blueberry size={55} style={{ position: 'absolute', bottom: '-2%', right: '10%', opacity: 0.06 }} rotate={-10} />
            <Blueberry size={22} style={{ position: 'absolute', top: '15%', right: '25%', opacity: 0.09 }} rotate={12} />

            {/* Centered card */}
            <div className="auth-card">
                <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
                    <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none', marginBottom: '1.25rem' }}>
                        <Blueberry size={26} />
                        <span style={{
                            fontFamily: "'Playfair Display', serif", fontSize: '1.4rem',
                            fontWeight: 700, color: 'var(--color-text-dark)',
                        }}>Fabiola Narvaez</span>
                    </Link>
                    <h1 style={{ fontSize: '1.6rem', marginBottom: '0.3rem' }}>Comienza tu viaje 🫐</h1>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', margin: 0 }}>
                        Únete y transforma tu relación con la comida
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
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-medium)', marginBottom: 6 }}>Nombre completo</label>
                        <input className="form-input" placeholder="Tu nombre"
                            value={name} onChange={e => setName(e.target.value)} required
                            style={inputStyle}
                        />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-medium)', marginBottom: 6 }}>Email</label>
                        <input className="form-input" type="email" placeholder="tu@email.com"
                            value={email} onChange={e => setEmail(e.target.value)} required
                            style={inputStyle}
                        />
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-medium)', marginBottom: 6 }}>Contraseña</label>
                        <div style={{ position: 'relative' }}>
                            <input className="form-input" type={showPw ? 'text' : 'password'} placeholder="Mínimo 6 caracteres"
                                value={password} onChange={e => setPassword(e.target.value)} required
                                style={{ ...inputStyle, paddingRight: '3rem' }}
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
                        {loading ? 'Creando...' : 'Crear Cuenta'} <ArrowRight size={16} />
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.88rem', color: 'var(--color-text-light)' }}>
                    ¿Ya tienes cuenta?{' '}
                    <Link to="/login" style={{ color: 'var(--color-blueberry)', fontWeight: 600 }}>Inicia sesión</Link>
                </p>
            </div>
        </div>
    );
}
