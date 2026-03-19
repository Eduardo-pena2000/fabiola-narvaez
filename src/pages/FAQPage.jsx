import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const faqs = [
    { q: '¿Cómo funcionan los cursos en línea?', a: 'Una vez que compras un curso, obtienes acceso inmediato y de por vida a todo el contenido. Puedes avanzar a tu propio ritmo desde cualquier dispositivo.' },
    { q: '¿Necesito experiencia previa en nutrición?', a: 'No, los cursos están diseñados para todos los niveles. Empezamos desde lo básico y avanzamos gradualmente.' },
    { q: '¿Puedo obtener un plan personalizado?', a: 'Sí, a través de las consultas individuales te diseño un plan completamente personalizado según tus necesidades.' },
    { q: '¿Cuánto dura una consulta?', a: 'La primera consulta dura aproximadamente 60 minutos. Las consultas de seguimiento son de 30-45 minutos.' },
    { q: '¿Hacen consultas en línea?', a: 'Sí, ofrezco consultas tanto presenciales como en línea por videollamada.' },
    { q: '¿Cuáles son los métodos de pago?', a: 'Aceptamos tarjetas de crédito/débito, transferencia bancaria y pagos a través de Stripe.' },
    { q: '¿Puedo pedir reembolso de un curso?', a: 'Sí, tienes 7 días después de la compra para solicitar un reembolso completo si el curso no cumple tus expectativas.' },
    { q: '¿Tienen programa de referidos?', a: 'Sí, por cada amiga que refieras y se inscriba a un curso, ambas reciben un 10% de descuento en su próxima compra.' },
];

export default function FAQPage() {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <div className="animate-fadeIn">
            <div className="page-header">
                <div className="container">
                    <span className="section-tag">Ayuda</span>
                    <h1>Preguntas Frecuentes</h1>
                    <p>Encuentra respuestas a las dudas más comunes</p>
                </div>
            </div>

            <section className="section">
                <div className="container" style={{ maxWidth: 720 }}>
                    {faqs.map((faq, i) => (
                        <div className="faq-item" key={i}>
                            <button
                                className="faq-question"
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                            >
                                <span>{faq.q}</span>
                                {openIndex === i ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                            </button>
                            {openIndex === i && (
                                <div className="faq-answer">{faq.a}</div>
                            )}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
