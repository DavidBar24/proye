import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  TrendingUp,
  Award,
  Target,
  DollarSign
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  LineChart,
  Line,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { revenueData, conversionData, performanceData } from '../data/mockData';

export function Analytics() {
  const activityByType = [
    { name: 'Llamadas', value: 145, color: '#10b981' },
    { name: 'Emails', value: 234, color: '#8b5cf6' },
    { name: 'Reuniones', value: 89, color: '#10b981' },
    { name: 'Tareas', value: 167, color: '#f59e0b' },
  ];

  const monthlyConversions = [
    { month: 'Oct', conversions: 42 },
    { month: 'Nov', conversions: 48 },
    { month: 'Dic', conversions: 56 },
    { month: 'Ene', conversions: 51 },
    { month: 'Feb', conversions: 63 },
    { month: 'Mar', conversions: 71 },
    { month: 'Abr', conversions: 58 },
  ];

  const responseTimeData = [
    { week: 'Sem 1', antes: 168, despues: 4 },
    { week: 'Sem 2', antes: 156, despues: 3 },
    { week: 'Sem 3', antes: 144, despues: 2 },
    { week: 'Sem 4', antes: 132, despues: 2 },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Analytics & Reportes</h1>
        <p className="text-gray-600">Métricas comerciales basadas en datos en tiempo real</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600">Crecimiento Mensual</p>
              <p className="text-2xl font-semibold text-gray-900">+23.4%</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-green-100 text-green-700">
              ↑ 5.2% vs mes anterior
            </Badge>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <Target className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600">Alcance de Meta</p>
              <p className="text-2xl font-semibold text-gray-900">123.3%</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-green-100 text-green-700">
              $148k / $120k
            </Badge>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600">Mejor Vendedor</p>
              <p className="text-lg font-semibold text-gray-900">María García</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-purple-100 text-purple-700">
              $385k en ventas
            </Badge>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-orange-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-orange-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600">Ticket Promedio</p>
              <p className="text-2xl font-semibold text-gray-900">$46.8k</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-orange-100 text-orange-700">
              ↑ 8.2% este mes
            </Badge>
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue Trend */}
        <Card className="p-6">
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-1">Tendencia de Ingresos</h3>
            <p className="text-sm text-gray-600">Comparativa actual vs objetivo mensual</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="actual" 
                stroke="#10b981" 
                strokeWidth={3}
                name="Actual"
              />
              <Line 
                type="monotone" 
                dataKey="objetivo" 
                stroke="#94a3b8" 
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Objetivo"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Conversion Funnel */}
        <Card className="p-6">
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-1">Embudo de Conversión</h3>
            <p className="text-sm text-gray-600">Flujo de clientes por etapa</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={conversionData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" fontSize={12} />
              <YAxis dataKey="stage" type="category" stroke="#6b7280" fontSize={12} width={100} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="count" fill="#10b981" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Response Time Improvement */}
      <Card className="p-6 mb-8">
        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-1">Reducción de Tiempos de Respuesta</h3>
          <p className="text-sm text-gray-600">Comparativa antes vs después de implementar CRM (en horas)</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={responseTimeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="week" stroke="#6b7280" fontSize={12} />
            <YAxis stroke="#6b7280" fontSize={12} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Bar dataKey="antes" fill="#ef4444" name="Antes (Semanas)" radius={[8, 8, 0, 0]} />
            <Bar dataKey="despues" fill="#10b981" name="Después (Horas)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-6 p-4 bg-green-50 rounded-lg">
          <p className="text-sm font-medium text-green-900">
            ✅ Mejora del 98.8% - De 168 horas (7 días) a 2-4 horas promedio
          </p>
        </div>
      </Card>

      {/* Team Performance & Activity Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Activity Distribution */}
        <Card className="p-6">
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-1">Distribución de Actividades</h3>
            <p className="text-sm text-gray-600">Por tipo de interacción</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={activityByType}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {activityByType.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {activityByType.map((item) => (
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

        {/* Team Performance Table */}
        <Card className="p-6 lg:col-span-2">
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-1">Rendimiento del Equipo</h3>
            <p className="text-sm text-gray-600">Métricas individuales del mes actual</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Vendedor</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Deals</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Ingresos</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Conversión</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Estado</th>
                </tr>
              </thead>
              <tbody>
                {performanceData.map((person, index) => (
                  <tr key={person.name} className="border-b border-gray-100">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                          <span className="text-xs text-white font-semibold">
                            {person.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <span className="font-medium text-gray-900">{person.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right font-medium text-gray-900">{person.deals}</td>
                    <td className="py-4 px-4 text-right font-medium text-gray-900">
                      ${(person.revenue / 1000).toFixed(0)}k
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-600 h-2 rounded-full"
                            style={{ width: `${person.conversionRate}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-900 w-10">
                          {person.conversionRate}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      {index === 0 && (
                        <Badge className="bg-yellow-100 text-yellow-700">
                          🏆 Top
                        </Badge>
                      )}
                      {index > 0 && person.conversionRate >= 60 && (
                        <Badge className="bg-green-100 text-green-700">
                          Excelente
                        </Badge>
                      )}
                      {person.conversionRate < 60 && (
                        <Badge className="bg-green-100 text-green-700">
                          Bueno
                        </Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Monthly Conversions */}
      <Card className="p-6">
        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-1">Conversiones Mensuales</h3>
          <p className="text-sm text-gray-600">Deals cerrados por mes</p>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={monthlyConversions}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
            <YAxis stroke="#6b7280" fontSize={12} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="conversions" fill="#10b981" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}