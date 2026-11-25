# Flujo de pantallas (DIS-02)

- **Versión:** v1, 2026-11-25. Se actualiza después del focus group (FG-04).
- **Fuente:** [`SPEC.md`](../../../SPEC.md), secciones 5.1 a 5.7 y casos borde (sección 7).
- **Cómo se hizo:** generado con IA (Claude Code, skill `show-me`) a partir de `SPEC.md` y revisado por el autor.

## Archivos

| Archivo | Contenido |
|---|---|
| `flujo-dueno.mmd` / `flujo-dueno.svg` | Recorrido de quien tiene la cuenta, desde el registro hasta el seguimiento semanal |
| `flujo-enlace-compartido.mmd` / `flujo-enlace-compartido.svg` | Recorrido del resto de la casa que entra por el enlace compartido |

Los `.mmd` son la fuente; los `.svg` se regeneran a partir de ellos para el documento de diseño (ENT-01).

## 1. Dueño de la cuenta

```mermaid
flowchart TD
    A["Inicio"] --> B["Ingresar o crear cuenta"]
    B -->|cuenta nueva| C["Personas del hogar<br/>alias, restricciones, porción rápida"]
    C -.->|opcional| C2["Calcular porción con mis datos<br/>+ consentimiento"]
    C2 -.-> C
    C --> D["Rutina semanal<br/>quién come en casa · tiempo por comida"]
    D --> E["Armar semana<br/>fecha de inicio"]
    B -->|cuenta con semana activa| H["Mi semana<br/>comidas que quedan"]

    E --> F{"IA propone menú<br/>código valida"}
    F -->|no pasa tras reintentos| F1["Error con opción de reintentar"]
    F -->|nadie come en casa| F2["Mensaje: no hay menú que armar"]
    F -->|válido| G["Menú semanal<br/>14 comidas"]
    G -->|Cambiar plato| G1["Elegir plato<br/>recetario o nuevo con IA"]
    G1 --> G
    G --> L["Lista de compras<br/>destino por producto · ya lo tengo · sobrantes"]
    L -->|Armar carrito en Jumbo| J["Carrito listo<br/>lista enviada · aviso · fichas por producto"]
    J -->|Abrir carrito| K[("jumbo.cl/?sku=…&qty=…")]
    J --> H

    H -->|Comí afuera| M["¿Quiénes comieron afuera?"]
    M -->|todos| N["Plato pendiente<br/>correr a otra comida"]
    M -->|algunos| H
    N --> H
    H -->|Cambiar plato| G1
    H -->|Armar semana siguiente| E
    H --> S["Ajustes del hogar<br/>personas · rutina · repeticiones"]
    S --> S1["Enlaces compartidos<br/>crear · permisos · revocar"]
```

## 2. Resto de la casa (enlace compartido)

```mermaid
flowchart TD
    A["Abre /h/k7f2-x9qa"] --> B{"¿Enlace activo?"}
    B -->|vencido o revocado| X["Este enlace ya no está activo"]
    B -->|sí| C["Mi semana compartida<br/>menú y lista (siempre)"]
    C -->|permiso| D["Comí afuera"]
    C -->|permiso| E["Ya lo tengo"]
    C -->|permiso| F["Cambiar plato"]
    C -->|permiso| G["Armar carrito en Jumbo"]
    C -.-x Z["Datos del cuerpo · personas · rutina · cuenta"]
```

## Decisiones y observaciones

- **"Mi semana" es la pantalla central** (confirmado por el autor, 2026-11-25). Después de la primera compra todo vuelve a ella. El menú y la lista son pasos del armado de la semana, no pantallas sueltas.
- **El primer uso tiene 3 pasos antes de ver un resultado** (personas, rutina y fecha de inicio). Se pregunta en el focus group si se hace largo.
- **"Cambiar plato" después de comprar** vuelve a la lista, que muestra solo lo que falta respecto de lo que hay en casa (`SPEC.md` 5.6).
- **El enlace compartido nunca da acceso** a datos del cuerpo, personas, rutina ni cuenta (línea punteada con ✕ en el diagrama 2).
