import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';

export default function PagoExitosoPage() {
    return (
        <div className="animate-fadeIn" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '72px' }}>
            <div style={{ textAlign: 'center', maxWidth: 480 }}>
                <CheckCircle size={64} style={{ color: 'var(--color-sage)', marginBottom: '1.5rem' }} />
                <h1 style={{ marginBottom: '1rem' }}>¡Pago Exitoso!</h1>
                <p style={{ marginBottom: '2rem', fontSize: '1.05rem' }}>
                    Tu compra se procesó correctamente. Ya puedes acceder a tu curso en "Mis Cursos".
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/mis-cursos" className="btn btn-primary">Ir a Mis Cursos <ArrowRight size={16} /></Link>
                    <Link to="/" className="btn btn-secondary">Volver al Inicio</Link>
                </div>
            </div>
        </div>
    );
}
