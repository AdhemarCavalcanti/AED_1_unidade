export type Patient = {
  id: number
  name: string
  priority: number
  condition: string
  symptoms: string
  triageTime: string
  department: string
  note: string
}

export const patients: Patient[] = [
  {
    id: 1,
    name: 'Cecília Alves',
    priority: 1,
    condition: 'Choque séptico',
    symptoms: 'Pressão baixa, febre alta e confusão mental',
    triageTime: '07:42',
    department: 'Emergência',
    note: 'Monitoramento intenso, pronto para cirurgia de desobstrução',
  },
  {
    id: 2,
    name: 'Marcos Duarte',
    priority: 2,
    condition: 'Fratura exposta',
    symptoms: 'Dor intensa, pele aberta na perna esquerda',
    triageTime: '07:48',
    department: 'Ortopedia',
    note: 'Precisará de raio-X e possível cirurgia ortopédica',
  },
  {
    id: 3,
    name: 'Larissa Prado',
    priority: 3,
    condition: 'Crise asmática moderada',
    symptoms: 'Falta de ar, tosse com chiado',
    triageTime: '07:55',
    department: 'Pneumologia',
    note: 'Nebulização e observação por 30 minutos',
  },
  {
    id: 4,
    name: 'João Mendes',
    priority: 2,
    condition: 'Piora de diabetes',
    symptoms: 'Náusea, visão turva, sudorese',
    triageTime: '08:05',
    department: 'Endocrinologia',
    note: 'Insulina intravenosa e controle glicêmico imediato',
  },
  {
    id: 5,
    name: 'Fernanda Li',
    priority: 4,
    condition: 'Dor abdominal inespecífica',
    symptoms: 'Desconforto difuso, sem febre',
    triageTime: '08:12',
    department: 'Clínica Médica',
    note: 'Exames laboratoriais e observação continua',
  },
  {
    id: 6,
    name: 'Elias Santos',
    priority: 3,
    condition: 'Taquicardia supraventricular',
    symptoms: 'Palpitações rápidas, tontura',
    triageTime: '08:20',
    department: 'Cardiologia',
    note: 'ECG imediato e monitorização contínua',
  },
  {
    id: 7,
    name: 'Miriam Costa',
    priority: 2,
    condition: 'Pneumonia com hipoxemia',
    symptoms: 'Tosse com secreção, saturação 88%',
    triageTime: '08:27',
    department: 'Pneumologia',
    note: 'Oxigenoterapia e antibioticoterapia urgente',
  },
]
