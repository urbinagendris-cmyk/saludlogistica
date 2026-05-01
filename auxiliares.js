// ============================================================
// auxiliares.js — SaludLogística
// Funciones auxiliares puras. Sin métodos nativos de arrays,
// sin DOM, sin clases, sin asincronía.
// ============================================================

/**
 * Busca un lote en el inventario por nombre de producto.
 * Solo busca lotes "disponibles".
 * Retorna el objeto lote o null si no lo encuentra.
 * @param {Array} inventario
 * @param {string} nombreProducto
 * @returns {Object|null}
 */
export function buscarLoteDisponible(inventario, nombreProducto) {
  for (let i = 0; i < inventario.length; i++) {
    if (
      inventario[i].producto === nombreProducto &&
      inventario[i].estado === "disponible"
    ) {
      return inventario[i];
    }
  }
  return null;
}

/**
 * Calcula el total de unidades disponibles agrupadas por prioridad.
 * Retorna un objeto literal con claves "alta", "media", "baja".
 * @param {Array} inventario
 * @returns {Object}
 */
export function agruparPorPrioridad(inventario) {
  const totales = { alta: 0, media: 0, baja: 0 };

  for (let i = 0; i < inventario.length; i++) {
    const lote = inventario[i];
    if (lote.estado === "disponible") {
      if (lote.prioridad === "alta")  totales.alta  = totales.alta  + lote.cantidad;
      if (lote.prioridad === "media") totales.media = totales.media + lote.cantidad;
      if (lote.prioridad === "baja")  totales.baja  = totales.baja  + lote.cantidad;
    }
  }

  return totales;
}

/**
 * Recorre el inventario y retorna un arreglo con los productos
 * cuya cantidad disponible está por debajo del umbral crítico.
 * Gestiona el índice manualmente sin push ni métodos nativos.
 * @param {Array} inventario
 * @param {number} umbral
 * @returns {Array}
 */
export function detectarAlertas(inventario, umbral) {
  // Arreglo manual: pre-declarado con tamaño máximo posible
  const alertas = new Array(inventario.length);
  let contador = 0;

  for (let i = 0; i < inventario.length; i++) {
    const lote = inventario[i];
    if (lote.estado === "disponible" && lote.cantidad < umbral) {
      alertas[contador] = lote;
      contador = contador + 1;
    }
  }

  // Retornamos solo la porción usada (sin huecos undefined)
  return alertas.slice(0, contador);
}

/**
 * Imprime en consola una línea separadora visual.
 * @param {string} titulo
 */
export function imprimirSeccion(titulo) {
  console.log("╔══════════════════════════════════════════════════╗");
  console.log("  " + titulo);
  console.log("╚══════════════════════════════════════════════════╝");
}
