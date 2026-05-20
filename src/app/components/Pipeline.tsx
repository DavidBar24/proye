import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  DollarSign,
  TrendingUp,
  Calendar,
  User,
  Plus
} from 'lucide-react';
import { deals } from '../data/mockData';

export function Pipeline() {
  const stages = [
    { id: 'prospecting', name: 'Prospección', color: 'bg-green-500' },
    { id: 'qualification', name: 'Calificación', color: 'bg-purple-500' },
    { id: 'proposal', name: 'Propuesta', color: 'bg-orange-500' },
    { id: 'negotiation', name: 'Negociación', color: 'bg-green-500' },
    { id: 'closed', name: 'Cerrado', color: 'bg-gray-500' },
  ];

  const getDealsByStage = (stage: string) => {
    return deals.filter(deal => deal.stage === stage);
  };

  const getStageValue = (stage: string) => {
    return getDealsByStage(stage).reduce((sum, deal) => sum + deal.value, 0);
  };

  const totalPipelineValue = deals.reduce((sum, deal) => sum + deal.value, 0);
  const weightedValue = deals.reduce((sum, deal) => sum + (deal.value * deal.probability / 100), 0);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900 mb-2">Pipeline de Ventas</h1>
            <p className="text-gray-600">Visualización en tiempo real de oportunidades de negocio</p>
          </div>
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Nueva Oportunidad
          </Button>
        </div>

        {/* Pipeline Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-100 rounded-lg">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-sm text-gray-600">Valor Total Pipeline</p>
            </div>
            <p className="text-2xl font-semibold text-gray-900">${(totalPipelineValue / 1000).toFixed(0)}k</p>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-sm text-gray-600">Valor Ponderado</p>
            </div>
            <p className="text-2xl font-semibold text-gray-900">${(weightedValue / 1000).toFixed(0)}k</p>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-sm text-gray-600">Oportunidades Activas</p>
            </div>
            <p className="text-2xl font-semibold text-gray-900">{deals.length}</p>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-orange-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-orange-600" />
              </div>
              <p className="text-sm text-gray-600">Tasa Cierre Promedio</p>
            </div>
            <p className="text-2xl font-semibold text-gray-900">
              {Math.round(deals.reduce((sum, d) => sum + d.probability, 0) / deals.length)}%
            </p>
          </Card>
        </div>
      </div>

      {/* Pipeline Board */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {stages.map((stage) => {
          const stageDeals = getDealsByStage(stage.id);
          const stageValue = getStageValue(stage.id);
          
          return (
            <div key={stage.id} className="flex-shrink-0 w-80">
              <Card className="h-full">
                {/* Stage Header */}
                <div className="p-4 border-b border-gray-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-3 h-3 rounded-full ${stage.color}`} />
                    <h3 className="font-semibold text-gray-900">{stage.name}</h3>
                    <Badge variant="outline" className="ml-auto">
                      {stageDeals.length}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    ${(stageValue / 1000).toFixed(0)}k total
                  </p>
                </div>

                {/* Deals */}
                <div className="p-4 space-y-3 min-h-[400px] max-h-[600px] overflow-y-auto">
                  {stageDeals.map((deal) => (
                    <Card 
                      key={deal.id} 
                      className="p-4 hover:shadow-md transition-shadow cursor-pointer border-l-4"
                      style={{ borderLeftColor: stage.color.replace('bg-', '#') === stage.color ? '#3b82f6' : undefined }}
                    >
                      <div className="mb-3">
                        <h4 className="font-semibold text-gray-900 mb-1">
                          {deal.clientName}
                        </h4>
                        <p className="text-sm text-gray-600">{deal.company}</p>
                      </div>

                      <div className="space-y-2 mb-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Valor</span>
                          <span className="font-semibold text-gray-900">
                            ${(deal.value / 1000).toFixed(1)}k
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Probabilidad</span>
                          <Badge 
                            className={
                              deal.probability >= 70 
                                ? 'bg-green-100 text-green-700'
                                : deal.probability >= 50
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-gray-100 text-gray-700'
                            }
                          >
                            {deal.probability}%
                          </Badge>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-gray-200">
                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                          <Calendar className="w-4 h-4" />
                          <span>Cierre: {deal.expectedCloseDate}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <User className="w-4 h-4" />
                          <span>{deal.assignedTo}</span>
                        </div>
                      </div>

                      <div className="mt-3">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-600 h-2 rounded-full transition-all"
                            style={{ width: `${deal.probability}%` }}
                          />
                        </div>
                      </div>
                    </Card>
                  ))}

                  {stageDeals.length === 0 && (
                    <div className="text-center py-12 text-gray-400">
                      <p className="text-sm">No hay oportunidades en esta etapa</p>
                    </div>
                  )}
                </div>
              </Card>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card className="p-6 mt-6">
        <h3 className="font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Button variant="outline" className="justify-start">
            <Plus className="w-4 h-4 mr-2" />
            Agregar Oportunidad
          </Button>
          <Button variant="outline" className="justify-start">
            <TrendingUp className="w-4 h-4 mr-2" />
            Ver Pronóstico
          </Button>
          <Button variant="outline" className="justify-start">
            <Calendar className="w-4 h-4 mr-2" />
            Programar Seguimiento
          </Button>
          <Button variant="outline" className="justify-start">
            <DollarSign className="w-4 h-4 mr-2" />
            Generar Reporte
          </Button>
        </div>
      </Card>
    </div>
  );
}