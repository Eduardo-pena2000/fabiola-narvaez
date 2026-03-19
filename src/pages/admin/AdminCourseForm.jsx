import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';

export default function AdminCourseForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = !!id;
    const [form, setForm] = useState({
        title: '', slug: '', description: '', price_cents: '', currency: 'mxn', is_published: false,
    });

    function handleSubmit(e) {
        e.preventDefault();
        alert('Funcionalidad disponible cuando se conecte al backend');
        navigate('/admin/cursos');
    }

    return (
        <div className="animate-fadeIn" style={{ paddingTop: '72px', minHeight: '100vh', background: 'var(--color-cream)' }}>
            <div className="container" style={{ padding: '2rem 1.5rem', maxWidth: 700 }}>
                <button onClick={() => navigate('/admin/cursos')} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-light)', fontSize: '0.88rem', marginBottom: '1.5rem' }}>
                    <ArrowLeft size={16} /> Volver a cursos
                </button>
                <h1 style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>{isEditing ? 'Editar Curso' : 'Nuevo Curso'}</h1>

                <div style={{ background: '#fff', borderRadius: 24, padding: '2.5rem', border: '1px solid var(--color-border-light)' }}>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Título del curso</label>
                            <input className="form-input" placeholder="Ej: Alimentación Consciente" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Slug (URL)</label>
                            <input className="form-input" placeholder="alimentacion-consciente" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Descripción</label>
                            <textarea className="form-input" placeholder="Describe el contenido del curso..." rows={4} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="form-group">
                                <label className="form-label">Precio (centavos)</label>
                                <input className="form-input" type="number" placeholder="49900" value={form.price_cents} onChange={e => setForm({ ...form, price_cents: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Moneda</label>
                                <select className="form-input" value={form.currency} onChange={e => setForm({ ...form, currency: e.target.value })}>
                                    <option value="mxn">MXN</option>
                                    <option value="usd">USD</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                <input type="checkbox" checked={form.is_published} onChange={e => setForm({ ...form, is_published: e.target.checked })} />
                                <span className="form-label" style={{ margin: 0 }}>Publicar curso</span>
                            </label>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                            <Save size={16} /> {isEditing ? 'Guardar Cambios' : 'Crear Curso'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
