# Transcripción: Enunciado Proyecto 3 IIC103G (2026-2)

> Transcripción fiel del texto de `Proyecto3_Enunciado_IIC103G_2026-2.pdf`, extraída con `pdftotext -layout` (sin resumir; se normalizaron las ligaduras tipográficas como "ﬁ" → "fi"). Cada página va en un bloque para conservar las tablas. Las imágenes y diagramas del PDF no se transcriben; solo aparecen sus pies de figura cuando están en el texto. Versión resumida: ver el `.resumen.md` vecino.

## Página 1

```text
IIC103G (Proyecto 3)
Diseño de una aplicación con agentes de inteligencia
artificial (vibe coding)
En este proyecto diseñarás una aplicación web, desde la idea hasta un plan listo para construir,
trabajando con agentes de inteligencia artificial. Aplicarás el proceso visto en las clases 19 a 21 y
entregarás un documento de diseño, la preparación del agente (AGENTS.md y skills) en una
carpeta comprimida, la grabación de un focus group y un video. Construir la aplicación
funcionando es opcional y da bonus.

Código de Honor: “Como miembro de la comunidad de la Pontificia Universidad Católica de
Chile, me comprometo a respetar los principios y normativas que la rigen. Asimismo, me
comprometo a actuar con rectitud y honestidad en las relaciones con los demás integrantes de la
comunidad y en la realización de todo trabajo, particularmente en aquellas actividades vinculadas
a la docencia, al aprendizaje y la creación, difusión y transferencia del conocimiento.”




Información general
Modalidad                          Individual
Herramienta                       Cualquier herramienta agéntica que trabaje con skills y
                                  AGENTS.md, como Codex, Claude Code, Cursor o Gemini CLI.
                                  Si no tienes una, GitHub Copilot en modo agente
Materia                            Clases 19 (la aplicación antes del código) a 21 (publicar la
                                   aplicación)
Entregables                        4, descritos en la sección 2: documento de diseño, preparación
                                   para construir con IA (carpeta .zip), grabación del focus group y
                                   video
Opcional                           Aplicación funcionando, base de datos, GitHub y Vercel (bonus,
                                   sección 4)
Nota                               Escala de 1,0 a 7,0 según el puntaje de la rúbrica (sección 3)
Fecha de entrega                   domingo 6 de diciembre de 2026, 22:00 (hora de Chile). El
                                   cierre es a las 22:00 y no a las 23:59.


Escuela de Ingeniería, Pontificia Universidad Católica de Chile
```

## Página 2

```text
1. Descripción del proyecto
En este proyecto pensarás una aplicación propia usando vibe coding: describes lo que quieres en
lenguaje natural y un agente de inteligencia artificial hace el trabajo mecánico, mientras tú decides
qué se construye y lo revisas. La aplicación debe resolver un problema concreto para un tipo de
usuario que puedas describir con claridad.
El proyecto aplica el proceso de las clases 19 a 21. Primero se piensa la aplicación antes de progra-
marla: flujo de pantallas, moodboard (referencias visuales concretas), brainstorming, especificación
en SPEC.md, sistema de diseño, wireframes y textos de la interfaz. Luego se prepara al agente para
construirla: AGENTS.md y skills. Lo que más pesa en la nota es el documento de diseño y la pre-
paración del agente. Construir la aplicación es opcional y se premia con bonus; si la construyes,
basta con que su flujo principal se pueda completar, no se espera un producto terminado.


1.1 El trabajo se hace con IA, no a mano

Este es un curso de herramientas de inteligencia artificial, y el proyecto lo refleja. Todo el trabajo
se realiza con ayuda de agentes de IA. En particular, el moodboard, los wireframes y los diagramas
(incluido el flujo de la aplicación) deben ser generados con IA. Puedes retocarlos a mano (corregir
un texto, mover un elemento, recortar una imagen), pero no se aceptan piezas dibujadas desde
cero a mano o armadas sin IA.
Para cada una de esas tres piezas debes dejar una evidencia breve: la herramienta usada y el
prompt, o un enlace a la conversación. La evidencia no cuenta dentro de las 3 páginas del
documento de diseño: va en un anexo, un archivo (por ejemplo docs/evidencia-ia.md) dentro
de la carpeta comprimida entregada. Una tabla simple de tres filas basta.


1.2 Si decides construir la aplicación (bonus)

La aplicación debe ser una aplicación web responsive: su flujo principal se completa en un compu-
tador y es usable en un celular, ambos desde el navegador. No se exige pulido fino. No se pide una
aplicación móvil nativa ni publicarla en una tienda de aplicaciones.
Recomendamos el mismo stack de clase: React, shadcn/ui y Next.js. Es una recomendación y no
una obligación; si usas otro, la aplicación debe seguir siendo web y responsive, y debes justificar los
cambios respecto de lo recomendado en clases en el documento de diseño.


1.3 Herramientas

Puedes usar cualquier herramienta agéntica que permita trabajar con skills, AGENTS.md y archivos
de instrucciones similares, por ejemplo Codex de OpenAI, Claude Code de Anthropic, Cursor o
Gemini CLI. Si no cuentas con una, usa GitHub Copilot en modo agente. Tú decides el producto y
revisas lo que el agente produce; el agente hace la parte mecánica. Si te apartas de lo recomendado
en clases (herramientas, stack o flujo de trabajo), debes poder justificar cada cambio que hiciste.




                                           Página 1 de 10                        IIC103G (Proyecto 3)
```

## Página 3

```text
2. Entregables
El proyecto tiene 4 entregables obligatorios, que se suben en Canvas, en la tarea del proyecto. La
entrega cierra el domingo 6 de diciembre de 2026 a las 22:00 (hora de Chile).

1. Documento de diseño: PDF de 3 páginas con flujo, inspiración, wireframes, diagramas y lo
   aprendido con personas reales.
2. Preparación para construir con IA: carpeta comprimida (.zip) con AGENTS.md, dos skills
   propias, al menos 5 instaladas, el proceso de diseño visible y la evidencia de uso de IA.
3. Grabación del focus group: archivo de video de máximo 7 minutos, con al menos 5 personas
   reales, con prototipos y no con la aplicación final.
4. Video: máximo 7 minutos, con tu cámara siempre visible, que muestre la propuesta, el docu-
   mento y el proceso (y la aplicación, si la construiste).

Cada uno se describe a continuación, en el mismo orden. La aplicación funcionando no es un
entregable obligatorio: es un bonus (sección 4).


2.1 Documento de diseño

El documento de diseño cuenta cómo pensaste la aplicación, cómo la preparaste para construirla
con IA y cómo cambió gracias a las personas que vieron tus ideas. Se entrega como un archivo
PDF de 3 páginas exactas, redactado en prosa clara, con imágenes donde corresponda. No se
espera un texto largo: se espera que cada parte sea concreta y que se note qué decidiste y por qué.
Debe incluir estas partes:

1. Flujo de la aplicación. Un diagrama, generado con IA, que muestre por qué pantallas pasa
   una persona para lograr lo principal que la aplicación ofrece, desde que llega hasta que obtiene
   su resultado.
2. Diagramas. Al menos un diagrama más, generado con IA, que explique cómo está organizada
   la aplicación (por ejemplo, sus partes principales o los datos que maneja).
3. Inspiración y moodboard. Las referencias visuales y de uso que te sirvieron de guía (aplicacio-
   nes, sitios o imágenes), generadas o reunidas con IA, con una explicación breve de qué tomaste
   de cada una y por qué.
4. Wireframes. Bocetos generados con IA de las pantallas principales, sin colores finales ni detalles
   gráficos, que muestren qué elementos hay en cada pantalla y cómo se organizan, idealmente
   en versión de computador y de celular.
5. Reporte del focus group, aprendizaje y cambios. Quiénes participaron (por ejemplo, “estu-
   diante de otra carrera”, sin nombres), qué observaste, qué aprendiste y qué cambiaste en tu
   propuesta como resultado.
6. Diferencias con lo recomendado en clases. Los cambios que hiciste respecto de herramientas,
   stack y flujo de trabajo vistos en clases, con su justificación. Si no cambiaste nada, dilo.

Se espera honestidad: si una prueba mostró que algo no funcionaba, explica qué era y cómo
lo resolviste. Un cambio concreto y bien explicado vale más que una lista de comentarios sin
consecuencias.
Evidencia de uso de IA. Para el moodboard, los wireframes y los diagramas, indica la herramienta
y el prompt (o el enlace a la conversación) en el anexo descrito en la sección 1.1, fuera de las 3

                                          Página 2 de 10                       IIC103G (Proyecto 3)
```

## Página 4

```text
páginas.
Cómo se sube: como archivo PDF, en Canvas. También debe quedar una copia en la carpeta de
preparación (entregable 2), en una carpeta de documentación (por ejemplo docs/).


2.2 Preparación para construir con IA

Entrega una carpeta comprimida (.zip) con lo necesario para que un agente de IA pueda construir
tu aplicación. Esta preparación es obligatoria aunque no construyas la aplicación. Se sube en
Canvas como un archivo .zip. No incluyas node_modules ni otras carpetas generadas.
La carpeta debe contener, como mínimo:

   AGENTS.md en la raíz, con las instrucciones estables del proyecto para el agente: qué se
   construye, qué reglas de diseño y de código debe respetar y qué cosas no debe hacer.
   Dos skills propias, como mínimo, en la carpeta .agents/skills, la ruta que usamos en el
   curso. Cada skill va en su propia carpeta con un archivo SKILL.md, cuyo encabezado (front-
   matter ) incluye name y description, y cuyo cuerpo explica cuándo usarla, cómo trabajar y
   qué resultado se espera. Las creas tú a partir de tu propio proceso de trabajo con el agente.
   Al menos 5 skills instaladas (de terceros), en la misma carpeta. Pueden ser las que vimos en
   clases.
   El proceso de diseño visible: los archivos de las etapas trabajadas en clase (por ejemplo
   SPEC.md, moodboard, wireframes, sistema de diseño y plan de construcción).
   La evidencia de uso de IA (sección 1.1) y una copia del documento de diseño.


  No subas credenciales. Las claves, contraseñas y archivos de variables de entorno (por ejem-
  plo .env) no pueden estar en el .zip ni, si optas por GitHub, en el repositorio ni en su historial,
  es decir, tampoco en commits ni en pull requests, aunque después los borres. Subir claves,
  contraseñas o archivos de variables de entorno en el .zip o en el historial de git significa
  nota 1 en el proyecto. Las variables de entorno van fuera del repositorio: en un archivo .env
  local que no se sube o, si despliegas, en la configuración de la plataforma. Documenta en el
  repositorio solo los nombres de las variables.



2.3 Grabación del focus group

Un focus group es una conversación guiada con un grupo pequeño de personas para conocer sus
opiniones sobre algo. Aquí sirve para recibir comentarios sobre tu idea mientras todavía puedes
cambiarla.
Qué debes hacer:

   Reunir a al menos 5 personas reales, distintas de ti, todas juntas en la misma conversación.
   Llegar con una propuesta concreta preparada: por ejemplo, qué funcionalidades tendría la
   aplicación y cuáles quieres discutir, a quién va dirigida y qué decisiones de diseño te generan
   dudas.
   Mostrar prototipos o wireframes. No se debe mostrar la aplicación final: el objetivo es opinar
   antes de terminarla.



                                           Página 3 de 10                         IIC103G (Proyecto 3)
```

## Página 5

```text
   Conversar sin una estructura rígida. No hay guion obligatorio ni orden de preguntas fijo; lo
   importante es que las personas opinen y que tú escuches.
   Grabar la conversación. La grabación dura máximo 7 minutos; si la conversación fue más larga,
   entrega un extracto representativo.

Cómo se sube: como archivo de video subido a Canvas. En la grabación deben verse o escucharse
con claridad las personas participantes y lo que se les muestra. Antes de grabar, avisa a las personas
participantes que la conversación se grabará y que el equipo docente la verá, y obtén su acuerdo.
Lo aprendido en el focus group y los cambios que hiciste se reportan en el documento de diseño.


2.4 Video

Entrega un video de máximo 7 minutos. Debe permitir que una persona que no conoce tu proyecto
entienda qué propones y cómo lo trabajaste. Tu cámara debe estar siempre visible.
Si no construiste la aplicación, el video muestra:

   El problema que resuelve tu propuesta y quién la usaría, en pocas frases.
   El documento de diseño: flujo, moodboard, wireframes y diagramas.
   El proceso: AGENTS.md, skills y cómo trabajaste con el agente.
   Los cambios que hiciste respecto de lo recomendado en clases, con su justificación.

Si construiste la aplicación (bonus), además muestras su recorrido principal funcionando, de princi-
pio a fin, en un computador y en un celular (o en la vista de celular del navegador).
El formato es libre (por ejemplo, pantalla con tu cámara en un recuadro, o dos tomas combinadas),
siempre que cumpla como mínimo lo anterior.
Cómo se sube: entrega en Canvas el enlace al video, alojado en una plataforma a la que el equipo
docente pueda acceder sin pedir permisos. Revisa antes de entregar que el enlace se abre en una
ventana privada del navegador. El video no puede superar los 7 minutos.


3. Evaluación
El equipo docente evalúa los cuatro entregables del proyecto, el documento de diseño, la preparación
para construir con IA, la grabación del focus group y el video, con los criterios de esta sección.
Cada criterio se revisa con evidencia verificable: lo que se lee en el documento, lo que está en la
carpeta entregada y lo que se ve y se escucha en las grabaciones.

  Dónde está el mayor peso. Los 100 puntos base no dependen de construir la aplicación. El
  documento de diseño, que debe tener exactamente 3 páginas, vale 55 puntos; la preparación
  para construir con IA, 15; el focus group, con al menos 5 personas y máximo 7 minutos, 20;
  y el video, 10. La aplicación funcionando es un bonus de hasta 15 puntos.



3.1 Asignación de puntos

La rúbrica suma 100 puntos, separados por entregable. Cada subcriterio se evalúa en tres niveles,
según lo entregado y demostrado, y cada tabla indica los puntos de cada nivel:


                                           Página 4 de 10                        IIC103G (Proyecto 3)
```

## Página 6

```text
   Logrado (puntaje completo): cumple lo descrito y cuenta con evidencia verificable.
   Parcial (la mitad del puntaje, redondeada hacia arriba): existe una implementación o evi-
   dencia parcial, con omisiones relevantes.
   No logrado (cero puntos): está ausente, no funciona o no hay evidencia que permita compro-
   barlo.

Los subcriterios que fijan un número exacto (cantidad de páginas, cantidad de personas, duración
máxima) no tienen nivel parcial: se cumplen o no se cumplen, y la columna Parcial muestra n/a
(no aplica).


3.2 Rúbrica por entregable

Entre paréntesis se indica la clase en que se vio la materia que exige el subcriterio.

Entregable 1. Documento de diseño (55 puntos)

Subcriterio                                                          Logrado    Parcial       No
                                                                                            logrado

Extensión exacta: el PDF tiene exactamente 3 páginas, legible y         8         n/a          0
ordenado. Con más o con menos páginas no se obtiene el puntaje.
Flujo: un diagrama claro de las pantallas, generado con IA, que         6          3           0
muestra el recorrido principal de principio a fin (clase 19).
Diagramas: al menos un diagrama más, generado con IA, que               4          2           0
explica cómo está organizada la aplicación.
Inspiración y moodboard: referencias concretas, con explicación de      6          3           0
qué se tomó de cada una (clase 19).
Wireframes: bocetos de las pantallas principales que muestran la        7          4           0
organización de cada una, idealmente en computador y celular
(clase 19).
Reporte del focus group: se indica quiénes participaron y qué se        6          3           0
observó en la conversación.
Aprendizaje y cambios: se explica qué se aprendió con las personas      7          4           0
y qué se cambió en la propuesta como resultado.
Diferencias con lo recomendado en clases: herramientas, stack y         4          2           0
flujo de trabajo, con su justificación.
Uso de IA: moodboard, wireframes y diagramas fueron generados           7          4           0
con IA (se admite retoque a mano), y el anexo indica la
herramienta y el prompt o enlace de cada uno. Parcial si falta la
evidencia o la IA en alguna de las tres piezas.

Total del entregable                                                   55




                                              Página 5 de 10                     IIC103G (Proyecto 3)
```

## Página 7

```text
Entregable 2. Preparación para construir con IA (15 puntos)

Subcriterio                                                           Logrado   Parcial      No
                                                                                           logrado

AGENTS.md propio del proyecto, con reglas estables y verificables:        5        3           0
cada regla nombra un objeto, una acción y una condición
observable, y refleja decisiones reales del proyecto (clase 20).
Dos skills propias, como mínimo, en .agents/skills: cada una             4        2           0
tiene su carpeta con SKILL.md, name y description que indican
cuándo usarla, un procedimiento claro y un resultado esperado.
Al menos 5 skills instaladas en .agents/skills, cada una con su          2        1           0
carpeta y SKILL.md. Pueden ser las vistas en clases.
Proceso de diseño visible: se reconocen las etapas trabajadas en         4        2           0
clase (moodboard, brainstorming, especificación, sistema de diseño,
wireframes y plan de construcción) (clases 19 y 20).

Total del entregable                                                    15


Entregable 3. Grabación del focus group (20 puntos)

Subcriterio                                                           Logrado   Parcial      No
                                                                                           logrado

Cantidad de personas: participan al menos 5 personas reales,             6       n/a          0
juntas en la misma conversación.
Duración y formato: la grabación se entrega como archivo de              5       n/a          0
video y dura máximo 7 minutos.
Se llega con una propuesta concreta (por ejemplo, funcionalidades        4        2           0
a discutir) y se muestran prototipos o wireframes, no la aplicación
final.
Las personas participantes opinan y se les escucha; la conversación      3        2           0
no necesita una estructura rígida.
Audio e imagen permiten ver y escuchar a las personas                    2        1           0
participantes y lo que se les muestra.

Total del entregable                                                    20




                                              Página 6 de 10                    IIC103G (Proyecto 3)
```

## Página 8

```text
Entregable 4. Video (10 puntos)

Subcriterio                                                             Logrado   Parcial      No
                                                                                             logrado

Duración de máximo 7 minutos.                                              2       n/a          0
Muestra la propuesta, el documento de diseño y el proceso con el           3        2           0
agente (o, si hay aplicación, también su flujo principal funcionando).
Cámara siempre visible durante todo el video.                              2        1           0
Explica qué problema resuelve la propuesta, para quién, y justifica         2        1           0
los cambios respecto de lo recomendado en clases.
Audio y pantalla legibles: se entiende la voz y se alcanza a leer lo       1        0           0
que se muestra.

Total del entregable                                                      10


Bonus 1: aplicación funcionando (15 puntos)

Se evalúa solo si entregas el código de la aplicación en el .zip. No se exige un producto terminado.

Subcriterio                                                             Logrado   Parcial      No
                                                                                             logrado

Flujo principal: la aplicación permite completar su flujo principal de      6        3           0
principio a fin. Errores menores no restan (clases 20 y 21).
Responsive: la aplicación es usable en un celular al abrirla desde el      2        1           0
navegador, sin exigir pulido.
Interfaz clara: textos comprensibles y jerarquía visual ordenada.          1        0           0
Instrucciones: el .zip incluye instrucciones breves para instalar y        2        1           0
ejecutar localmente.
Prueba con personas: al menos una persona real, distinta de ti,            4        2           0
probó la aplicación, y se reporta quién fue, qué se observó y qué se
cambió.

Total del bonus                                                           15


Bonus 2: base de datos conectada (10 puntos)

Solo si hay aplicación.

Subcriterio                                                             Logrado   Parcial      No
                                                                                             logrado

La aplicación se conecta a una base de datos y la usa en su flujo           7        4           0
principal, de modo que los datos se guardan y se recuperan
correctamente.
Las credenciales de la base de datos no aparecen en el código              3       n/a          0
entregado ni en el video.

Total del bonus                                                           10




                                                Página 7 de 10                    IIC103G (Proyecto 3)
```

## Página 9

```text
Bonus 3: repositorio en GitHub con historial real (5 puntos)

Subcriterio                                                              Logrado   Parcial         No
                                                                                                 logrado

El repositorio se entrega en GitHub en lugar del .zip y se usó desde        5       n/a              0
el día uno: el historial de commits muestra el trabajo repartido en el
tiempo.

Total del bonus                                                            5


Bonus 4: aplicación desplegada en Vercel (5 puntos)

Solo si hay aplicación.

Subcriterio                                                              Logrado   Parcial         No
                                                                                                 logrado

Se entrega la URL de Vercel (no se acepta otra plataforma), la              5       n/a              0
aplicación abre y funciona, es la misma que el código entregado y
no tiene cambios posteriores a la fecha de entrega.

Total del bonus                                                            5

Los bonus son opcionales. No tenerlos no descuenta puntos.


3.3 Distribución de los 100 puntos

Entregable                                                                                   Máximo

1. Documento de diseño                                                                         55
2. Preparación para construir con IA                                                           15
3. Grabación del focus group                                                                   20
4. Video                                                                                       10

Total                                                                                          100

Bonus 1: aplicación funcionando (opcional)                                                   hasta 15
Bonus 2: base de datos (opcional, requiere aplicación)                                       hasta 10
Bonus 3: repositorio en GitHub (opcional)                                                     hasta 5
Bonus 4: aplicación en Vercel (opcional, requiere aplicación)                                 hasta 5

Total de bonus                                                                               hasta 35


3.4 Cálculo de la nota

La nota del proyecto se obtiene del puntaje de la rúbrica, en escala de 1,0 a 7,0:

                                       (puntaje obtenido + bonus) × 6
                              Nota =                                  +1
                                                    100

Con 0 puntos la nota es 1,0 y con 100 puntos es 7,0. Con los bonus (hasta 35 puntos en total),
la nota puede superar 7,0. Por ejemplo, 90 puntos más 15 de bonus suman 105 puntos y la nota
es 105 × 6/100 + 1 = 7,3. Otro ejemplo sin bonus: 70 puntos dan 70 × 6/100 + 1 = 5,2.


                                               Página 8 de 10                      IIC103G (Proyecto 3)
```

## Página 10

```text
3.5 Condición de nota 1,0

Esta condición es aparte del puntaje: no suma ni resta puntos de la rúbrica, y si ocurre, reemplaza
la nota calculada.

  Subir claves, contraseñas o archivos de variables de entorno (por ejemplo .env) en el .zip, o
  dejarlos en el historial de git (commits o pull requests) si entregas por GitHub, lleva la nota
  del proyecto a 1,0, aunque después se borren.
  Si entregas una URL de Vercel (Bonus 4) y se identifican diferencias entre la aplicación
  desplegada y el código entregado, o cambios posteriores al plazo de entrega, la nota del
  proyecto también es 1,0. Esto aplica solo a quien entrega la URL.



3.6 Plazo

La entrega cierra el domingo 6 de diciembre de 2026 a las 22:00 (hora de Chile). El cierre es
a las 22:00 y no a las 23:59.


4. Bonus
El proyecto tiene cuatro bonus opcionales, que suman hasta 35 puntos y se agregan fuera de los
100 puntos de la rúbrica base. Los bonus de base de datos y de Vercel solo se pueden obtener si
entregas la aplicación.


4.1 Bonus 1: aplicación funcionando (hasta 15 puntos)

Consiste en construir la aplicación que diseñaste, con ayuda del agente. Basta con que su flujo
principal se pueda completar; errores menores no restan y no se espera un producto terminado.
Debe ser usable en un celular y se entrega en el .zip, con instrucciones para instalarla y ejecutarla
localmente. Debe además haber sido probada por al menos una persona real distinta de ti, y esa
prueba se reporta en el documento de diseño o en el anexo. Si optas por este bonus, el video
muestra la aplicación funcionando.


4.2 Bonus 2: base de datos (hasta 10 puntos)

Requiere haber entregado la aplicación. Consiste en conectar una base de datos a tu aplicación.
Una base de datos es un sistema que guarda información de forma persistente, de modo que los
datos siguen disponibles aunque cierres el navegador o cambies de dispositivo. Esto la distingue del
almacenamiento del navegador, donde los datos viven solo en el equipo de cada persona.
Para recibir el bonus, la aplicación debe leer y escribir datos reales en la base de datos durante su
uso normal, y el video debe mostrarlo (por ejemplo, creando un dato y viéndolo de nuevo después
de recargar la página). El repositorio debe explicar en el archivo AGENTS.md o en un archivo de
documentación cómo se conecta la base de datos.

  Conectar una base de datos implica manejar claves de acceso. Guárdalas solo como variables
  de entorno, fuera del repositorio (en un .env local que no se sube o, si despliegas, en la
  configuración de la plataforma), nunca en el código ni en el chat con el agente.




                                           Página 9 de 10                       IIC103G (Proyecto 3)
```

## Página 11

```text
4.3 Bonus 3: repositorio en GitHub (5 puntos)

La entrega base es el .zip. Si en cambio entregas el repositorio en GitHub, recibes 5 puntos, con
una condición: debes haber usado GitHub desde el día uno del proyecto. Esto se comprueba con el
historial de commits, que debe mostrar el trabajo repartido en el tiempo, a medida que avanzaste.
Si subiste todo en un solo commit o en pocos commits al final, el bonus no cuenta (y entonces
entrega el .zip, que sigue siendo válido).
El profesor y los dos ayudantes deben tener acceso al repositorio, otorgado antes del cierre de la
evaluación; si no, el bonus no aplica. Los usuarios de GitHub, en este orden, son:

1. naquiroz
2. edipizarro
3. olguitab

Se entrega el enlace en Canvas. Las reglas de credenciales aplican igual: claves o archivos .env en
el historial significan nota 1.


4.4 Bonus 4: aplicación desplegada en Vercel (5 puntos)

Requiere haber entregado la aplicación. Si la despliegas en Vercel y entregas su URL en Canvas,
recibes 5 puntos. No se acepta otra plataforma. La aplicación desplegada debe ser la misma que
el código entregado y no puede tener cambios posteriores al plazo. Si hay diferencias, la nota del
proyecto es 1,0, solo para quien entrega la URL. Las variables de entorno van en la configuración
de la plataforma y nunca en el código.
Los bonus no son obligatorios, y quien no entrega ninguno puede obtener el puntaje completo de
los 100 puntos base. Los bonus se suman al puntaje de la rúbrica, como se explica en la sección
3.4.




                                         Página 10 de 10                      IIC103G (Proyecto 3)
```

