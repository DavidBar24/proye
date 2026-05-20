import { useState } from 'react';
import { Link } from 'react-router';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { 
  Search, 
  Filter, 
  Plus,
  Mail,
  Phone,
  Calendar,
  Tag
} from 'lucide-react';
import { clients } from '../data/mockData';

export function Clients() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'hot' | 'warm' | 'cold'>('all');

  const filteredClients = clients.filter(client => {
    const matchesSearch = 
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || client.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const statusColors = {
    hot: 'bg-red-100 text-red-700',
    warm: 'bg-yellow-100 text-yellow-700',
    cold: 'bg-blue-100 text-blue-700',
  };

  const statusLabels = {
    hot: 'Caliente',
    warm: 'Tibio',
    cold: 'Frío',
  };

  const stats = {
    total: clients.length,
    hot: clients.filter(c => c.status === 'hot').length,
    warm: clients.filter(c => c.status === 'warm').length,
    cold: clients.filter(c => c.status === 'cold').length,
    totalValue: clients.reduce((sum, c) => sum + c.value, 0),
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900 mb-2">Gestión de Clientes</h1>
            <p className="text-gray-600">Base de datos centralizada con información en tiempo real</p>
          </div>
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Nuevo Cliente
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          <Card className="p-4">
            <p className="text-sm text-gray-600 mb-1">Total Clientes</p>
            <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600 mb-1">Leads Calientes</p>
            <p className="text-2xl font-semibold text-red-600">{stats.hot}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600 mb-1">Leads Tibios</p>
            <p className="text-2xl font-semibold text-yellow-600">{stats.warm}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600 mb-1">Leads Fríos</p>
            <p className="text-2xl font-semibold text-blue-600">{stats.cold}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600 mb-1">Valor Total</p>
            <p className="text-2xl font-semibold text-green-600">${(stats.totalValue / 1000).toFixed(0)}k</p>
          </Card>
        </div>

        {/* Search and Filter */}
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Buscar por nombre, empresa o email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">Todos los estados</option>
              <option value="hot">Calientes</option>
              <option value="warm">Tibios</option>
              <option value="cold">Fríos</option>
            </select>
          </div>
        </div>
      </div>

      {/* Clients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.map((client) => (
          <Card key={client.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">{client.name}</h3>
                <p className="text-sm text-gray-600">{client.company}</p>
              </div>
              <Badge className={statusColors[client.status]}>
                {statusLabels[client.status]}
              </Badge>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                <span className="truncate">{client.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                <span>{client.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>Próximo seguimiento: {client.nextFollowUp}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <Tag className="w-4 h-4 text-gray-400" />
              <div className="flex flex-wrap gap-2">
                {client.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600">Valor potencial</p>
                  <p className="text-lg font-semibold text-gray-900">${(client.value / 1000).toFixed(1)}k</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-600">Asignado a</p>
                  <p className="text-sm font-medium text-gray-900">{client.assignedTo}</p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <Button variant="outline" className="flex-1 text-sm" asChild>
                <Link to={`/clients/${client.id}/billing`}>Ver facturación</Link>
              </Button>
              <Button className="flex-1 text-sm bg-green-600 hover:bg-green-700 text-white">
                Contactar
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {filteredClients.length === 0 && (
        <Card className="p-12 text-center">
          <p className="text-gray-600">No se encontraron clientes que coincidan con los criterios de búsqueda</p>
        </Card>
      )}
    </div>
  );
}