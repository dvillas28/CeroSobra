# PWA installation guide implementation plan

**Objetivo**. Guiar la instalación en el navegador móvil y comprobar la continuidad de sesión y progreso al reabrir CeroSobra.

**Diseño**. [Guía de instalación de CeroSobra](../specs/2026-12-01-pwa-install-guide-design.md).

## 1. Detectar la instalación

- [x] Montar `PwaInstallProvider` en `web/app/layout.tsx` para detectar el modo independiente y conservar `beforeinstallprompt` entre rutas. Consumir el evento una vez y actualizar la interfaz al recibir `appinstalled`.
- [x] Compartir la acción `Instalar CeroSobra` entre `PwaInstallNotice` y `PwaInstallSettings`. Si el diálogo no está disponible o falla, desplegar los pasos para Safari o Chrome.

## 2. Integrar la guía

- [x] Registrar el patrón y los textos en `DESIGN.md` y `docs/diseno/textos-interfaz.md`.
- [x] Mostrar `PwaInstallNotice` desde `web/components/views/menu-view.tsx` para un dueño con menú listo. Guardar el descarte local y limitar el aviso al navegador móvil.
- [x] Agregar `PwaInstallSettings` a `web/app/settings/page.tsx`, con acceso independiente del descarte.

## 3. Verificar el recorrido

- [x] Probar antes del primer menú, menú listo, ancho móvil, escritorio, modo independiente simulado, descarte tras recargar y acceso desde Ajustes. Comprobar pasos de iPhone y Android, evento de un solo uso y recuperación si el evento falla.
- [x] Guardar un cambio de compra, abrir Jumbo como invitado y regresar a CeroSobra. Cerrar la pestaña, reabrir desde `/` y verificar sesión y progreso.
- [x] Repetir la reapertura desde el ícono de la app instalada en un teléfono disponible.
- [x] Ejecutar lint, tests y typecheck desde `web/`. Registrar pasos, expectativas y resultados en `docs/PRUEBAS.md`.
- [x] Verificar el build completo de producción en el Preview de Vercel.
