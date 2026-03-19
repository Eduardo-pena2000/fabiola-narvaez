import { Calculator, Scale, Droplets, Apple, Activity, Heart } from 'lucide-react';

const tools = [
    { icon: <Calculator size={28} />, title: 'Calculadora de IMC', desc: 'Calcula tu índice de masa corporal para conocer tu estado nutricional actual.', color: 'var(--color-primary)' },
    { icon: <Scale size={28} />, title: 'Peso Ideal', desc: 'Estima tu rango de peso saludable según tu estatura, edad y constitución.', color: 'var(--color-sage)' },
    { icon: <Droplets size={28} />, title: 'Hidratación Diaria', desc: 'Descubre cuánta agua necesitas beber al día según tu peso y actividad física.', color: 'var(--color-accent)' },
    { icon: <Apple size={28} />, title: 'Calorías Diarias', desc: 'Calcula tus necesidades calóricas según tu nivel de actividad y objetivos.', color: 'var(--color-warm)' },
    { icon: <Activity size={28} />, title: 'Gasto Energético', desc: 'Estima cuántas calorías quemas al día entre tu metabolismo basal y actividad.', color: 'var(--color-rose)' },
    { icon: <Heart size={28} />, title: 'Test de Alimentación', desc: 'Evalúa tus hábitos alimenticios actuales y recibe recomendaciones personalizadas.', color: 'var(--color-primary-dark)' },
];

export default function HerramientasPage() {
    return (
        <div className="animate-fadeIn">
            <div className="page-header">
                <div className="container">
                    <span className="section-tag">Recursos</span>
                    <h1>Herramientas Nutricionales</h1>
                    <p>Calculadoras y herramientas gratuitas para evaluar tu salud</p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="features-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                        {tools.map((tool, i) => (
                            <div className="feature-card" key={i} style={{ cursor: 'pointer' }}>
                                <div className="feature-icon" style={{ background: `${tool.color}15`, color: tool.color }}>
                                    {tool.icon}
                                </div>
                                <h3>{tool.title}</h3>
                                <p>{tool.desc}</p>
                                <button className="btn btn-secondary btn-sm" style={{ marginTop: '1rem' }}>
                                    Usar herramienta
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
