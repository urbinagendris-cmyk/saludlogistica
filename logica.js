// ============================================================
// logica.js — SaludLogística
// Motor lógico principal. Orquesta el procesamiento de
// solicitudes, genera reportes y emite alertas de escasez.
// Sin DOM · Sin métodos nativos de arrays · 100% síncrono
// ============================================================

import { inventario, solicitudes } from "./datos.js";
import {
  buscarLoteDisponible,
  agruparPorPrioridad,
  detectarAlertas,
  imprimirSeccion
} from "./auxiliares.js";

// ─────────────────────────────────────────────────────────────
// CONSTANTES
// ─────────────────────────────────────────────────────────────
const UMBRAL_CRITICO = 50; // unidades mínimas antes de emitir alerta

// ─────────────────────────────────────────────────────────────
// PASO 1 — Mostrar inventario inicial
// ─────────────────────────────────────────────────────────────
imprimirSeccion("INVENTARIO INICIAL DE SUMINISTROS");
console.table(inventario);

// ─────────────────────────────────────────────────────────────
// PASO 2 — Procesar solicitudes hospitalarias
// ─────────────────────────────────────────────────────────────
imprimirSeccion("PROCESAMIENTO DE SOLICITUDES URGENTES");

for (let i = 0; i < solicitudes.length; i++) {
  const solicitud = solicitudes[i];

  console.log(
    "\n▶ Solicitud #" + (i + 1) +
    " | Hospital: " + solicitud.hospital +
    " | Producto: " + solicitud.producto +
    " | Cantidad requerida: " + solicitud.cantidadRequerida
  );

  const lote = buscarLoteDisponible(inventario, solicitud.producto);

  if (lote === null) {
    // No existe el producto o no está disponible
    console.warn(
      "  ✖ RECHAZADA — El producto '" + solicitud.producto +
      "' no se encuentra disponible en inventario."
    );
  } else if (lote.cantidad < solicitud.cantidadRequerida) {
    // Existe pero no hay suficiente stock
    console.warn(
      "  ✖ RECHAZADA — Stock insuficiente. Disponible: " +
      lote.cantidad + " uds. | Requerido: " + solicitud.cantidadRequerida + " uds."
    );
  } else {
    // Solicitud satisfecha: descontar del inventario y marcar lote
    lote.cantidad = lote.cantidad - solicitud.cantidadRequerida;
    lote.estado   = "en tránsito";

    console.log(
      "  ✔ APROBADA — Se despacharon " + solicitud.cantidadRequerida +
      " uds. de '" + solicitud.producto +
      "'. Stock restante: " + lote.cantidad + " uds." +
      " | Estado del lote: '" + lote.estado + "'"
    );
  }
}

// ─────────────────────────────────────────────────────────────
// PASO 3 — Reporte de inventario actualizado
// ─────────────────────────────────────────────────────────────
imprimirSeccion("INVENTARIO ACTUALIZADO TRAS DESPACHOS");
console.table(inventario);

// ─────────────────────────────────────────────────────────────
// PASO 4 — Reporte de totales agrupados por prioridad
// ─────────────────────────────────────────────────────────────
imprimirSeccion("TOTALES DISPONIBLES AGRUPADOS POR PRIORIDAD");

const totalesPrioridad = agruparPorPrioridad(inventario);

console.log("  🔴 Prioridad ALTA  → " + totalesPrioridad.alta  + " unidades disponibles");
console.log("  🟡 Prioridad MEDIA → " + totalesPrioridad.media + " unidades disponibles");
console.log("  🟢 Prioridad BAJA  → " + totalesPrioridad.baja  + " unidades disponibles");

// ─────────────────────────────────────────────────────────────
// PASO 5 — Alertas de escasez crítica
// ─────────────────────────────────────────────────────────────
imprimirSeccion("ALERTAS DE ESCASEZ CRÍTICA (< " + UMBRAL_CRITICO + " unidades)");

const productosEnAlerta = detectarAlertas(inventario, UMBRAL_CRITICO);

if (productosEnAlerta.length === 0) {
  console.log("  ✅ Sin alertas críticas. Todos los productos tienen stock suficiente.");
} else {
  for (let j = 0; j < productosEnAlerta.length; j++) {
    const p = productosEnAlerta[j];
    console.warn(
      "  ⚠ ALERTA — Producto: '" + p.producto +
      "' | Prioridad: " + p.prioridad +
      " | Cantidad restante: " + p.cantidad + " uds."
    );
  }
}

// ─────────────────────────────────────────────────────────────
// PASO 6 — Cierre del motor
// ─────────────────────────────────────────────────────────────
imprimirSeccion("MOTOR LÓGICO SALUDLOGÍSTICA — EJECUCIÓN FINALIZADA");
console.log("  Todos los procesos completados de forma exitosa.");
