import React, { useState } from 'react';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';
import { FormField, Input, Textarea, Select } from '../UI/FormField';
import { ResponsiveTable } from '../UI/ResponsiveTable';
import { Plus, Search, Calendar, AlertTriangle, CheckCircle } from 'lucide-react';

interface MedicalRecord {
  id: string;
  desbravadorNome: string;
  data: string;
  tipo: 'Consulta' | 'Emergência' | 'Medicamento' | 'Alergia';
  descricao: string;
  medico: string;
  status: 'Ativo' | 'Resolvido';
}

export const MedicalHistory: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');

  // Dados mockados
  const records: MedicalRecord[] = [
    {
      id: '1',
      desbravadorNome: 'João Silva Santos',
      data: '2024-01-15',
      tipo: 'Alergia',
      descricao: 'Alergia a amendoim - reação severa',
      medico: 'Dr. Maria Santos',
      status: 'Ativo',
    },
    {
      id: '2',
      desbravadorNome: 'Maria Santos Oliveira',
      data: '2024-01-10',
      tipo: 'Medicamento',
      descricao: 'Usa inalador para asma - Salbutamol 2x ao dia',
      medico: 'Dr. João Costa',
      status: 'Ativo',
    },
    {
      id: '3',
      desbravadorNome: 'Pedro Costa Lima',
      data: '2023-12-20',
      tipo: 'Consulta',
      descricao: 'Check-up anual - tudo normal',
      medico: 'Dr. Ana Silva',
      status: 'Resolvido',
    },
  ];

  const columns = [
    {
      key: 'desbravadorNome',
      label: 'Desbravador',
      priority: 'high' as const,
    },
    {
      key: 'data',
      label: 'Data',
      priority: 'medium' as const,
      render: (value: string) => new Date(value).toLocaleDateString('pt-BR'),
    },
    {
      key: 'tipo',
      label: 'Tipo',
      priority: 'high' as const,
      render: (value: string) => {
        const colors = {
          Consulta: 'bg-blue-100 text-blue-800',
          Emergência: 'bg-red-100 text-red-800',
          Medicamento: 'bg-purple-100 text-purple-800',
          Alergia: 'bg-orange-100 text-orange-800',
        };
        return (
          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${colors[value as keyof typeof colors]}`}>
            {value}
          </span>
        );
      },
    },
    {
      key: 'descricao',
      label: 'Descrição',
      priority: 'medium' as const,
      hideOnMobile: true,
      render: (value: string) => (
        <span className="truncate max-w-xs block" title={value}>
          {value}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      priority: 'high' as const,
      render: (value: string) => (
        <div className="flex items-center space-x-1">
          {value === 'Ativo' ? (
            <AlertTriangle className="w-4 h-4 text-orange-500" />
          ) : (
            <CheckCircle className="w-4 h-4 text-green-500" />
          )}
          <span className="text-sm">{value}</span>
        </div>
      ),
    },
  ];

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.desbravadorNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.descricao.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !filterType || record.tipo === filterType;
    return matchesSearch && matchesType;
  });

  if (showForm) {
    return <MedicalRecordForm onClose={() => setShowForm(false)} />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Histórico Médico
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1">
            Gerencie informações médicas dos desbravadores
          </p>
        </div>
        <Button 
          icon={Plus} 
          variant="primary"
          onClick={() => setShowForm(true)}
        >
          <span className="hidden sm:inline">Nova Informação</span>
          <span className="sm:hidden">Nova</span>
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Buscar">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Nome ou descrição..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </FormField>

          <FormField label="Tipo">
            <Select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              options={[
                { value: '', label: 'Todos os tipos' },
                { value: 'Consulta', label: 'Consulta' },
                { value: 'Emergência', label: 'Emergência' },
                { value: 'Medicamento', label: 'Medicamento' },
                { value: 'Alergia', label: 'Alergia' },
              ]}
            />
          </FormField>
        </div>
      </Card>

      {/* Results */}
      <Card padding="sm">
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            {filteredRecords.length} registro{filteredRecords.length !== 1 ? 's' : ''} encontrado{filteredRecords.length !== 1 ? 's' : ''}
          </p>
        </div>
        <ResponsiveTable
          data={filteredRecords}
          columns={columns}
          mobileCardView={true}
        />
      </Card>
    </div>
  );
};

const MedicalRecordForm: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    desbravadorId: '',
    tipo: '',
    descricao: '',
    medico: '',
    observacoes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui seria a lógica de envio
    console.log('Formulário enviado:', formData);
    onClose();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Nova Informação Médica
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1">
            Registre informações médicas importantes
          </p>
        </div>
        <Button variant="outline" onClick={onClose}>
          Cancelar
        </Button>
      </div>

      {/* Form */}
      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label="Desbravador" required>
              <Select
                value={formData.desbravadorId}
                onChange={(e) => setFormData({ ...formData, desbravadorId: e.target.value })}
                options={[
                  { value: '', label: 'Selecione um desbravador...' },
                  { value: '1', label: 'João Silva Santos' },
                  { value: '2', label: 'Maria Santos Oliveira' },
                  { value: '3', label: 'Pedro Costa Lima' },
                ]}
                required
              />
            </FormField>

            <FormField label="Tipo de Registro" required>
              <Select
                value={formData.tipo}
                onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                options={[
                  { value: '', label: 'Selecione o tipo...' },
                  { value: 'Consulta', label: 'Consulta' },
                  { value: 'Emergência', label: 'Emergência' },
                  { value: 'Medicamento', label: 'Medicamento' },
                  { value: 'Alergia', label: 'Alergia' },
                ]}
                required
              />
            </FormField>
          </div>

          <FormField label="Médico Responsável" required>
            <Input
              value={formData.medico}
              onChange={(e) => setFormData({ ...formData, medico: e.target.value })}
              placeholder="Nome do médico..."
              required
            />
          </FormField>

          <FormField label="Descrição" required>
            <Textarea
              value={formData.descricao}
              onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
              placeholder="Descreva a informação médica..."
              rows={4}
              required
            />
          </FormField>

          <FormField label="Observações Adicionais">
            <Textarea
              value={formData.observacoes}
              onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
              placeholder="Observações importantes..."
              rows={3}
            />
          </FormField>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button type="submit" variant="primary" fullWidth className="sm:w-auto">
              Salvar Registro
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={onClose}
              fullWidth 
              className="sm:w-auto"
            >
              Cancelar
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};