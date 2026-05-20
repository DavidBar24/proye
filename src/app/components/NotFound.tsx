import { Link } from 'react-router';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Home, Users } from 'lucide-react';

export function NotFound() {
  return (
    <div className="p-8 flex items-center justify-center min-h-[60vh]">
      <Card className="p-10 max-w-md w-full text-center">
        <p className="text-6xl font-bold text-gray-200 mb-2">404</p>
        <h1 className="text-xl font-semibold text-gray-900 mb-2">Página no encontrada</h1>
        <p className="text-gray-600 mb-6">
          La ruta que buscas no existe o fue movida.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button variant="outline" asChild>
            <Link to="/">
              <Home className="w-4 h-4" />
              Ir al inicio
            </Link>
          </Button>
          <Button className="bg-green-600 hover:bg-green-700 text-white" asChild>
            <Link to="/clients">
              <Users className="w-4 h-4" />
              Ver clientes
            </Link>
          </Button>
        </div>
      </Card>
    </div>
  );
}
