import React, { useState } from 'react';
import { ResponsiveTable } from '../UI/ResponsiveTable';
import { Button } from '../UI/Button';
import { Input, FormField } from '../UI/FormField';
import { Card } from '../UI/Card';
import { Search, Filter, UserPlus, Eye, Edit, Trash2 } from 'lucide-react';

interface Desbravador {
  id: string;
  nome: string;
  idade: number;
  unidade: string;
  classe: string;
  status: 'Ativo' | 'Inativo';
  telefone: string;
  email: string;
  endereco: string;
}

export const DesbravaoresList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUnidade, setSelectedUnidade] = useState('');

  // Dados mockados
  const desbravadores: Desbravador[] = [
    {
      id: '1',
      nome: 'João Silva Santos',
      idade: 14,
      unidade: 'Tigres',
      classe: 'Amigo',
      status: 'Ativo',
      telefone: '(11) 99999-9999',
      email: 'joao@email.com',
      endereco: 'Rua das Flores, 123',
    },
    {
      id: '2',
      nome: 'Maria Santos Oliveira',
      idade: 13,
      unidade: 'Águias',
      classe: 'Companheiro',
      status: 'Ativo',
      telefone: '(11) 88888-8888',
      email: 'maria@email.com',
      endereco: 'Av. Central, 456',
    },
    {
      id: '3',
      nome: 'Pedro Costa Lima',
      idade: 15,
      unidade: 'Leões',
      classe: 'Pesquisador',
      status: 'Inativo',
      telefone: '(11) 77777-7777',
      email: 'pedro@email.com',
      endereco: 'Rua do Campo, 789',
    },
  ];

  const columns = [
    {
      key: 'nome',
      label: 'Nome',
      priority: 'high' as const,
    },
    {
      key: 'idade',
      label: 'Idade',
      priority: 'medium' as const,
      hideOnMobile: true,
    },
    {
      key: 'unidade',
      label: 'Unidade',
      priority: 'high' as const,
    },
    {
      key: 'classe',
      label: 'Classe',
      priority: 'medium' as const,
    },
    {
      key: 'status',
      label: 'Status',
      priority: 'high' as const,
      render: (value: string) => (
        <span
          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
            value === 'Ativo'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: 'telefone',
      label: 'Telefone',
      priority: 'low' as const,
      hideOnMobile: true,
    },
    {
      key: 'actions',
      label: 'Ações',
      priority: 'high' as const,
      render: (_, row: Desbravador) => (
        <div className="flex space-x-1 sm:space-x-2">
          <Button variant="ghost" size="sm" icon={Eye} aria-label="Visualizar" />
          <Button variant="ghost" size="sm" icon={Edit} aria-label="Editar" />
          <Button variant="ghost" size="sm" icon={Trash2} aria-label="Excluir" />
        </div>
      ),
    },
  ];

  const filteredData = desbravadores.filter(desbravador => {
    const matchesSearch = desbravador.nome.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesUnidade = !selectedUnidade || desbravador.unidade === selectedUnidade;
    return matchesSearch && matchesUnidade;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Desbravadores
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1">
            Gerencie os membros do clube campestre
          </p>
        </div>
        <Button icon={UserPlus} variant="primary">
          <span className="hidden sm:inline">Novo Desbravador</span>
          <span className="sm:hidden">Novo</span>
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <FormField label="Buscar por nome">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Digite o nome do desbravador..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </FormField>

          <FormField label="Filtrar por unidade">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <select
                value={selectedUnidade}
                onChange={(e) => setSelectedUnidade(e.target.value)}
                className="block w-full rounded-md border border-gray-300 pl-10 pr-3 py-2 text-sm shadow-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500 bg-white"
              >
                <option value="">Todas as unidades</option>
                <option value="Tigres">Tigres</option>
                <option value="Águias">Águias</option>
                <option value="Leões">Leões</option>
              </select>
            </div>
          </FormField>

          <div className="flex items-end">
            <Button variant="outline" fullWidth>
              Limpar Filtros
            </Button>
          </div>
        </div>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          {filteredData.length} desbravador{filteredData.length !== 1 ? 'es' : ''} encontrado{filteredData.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Table */}
      <Card padding="sm">
        <ResponsiveTable
          data={filteredData}
          columns={columns}
          mobileCardView={true}
        />
      </Card>
    </div>
  );
};