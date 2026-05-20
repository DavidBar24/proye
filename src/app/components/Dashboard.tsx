import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Target,
  ArrowUp,
  ArrowDown,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { revenueData, clients, deals, activities } from '../data/mockData';

export function Dashboard() {
  const totalRevenue = deals.reduce((sum, deal) => sum + (deal.value * deal.probability / 100), 0);
  const hotLeads = clients.filter(c => c.status === 'hot').length;
  const avgDealSize = deals.reduce((sum, deal) => sum + deal.value, 0) / deals.length;
  const pendingActivities = activities.filter(a => a.status === 'pending').length;

  const stats = [
    {
      label: 'Ingresos Proyectados',
      value: `$${Math.round(totalRevenue / 1000)}k`,
      change: '+23.4%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      label: 'Leads Activos',
      value: hotLeads.toString(),
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      label: 'Tamaño Promedio',
      value: `$${Math.round(avgDealSize / 1000)}k`,
      change: '+8.2%',
      trend: 'up',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      label: 'Tasa Conversión',
      value: '64.2%',
      change: '-2.1%',
      trend: 'down',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ];

  const pipelineData = [
    { name: 'Prospecting', value: 4, color: '#10b981' },
    { name: 'Qualification', value: 2, color: '#8b5cf6' },
    { name: 'Proposal', value: 3, color: '#f59e0b' },
    { name: 'Negotiation', value: 2, color: '#10b981' },
  ];

  const recentActivities = activities.slice(0, 5);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Resumen en tiempo real de tu ecosistema comercial</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.bgColor} ${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1">
                  {stat.trend === 'up' ? (
                    <ArrowUp className="w-4 h-4 text-green-600" />
                  ) : (
                    <ArrowDown className="w-4 h-4 text-red-600" />
                  )}
                  <span className={`text-sm font-medium ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Revenue Chart */}
        <Card className="p-6 lg:col-span-2">
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-1">Rendimiento de Ingresos</h3>
            <p className="text-sm text-gray-600">Actual vs Objetivo - Últimos 7 meses</p>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '12px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="actual" 
                stroke="#10b981" 
                strokeWidth={3}
                dot={{ fill: '#10b981', r: 4 }}
                name="Actual"
              />
              <Line 
                type="monotone" 
                dataKey="objetivo" 
                stroke="#94a3b8" 
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: '#94a3b8', r: 3 }}
                name="Objetivo"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Pipeline Distribution */}
        <Card className="p-6">
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-1">Distribución Pipeline</h3>
            <p className="text-sm text-gray-600">Por etapa de venta</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={pipelineData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pipelineData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-6 space-y-2">
            {pipelineData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-gray-700">{item.name}</span>
                </div>
                <span className="font-medium text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hot Leads */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Leads Calientes</h3>
              <p className="text-sm text-gray-600">Requieren acción inmediata</p>
            </div>
            <Badge variant="destructive" className="bg-red-100 text-red-700 hover:bg-red-100">
              {hotLeads} activos
            </Badge>
          </div>
          <div className="space-y-4">
            {clients.filter(c => c.status === 'hot').slice(0, 4).map((client) => (
              <div key={client.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{client.name}</p>
                  <p className="text-sm text-gray-600">{client.company}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">${(client.value / 1000).toFixed(0)}k</p>
                  <p className="text-xs text-gray-600">{client.nextFollowUp}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Activities */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Actividades Recientes</h3>
              <p className="text-sm text-gray-600">Últimas acciones del equipo</p>
            </div>
            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
              {pendingActivities} pendientes
            </Badge>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => {
              const icons = {
                call: Clock,
                email: Clock,
                meeting: Clock,
                task: Clock,
              };
              const Icon = icons[activity.type];
              const statusColors = {
                completed: 'bg-green-100 text-green-700',
                pending: 'bg-yellow-100 text-yellow-700',
                overdue: 'bg-red-100 text-red-700',
              };

              return (
                <div key={activity.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="p-2 bg-white rounded-lg">
                    {activity.status === 'completed' ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <Icon className="w-5 h-5 text-gray-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 mb-1">{activity.title}</p>
                    <p className="text-sm text-gray-600">{activity.client}</p>
                  </div>
                  <Badge className={statusColors[activity.status]}>
                    {activity.status}
                  </Badge>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}