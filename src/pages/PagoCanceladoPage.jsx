import { Link } from 'react-router-dom';
import { XCircle, ArrowRight } from 'lucide-react';

export default function PagoCanceladoPage() {
    return (
        <div className="animate-fadeIn" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '72px' }}>
            <div style={{ textAlign: 'center', maxWidth: 480 }}>
                <XCircle size={64} style={{ color: 'var(--color-rose)', marginBottom: '1.5rem' }} />
                <h1 style={{ marginBottom: '1rem' }}>Pago Cancelado</h1>
                <p style={{ marginBottom: '2rem', fontSize: '1.05rem' }}>
                    Tu pago no fue procesado. No se realizó ningún cargo. Puedes intentarlo de nuevo cuando quieras.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/cursos" className="btn btn-primary">Ver Cursos <ArrowRight size={16} /></Link>
                    <Link to="/" className="btn btn-secondary">Volver al Inicio</Link>
                </div>
            </div>
        </div>
    );
}
