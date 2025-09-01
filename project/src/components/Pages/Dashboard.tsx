import React from 'react';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';
import { Users, Award, Activity, FileText, Plus, TrendingUp } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Desbravadores Ativos',
      value: '127',
      change: '+12%',
      changeType: 'positive' as const,
      icon: Users,
    },
    {
      title: 'Classes Concluídas',
      value: '43',
      change: '+8%',
      changeType: 'positive' as const,
      icon: Award,
    },
    {
      title: 'Atividades Este Mês',
      value: '18',
      change: '+24%',
      changeType: 'positive' as const,
      icon: Activity,
    },
    {
      title: 'Registros Médicos',
      value: '234',
      change: '+5%',
      changeType: 'positive' as const,
      icon: FileText,
    },
  ];

  const quickActions = [
    { label: 'Novo Desbravador', icon: Users, color: 'primary' as const },
    { label: 'Registrar Atividade', icon: Activity, color: 'secondary' as const },
    { label: 'Histórico Médico', icon: FileText, color: 'accent' as const },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Dashboard
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1">
            Bem-vindo ao sistema de gerenciamento do Clube Campestre
          </p>
        </div>
        <Button icon={Plus} variant="primary" size="md">
          <span className="hidden sm:inline">Novo Registro</span>
          <span className="sm:hidden">Novo</span>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} hover className="relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-xs sm:text-sm font-medium text-gray-600 uppercase tracking-wide">
                  {stat.title}
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
                  {stat.value}
                </p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mr-1" />
                  <span className="text-xs sm:text-sm text-green-600 font-medium">
                    {stat.change}
                  </span>
                  <span className="text-xs text-gray-500 ml-1">este mês</span>
                </div>
              </div>
              <div className="flex-shrink-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                  <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">
          Ações Rápidas
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {quickActions.map((action) => (
            <Button
              key={action.label}
              variant={action.color}
              icon={action.icon}
              fullWidth
              className="justify-start"
            >
              {action.label}
            </Button>
          ))}
        </div>
      </Card>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">
            Atividades Recentes
          </h2>
          <div className="space-y-4">
            {[
              { action: 'João Silva completou a classe Amigo', time: '2 horas atrás' },
              { action: 'Maria Santos registrou novo desbravador', time: '4 horas atrás' },
              { action: 'Acampamento de inverno foi agendado', time: '1 dia atrás' },
            ].map((activity, index) => (
              <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-gray-100 last:border-b-0">
                <span className="text-sm text-gray-900">{activity.action}</span>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">
            Próximos Eventos
          </h2>
          <div className="space-y-4">
            {[
              { event: 'Reunião de Unidade - Tigres', date: 'Sábado, 15:00' },
              { event: 'Caminhada Ecológica', date: 'Domingo, 08:00' },
              { event: 'Ensaio para Investidura', date: 'Quarta, 19:30' },
            ].map((event, index) => (
              <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-gray-100 last:border-b-0">
                <span className="text-sm text-gray-900">{event.event}</span>
                <span className="text-xs text-green-600 font-medium">{event.date}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};