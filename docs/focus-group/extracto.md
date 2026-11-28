# Cortes del extracto

Propuesta de cortes para armar el extracto de 7:00 como máximo a partir de la grabación del focus group del vie 27 nov (28:51 de duración). Los minutos salen de la transcripción y de las notas de la [pauta](pauta.md). Sigue lo que pide [`grabacion.md`](grabacion.md): consentimiento, propuesta, 2 o 3 momentos con críticas que cambian el diseño y un momento en celular.

La grabación y la transcripción viven en `docs/focus-group/privado/`, que está en `.gitignore`. El extracto se sube a Canvas, no al repositorio.

## Cortes

| # | Desde | Hasta | Dura | Qué se ve y se escucha | Por qué va |
|---|---|---|---|---|---|
| 1 | 00:18 | 00:38 | 0:20 | "Se está grabando", lo verá el equipo docente y no se publicará | Consentimiento: aviso de grabación |
| 2 | 00:59 | 01:09 | 0:10 | La pregunta a cada uno y los tres "sí, estoy de acuerdo" | Consentimiento: el acuerdo de cada persona |
| 3 | 01:10 | 01:46 | 0:36 | El problema (lo que se pierde en el refrigerador) y la idea de que todo tenga una comida destino | La propuesta |
| 4 | 05:01 | 05:58 | 0:57 | Agregan personas y preguntan cómo queda confirmada la persona nueva | Reacción inicial en la pantalla 1 |
| 5 | 07:38 | 09:35 | 1:57 | P3 pide la fecha de cada día por los feriados; P1, desde el celular, pide sumar invitados como un número | Dos críticas que cambian la rutina; incluye el celular |
| 6 | 09:38 | 10:09 | 0:31 | P2 pregunta por los líquidos y proponen una "semana tipo" | Ideas nuevas sobre el menú |
| 7 | 17:30 | 17:53 | 0:23 | P1 pregunta si podrá agregar recetas propias | Muestra una confusión sobre el recetario |
| 8 | 24:14 | 24:27 | 0:13 | P3 pregunta cuánto tiempo toma llegar al carrito de Jumbo | La pregunta central de la sesión |
| 9 | 25:51 | 26:27 | 0:36 | "El factor clave es disminuir el tiempo"; si toma mucho, la gente se desmotiva | Criterio de éxito dicho por un participante |
| 10 | 27:59 | 28:36 | 0:37 | Lista imprimible para ir a cualquier tienda y agrupada por tipo; cierre y agradecimiento | Dos ideas para la lista de compras y el cierre |

**Total: 6:20.** Queda un margen de 40 segundos bajo el límite de 7:00 para ajustar los bordes de cada corte.

## Cortes de reserva

Si un corte queda mal o quieres cambiar alguno, estos caben en el margen:

| Desde | Hasta | Dura | Qué |
|---|---|---|---|
| 19:55 | 20:21 | 0:26 | P2 pide un modo económico por presupuesto (fuera de alcance) |
| 21:36 | 21:53 | 0:17 | Les gusta el wireframe: simple y esquelético |
| 23:31 | 23:50 | 0:19 | Los colores del moodboard no se confunden con los de Jumbo |
| 02:05 | 02:40 | 0:35 | Qué hace la aplicación (si quieres más propuesta) |

## Cuidado con los nombres

En **07:00**, **07:20** y **10:47** el moderador nombra a un participante o dice su parentesco. Ninguno de los cortes de arriba los incluye. Si mueves un borde, revisa que no entren. El consentimiento promete que no se van a escuchar sus nombres.

## Cómo se armó

Canva no aceptó la grabación completa (2,26 GB en HEVC), así que el extracto se armó en el computador con `ffmpeg`, sin subir el video a ningún servicio:

1. Se cortaron los 10 tramos de la tabla, se unieron en orden y se convirtieron a H.264 (`-preset veryfast -crf 23`) con audio AAC.
2. Resultado: `docs/focus-group/privado/focus-group.mp4`, de 6:20 y 73 MB, en 1080p.
3. El autor lo vio completo y lo aprobó el 2026-11-27: se escucha a las personas, se lee la pantalla y no se escucha ningún nombre.

Si hay que mover un borde, se cambia el minuto en la tabla y se vuelve a generar con el mismo método.
