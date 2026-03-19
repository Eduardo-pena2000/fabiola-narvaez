import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Plus, GripVertical, Edit, Trash2, Video, FileText } from 'lucide-react';

const demoLessons = [
    { id: 1, title: 'Introducción a la Alimentación Consciente', sort_order: 1, has_video: true },
    { id: 2, title: 'Escucha las Señales de tu Cuerpo', sort_order: 2, has_video: true },
    { id: 3, title: 'Plan Semanal Sin Restricciones', sort_order: 3, has_video: false },
];

export default function AdminLessons() {
    const { courseId } = useParams();

    return (
        <div className="animate-fadeIn" style={{ paddingTop: '72px', minHeight: '100vh', background: 'var(--color-cream)' }}>
            <div className="container" style={{ padding: '2rem 1.5rem', maxWidth: 800 }}>
                <Link to="/admin/cursos" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-light)', fontSize: '0.88rem', marginBottom: '1.5rem' }}>
                    <ArrowLeft size={16} /> Volver a cursos
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '1.8rem' }}>Lecciones</h1>
                    <button className="btn btn-primary"><Plus size={18} /> Nueva Lección</button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {demoLessons.map(lesson => (
                        <div key={lesson.id} style={{
                            background: '#fff', borderRadius: 16, padding: '1.25rem 1.5rem',
                            border: '1px solid var(--color-border-light)',
                            display: 'flex', alignItems: 'center', gap: '1rem',
                        }}>
                            <GripVertical size={18} style={{ color: 'var(--color-text-muted)', cursor: 'grab' }} />
                            <div style={{
                                width: 32, height: 32, borderRadius: 8,
                                background: 'var(--color-primary-lighter)', color: 'var(--color-primary-dark)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '0.8rem', fontWeight: 600,
                            }}>
                                {lesson.sort_order}
                            </div>
                            <div style={{ flex: 1 }}>
                                <strong style={{ fontSize: '0.95rem' }}>{lesson.title}</strong>
                                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
                                    {lesson.has_video && <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: '0.75rem', color: 'var(--color-sage)' }}><Video size={12} /> Video</span>}
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button className="btn btn-ghost btn-sm"><Edit size={16} /></button>
                                <button className="btn btn-ghost btn-sm" style={{ color: 'var(--color-rose)' }}><Trash2 size={16} /></button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
