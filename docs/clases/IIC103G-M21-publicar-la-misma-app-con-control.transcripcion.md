# Transcripción: Clase M21 — Publicar la misma app, con control

> Transcripción fiel del texto de `IIC103G-M21-publicar-la-misma-app-con-control.pdf`, extraída con `pdftotext -layout` (sin resumir; se normalizaron las ligaduras tipográficas como "ﬁ" → "fi"). Cada página va en un bloque para conservar las tablas. Las imágenes y diagramas del PDF no se transcriben; solo aparecen sus pies de figura cuando están en el texto. Versión resumida: ver el `.resumen.md` vecino.

## Página 1

```text
        IIC103G | HANDOUT 2026


UNIDAD 5.3 | M21




Publicar la misma app, con control
Publicamos la app de inscripción a talleres en Vercel desde el agente: Preview antes de
compartir, datos que quedan en cada navegador, y una corrección comprobada en el enlace.

Semana 13 | Martes 10 de noviembre | 09:40-10:50 | clase




LECTURA COMPLETA



Handbook
¿Cómo lo demostramos?
Cuando la app está publicada, los cambios de cada persona tienen que seguir en su navegador. La prueba
de esta lectura responde esa pregunta: inscribirse en un navegador no cambia lo que ve otro.


La app de talleres, publicada
Publicamos la app de inscripción a talleres en un enlace de Vercel, el servicio donde la publicamos. Se la
pedimos al agente, la revisamos en un enlace de prueba y recién entonces compartimos el enlace definitivo.


Dónde vive cada parte
Vercel guarda los archivos de la app y entrega los mismos a cada navegador que abre el enlace. Las
inscripciones se quedan en el navegador de cada persona. Nada viaja entre navegadores.




Vercel entrega los mismos archivos. Cada navegador guarda sus inscripciones.



Lo que llega al navegador es público
Cualquier persona puede leer los archivos de la app con las herramientas de desarrollo, un panel del
navegador para inspeccionar la página.

- Llega al navegador: las pantallas, los textos y los cupos iniciales. Todo eso lo puede leer cualquier
  persona que abra la app. Por eso la app no pide datos reales.




                                                                                                          01
```

## Página 2

```text
         IIC103G | HANDOUT 2026


- Las claves quedan solo en Vercel. Una clave es una contraseña con que una app se conecta a otro
  servicio. Nuestra app no usa ninguna. Si una app la necesita, una persona la escribe directo en la
  configuración del proyecto en Vercel.

Las claves nunca van en el chat ni en el código.


Publicar desde el agente
Subir una versión de la app a Vercel se llama desplegar. Vercel prepara herramientas para que un agente
como Copilot despliegue por nosotros. Usamos tres. Una de ellas es un MCP: una conexión estándar que le
da al agente las herramientas de otro servicio.

- El plugin de Vercel es un paquete con skills de Vercel y la conexión MCP. Viene en el catálogo de plugins
  de Copilot.

- El MCP de Vercel conecta al agente con una cuenta de Vercel. Con él revisa los despliegues, lee los
  errores y crea enlaces para compartir.

- La skill deploy-to-vercel sabe publicar: elige cómo subir la app y parte por un enlace de prueba. La
  copiamos en .agents/skills/.


Instalar y conectar
En clase publica el profesor, con su cuenta de Vercel. El plugin se instala una vez por computador y la skill
va en cada proyecto. Al autorizar, el agente queda con el mismo acceso que esa cuenta. Por eso se aprueba
cada acción que toca Vercel.

- El plugin. Lo instalamos como pstack, desde el catálogo de plugins que trae Copilot. Con él llega el MCP.

- La skill. Le pedimos al agente que copie deploy-to-vercel en .agents/skills/, con el comando que indica
  Vercel. Aprobamos el comando antes de que corra.

- La cuenta. La primera vez que el agente usa Vercel, se abre el navegador para iniciar sesión y autorizar.
  Lo hace la persona dueña de la cuenta.

Hobby, el plan gratis de Vercel, permite publicar unos cuantos proyectos sin costo. Es gratis y para uso
personal y no comercial. Con una cuenta propia, cada persona puede repetir estos pasos y responde por lo
que publica.


Actividad: el pedido
Con todo instalado, le pedimos al agente que publique. La skill entrega el enlace sin abrirlo. Probarlo nos
toca a nosotros. Queremos un Preview, el enlace de prueba, antes de pasar a producción, el enlace
definitivo para compartir. Quien inicia sesión es la persona dueña de la cuenta, en el navegador. La
evidencia es el enlace y el estado del despliegue.

Si no hay sesión iniciada, la skill sube la app a un enlace público provisorio, sin cuenta: eso es un despliegue
temporal. El pedido prohíbe ese atajo.


Prompt
Usa la skill deploy-to-vercel y publica esta app como Preview. Si Vercel pide iniciar sesión, detente y avísame. No publiques en
producción ni crees un despliegue temporal. Al terminar, revisa el estado con el MCP de Vercel y dame el enlace.


Quién hace cada paso




                                                                                                                             02
```

## Página 3

```text
         IIC103G | HANDOUT 2026




Del paso 1 al 4 trabaja el agente. Los pasos 5 y 6 los decide siempre una persona.



Preview y producción
Cada despliegue tiene su propio enlace. Vercel separa los enlaces de prueba del enlace definitivo. El primer
despliegue de un proyecto nuevo queda en producción, aunque pidamos Preview. Por eso lo hacemos
cuando todo pasa en nuestro computador.

- En nuestro computador. La app abierta en nuestro propio computador. Solo la vemos nosotros.

- Preview. Un enlace de prueba por cada despliegue. Lo revisamos antes de compartirlo.

- Producción. El enlace definitivo, el que compartimos. Lo decide una persona.


Revisar el Preview
Abrimos el enlace nosotros. Cada punto se comprueba mirando la app. Si el despliegue falla, el agente lee
con el MCP los registros de construcción, el historial de lo que pasó al armar la app, y nos explica el error.
La skill /principle-prove-it-works, de pstack, lo resume así: algo está listo solo cuando lo vimos funcionar
en la app real.

- El recorrido completo pasa: filtrar, inscribirse, recargar y cancelar.

- Los cupos iniciales son los del caso: T01 con 12, T02 lleno y T03 con 8.

- El aviso de datos de prueba se ve en todas las pantallas.

- En un teléfono, la app se usa sin desplazarse hacia los lados.


Compartir el enlace
Cuando el Preview pasa la revisión, otra persona lo prueba. Después decidimos si lo publicamos. Antes de
compartir producción, una persona revisó los cambios y decide publicar.

- Para probar, el Preview. Vercel puede pedir iniciar sesión para abrirlo. En ese caso le pedimos al agente,
  con el MCP, un enlace temporal para compartir. Con él, el curso lo abre sin cuenta.

- Para publicar, producción. Cuando las observaciones quedan resueltas, se pide publicar en producción.
  Ese enlace lo puede abrir cualquiera.


Qué datos guarda la app
En las herramientas de desarrollo abrimos el almacenamiento del sitio, que el navegador llama



                                                                                                             03
```

## Página 4

```text
        IIC103G | HANDOUT 2026


localStorage. Ahí están el taller y el alias de prueba de cada inscripción. Nada más.

- Un enlace público lo puede abrir cualquiera. Por eso la app no pide datos reales.

- El formulario lo recuerda: Usa un nombre inventado. No ingreses datos personales.

- Vercel entrega la app, pero no recibe alias ni inscripciones.

- Borrar los datos del sitio en el navegador elimina las inscripciones de prueba.


Quién decide publicar
La gobernanza define quién decide publicar y con qué reglas. En nuestro proyecto tiene tres partes.

- Reglas escritas. AGENTS.md dice que el agente publica solo como Preview y cuando se lo pedimos. Las
  claves nunca van en el chat.

- Una persona responsable. El agente sube y revisa el Preview. En clase, el profesor, dueño de la cuenta,
  aprueba cada acción en Vercel y decide publicar en producción.

- Un registro. docs/PRUEBAS.md guarda qué probamos, qué falló y qué no se ejecutó.


Un ciclo con el enlace de Preview
Otra persona encuentra problemas que nosotros ya no vemos. Corregimos una observación por vez.
Pasamos a producción cuando la observación quedó resuelta y registrada en docs/PRUEBAS.md. En el
paso de corregir usamos /principle-fix-root-causes, de pstack: primero hacemos que el problema vuelva a
aparecer y después lo arreglamos donde empezó.

- Mostrar. Alguien prueba el enlace de Preview.

- Anotar. Una observación concreta: qué hizo, qué esperaba y qué vio.

- Corregir. El agente reproduce el problema, corrige la causa y despliega otro Preview.

- Repetir. La prueba original y las de inscripción y cancelación.


Una prueba en el enlace publicado
Con esta prueba comprobamos que los cambios de cada persona siguen en su navegador después de
publicar. Lo observado es lo que vemos en pantalla, no lo que dice el agente.

- Caso. Otro navegador independiente.

- Pasos. En producción, inscribirse a T03. Abrir el mismo enlace en otro navegador o en una ventana
  privada.

- Esperado. El primer navegador muestra T03 con 7 cupos. El otro muestra 8 cupos y ninguna inscripción.

- Evidencia. Dos capturas y una nota en docs/PRUEBAS.md.

- Resultado. Pasó, falló o no ejecutado.


Cierre del programa
Con esta clase terminan los contenidos del programa del curso.




                                                                                                            04
```

## Página 5

```text
        IIC103G | HANDOUT 2026




RECURSOS



Materiales
- Plugin de Vercel: https://github.com/vercel/vercel-plugin
- Skill deploy-to-vercel: https://github.com/vercel-labs/agent-skills/tree/main/skills/deploy-to-vercel
- MCP de Vercel: https://mcp.vercel.com/
- pstack: https://github.com/cursor/plugins/tree/main/pstack




                                                                                                          05
```

