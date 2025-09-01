import React from 'react';
import { Users, Award, Activity, FileText, Settings, Home } from 'lucide-react';

interface NavigationProps {
  activeSection?: string;
  onSectionChange?: (section: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeSection = 'dashboard',
  onSectionChange,
}) => {
  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'desbravadores', icon: Users, label: 'Desbravadores' },
    { id: 'classes', icon: Award, label: 'Classes' },
    { id: 'atividades', icon: Activity, label: 'Atividades' },
    { id: 'historico', icon: FileText, label: 'Histórico Médico' },
    { id: 'configuracoes', icon: Settings, label: 'Configurações' },
  ];

  return (
    <nav className="space-y-1" role="navigation">
      {menuItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onSectionChange?.(item.id)}
          className={`
            w-full flex items-center space-x-3 px-3 py-2 text-left rounded-md text-sm font-medium
            transition-colors duration-200 min-h-[48px]
            ${activeSection === item.id
              ? 'bg-green-100 text-green-900 border-r-2 border-green-600'
              : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
            }
          `}
          aria-current={activeSection === item.id ? 'page' : undefined}
        >
          <item.icon className="w-5 h-5 flex-shrink-0" />
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
};