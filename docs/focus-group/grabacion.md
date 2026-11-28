# Grabación

El enunciado pide un **archivo de video de 7 minutos como máximo**, donde **"deben verse o escucharse con claridad las personas participantes y lo que se les muestra"**. Las caras no salen: se graba la pantalla, las manos y las voces.

## Equipo

- **Cámara principal:** un celular en trípode o apoyado en algo firme, detrás o al costado del grupo. Debe tomar la pantalla del computador y las manos, sin caras.
- **Audio de respaldo:** otro celular con la grabadora de voz, al centro de la mesa.
- **Computador:** el prototipo abierto, el navegador en pantalla completa (F11) y el zoom al 125 % para que se lea en el video.
- **Cargadores** y espacio libre en ambos celulares: una hora de video en 1080p ocupa varios GB.

## Antes de que lleguen (en la tarde)

- [x] Abrir el [prototipo publicado](https://claude.ai/artifact/EUgkGccgu8Vu2SvwbNuqXu) en el computador de la sesión y revisar que cargan la letra y los dibujos. Necesita internet.
- [x] Confirmar que las 3 personas recibieron el [mensaje](mensaje-participantes.md) y pueden abrir el enlace.
- [x] Imprimir o tener en otra pantalla la [pauta](pauta.md) y el [consentimiento](consentimiento.md).

## Antes de empezar (prueba de 1 minuto)

- [x] Ubicar la cámara y encuadrar: se ve la pantalla completa, no se ven caras.
- [x] Bajar el brillo de la pantalla si en el video se ve "quemada" (blanca y sin texto legible).
- [x] Silenciar las notificaciones del computador y de ambos celulares (modo "No molestar").
- [x] **Grabar 1 minuto de prueba:** cada persona dice una frase desde su asiento mientras alguien navega el prototipo.
- [x] Ver la prueba: ¿se escucha a las 3 personas? ¿se lee el título de la pantalla? Si no, acercar la cámara o el celular de audio y repetir.
- [x] Borrar la prueba y empezar a grabar en las dos fuentes.
- [x] Dar un **aplauso fuerte** al empezar: ayuda a sincronizar el video con el audio de respaldo si hay que juntarlos.

## Durante la sesión

- Lee el consentimiento apenas empieza la grabación.
- Antes de cambiar de pantalla, di en voz alta cuál vas a mostrar.
- En la exploración con celulares, la cámara no ve sus pantallas, así que pídeles que digan en voz alta lo que van tocando.
- Anota en la hoja de la pauta los minutos de los momentos buenos para el extracto.

## Después: el extracto

- **Duración:** 7:00 como máximo. Es un criterio exacto, sin nota parcial, así que apunta a 6:30.
- **Qué incluir:**
  1. El consentimiento (unos 30 segundos).
  2. La propuesta y la reacción inicial.
  3. 2 o 3 momentos en que opinan sobre una pantalla, idealmente con una crítica o una idea que después cambie el diseño.
  4. Un momento de la exploración en celular.
- **Formato:** MP4 (H.264), con un nombre claro, por ejemplo `focus-group-extracto.mp4`.
- **Cómo cortarlo:** con cualquier editor (por ejemplo, el editor de fotos del celular, Clipchamp, Shotcut o DaVinci Resolve) o con `ffmpeg`:

  ```bash
  # Cortar un tramo (inicio y duración) sin volver a comprimir
  ffmpeg -ss 00:01:10 -i sesion.mp4 -t 00:01:30 -c copy tramo1.mp4

  # Unir los tramos listados en tramos.txt (líneas: file 'tramo1.mp4')
  ffmpeg -f concat -safe 0 -i tramos.txt -c copy focus-group-extracto.mp4

  # Revisar la duración final
  ffprobe -v error -show_entries format=duration -of csv=p=0 focus-group-extracto.mp4
  ```

  Si los cortes con `-c copy` quedan imprecisos, quita `-c copy` para volver a comprimir.

- **Revisión final:** ver el extracto completo con audífonos. Se tiene que escuchar a las personas y leer lo que se les muestra.
- **Dónde va:** se sube a Canvas (ENT-04). **No se sube al repositorio.**
