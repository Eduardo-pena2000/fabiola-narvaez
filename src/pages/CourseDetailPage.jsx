import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BookOpen, Clock, CheckCircle, Play, Lock, ArrowRight, Star, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../lib/api';

const demoCourse = {
    id: 1, title: 'Alimentación Consciente', slug: 'alimentacion-consciente',
    description: 'Aprende a escuchar tu cuerpo, nutrir tu mente y transformar tu relación con la comida. Un programa completo basado en ciencia y amor propio.',
    price_cents: 49900, currency: 'mxn', is_published: 1,
    lessons: [
        { id: 1, title: 'Introducción a la Alimentación Consciente', description: 'Descubre qué es la alimentación consciente y por qué las dietas restrictivas fallan.', sort_order: 1 },
        { id: 2, title: 'Escucha las Señales de tu Cuerpo', description: 'Aprende a distinguir el hambre real del hambre emocional.', sort_order: 2 },
        { id: 3, title: 'Plan Semanal Sin Restricciones', description: 'Diseña tu plan alimenticio personalizado sin contar calorías.', sort_order: 3 },
    ],
};

export default function CourseDetailPage() {
    const { id } = useParams();
    const { isLoggedIn } = useAuth();
    const course = demoCourse;

    const features = [
        'Acceso de por vida al contenido',
        'Materiales descargables incluidos',
        'Comunidad privada de alumnas',
        'Certificado de finalización',
        'Actualizaciones gratuitas',
    ];

    return (
        <div className="animate-fadeIn">
            <div className="page-header">
                <div className="container">
                    <span className="section-tag">Curso</span>
                    <h1>{course.title}</h1>
                    <p>{course.description}</p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '3rem', alignItems: 'flex-start' }}>
                        {/* Left - Content */}
                        <div>
                            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Contenido del curso</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {course.lessons.map((lesson, i) => (
                                    <div key={lesson.id} style={{
                                        background: '#fff', borderRadius: 16, padding: '1.25rem 1.5rem',
                                        border: '1px solid var(--color-border-light)',
                                        display: 'flex', alignItems: 'center', gap: '1rem',
                                        transition: 'all 0.3s ease',
                                    }}>
                                        <div style={{
                                            width: 40, height: 40, borderRadius: '50%',
                                            background: 'var(--color-primary-lighter)', color: 'var(--color-primary-dark)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontWeight: 600, fontSize: '0.85rem', flexShrink: 0
                                        }}>
                                            {i + 1}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <strong style={{ fontSize: '0.95rem', color: 'var(--color-text-dark)' }}>{lesson.title}</strong>
                                            <p style={{ fontSize: '0.82rem', margin: 0, marginTop: 4 }}>{lesson.description}</p>
                                        </div>
                                        <Lock size={16} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right - Purchase card */}
                        <div style={{
                            background: '#fff', borderRadius: 24, padding: '2rem',
                            border: '1px solid var(--color-border-light)',
                            boxShadow: '0 10px 40px rgba(0,0,0,0.06)',
                            position: 'sticky', top: '6rem',
                        }}>
                            <div style={{
                                height: 200, borderRadius: 16, marginBottom: '1.5rem',
                                background: 'linear-gradient(135deg, var(--color-primary-light), var(--color-accent-light))',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <BookOpen size={48} style={{ color: '#fff' }} />
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', gap: 2, color: 'var(--color-warm)' }}>
                                    {Array(5).fill(null).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                                </div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-light)' }}>4.9 (127 reseñas)</span>
                            </div>
                            <div style={{ fontSize: '2rem', fontFamily: "'Playfair Display', serif", fontWeight: 700, color: 'var(--color-primary-dark)', marginBottom: '1.5rem' }}>
                                {formatPrice(course.price_cents, course.currency)}
                            </div>
                            <button className="btn btn-primary btn-lg" style={{ width: '100%', marginBottom: '1rem' }}>
                                Comprar Curso <ArrowRight size={18} />
                            </button>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '1.5rem' }}>
                                {features.map((f, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-text-medium)' }}>
                                        <CheckCircle size={16} style={{ color: 'var(--color-sage)', flexShrink: 0 }} />
                                        {f}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
