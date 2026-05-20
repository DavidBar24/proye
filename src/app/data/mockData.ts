export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  value: number;
  status: 'hot' | 'warm' | 'cold';
  assignedTo: string;
  lastContact: string;
  nextFollowUp: string;
  tags: string[];
}

export interface Deal {
  id: string;
  clientName: string;
  company: string;
  value: number;
  stage: 'prospecting' | 'qualification' | 'proposal' | 'negotiation' | 'closed';
  probability: number;
  expectedCloseDate: string;
  assignedTo: string;
}

export interface Activity {
  id: string;
  type: 'call' | 'email' | 'meeting' | 'task';
  title: string;
  client: string;
  assignedTo: string;
  date: string;
  status: 'completed' | 'pending' | 'overdue';
  description: string;
}

export const clients: Client[] = [
  {
    id: '1',
    name: 'Carlos Mendoza',
    company: 'Tech Solutions SA',
    email: 'carlos.mendoza@techsolutions.com',
    phone: '+34 612 345 678',
    value: 45000,
    status: 'hot',
    assignedTo: 'María García',
    lastContact: '2026-04-14',
    nextFollowUp: '2026-04-16',
    tags: ['Enterprise', 'Tecnología'],
  },
  {
    id: '2',
    name: 'Ana Martínez',
    company: 'Innovate Corp',
    email: 'ana.martinez@innovate.com',
    phone: '+34 623 456 789',
    value: 32000,
    status: 'warm',
    assignedTo: 'Juan López',
    lastContact: '2026-04-12',
    nextFollowUp: '2026-04-18',
    tags: ['SMB', 'Consultoría'],
  },
  {
    id: '3',
    name: 'Roberto Sánchez',
    company: 'Global Enterprises',
    email: 'roberto.sanchez@global.com',
    phone: '+34 634 567 890',
    value: 78000,
    status: 'hot',
    assignedTo: 'María García',
    lastContact: '2026-04-15',
    nextFollowUp: '2026-04-17',
    tags: ['Enterprise', 'Internacional'],
  },
  {
    id: '4',
    name: 'Laura Fernández',
    company: 'Digital Marketing Pro',
    email: 'laura.fernandez@dmpro.com',
    phone: '+34 645 678 901',
    value: 18500,
    status: 'warm',
    assignedTo: 'Pedro Ruiz',
    lastContact: '2026-04-10',
    nextFollowUp: '2026-04-20',
    tags: ['SMB', 'Marketing'],
  },
  {
    id: '5',
    name: 'Diego Torres',
    company: 'Construcciones Modernas',
    email: 'diego.torres@construcciones.com',
    phone: '+34 656 789 012',
    value: 12000,
    status: 'cold',
    assignedTo: 'Juan López',
    lastContact: '2026-04-05',
    nextFollowUp: '2026-04-25',
    tags: ['SMB', 'Construcción'],
  },
  {
    id: '6',
    name: 'Patricia Ramírez',
    company: 'HealthCare Plus',
    email: 'patricia.ramirez@healthcare.com',
    phone: '+34 667 890 123',
    value: 56000,
    status: 'hot',
    assignedTo: 'María García',
    lastContact: '2026-04-14',
    nextFollowUp: '2026-04-16',
    tags: ['Enterprise', 'Salud'],
  },
  {
    id: '7',
    name: 'Miguel Herrera',
    company: 'Retail Express',
    email: 'miguel.herrera@retail.com',
    phone: '+34 678 901 234',
    value: 25000,
    status: 'warm',
    assignedTo: 'Pedro Ruiz',
    lastContact: '2026-04-13',
    nextFollowUp: '2026-04-19',
    tags: ['SMB', 'Retail'],
  },
  {
    id: '8',
    name: 'Isabel Castro',
    company: 'Financial Services Group',
    email: 'isabel.castro@fsg.com',
    phone: '+34 689 012 345',
    value: 92000,
    status: 'hot',
    assignedTo: 'Juan López',
    lastContact: '2026-04-15',
    nextFollowUp: '2026-04-17',
    tags: ['Enterprise', 'Finanzas'],
  },
];

export const deals: Deal[] = [
  {
    id: '1',
    clientName: 'Carlos Mendoza',
    company: 'Tech Solutions SA',
    value: 45000,
    stage: 'negotiation',
    probability: 75,
    expectedCloseDate: '2026-04-30',
    assignedTo: 'María García',
  },
  {
    id: '2',
    clientName: 'Ana Martínez',
    company: 'Innovate Corp',
    value: 32000,
    stage: 'proposal',
    probability: 60,
    expectedCloseDate: '2026-05-15',
    assignedTo: 'Juan López',
  },
  {
    id: '3',
    clientName: 'Roberto Sánchez',
    company: 'Global Enterprises',
    value: 78000,
    stage: 'qualification',
    probability: 85,
    expectedCloseDate: '2026-04-25',
    assignedTo: 'María García',
  },
  {
    id: '4',
    clientName: 'Laura Fernández',
    company: 'Digital Marketing Pro',
    value: 18500,
    stage: 'prospecting',
    probability: 40,
    expectedCloseDate: '2026-05-30',
    assignedTo: 'Pedro Ruiz',
  },
  {
    id: '5',
    clientName: 'Patricia Ramírez',
    company: 'HealthCare Plus',
    value: 56000,
    stage: 'negotiation',
    probability: 80,
    expectedCloseDate: '2026-04-28',
    assignedTo: 'María García',
  },
  {
    id: '6',
    clientName: 'Isabel Castro',
    company: 'Financial Services Group',
    value: 92000,
    stage: 'proposal',
    probability: 70,
    expectedCloseDate: '2026-05-10',
    assignedTo: 'Juan López',
  },
  {
    id: '7',
    clientName: 'Miguel Herrera',
    company: 'Retail Express',
    value: 25000,
    stage: 'qualification',
    probability: 55,
    expectedCloseDate: '2026-05-20',
    assignedTo: 'Pedro Ruiz',
  },
];

export const activities: Activity[] = [
  {
    id: '1',
    type: 'meeting',
    title: 'Reunión de seguimiento',
    client: 'Carlos Mendoza',
    assignedTo: 'María García',
    date: '2026-04-16T10:00:00',
    status: 'pending',
    description: 'Revisar propuesta final y términos del contrato',
  },
  {
    id: '2',
    type: 'call',
    title: 'Llamada de prospección',
    client: 'Ana Martínez',
    assignedTo: 'Juan López',
    date: '2026-04-15T14:30:00',
    status: 'completed',
    description: 'Discutir necesidades y presentar soluciones',
  },
  {
    id: '3',
    type: 'email',
    title: 'Enviar cotización',
    client: 'Roberto Sánchez',
    assignedTo: 'María García',
    date: '2026-04-17T09:00:00',
    status: 'pending',
    description: 'Preparar y enviar cotización detallada',
  },
  {
    id: '4',
    type: 'task',
    title: 'Actualizar base de datos',
    client: 'Laura Fernández',
    assignedTo: 'Pedro Ruiz',
    date: '2026-04-14T16:00:00',
    status: 'overdue',
    description: 'Actualizar información de contacto y preferencias',
  },
  {
    id: '5',
    type: 'meeting',
    title: 'Demo del producto',
    client: 'Patricia Ramírez',
    assignedTo: 'María García',
    date: '2026-04-18T11:00:00',
    status: 'pending',
    description: 'Demostración práctica de funcionalidades clave',
  },
  {
    id: '6',
    type: 'call',
    title: 'Follow-up negociación',
    client: 'Isabel Castro',
    assignedTo: 'Juan López',
    date: '2026-04-17T15:00:00',
    status: 'pending',
    description: 'Resolver dudas sobre términos de pago',
  },
];

export const revenueData = [
  { month: 'Oct', actual: 85000, objetivo: 80000 },
  { month: 'Nov', actual: 92000, objetivo: 85000 },
  { month: 'Dic', actual: 105000, objetivo: 95000 },
  { month: 'Ene', actual: 78000, objetivo: 90000 },
  { month: 'Feb', actual: 118000, objetivo: 100000 },
  { month: 'Mar', actual: 135000, objetivo: 110000 },
  { month: 'Abr', actual: 148000, objetivo: 120000 },
];

export const conversionData = [
  { stage: 'Leads', count: 450 },
  { stage: 'Calificados', count: 280 },
  { stage: 'Propuestas', count: 165 },
  { stage: 'Negociación', count: 95 },
  { stage: 'Cerrados', count: 58 },
];

export const performanceData = [
  { name: 'María García', deals: 42, revenue: 385000, conversionRate: 68 },
  { name: 'Juan López', deals: 38, revenue: 342000, conversionRate: 62 },
  { name: 'Pedro Ruiz', deals: 31, revenue: 278000, conversionRate: 58 },
  { name: 'Carmen Silva', deals: 28, revenue: 245000, conversionRate: 54 },
];
