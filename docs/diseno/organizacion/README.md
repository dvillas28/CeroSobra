# Organización de la app (DIS-03)

- **Versión:** v1, 2026-11-25. Se actualiza después del focus group (FG-04) si cambia el `SPEC.md`.
- **Fuente:** [`SPEC.md`](../../../SPEC.md), secciones 4 (enfoques elegidos), 5 (diseño) y 6 (reglas que el código verifica).
- **Cómo se hizo:** generado con IA (Claude Code, skill `show-me`) a partir de `SPEC.md` y revisado por el autor. Ver [`docs/evidencia-ia.md`](../../evidencia-ia.md).

## Archivos

| Archivo | Contenido | Uso |
|---|---|---|
| `modelo-datos.mmd` / `modelo-datos.svg` | Datos que maneja la app (modelo conceptual) | **Va en el documento de diseño (ENT-01)** |
| `arquitectura.mmd` / `arquitectura.svg` | Partes principales y cómo se arma el carrito | Solo si sobra espacio en el PDF; sirve para el video |

## A. Datos que maneja la app

Modelo conceptual: entidades y relaciones, sin el esquema técnico de tablas (que queda al constructor, `SPEC.md` 10).

```mermaid
erDiagram
    CUENTA ||--|| HOGAR : "es dueña de"
    HOGAR ||--|{ PERSONA : "tiene"
    PERSONA ||--o| DATOS_CUERPO : "solo con consentimiento"
    HOGAR ||--|{ FRANJA : "rutina: 14 comidas"
    PERSONA }o--o{ FRANJA : "come en casa"
    HOGAR ||--o{ SEMANA : "arma"
    SEMANA ||--|{ COMIDA : "hasta 14"
    COMIDA }o--|| PLATO : "sirve"
    COMIDA }o--o{ PERSONA : "comen / comió afuera"
    HOGAR ||--o{ PLATO : "recetario"
    PLATO ||--|{ INGREDIENTE : "lleva"
    INGREDIENTE }o--|| PRODUCTO : "del catálogo"
    SEMANA ||--|{ ITEM_LISTA : "lista de compras"
    ITEM_LISTA }o--|| PRODUCTO : "es"
    ITEM_LISTA }o--|{ COMIDA : "destino"
    SEMANA ||--o{ COMPRA : "enlaces generados"
    HOGAR ||--o{ ENLACE_COMPARTIDO : "comparte"
```

Los atributos de cada entidad están en `modelo-datos.mmd`.

**Qué muestra:**

- **El destino de cada producto** es una relación del modelo: cada `ITEM_LISTA` apunta a una o más `COMIDA` (`}o--|{`). Un producto sin comida de destino no puede existir.
- **Los datos del cuerpo están separados de la persona** (`DATOS_CUERPO`, 0 o 1 por persona) y solo existen con consentimiento. El menú y la lista solo conocen el `factor_porcion`.
- **El catálogo es la única fuente de productos**: tanto los ingredientes de un plato como los ítems de la lista apuntan a `PRODUCTO`, que tiene el SKU verificado.
- **"Comí afuera" y lo que hay en casa** salen de `COMIDA` (quiénes comen y su estado: por cocinar, cocinada o pendiente) y de `COMPRA` (lo que ya se envió a Jumbo esa semana).
- **El enlace compartido cuelga del hogar**, no de una persona, igual que en `SPEC.md` 5.7.

## B. Partes principales

```mermaid
flowchart TB
    U["Persona<br/>computador o celular"]
    UI["App Next.js · pantallas y servidor"]
    IA["Modelo de IA<br/>propone platos"]
    VAL["App · validador<br/>reglas del SPEC §6"]
    CALC["App · cálculo<br/>porciones, envases y destinos"]
    LINK["App · generador del enlace"]
    J["jumbo.cl<br/>carrito de la persona"]
    AUTH["Better Auth<br/>cuentas"]
    CAT[("Catálogo curado<br/>SKU verificados")]
    DB[("Neon Postgres<br/>hogar, semanas, recetario")]

    U -->|"1 · arma la semana"| UI
    UI -->|"2 · pide el menú"| IA
    IA -->|"3 · JSON de platos"| VAL
    VAL -->|"4 · válido"| CALC
    CALC -->|"5 · lista con destinos"| LINK
    LINK -->|"6 · ?sku=…&qty=…"| J
    AUTH --- UI
    CAT --- VAL
    CALC --- DB
    CAT --- LINK

    classDef app fill:#fdf2fb,stroke:#c026d3
    class UI,VAL,CALC,LINK app
```

**Qué muestra:**

- **La IA propone y el código decide** (`SPEC.md` 4.1). La IA solo devuelve platos en JSON; el validador los revisa contra el catálogo y las reglas, y el cálculo de cantidades lo hace el código.
- **El catálogo protege el carrito.** Tanto el validador como el generador del enlace usan solo SKU verificados, porque un SKU inexistente deja vacío todo el carrito de Jumbo.
- **Jumbo queda fuera de la app.** La app solo genera el enlace; la compra ocurre en el carrito de la persona, sin scraping ni credenciales.
