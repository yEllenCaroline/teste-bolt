import React, { useState } from 'react';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';
import { Award, Users, Clock, CheckCircle, Star, BookOpen } from 'lucide-react';

interface Classe {
  id: string;
  nome: string;
  descricao: string;
  nivelDificuldade: 'Básico' | 'Intermediário' | 'Avançado';
  duracaoEstimada: string;
  participantes: number;
  concluidos: number;
  requisitos: string[];
}

export const Classes: React.FC = () => {
  const [selectedClasse, setSelectedClasse] = useState<Classe | null>(null);

  const classes: Classe[] = [
    {
      id: '1',
      nome: 'Amigo',
      descricao: 'Primeira classe do clube de desbravadores, focada em conhecimentos básicos e desenvolvimento espiritual.',
      nivelDificuldade: 'Básico',
      duracaoEstimada: '6 meses',
      participantes: 45,
      concluidos: 32,
      requisitos: [
        'Ter pelo menos 10 anos de idade',
        'Memorizar e explicar a promessa dos desbravadores',
        'Completar especialidades básicas',
        'Participar de acampamento',
      ],
    },
    {
      id: '2',
      nome: 'Companheiro',
      descricao: 'Segunda classe com foco em liderança e desenvolvimento de habilidades específicas.',
      nivelDificuldade: 'Intermediário',
      duracaoEstimada: '8 meses',
      participantes: 28,
      concluidos: 19,
      requisitos: [
        'Ter concluído a classe Amigo',
        'Ter pelo menos 11 anos de idade',
        'Liderar um grupo em atividade',
        'Completar especialidades intermediárias',
      ],
    },
    {
      id: '3',
      nome: 'Pesquisador',
      descricao: 'Classe avançada com ênfase em pesquisa, natureza e desenvolvimento científico.',
      nivelDificuldade: 'Avançado',
      duracaoEstimada: '12 meses',
      participantes: 15,
      concluidos: 8,
      requisitos: [
        'Ter concluído a classe Companheiro',
        'Ter pelo menos 12 anos de idade',
        'Realizar projeto de pesquisa',
        'Mentorizar desbravador mais novo',
      ],
    },
  ];

  if (selectedClasse) {
    return <ClasseDetail classe={selectedClasse} onBack={() => setSelectedClasse(null)} />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Classes
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1">
            Acompanhe o progresso das classes dos desbravadores
          </p>
        </div>
        <Button icon={Plus} variant="primary">
          <span className="hidden sm:inline">Nova Classe</span>
          <span className="sm:hidden">Nova</span>
        </Button>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {classes.map((classe) => {
          const progressPercentage = Math.round((classe.concluidos / classe.participantes) * 100);
          
          return (
            <Card 
              key={classe.id} 
              hover 
              onClick={() => setSelectedClasse(classe)}
              className="cursor-pointer"
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {classe.nome}
                      </h3>
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        classe.nivelDificuldade === 'Básico' ? 'bg-green-100 text-green-800' :
                        classe.nivelDificuldade === 'Intermediário' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {classe.nivelDificuldade}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 line-clamp-2">
                  {classe.descricao}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-100">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {classe.participantes}
                      </p>
                      <p className="text-xs text-gray-500">Participantes</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {classe.duracaoEstimada}
                      </p>
                      <p className="text-xs text-gray-500">Duração</p>
                    </div>
                  </div>
                </div>

                {/* Progress */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-900">Progresso</span>
                    <span className="text-sm text-gray-600">{progressPercentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {classe.concluidos} de {classe.participantes} concluíram
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

const ClasseDetail: React.FC<{ classe: Classe; onBack: () => void }> = ({ classe, onBack }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onBack}>
            ← Voltar
          </Button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Classe {classe.nome}
            </h1>
            <p className="text-sm sm:text-base text-gray-600 mt-1">
              {classe.descricao}
            </p>
          </div>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center space-x-3">
            <Users className="w-8 h-8 text-blue-500" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{classe.participantes}</p>
              <p className="text-sm text-gray-600">Participantes</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-8 h-8 text-green-500" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{classe.concluidos}</p>
              <p className="text-sm text-gray-600">Concluídos</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <Clock className="w-8 h-8 text-orange-500" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{classe.duracaoEstimada}</p>
              <p className="text-sm text-gray-600">Duração</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <Star className="w-8 h-8 text-yellow-500" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{classe.nivelDificuldade}</p>
              <p className="text-sm text-gray-600">Nível</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Requirements */}
      <Card>
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <BookOpen className="w-5 h-5 mr-2" />
          Requisitos para Conclusão
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {classe.requisitos.map((requisito, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-700">{requisito}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};