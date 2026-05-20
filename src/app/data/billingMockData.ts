export interface ClienteFactura {
  nombre: string;
  nit: string;
  direccionSuministro: string;
  idInterno: string;
}

export interface DatosFactura {
  numeroFactura: string;
  periodoFacturacion: string;
  diasFacturados: number;
  fechaExpedicion: string;
  fechaVencimiento: string;
  fechaSuspensionCorte: string;
  referenciaDePago: string;
  estado: 'Pendiente' | 'Pagada' | 'Vencida';
}

export interface ResumenFinanciero {
  valorTotalAPagar: number;
  consumoFacturadoKwh: number;
}

export interface DesgloseCobros {
  subtotalEnergiaActiva: number;
  energiaContribucion: number;
  otrosCobros: number;
}

export interface InformacionTarifa {
  mercado: string;
  clase: string;
  nivelTension: number;
}

export interface FacturaEnergia {
  clientId: string;
  empresaOperadora: string;
  cliente: ClienteFactura;
  datosFactura: DatosFactura;
  resumenFinanciero: ResumenFinanciero;
  desgloseCobros: DesgloseCobros;
  informacionTarifa: InformacionTarifa;
}

/** Facturas de energía indexadas por el mismo `id` de `clients` en mockData.ts */
export const billingByClientId: Record<string, FacturaEnergia> = {
  '1': {
    clientId: '1',
    empresaOperadora: 'VATIA S.A.S E.S.P',
    cliente: {
      nombre: 'TECH SOLUTIONS SA — SEDE PRINCIPAL',
      nit: '900123456',
      direccionSuministro: 'CR 15 93-47, BOGOTÁ D.C.',
      idInterno: '1001201',
    },
    datosFactura: {
      numeroFactura: '6123401',
      periodoFacturacion: '01/02/2026 a 28/02/2026',
      diasFacturados: 28,
      fechaExpedicion: '03/03/2026',
      fechaVencimiento: '15/03/2026',
      fechaSuspensionCorte: '17/03/2026',
      referenciaDePago: '261201',
      estado: 'Pendiente',
    },
    resumenFinanciero: {
      valorTotalAPagar: 2845600,
      consumoFacturadoKwh: 3850,
    },
    desgloseCobros: {
      subtotalEnergiaActiva: 2268000,
      energiaContribucion: 453600,
      otrosCobros: 124000,
    },
    informacionTarifa: {
      mercado: 'Regulado',
      clase: 'Comercial',
      nivelTension: 1,
    },
  },
  '2': {
    clientId: '2',
    empresaOperadora: 'VATIA S.A.S E.S.P',
    cliente: {
      nombre: 'INNOVATE CORP — PLANTA MEDELLÍN',
      nit: '900234567',
      direccionSuministro: 'CL 50 42-18, MEDELLÍN, ANTIOQUIA',
      idInterno: '1002302',
    },
    datosFactura: {
      numeroFactura: '6128902',
      periodoFacturacion: '01/02/2026 a 28/02/2026',
      diasFacturados: 28,
      fechaExpedicion: '03/03/2026',
      fechaVencimiento: '15/03/2026',
      fechaSuspensionCorte: '17/03/2026',
      referenciaDePago: '262302',
      estado: 'Pagada',
    },
    resumenFinanciero: {
      valorTotalAPagar: 1923400,
      consumoFacturadoKwh: 2640,
    },
    desgloseCobros: {
      subtotalEnergiaActiva: 1532000,
      energiaContribucion: 306400,
      otrosCobros: 85000,
    },
    informacionTarifa: {
      mercado: 'Regulado',
      clase: 'Comercial',
      nivelTension: 1,
    },
  },
  '3': {
    clientId: '3',
    empresaOperadora: 'VATIA S.A.S E.S.P',
    cliente: {
      nombre: 'GLOBAL ENTERPRISES — CENTRO LOGÍSTICO',
      nit: '900345678',
      direccionSuministro: 'AV 6N 28-50, CALI, VALLE',
      idInterno: '1003403',
    },
    datosFactura: {
      numeroFactura: '6131203',
      periodoFacturacion: '01/02/2026 a 28/02/2026',
      diasFacturados: 28,
      fechaExpedicion: '04/03/2026',
      fechaVencimiento: '16/03/2026',
      fechaSuspensionCorte: '18/03/2026',
      referenciaDePago: '263403',
      estado: 'Pendiente',
    },
    resumenFinanciero: {
      valorTotalAPagar: 5120800,
      consumoFacturadoKwh: 6890,
    },
    desgloseCobros: {
      subtotalEnergiaActiva: 4082000,
      energiaContribucion: 816400,
      otrosCobros: 222400,
    },
    informacionTarifa: {
      mercado: 'Regulado',
      clase: 'Industrial',
      nivelTension: 2,
    },
  },
  '4': {
    clientId: '4',
    empresaOperadora: 'VATIA S.A.S E.S.P',
    cliente: {
      nombre: 'DIGITAL MARKETING PRO — OFICINAS',
      nit: '900456789',
      direccionSuministro: 'CRA 46 72-12, BARRANQUILLA, ATLÁNTICO',
      idInterno: '1004504',
    },
    datosFactura: {
      numeroFactura: '6119804',
      periodoFacturacion: '01/01/2026 a 31/01/2026',
      diasFacturados: 31,
      fechaExpedicion: '02/02/2026',
      fechaVencimiento: '14/02/2026',
      fechaSuspensionCorte: '16/02/2026',
      referenciaDePago: '254504',
      estado: 'Vencida',
    },
    resumenFinanciero: {
      valorTotalAPagar: 1187600,
      consumoFacturadoKwh: 1620,
    },
    desgloseCobros: {
      subtotalEnergiaActiva: 946000,
      energiaContribucion: 189200,
      otrosCobros: 52400,
    },
    informacionTarifa: {
      mercado: 'Regulado',
      clase: 'Comercial',
      nivelTension: 1,
    },
  },
  '5': {
    clientId: '5',
    empresaOperadora: 'VATIA S.A.S E.S.P',
    cliente: {
      nombre: 'CONSTRUCCIONES MODERNAS — OBRA NORTE',
      nit: '900567890',
      direccionSuministro: 'DG 30 45-22, BUCARAMANGA, SANTANDER',
      idInterno: '1005605',
    },
    datosFactura: {
      numeroFactura: '6134505',
      periodoFacturacion: '01/02/2026 a 28/02/2026',
      diasFacturados: 28,
      fechaExpedicion: '04/03/2026',
      fechaVencimiento: '16/03/2026',
      fechaSuspensionCorte: '18/03/2026',
      referenciaDePago: '265605',
      estado: 'Pendiente',
    },
    resumenFinanciero: {
      valorTotalAPagar: 3456200,
      consumoFacturadoKwh: 4720,
    },
    desgloseCobros: {
      subtotalEnergiaActiva: 2754000,
      energiaContribucion: 550800,
      otrosCobros: 151400,
    },
    informacionTarifa: {
      mercado: 'Regulado',
      clase: 'Industrial',
      nivelTension: 2,
    },
  },
  '6': {
    clientId: '6',
    empresaOperadora: 'VATIA S.A.S E.S.P',
    cliente: {
      nombre: 'COMFANDI CENTRO RECREACIONAL BUGA',
      nit: '890303208',
      direccionSuministro: 'TV 12 20-01, BUGA, VALLE',
      idInterno: '1080817',
    },
    datosFactura: {
      numeroFactura: '6139913',
      periodoFacturacion: '01/02/2026 a 28/02/2026',
      diasFacturados: 28,
      fechaExpedicion: '04/03/2026',
      fechaVencimiento: '16/03/2026',
      fechaSuspensionCorte: '18/03/2026',
      referenciaDePago: '268747',
      estado: 'Pendiente',
    },
    resumenFinanciero: {
      valorTotalAPagar: 9870430,
      consumoFacturadoKwh: 13268,
    },
    desgloseCobros: {
      subtotalEnergiaActiva: 7866523.54,
      energiaContribucion: 1573304.41,
      otrosCobros: 430597,
    },
    informacionTarifa: {
      mercado: 'Regulado',
      clase: 'Comercial',
      nivelTension: 2,
    },
  },
  '7': {
    clientId: '7',
    empresaOperadora: 'VATIA S.A.S E.S.P',
    cliente: {
      nombre: 'RETAIL EXPRESS — CENTRO COMERCIAL',
      nit: '900789012',
      direccionSuministro: 'AV BLAS DE LEZO 33-90, CARTAGENA, BOLÍVAR',
      idInterno: '1007807',
    },
    datosFactura: {
      numeroFactura: '6126707',
      periodoFacturacion: '01/02/2026 a 28/02/2026',
      diasFacturados: 28,
      fechaExpedicion: '03/03/2026',
      fechaVencimiento: '15/03/2026',
      fechaSuspensionCorte: '17/03/2026',
      referenciaDePago: '267807',
      estado: 'Pagada',
    },
    resumenFinanciero: {
      valorTotalAPagar: 2154300,
      consumoFacturadoKwh: 2980,
    },
    desgloseCobros: {
      subtotalEnergiaActiva: 1716000,
      energiaContribucion: 343200,
      otrosCobros: 95100,
    },
    informacionTarifa: {
      mercado: 'Regulado',
      clase: 'Comercial',
      nivelTension: 1,
    },
  },
  '8': {
    clientId: '8',
    empresaOperadora: 'VATIA S.A.S E.S.P',
    cliente: {
      nombre: 'FINANCIAL SERVICES GROUP — TORRE CORPORATIVA',
      nit: '900890123',
      direccionSuministro: 'CR 7 71-21, BOGOTÁ D.C.',
      idInterno: '1008908',
    },
    datosFactura: {
      numeroFactura: '6137808',
      periodoFacturacion: '01/02/2026 a 28/02/2026',
      diasFacturados: 28,
      fechaExpedicion: '04/03/2026',
      fechaVencimiento: '16/03/2026',
      fechaSuspensionCorte: '18/03/2026',
      referenciaDePago: '268908',
      estado: 'Pendiente',
    },
    resumenFinanciero: {
      valorTotalAPagar: 6245100,
      consumoFacturadoKwh: 8420,
    },
    desgloseCobros: {
      subtotalEnergiaActiva: 4978000,
      energiaContribucion: 995600,
      otrosCobros: 271500,
    },
    informacionTarifa: {
      mercado: 'Regulado',
      clase: 'Comercial',
      nivelTension: 2,
    },
  },
};

export function getBillingByClientId(clientId: string): FacturaEnergia | undefined {
  return billingByClientId[clientId];
}
