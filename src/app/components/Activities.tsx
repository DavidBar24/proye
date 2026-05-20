import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Calendar,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
  Filter
} from 'lucide-react';
import { activities } from '../data/mockData';

export function Activities() {
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'pending' | 'overdue'>('all');
  const [filterType, setFilterType] = useState<'all' | 'call' | 'email' | 'meeting' | 'task'>('all');

  const filteredActivities = activities.filter(activity => {
    const matchesStatus = filterStatus === 'all' || activity.status === filterStatus;
    const matchesType = filterType === 'all' || activity.type === filterType;
    return matchesStatus && matchesType;
  });

  const stats = {
    total: activities.length,
    completed: activities.filter(a => a.status === 'completed').length,
    pending: activities.filter(a => a.status === 'pending').length,
    overdue: activities.filter(a => a.status === 'overdue').length,
  };

  const typeIcons = {
    call: Phone,
    email: Mail,
    meeting: Calendar,
    task: Clock,
  };

  const statusColors = {
    completed: 'bg-green-100 text-green-700',
    pending: 'bg-yellow-100 text-yellow-700',
    overdue: 'bg-red-100 text-red-700',
  };

  const statusLabels = {
    completed: 'Completada',
    pending: 'Pendiente',
    overdue: 'Atrasada',
  };

  const typeLabels = {
    call: 'Llamada',
    email: 'Email',
    meeting: 'Reunión',
    task: 'Tarea',
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      day: 'numeric', 
      month: 'short', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900 mb-2">Gestión de Actividades</h1>
            <p className="text-gray-600">Seguimiento centralizado de todas las interacciones</p>
          </div>
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Nueva Actividad
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-lg">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Actividades</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Completadas</p>
                <p className="text-2xl font-semibold text-green-600">{stats.completed}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pendientes</p>
                <p className="text-2xl font-semibold text-yellow-600">{stats.pending}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-100 rounded-lg">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Atrasadas</p>
                <p className="text-2xl font-semibold text-red-600">{stats.overdue}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-600">Filtros:</span>
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="all">Todos los estados</option>
            <option value="pending">Pendientes</option>
            <option value="completed">Completadas</option>
            <option value="overdue">Atrasadas</option>
          </select>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="all">Todos los tipos</option>
            <option value="call">Llamadas</option>
            <option value="email">Emails</option>
            <option value="meeting">Reuniones</option>
            <option value="task">Tareas</option>
          </select>
        </div>
      </div>

      {/* Activities Timeline */}
      <div className="space-y-4">
        {filteredActivities.map((activity) => {
          const Icon = typeIcons[activity.type];
          
          return (
            <Card key={activity.id} className="p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`p-3 rounded-lg ${
                  activity.status === 'completed' 
                    ? 'bg-green-100' 
                    : activity.status === 'overdue'
                    ? 'bg-red-100'
                    : 'bg-blue-100'
                }`}>
                  {activity.status === 'completed' ? (
                    <CheckCircle2 className={`w-6 h-6 ${
                      activity.status === 'completed' 
                        ? 'text-green-600' 
                        : 'text-green-600'
                    }`} />
                  ) : (
                    <Icon className={`w-6 h-6 ${
                      activity.status === 'overdue' 
                        ? 'text-red-600'
                        : 'text-green-600'
                    }`} />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{activity.title}</h3>
                        <Badge variant="outline" className="text-xs">
                          {typeLabels[activity.type]}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(activity.date)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span>Cliente: <strong className="text-gray-900">{activity.client}</strong></span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span>Asignado: <strong className="text-gray-900">{activity.assignedTo}</strong></span>
                        </div>
                      </div>
                    </div>
                    <Badge className={statusColors[activity.status]}>
                      {statusLabels[activity.status]}
                    </Badge>
                  </div>

                  {/* Actions */}
                  {activity.status !== 'completed' && (
                    <div className="flex gap-2 pt-3 border-t border-gray-200">
                      <Button variant="outline" size="sm">
                        Ver Detalles
                      </Button>
                      <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Marcar como Completada
                      </Button>
                      <Button variant="outline" size="sm">
                        Reprogramar
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {filteredActivities.length === 0 && (
        <Card className="p-12 text-center">
          <p className="text-gray-600">No se encontraron actividades que coincidan con los filtros</p>
        </Card>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Resumen Semanal</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-600">Llamadas realizadas</span>
              </div>
              <span className="font-semibold text-gray-900">24</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-600">Emails enviados</span>
              </div>
              <span className="font-semibold text-gray-900">47</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-600">Reuniones completadas</span>
              </div>
              <span className="font-semibold text-gray-900">12</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-600" />
                <span className="text-sm text-gray-600">Tareas finalizadas</span>
              </div>
              <span className="font-semibold text-gray-900">31</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Próximas Actividades</h3>
          <div className="space-y-3">
            {filteredActivities
              .filter(a => a.status === 'pending')
              .slice(0, 4)
              .map((activity) => {
                const Icon = typeIcons[activity.type];
                return (
                  <div key={activity.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Icon className="w-5 h-5 text-green-600" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{activity.title}</p>
                      <p className="text-xs text-gray-600">{formatDate(activity.date)}</p>
                    </div>
                  </div>
                );
              })}
          </div>
        </Card>
      </div>
    </div>
  );
}