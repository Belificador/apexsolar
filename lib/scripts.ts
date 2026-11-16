import { BUDGET_LABELS, PROPERTY_LABELS, type Lead } from "./leads";

export interface WhatsappScript {
  id: string;
  title: string;
  body: (lead: Lead) => string;
}

export const WHATSAPP_SCRIPTS: WhatsappScript[] = [
  {
    id: "first_contact",
    title: "Primer contacto",
    body: (lead) =>
      `Hola ${lead.fullName}, le escribe el equipo de Apex Solar. Recibimos su solicitud de pre-evaluación para un sistema de paneles solares en ${lead.city} (tipo de inmueble: ${PROPERTY_LABELS[lead.propertyType]}, presupuesto de referencia: ${BUDGET_LABELS[lead.budget]}).\n\nUn asesor técnico puede revisar su caso y enviarle una propuesta sin compromiso. ¿Le resulta bien si coordinamos una llamada breve en las próximas horas?`,
  },
  {
    id: "visit_coordination",
    title: "Coordinación de visita técnica",
    body: (lead) =>
      `Hola ${lead.fullName}, continuamos con su solicitud de Apex Solar para ${lead.city}. Para dimensionar su sistema con precisión, nos gustaría agendar una visita técnica sin costo.\n\nDisponemos de cupos esta semana. ¿Podría indicarnos dos horarios que le acomoden? Así asignamos al técnico más cercano a su zona.`,
  },
  {
    id: "price_objection",
    title: "Manejo de objeción de precio",
    body: (lead) =>
      `Hola ${lead.fullName}, entendemos que la inversión inicial es una decisión importante. Con su factura actual de alrededor de $${lead.monthlyBill} USD mensuales, un sistema de Apex Solar le permite reducir su gasto eléctrico hasta en un 80 %, con garantía de rendimiento de 25 años.\n\nEn la práctica, el sistema se paga con el ahorro de su propia factura. ¿Le compartimos una proyección de ahorro año por año para ${lead.city} y revisamos las opciones de financiamiento?`,
  },
];

export function normalizeWhatsapp(whatsapp: string): string {
  return whatsapp.replace(/[^\d]/g, "");
}

export function buildWhatsappDeepLink(lead: Lead, script: WhatsappScript): string {
  const phone = normalizeWhatsapp(lead.whatsapp);
  const text = encodeURIComponent(script.body(lead));
  return `https://wa.me/${phone}?text=${text}`;
}
