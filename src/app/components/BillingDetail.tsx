import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  ArrowLeft,
  CalendarClock,
  Download,
  FileText,
  MapPin,
  Receipt,
  Zap,
  CreditCard,
  Building2,
  Hash,
  User,
  AlertCircle,
} from 'lucide-react';
import { clients } from '../data/mockData';
import {
  getBillingByClientId,
  type FacturaEnergia,
} from '../data/billingMockData';

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function formatKwh(value: number): string {
  return new Intl.NumberFormat('es-CO', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

const estadoBadgeStyles: Record<string, string> = {
  Pendiente: 'bg-amber-100 text-amber-800 border-amber-200',
  Pagada: 'bg-green-100 text-green-800 border-green-200',
  Vencida: 'bg-red-100 text-red-800 border-red-200',
};

export function BillingDetail() {
  const { clientId } = useParams<{ clientId: string }>();
  const client = clients.find((c) => c.id === clientId);
  const facturaInicial = clientId ? getBillingByClientId(clientId) : undefined;

  const [factura, setFactura] = useState<FacturaEnergia | undefined>(facturaInicial);

  useEffect(() => {
    setFactura(clientId ? getBillingByClientId(clientId) : undefined);
  }, [clientId]);

  if (!client || !factura) {
    return (
      <div className="p-6 md:p-8 max-w-6xl mx-auto">
        <Link
          to="/clients"
          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-green-600 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a clientes
        </Link>
        <Card className="p-12 text-center">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Facturación no encontrada</h2>
          <p className="text-gray-600">
            No hay datos de factura asociados a este cliente.
          </p>
        </Card>
      </div>
    );
  }

  const { cliente, datosFactura, resumenFinanciero, desgloseCobros, informacionTarifa } =
    factura;

  const filasDesglose = [
    { concepto: 'Subtotal energía activa', valor: desgloseCobros.subtotalEnergiaActiva },
    { concepto: 'Contribución energía', valor: desgloseCobros.energiaContribucion },
    { concepto: 'Otros cobros', valor: desgloseCobros.otrosCobros },
  ];

  const handleRegistrarPago = () => {
    console.log('Registrar pago', {
      clientId: client.id,
      contacto: client.name,
      factura: datosFactura.numeroFactura,
      cliente: cliente.nombre,
      monto: resumenFinanciero.valorTotalAPagar,
    });
  };

  const handleDescargarPdf = () => {
    console.log('Descargar PDF', {
      clientId: client.id,
      factura: datosFactura.numeroFactura,
      referencia: datosFactura.referenciaDePago,
    });
  };

  const badgeClass =
    estadoBadgeStyles[datosFactura.estado] ?? 'bg-gray-100 text-gray-800 border-gray-200';

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <Link
        to="/clients"
        className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-green-600 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver a clientes
      </Link>

      <header className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-green-600 mb-1">{factura.empresaOperadora}</p>
            <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 leading-tight mb-2">
              {cliente.nombre}
            </h1>
            <p className="flex items-center gap-2 text-sm text-gray-500 mb-3">
              <User className="w-4 h-4 shrink-0" />
              Contacto CRM: {client.name} · {client.company}
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
              <span className="flex items-center gap-2">
                <Hash className="w-4 h-4 text-gray-400 shrink-0" />
                NIT: {cliente.nit}
              </span>
              <span className="flex items-start gap-2 sm:max-w-md">
                <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                {cliente.direccionSuministro}
              </span>
            </div>
          </div>
          <Badge className={`${badgeClass} text-sm px-3 py-1 shrink-0 self-start`}>
            {datosFactura.estado}
          </Badge>
        </div>

        <p className="text-xs text-gray-500">
          ID interno: {cliente.idInterno} · Factura #{datosFactura.numeroFactura}
        </p>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card className="p-5 border-l-4 border-l-green-600 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-green-50">
              <CreditCard className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-sm font-medium text-gray-600">Valor a pagar</p>
          </div>
          <p className="text-2xl md:text-3xl font-bold text-gray-900">
            {formatCurrency(resumenFinanciero.valorTotalAPagar)}
          </p>
        </Card>

        <Card className="p-5 border-l-4 border-l-amber-500 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-amber-50">
              <CalendarClock className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-sm font-medium text-gray-600">Fecha de vencimiento</p>
          </div>
          <p className="text-2xl md:text-3xl font-bold text-gray-900">
            {datosFactura.fechaVencimiento}
          </p>
          <p className="text-xs text-amber-700 mt-1">
            Suspensión / corte: {datosFactura.fechaSuspensionCorte}
          </p>
        </Card>

        <Card className="p-5 border-l-4 border-l-blue-500 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-blue-50">
              <Zap className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-sm font-medium text-gray-600">Consumo mensual (kWh)</p>
          </div>
          <p className="text-2xl md:text-3xl font-bold text-gray-900">
            {formatKwh(resumenFinanciero.consumoFacturadoKwh)}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {datosFactura.diasFacturados} días facturados
          </p>
        </Card>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
        <Card className="lg:col-span-3 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <Receipt className="w-5 h-5 text-gray-700" />
            <h2 className="text-lg font-semibold text-gray-900">Detalle financiero</h2>
          </div>

          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-gray-600">Concepto</TableHead>
                <TableHead className="text-right text-gray-600">Valor (COP)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filasDesglose.map((fila) => (
                <TableRow key={fila.concepto}>
                  <TableCell className="font-medium text-gray-800">{fila.concepto}</TableCell>
                  <TableCell className="text-right text-gray-700">
                    {formatCurrency(fila.valor)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow className="bg-gray-50 hover:bg-gray-50">
                <TableCell className="font-semibold text-gray-900">Total a pagar</TableCell>
                <TableCell className="text-right font-bold text-green-700 text-base">
                  {formatCurrency(resumenFinanciero.valorTotalAPagar)}
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </Card>

        <Card className="lg:col-span-2 p-6 bg-gray-50/80 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <FileText className="w-5 h-5 text-gray-700" />
            <h2 className="text-lg font-semibold text-gray-900">Información del servicio</h2>
          </div>

          <dl className="space-y-4">
            <InfoRow label="Período facturado" value={datosFactura.periodoFacturacion} />
            <InfoRow label="Número de factura" value={datosFactura.numeroFactura} />
            <InfoRow label="Fecha de expedición" value={datosFactura.fechaExpedicion} />
            <InfoRow label="Referencia de pago" value={datosFactura.referenciaDePago} />
            <InfoRow label="Mercado" value={informacionTarifa.mercado} />
            <InfoRow label="Clase" value={informacionTarifa.clase} />
            <InfoRow
              label="Nivel de tensión"
              value={`Nivel ${informacionTarifa.nivelTension}`}
            />
          </dl>

          <div className="mt-6 pt-4 border-t border-gray-200 flex items-center gap-2 text-xs text-gray-500">
            <Building2 className="w-4 h-4" />
            Operador: {factura.empresaOperadora}
          </div>
        </Card>
      </div>

      <footer className="flex flex-col sm:flex-row gap-3 sm:justify-end">
        <Button
          variant="outline"
          size="lg"
          onClick={handleDescargarPdf}
          className="sm:min-w-[180px]"
        >
          <Download className="w-4 h-4" />
          Descargar PDF
        </Button>
        <Button
          size="lg"
          onClick={handleRegistrarPago}
          disabled={datosFactura.estado === 'Pagada'}
          className="bg-green-600 hover:bg-green-700 text-white sm:min-w-[200px] disabled:opacity-50"
        >
          <CreditCard className="w-4 h-4" />
          Registrar pago
        </Button>
      </footer>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5">
      <dt className="text-sm text-gray-500">{label}</dt>
      <dd className="text-sm font-medium text-gray-900 sm:text-right">{value}</dd>
    </div>
  );
}

