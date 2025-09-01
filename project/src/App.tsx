import React, { useState } from 'react';
import { Layout } from './components/Layout/Layout';
import { Dashboard } from './components/Pages/Dashboard';
import { DesbravaoresList } from './components/Pages/DesbravaoresList';
import { Classes } from './components/Pages/Classes';
import { MedicalHistory } from './components/Pages/MedicalHistory';
import './styles/global.css';

type ActiveSection = 'dashboard' | 'desbravadores' | 'classes' | 'atividades' | 'historico' | 'configuracoes';

function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('dashboard');

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'desbravadores':
        return <DesbravaoresList />;
      case 'classes':
        return <Classes />;
      case 'historico':
        return <MedicalHistory />;
      case 'atividades':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Atividades</h2>
            <p className="text-gray-600">Módulo em desenvolvimento</p>
          </div>
        );
      case 'configuracoes':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Configurações</h2>
            <p className="text-gray-600">Módulo em desenvolvimento</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout>
      {/* Navigation Tabs for Mobile */}
      <div className="block lg:hidden mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-1 overflow-x-auto" aria-label="Navegação principal">
            {[
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'desbravadores', label: 'Desbravadores' },
              { id: 'classes', label: 'Classes' },
              { id: 'historico', label: 'Histórico' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id as ActiveSection)}
                className={`
                  whitespace-nowrap py-2 px-3 border-b-2 font-medium text-sm min-w-0 flex-shrink-0
                  transition-colors duration-200
                  ${activeSection === tab.id
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
                aria-current={activeSection === tab.id ? 'page' : undefined}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden lg:block mb-8">
        <nav className="flex space-x-8" aria-label="Navegação principal">
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'desbravadores', label: 'Desbravadores' },
            { id: 'classes', label: 'Classes' },
            { id: 'atividades', label: 'Atividades' },
            { id: 'historico', label: 'Histórico Médico' },
            { id: 'configuracoes', label: 'Configurações' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id as ActiveSection)}
              className={`
                py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200
                ${activeSection === tab.id
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }
              `}
              aria-current={activeSection === tab.id ? 'page' : undefined}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="min-h-[60vh]">
        {renderContent()}
      </div>
    </Layout>
  );
}

export default App;