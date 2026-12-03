# Guion del video (ENT-02)

Una sola toma con la cámara en un recuadro; después se corta hasta quedar bajo 7 minutos. Entre bloques, **2 segundos de silencio** mirando a cámara: ahí van los cortes. Las frases en *cursiva* se dicen tal cual (entrada y salida limpias); el resto son ideas para decir con tus palabras.

Total objetivo: **~6:10**.

## Antes de grabar

- [x] Pestañas abiertas en orden: portada de CeroSobra (Vercel), `docs/documento-de-diseno.pdf`, repo en GitHub (`AGENTS.md`), Linear, `docs/evidencia-ia.md`.
- [x] Ventana privada **nueva** lista para el carrito de Jumbo (si no, Jumbo suma un carrito anterior).
- [x] `node scripts/catalog/verify.mjs` sin errores el mismo día.
- [x] Correo de prueba nuevo para crear la cuenta (sin datos personales en pantalla).
- [x] Celular proyectado al computador y CeroSobra instalada desde el ícono.
- [x] Cerrados: `.env`, Neon, panel de Vercel, notificaciones y gestor de contraseñas.
- [x] Zoom del navegador al 125 % para que se lea.

## 1. El problema y para quién · 0:30 · Portada

*"Hola, soy Daniel, y este es CeroSobra."*

- Quien hace las compras de la casa compra "por tincada" y parte termina en la basura.
- CeroSobra arma el menú de la semana, compra solo lo que ese menú necesita y te dice para qué comida es cada producto.
- Es para la persona que planifica las compras del hogar; el resto de la casa participa con un enlace.

*"Te muestro cómo funciona."*

## 2. La app en computador · 2:00 · Vercel y Jumbo

*"Parto desde cero, con una cuenta nueva."*

- Crear cuenta → personas → rutina (almuerzo y cena, tiempo para cocinar).
- Generar el menú: la IA propone platos, pero el código valida y calcula (✂️ cortar la espera).
- Lista de compras: cada producto dice para qué plato es; marcar "Ya lo tengo" en uno.
- Recargar la página: todo sigue ahí, está guardado en la base de datos.
- "Armar carrito" → abrir en la ventana privada → el carrito de Jumbo aparece lleno.
- Mostrar el aviso "Revisa tu carrito: Jumbo puede omitir productos no disponibles".

*"Ahora lo mismo, desde el celular."*

## 3. La app en celular · 1:00 · Celular proyectado

*"Abro CeroSobra desde el ícono, con la misma cuenta."*

- El menú que creé en el computador ya está acá: los datos viven en la base, no en el navegador.
- Mi semana: marcar "Comí afuera" en una comida y mostrar qué pasa con ese plato.
- La vista se adapta al celular.

*"Así se ve la app. Ahora, cómo la pensé."*

## 4. Documento de diseño · 1:00 · PDF

*"Antes de programar, diseñé la app en este documento de tres páginas."*

- Flujo de pantallas (versión posterior al focus group; en otro color lo que cambió).
- Mapa de datos: hogar, personas, semana, platos y lista.
- Moodboard: qué tomé de cada referencia.
- Wireframes en baja fidelidad: eso fue lo que vio el focus group, no la app.
- Cambios del focus group: la fecha en cada día, invitados como un número y la "semana tipo".

*"Con ese diseño preparé al agente."*

## 5. Proceso con el agente · 1:00 · GitHub y Linear

*"Trabajé con Claude Code, y todo parte de este archivo: AGENTS.md."*

- `AGENTS.md`: stack, reglas de diseño, reglas de Jumbo y lo que está prohibido.
- Skills en `.agents/skills/`: 6 de terceros (brainstorming, wireframer…) y 4 propias (commits, planificación, catálogo y enlace a Jumbo).
- El ciclo: brainstorming → `SPEC.md` → plan → rama → PR revisado → `dev` → `main` despliega en Vercel.
- Linear como tablero y `docs/evidencia-ia.md` con la herramienta y el prompt de cada pieza.

*"Algunas cosas las hice distinto a lo que vimos en clases."*

## 6. Cambios respecto de las clases · 0:30 · Sección 6 del PDF

- Claude Code en vez de Copilot: subagentes revisores y conexión con Linear y GitHub.
- `SPEC.md` antes que `DESIGN.md`: validé la paleta con el focus group antes de fijarla.
- Neon en vez de `localStorage`: el hogar se comparte entre dispositivos (lo viste en el celular).
- IA solo para proponer platos: un SKU inventado vaciaría el carrito, así que el código decide productos y cantidades.

*"Cada cambio tiene su razón en la tabla del documento."*

## 7. Cierre · 0:10 · Cámara

*"Eso es CeroSobra: compras solo lo que vas a usar. Gracias."*

## Después de grabar

- [x] Duración final menor que 7:00 (sin puntaje parcial).
- [x] La cámara se ve en todos los cortes.
- [x] Ningún frame muestra claves, `.env` ni paneles de Neon o Vercel.
- [x] Subir como no listado y abrir el enlace en una ventana privada.
