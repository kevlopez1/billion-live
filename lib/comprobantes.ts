// ──────────────────────────────────────────────────────────────
// LOS COMPROBANTES — la prueba de que la plata es real.
//
// Fuente ÚNICA: los usa el resumen de la home y la página /comprobantes.
// Si vivieran en el componente, cualquier pago nuevo habría que cargarlo
// en dos lugares y tarde o temprano los totales dejarían de coincidir.
//
// Los datos personales de terceros (nombres, cuentas) van censurados EN LA
// IMAGEN con una barra sólida, no con CSS: así el archivo que se sirve nunca
// contiene el dato sensible.
// ──────────────────────────────────────────────────────────────

export type Comprobante = {
  src: string
  /** Monto en bolivianos, para poder sumarlo sin parsear texto. */
  bs: number
  bank: string
  date: string
}

export const COMPROBANTES: Comprobante[] = [
  // Reporte de ventas del QR de cobro: el detalle no dice el banco de quien paga.
  { src: "/images/comprobantes/cobro-qr-20261210b-2500.jpg", bs: 2500, bank: "Cobro QR", date: "10 dic 2026" },
  { src: "/images/comprobantes/cobro-qr-20261210a-2500.jpg", bs: 2500, bank: "Cobro QR", date: "10 dic 2026" },
  { src: "/images/comprobantes/cobro-qr-20261207-3000.jpg", bs: 3000, bank: "Cobro QR", date: "7 dic 2026" },
  { src: "/images/comprobantes/cobro-qr-20261204-421_4.jpg", bs: 421.4, bank: "Cobro QR", date: "4 dic 2026" },
  { src: "/images/comprobantes/cobro-qr-20261130-1745.jpg", bs: 1745, bank: "Cobro QR", date: "30 nov 2026" },
  { src: "/images/comprobantes/cobro-qr-20261128-1000.jpg", bs: 1000, bank: "Cobro QR", date: "28 nov 2026" },
  { src: "/images/comprobantes/cobro-qr-20261127-350.jpg", bs: 350, bank: "Cobro QR", date: "27 nov 2026" },
  { src: "/images/comprobantes/cobro-qr-20261125-1745.jpg", bs: 1745, bank: "Cobro QR", date: "25 nov 2026" },
  { src: "/images/comprobantes/cobro-qr-20261120-350.jpg", bs: 350, bank: "Cobro QR", date: "20 nov 2026" },
  { src: "/images/comprobantes/cobro-qr-20261118-564_78.jpg", bs: 564.78, bank: "Cobro QR", date: "18 nov 2026" },
  { src: "/images/comprobantes/cobro-qr-20261117-5890.jpg", bs: 5890, bank: "Cobro QR", date: "17 nov 2026" },
  { src: "/images/comprobantes/cobro-qr-20261116-847_17.jpg", bs: 847.17, bank: "Cobro QR", date: "16 nov 2026" },
  { src: "/images/comprobantes/cobro-qr-20261112-409_85.jpg", bs: 409.85, bank: "Cobro QR", date: "12 nov 2026" },
  { src: "/images/comprobantes/ganadero-qr-2500.jpg", bs: 2500, bank: "Banco Ganadero · QR", date: "12 nov 2026" },
  { src: "/images/comprobantes/ganadero-qr-3500.jpg", bs: 3500, bank: "Banco Ganadero · QR", date: "10 nov 2026" },
  // El extracto no dice desde qué banco llegó: se pone solo lo que sí dice.
  { src: "/images/comprobantes/interbanc-2000.jpg", bs: 2000, bank: "Transferencia interbancaria", date: "29 oct 2026" },
  { src: "/images/comprobantes/ganadero-interbanc-3265.jpg", bs: 3265, bank: "Banco Ganadero · interbancaria", date: "23 oct 2026" },
  { src: "/images/comprobantes/tigo-interbanc-1900.jpg", bs: 1900, bank: "Tigo Money · interbancaria", date: "22 oct 2026" },
  { src: "/images/comprobantes/economico-qr-8080.jpg", bs: 8080, bank: "Banco Económico · QR", date: "17 oct 2026" },
  // El comprobante no nombra el banco de quien paga, solo el de destino
  // (ACH Banco Nacional de Bolivia). Se etiqueta con lo que sí está escrito.
  { src: "/images/comprobantes/ach-bnb-5100.jpg", bs: 5100, bank: "BNB · transferencia QR", date: "9 oct 2026" },
  { src: "/images/comprobantes/ganadero-qr-8837.jpg", bs: 8837.55, bank: "Banco Ganadero · QR", date: "30 sep 2026" },
  { src: "/images/comprobantes/economico-qr-6500.jpg", bs: 6500, bank: "Banco Económico · QR", date: "29 sep 2026" },
  { src: "/images/comprobantes/economico-qr-3700.jpg", bs: 3700, bank: "Banco Económico · QR", date: "16 sep 2026" },
  { src: "/images/comprobantes/bcp-interbanc-2500.jpg", bs: 2500, bank: "Banco de Crédito · interbancaria", date: "15 sep 2026" },
  { src: "/images/comprobantes/economico-qr.jpg", bs: 1000, bank: "Banco Económico · QR", date: "11 sep 2026" },
  { src: "/images/comprobantes/bnb-empresa.jpg", bs: 14000, bank: "Empresa · Banco Solidario", date: "10 sep 2026" },
  { src: "/images/comprobantes/fie-cuizaguana.jpg", bs: 2290, bank: "Banco Fie · QR", date: "1 sep 2026" },
  { src: "/images/comprobantes/deposito-cliente.jpg", bs: 11000, bank: "Efectivo · cliente Santa Cruz", date: "20 ago 2026" },
  { src: "/images/comprobantes/union.jpg", bs: 4000, bank: "Banco Unión", date: "17 ago 2026" },
  { src: "/images/comprobantes/ecofuturo.jpg", bs: 4500, bank: "Banco Ecofuturo", date: "14 ago 2026" },
  { src: "/images/comprobantes/yape.jpg", bs: 3000, bank: "Yape", date: "17 ago 2026" },
  { src: "/images/comprobantes/bancosol2.jpg", bs: 1187, bank: "BancoSol", date: "17 ago 2026" },
  { src: "/images/comprobantes/mercantil.jpg", bs: 3645, bank: "Mercantil Santa Cruz", date: "31 jul 2026" },
  { src: "/images/comprobantes/ganadero2.jpg", bs: 2300, bank: "Banco Ganadero", date: "31 jul 2026" },
  { src: "/images/comprobantes/bancosol.jpg", bs: 1800, bank: "BancoSol", date: "16 jul 2026" },
  { src: "/images/comprobantes/bnb.jpg", bs: 2100, bank: "BNB", date: "13 jul 2026" },
  { src: "/images/comprobantes/bcp2.jpg", bs: 1770, bank: "Banco de Crédito", date: "7 jul 2026" },
  { src: "/images/comprobantes/ganadero.jpg", bs: 3180, bank: "Banco Ganadero", date: "4 jul 2026" },
  { src: "/images/comprobantes/bcp1.jpg", bs: 1730, bank: "Banco de Crédito", date: "29 jun 2026" },
]

export const monto = (bs: number) => `Bs ${bs.toLocaleString("es-BO")}`

// Se redondea a dos decimales: hay montos con centavos (Bs 8.837,55) y la
// suma en coma flotante puede dar 79.039,549999999996.
export const TOTAL_BS = Math.round(COMPROBANTES.reduce((a, c) => a + c.bs, 0) * 100) / 100
export const CANTIDAD = COMPROBANTES.length

/** Entidades distintas por las que entró plata: habla de clientes reales y variados. */
export const ENTIDADES = new Set(COMPROBANTES.map((c) => c.bank.split(" · ")[0])).size

/** El más viejo está último: el array va del más nuevo al más viejo. */
export const DESDE = COMPROBANTES[COMPROBANTES.length - 1].date
export const HASTA = COMPROBANTES[0].date
