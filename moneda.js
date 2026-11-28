export const TASA_USD_MXN = 18.5; 
const formato = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });

export function aPesos(usd) {
  return formato.format(usd * TASA_USD_MXN);
}