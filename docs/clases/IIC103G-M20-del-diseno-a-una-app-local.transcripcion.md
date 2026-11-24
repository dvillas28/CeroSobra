# Transcripción: Clase M20 — Del diseño a una app local

> Transcripción fiel del texto de `IIC103G-M20-del-diseno-a-una-app-local.pdf`, extraída con `pdftotext -layout` (sin resumir; se normalizaron las ligaduras tipográficas como "ﬁ" → "fi"). Cada página va en un bloque para conservar las tablas. Las imágenes y diagramas del PDF no se transcriben; solo aparecen sus pies de figura cuando están en el texto. Versión resumida: ver el `.resumen.md` vecino.

## Página 1

```text
        IIC103G | HANDOUT 2026


UNIDAD 5.2 | M20




Del diseño a una app local
Diseñamos y construimos una app local de inscripción a talleres: flujo, moodboard,
especificación, wireframes y una función por vez, con datos de prueba guardados en el
navegador.

Semana 13 | Martes 10 de noviembre | 08:20-09:30 | clase




LECTURA COMPLETA



Handbook
App de inscripción a talleres
Una persona encuentra un taller, confirma una inscripción de prueba y la cancela. El caso es de práctica: los
cupos son simulados y las inscripciones quedan en el navegador que las hizo. Otro navegador vuelve a
mostrar los cupos iniciales.


Reglas del proyecto y skills
El agente recibe dos tipos de instrucciones, y las dos viven en la carpeta del proyecto.

- AGENTS.md, en la carpeta principal, guarda las reglas que valen siempre: qué construimos, con qué
  datos y qué límites respetamos.

- Una skill, en .agents/skills/, es una guía paso a paso para una tarea, como diseñar o probar una pantalla.
  Cada skill es una carpeta con un archivo SKILL.md.

Para saber si el agente siguió una skill, miramos su actividad: qué archivos leyó. Que la carpeta exista no
demuestra que la haya seguido.


Las skills de esta clase
Las siete primeras se copian en .agents/skills/. Las dos últimas llegan al instalar pstack, un paquete de
skills que aparece más adelante.

- show-me dibuja el flujo.

- brainstorming conversa qué queremos antes de construir.

- frontend-design pasa del moodboard al sistema de diseño.

- wireframe bosqueja la pantalla.

- ux-writing-content-design escribe los textos de la interfaz.

- writing-plans divide la construcción en funciones.

- shadcn arma pantallas con componentes de shadcn.

- principle-prove-it-works comprueba en la app real.

- principle-fix-root-causes corrige la causa de un error.


El orden del proceso

                                                                                                              01
```

## Página 2

```text
         IIC103G | HANDOUT 2026


Cada paso deja un archivo que usan los pasos siguientes. La construcción llega al final, cuando el diseño ya
está escrito.

- Flujo. Del pedido del caso sale un diagrama con cada camino.

- Moodboard. Referencias para decidir cómo se verá la app.

- Brainstorming. Con el flujo y el moodboard, conversamos qué queremos.

- Especificación. SPEC.md reúne los tres pasos anteriores.

- Sistema de diseño. Las reglas visuales de la app, que salen solo del moodboard.

- Wireframes. Del flujo y de SPEC.md, con sus estados y textos.

- Construcción. Una función por vez, con el sistema de diseño, los wireframes y el flujo.


El caso: talleres
El pedido es este. Una persona busca un taller por jornada, revisa sus cupos simulados y confirma una
inscripción de prueba. Después puede cancelarla en el mismo navegador.

- T01 Fotografía con celular. Mañana, 10:00, 12 cupos.

- T02 Encuadernación artesanal. Tarde, 15:00, 0 cupos.

- T03 Huerto en espacios pequeños. Tarde, 17:00, 8 cupos.


El flujo del caso
El diagrama sale del pedido, porque todavía no hay especificación. Le pedimos al agente un diagrama con
cada camino, de la búsqueda a la cancelación. Lo escribe la skill show-me en Mermaid, un lenguaje de texto
para diagramas, y lo guarda en docs/flujo.mmd.




Flujo del caso en tres zonas: buscar, confirmar, y guardar o cancelar.


Actividad: pedir el flujo
Pide un diagrama que cubra el catálogo, el filtro, el taller sin cupos, el alias vacío, la inscripción repetida y la
cancelación. Cada salida tiene que llegar a un destino. El archivo queda en docs/flujo.mmd.




                                                                                                                  02
```

## Página 3

```text
        IIC103G | HANDOUT 2026




Armar el moodboard
Un moodboard reúne imágenes de referencia para decidir cómo se verá la app. La dirección visual la
ponemos nosotros. Le pedimos al agente que busque referencias reales, que podamos abrir, para verlas
juntas. Las guarda en docs/MOODBOARD.md, con la fuente de cada imagen y lo que aporta, y en
docs/moodboard.html, una página para mirarlas juntas.

En el moodboard fijamos cinco decisiones. Las tres últimas se convierten después en el sistema de diseño.

- Palabras guía: tres o cuatro adjetivos que orientan cada elección.

- Imágenes: si la app usa fotos, ilustraciones o solo texto.

- Color y tipografía: un color de base, uno de acento y la familia de letra.

- Forma y espacio: cuán redondeadas son las esquinas y cuánto espacio queda entre los elementos.

- Íconos: un solo estilo para toda la app.


Cómo se arma
Dos técnicas de Lillian Yang, en Mood Boards in UX, de Nielsen Norman Group (2023), alcanzan para
armarlo. Las imágenes de ese artículo se enlazan desde su publicación.

- Palabras guía. Se agrupan palabras clave y cada una lleva a una decisión visual.

- Composición. Los mismos recursos, ordenados de dos maneras. El orden cambia lo que se ve primero.


Actividad: buscar referencias
Escribe la dirección antes de pedir la búsqueda: palabras guía, tipo de imágenes, color de base y de acento,
tipografía, radio de las esquinas, densidad e íconos. El agente busca referencias reales que muestren esas
decisiones. Para cada una anota autor o sitio, enlace, qué aporta y qué no debemos copiar. No le pedimos
que invente la dirección ni que genere imágenes.


La skill de brainstorming
Viene de superpowers, un conjunto de skills de Jesse Vincent. Sirve para averiguar qué queremos y por qué
antes de construir algo nuevo. Las reglas de la conversación están en
.agents/skills/brainstorming/SKILL.md. La carpeta trae otros archivos de su autor. En clase, el agente solo
necesita leer SKILL.md.

Con una idea vaga, el agente completa lo que falta con supuestos propios y empieza a construir. La skill
ordena la conversación en cinco pasos.

- Mirar. Lee el proyecto, el flujo y el moodboard antes de preguntar.

- Preguntar. Una pregunta a la vez, solo sobre lo que cambia la app.

- Devolver. Resume por partes lo que entendió. Separa lo que dijimos de lo que propone.

- Comparar. Dos o tres alternativas, con lo que cuesta cada una y una recomendación.

- Esperar. Escribe el diseño. Nada se construye hasta que lo aprobamos.

Así la app parte de lo que queremos, y sabemos qué parte propuso el agente.


Sobreescribir comportamientos
Una skill descargada trae costumbres de su autor. El prompt, el pedido que le escribimos al agente, puede
cambiarlas sin editar la skill. Esos pedidos van en el mismo prompt con que llamamos a la skill. Cuando el
prompt y la skill chocan, manda el prompt.



                                                                                                           03
```

## Página 4

```text
        IIC103G | HANDOUT 2026


- La skill guarda el diseño en docs/superpowers/specs/. Le pedimos guardarlo en SPEC.md.

- Al aprobar, la skill pasa directo a escribir un plan de construcción. Le pedimos seguir con la
  especificación. El plan llega después de los wireframes.


Explorar antes de decidir
Cuando terminan las preguntas, le pedimos dos o tres maneras distintas de resolver el caso, cada una con
lo que cuesta. Las revisamos con tres preguntas.

- Qué nos deja probar. ¿Cambia algo al usarla, y se puede deshacer?

- Si cabe en el alcance. ¿Funciona con datos de prueba y en el navegador, sin cuentas?

- Cuánto trabajo agrega. ¿Ese trabajo nos acerca a lo que queremos ver al terminar?

Nos quedamos con la que mejor responde. SPEC.md separa lo que decidimos nosotros de lo que propuso el
agente.


El acuerdo
Al terminar las preguntas, la skill guarda nuestros acuerdos en SPEC.md. Es la primera versión de la
especificación. En el paso siguiente la completamos.

- Qué queremos y por qué.

- Qué buscamos, qué queda fuera y qué haría fracasar la app aunque funcione.

- Las restricciones.

- Las alternativas que comparamos y la que elegimos.


La especificación
SPEC.md reúne el flujo, el moodboard y lo decidido en el brainstorming: qué hace la app y cómo sabremos
que funciona.

- Alcance. Catálogo con filtro por jornada, detalle de cada taller, confirmación con un alias de prueba (un
  nombre inventado) y cancelación en este navegador.

- Regla de cupos. Los cupos visibles son los iniciales menos la inscripción local activa. Confirmar otra vez
  no resta otro cupo.

- Fuera de alcance. Base de datos, cuentas, autenticación, pagos, correos y reservas compartidas.

- Criterio de éxito. Filtrar Tarde, ver T02 lleno, inscribirse a T03, recargar, comprobar la inscripción y
  cancelarla. Otro navegador conserva sus propios cupos.

Al construir, la skill writing-plans divide la especificación en funciones, para hacer una por vez.


Del moodboard al sistema de diseño
Un sistema de diseño son las reglas visuales que se repiten en toda la app. Lo armamos aparte, solo con el
moodboard. Elegimos las reglas en shadcn/create, una página que prueba combinaciones y entrega el
comando para crear el proyecto. Quedan en DESIGN.md. La skill frontend-design traduce el moodboard en
estas elecciones.

- Color. Fondo neutro, texto de alto contraste y un acento para la acción principal.

- Tipografía. Una sola familia de letra, fácil de leer y de buen tamaño.

- Forma. Un mismo radio de esquinas en tarjetas, botones y campos.




                                                                                                              04
```

## Página 5

```text
         IIC103G | HANDOUT 2026


- Espaciado. Márgenes y separaciones uniformes en todas las tarjetas.

- Íconos. Una sola biblioteca de íconos, del mismo estilo.


Zonas de la pantalla
Con SPEC.md y el flujo, pedimos un wireframe: un boceto en blanco y negro que ubica cada zona, sin
colores ni estilo. Lo dibuja la skill wireframe en docs/wireframes/.




Zonas en escritorio, en móvil y en el detalle.


Cada estado, escrito en la tarjeta
La misma tarjeta muestra tres estados. Cada uno se nombra con palabras, así se entiende sin depender del
color.

- Disponible. Fotografía con celular, mañana 10:00, 12 cupos, botón Ver taller.

- Lleno. Encuadernación artesanal, tarde 15:00, sin cupos, botón Ver taller.

- Con inscripción. Huerto en espacios pequeños, tarde 17:00, 7 cupos, el texto Tienes una inscripción de
  prueba, y el botón Ver taller.


Textos que nombran la acción
Cada botón dice qué hace. Cada error dice qué falta y cómo seguir. La skill ux-writing-content-design
propone y revisa estos textos.

- Un botón genérico dice Enviar. Un botón que nombra la acción dice Confirmar inscripción.

- Si falta el alias: Escribe un alias de prueba para continuar.

- Al confirmar: Inscripción de prueba confirmada. Puedes verla en Mis inscripciones.


pstack
pstack es un plugin de Lauren Tan, conocida como poteto, con las skills que usa a diario para programar. Un
plugin es un paquete de skills que se instalan juntas. Su lema es if you want to go fast, go deep first: para ir
rápido, primero hay que ir a fondo. La meta es escribir menos código, de mejor calidad.




                                                                                                             05
```

## Página 6

```text
        IIC103G | HANDOUT 2026


Instalamos el plugin completo con Copilot CLI, el Copilot que se usa en la terminal. El primer comando
agrega el catálogo de plugins de Cursor y el segundo instala pstack desde ahí.


Comandos
copilot plugin marketplace add cursor/pluginscopilot plugin install pstack@cursor-plugins


Cómo está armado
Las 58 skills del plugin son de tres tipos. Más rigor toma más tiempo y uso del servicio: pstack lanza otros
agentes para revisar cada paso.

- Una puerta de entrada. /poteto-mode lee la tarea y elige un procedimiento: corregir un error, agregar una
  función o probar un prototipo. Llama a las otras skills cuando un paso las necesita.

- Skills por situación. Sirven para una tarea puntual: explicar cómo funciona una parte, entender por qué
  se hizo así o poner a prueba un cambio.

- 24 principios. Reglas cortas, una por skill, como prove-it-works o fix-root-causes.


Un pedido a poteto-mode
Si falla la prueba de confirmar dos veces, el pedido nombra qué está mal, cuándo está listo, qué evidencia
queremos, lo que ya sabemos y la restricción. No le decimos cómo hacerlo ni qué skills usar.


Prompt
/poteto-mode al confirmar T03 dos vecesaparecen dos inscripciones. reproduceprimero, después corrige y verifica.listo
significa una sola inscripción yel cupo visible en 7. muéstrame elestado antes y después.

- Qué está mal. Aparecen dos inscripciones.

- Cuándo está listo. Una sola inscripción y el cupo en 7.

- Evidencia. El estado antes y después.

- Lo que sabemos. Ocurre al confirmar T03 dos veces.

- Restricción. Reproducir primero.


Cuatro principios
Los cuatro vienen en el plugin. La prueba de la app usa los dos últimos, y los pedimos por su nombre:
/principle-prove-it-works y /principle-fix-root-causes.

- exhaust-the-design-space. Comparar dos o tres alternativas antes de comprometerse. En esta clase, las
  alternativas del brainstorming.

- sequence-verifiable-units. Avanzar en pasos pequeños, cada uno con algo que se puede comprobar. En
  esta clase, una función por vez, con su prueba.

- prove-it-works. Comprobar en lo real: usar la función y mirar el resultado. En esta clase, abrir la app en el
  navegador.

- fix-root-causes. Reproducir primero y corregir donde empezó el error. En esta clase, corregir el error que
  encuentre la prueba.


Dos maneras de trabajar
En esta clase diseñamos con brainstorming y probamos con los principios de pstack.

- brainstorming, de superpowers, pregunta una cosa a la vez hasta entender qué queremos y por qué.
  Construye solo cuando aprobamos el diseño.



                                                                                                                        06
```

## Página 7

```text
        IIC103G | HANDOUT 2026


- poteto-mode, de pstack, reformula el objetivo y avanza sin esperar confirmación. Si una duda se resuelve
  mirando, hace un prototipo en vez de preguntar.


La app en el navegador
La construimos una función por vez y la probamos. Tres lenguajes arman la tarjeta de un taller, y cada uno
responde una pregunta distinta.

- HTML: qué hay. El nombre del taller, el horario, los cupos y un botón.

- CSS: cómo se ve. Tamaños, colores, espacios y el ajuste a la pantalla del celular.

- JavaScript: qué pasa. Al confirmar una inscripción, los cupos bajan de 8 a 7 y el taller aparece en Mis
  inscripciones.

Lo que la app recuerda en cada momento, como los cupos y las inscripciones, es su estado. Cuando el
estado cambia, la pantalla cambia con él.


React, shadcn y Next.js
Para pasar de la tarjeta a una app usamos tres herramientas, cada una con su tarea. La skill shadcn revisa
la configuración del proyecto antes de agregar un componente.

- React organiza la interfaz en componentes con estado. La misma tarjeta se repite con los datos de cada
  taller.

- shadcn entrega componentes listos, como Card, Button y Dialog, que se agregan como código dentro del
  proyecto.

- Next.js reúne las pantallas en un solo proyecto, listo para abrir en el computador y para publicar.


Actividad: probar en el navegador integrado
El navegador integrado es el que viene dentro de la GitHub Copilot app. Ahí registramos cada prueba con lo
esperado, lo observado y la evidencia. Lo observado es lo que vemos en la pantalla, aunque el agente diga
otra cosa. Si corregimos algo, repetimos esta prueba y también la de inscribir y cancelar. Las skills son
/principle-prove-it-works y /principle-fix-root-causes, del plugin pstack.

- Caso. Confirmar T03.

- Pasos. Filtrar Tarde, abrir T03, escribir un alias de prueba y confirmar.

- Esperado. T03 aparece en Mis inscripciones y su cupo visible pasa de 8 a 7.

- Evidencia. Captura y nota en docs/PRUEBAS.md.

- Resultado. Pasó, falló o no ejecutado.


Navegador y Vercel
Vercel es un servicio para publicar apps web. Guarda los archivos de la app y los entrega a cada navegador.
No recibe ni guarda inscripciones.

- En el navegador quedan la interfaz, los cupos simulados y las inscripciones de prueba, guardadas en
  localStorage, el almacenamiento del navegador. Cada navegador tiene los suyos.

- En Vercel quedan los archivos que la app entrega. Publicar no cambia dónde se guardan las
  inscripciones. Por eso una inscripción local no es una reserva compartida.




                                                                                                            07
```

## Página 8

```text
        IIC103G | HANDOUT 2026




RECURSOS



Materiales
- show-me: https://github.com/ahgraber/skills/tree/main/skills/show-me
- brainstorming (superpowers): https://github.com/obra/superpowers/tree/main/skills/brainstorming
- frontend-design: https://github.com/anthropics/skills/tree/main/skills/frontend-design
- wireframe:
  https://github.com/paperclipai/paperclip/tree/master/packages/skills-catalog/catalog/bundled/product/wirefra
  me
- ux-writing-content-design:
  https://github.com/hueyexe/frontend-agent-skills/tree/main/ux-writing-content-design
- writing-plans (superpowers): https://github.com/obra/superpowers/tree/main/skills/writing-plans
- shadcn: https://github.com/shadcn-ui/ui/tree/main/skills/shadcn
- shadcn/create: https://ui.shadcn.com/create
- Mood Boards in UX, Nielsen Norman Group: https://www.nngroup.com/articles/mood-boards/
- pstack: https://github.com/cursor/plugins/tree/main/pstack
- principle-prove-it-works: https://github.com/cursor/plugins/tree/main/pstack/skills/principle-prove-it-works
- principle-fix-root-causes: https://github.com/cursor/plugins/tree/main/pstack/skills/principle-fix-root-causes




                                                                                                                   08
```

