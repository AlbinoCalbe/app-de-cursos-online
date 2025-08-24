export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface Exercise {
  id: string;
  title: string;
  questions: Question[];
  requiredPlan: 'free' | 'pro' | 'pro-plus';
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  description: string;
  requiredPlan: 'free' | 'pro' | 'pro-plus';
}

export interface Topic {
  id: string;
  name: string;
  lessons: Lesson[];
  exercises: Exercise[];
  requiredPlan: 'free' | 'pro' | 'pro-plus';
}

export interface Discipline {
  id: string;
  name: string;
  icon: string;
  topics: Topic[];
  color: string;
}

export interface Class {
  id: string;
  name: string;
  grade: string;
  disciplines: Discipline[];
}

export const classes: Class[] = [
  {
    id: '1',
    name: '9º Ano',
    grade: '9',
    disciplines: [
      {
        id: '1-1',
        name: 'Matemática',
        icon: 'calculator',
        color: 'bg-blue-500',
        topics: [
          {
            id: '1-1-1',
            name: 'Equações do 1º Grau',
            requiredPlan: 'free',
            lessons: [
              {
                id: '1-1-1-1',
                title: 'Introdução às Equações',
                duration: '20min',
                videoUrl: 'https://example.com/math-video1',
                description: 'Conceitos básicos de equações do primeiro grau.',
                requiredPlan: 'free',
              },
              {
                id: '1-1-1-2',
                title: 'Resolução de Equações',
                duration: '25min',
                videoUrl: 'https://example.com/math-video2',
                description: 'Métodos para resolver equações do primeiro grau.',
                requiredPlan: 'free',
              },
            ],
            exercises: [
              {
                id: '1-1-1-e1',
                title: 'Exercícios - Equações Básicas',
                requiredPlan: 'free',
                questions: [
                  {
                    id: 'eq1',
                    question: 'Resolva a equação: 2x + 5 = 15',
                    options: ['x = 5', 'x = 10', 'x = 7.5', 'x = 2.5'],
                    correctAnswer: 0,
                    explanation: 'Para resolver: 2x + 5 = 15, subtraímos 5 dos dois lados: 2x = 10, depois dividimos por 2: x = 5'
                  },
                  {
                    id: 'eq2',
                    question: 'Qual é o valor de x na equação: 3x - 7 = 8?',
                    options: ['x = 3', 'x = 5', 'x = 15', 'x = 1'],
                    correctAnswer: 1,
                    explanation: '3x - 7 = 8, somamos 7: 3x = 15, dividimos por 3: x = 5'
                  },
                ],
              },
            ],
          },
          {
            id: '1-1-2',
            name: 'Sistemas de Equações',
            requiredPlan: 'pro',
            lessons: [
              {
                id: '1-1-2-1',
                title: 'Método da Substituição',
                duration: '30min',
                videoUrl: 'https://example.com/math-video3',
                description: 'Aprender a resolver sistemas pelo método da substituição.',
                requiredPlan: 'pro',
              },
            ],
            exercises: [
              {
                id: '1-1-2-e1',
                title: 'Exercícios - Sistemas',
                requiredPlan: 'pro',
                questions: [
                  {
                    id: 'sys1',
                    question: 'No sistema x + y = 10 e x - y = 2, qual é o valor de x?',
                    options: ['4', '6', '8', '12'],
                    correctAnswer: 1,
                    explanation: 'Somando as equações: 2x = 12, logo x = 6'
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: '1-2',
        name: 'Português',
        icon: 'book-open',
        color: 'bg-red-500',
        topics: [
          {
            id: '1-2-1',
            name: 'Análise Sintática',
            requiredPlan: 'free',
            lessons: [
              {
                id: '1-2-1-1',
                title: 'Sujeito e Predicado',
                duration: '25min',
                videoUrl: 'https://example.com/port-video1',
                description: 'Identificação do sujeito e predicado em orações.',
                requiredPlan: 'free',
              },
            ],
            exercises: [
              {
                id: '1-2-1-e1',
                title: 'Exercícios - Análise Sintática',
                requiredPlan: 'free',
                questions: [
                  {
                    id: 'sint1',
                    question: 'Na frase "O gato subiu no telhado", o sujeito é:',
                    options: ['O gato', 'subiu', 'no telhado', 'telhado'],
                    correctAnswer: 0,
                    explanation: 'O sujeito é quem pratica a ação: "O gato" é quem subiu.'
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: '2',
    name: '1º Ano - Ensino Médio',
    grade: '10',
    disciplines: [
      {
        id: '2-1',
        name: 'Física',
        icon: 'zap',
        color: 'bg-purple-500',
        topics: [
          {
            id: '2-1-1',
            name: 'Cinemática',
            requiredPlan: 'free',
            lessons: [
              {
                id: '2-1-1-1',
                title: 'Movimento Uniforme',
                duration: '28min',
                videoUrl: 'https://example.com/physics-video1',
                description: 'Estudo do movimento retilíneo uniforme.',
                requiredPlan: 'free',
              },
            ],
            exercises: [
              {
                id: '2-1-1-e1',
                title: 'Exercícios - Cinemática',
                requiredPlan: 'free',
                questions: [
                  {
                    id: 'cin1',
                    question: 'Um carro percorre 100m em 10s. Sua velocidade é:',
                    options: ['5 m/s', '10 m/s', '15 m/s', '20 m/s'],
                    correctAnswer: 1,
                    explanation: 'Velocidade = distância/tempo = 100m/10s = 10 m/s'
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export function canAccessContent(requiredPlan: 'free' | 'pro' | 'pro-plus', userPlan: 'free' | 'pro' | 'pro-plus'): boolean {
  const planLevels = { 'free': 0, 'pro': 1, 'pro-plus': 2 };
  return planLevels[userPlan] >= planLevels[requiredPlan];
}