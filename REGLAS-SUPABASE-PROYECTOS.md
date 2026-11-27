# Reglas de conexión Supabase por proyecto

Este documento define el protocolo obligatorio para trabajar con Supabase en
cualquier proyecto. Su objetivo es evitar consultar o modificar la base de
otro producto, cliente o entorno.

## 1. Cada proyecto debe tener una identidad única

Antes de ejecutar cualquier consulta se deben conocer y registrar:

- nombre del proyecto o producto;
- repositorio y carpeta de trabajo;
- `project_ref` de Supabase;
- URL de Supabase;
- slug o identificador principal del evento, aplicación o tenant;
- entorno: local, staging o producción;
- servidor MCP específico que corresponde al proyecto.

La identidad mínima debe verse así:

```text
Proyecto: Raíz & Renacer
Repositorio: ROR2022/raiz-renacer
Supabase project_ref: iycdorcnbckcfkuijmsb
Supabase URL: https://iycdorcnbckcfkuijmsb.supabase.co
Evento principal: raiz-renacer
MCP: servidor específico de este project_ref
```

No se debe trabajar con un servidor llamado solamente `supabase` si existen
varios proyectos configurados. El nombre del servidor debe incluir una
identidad inequívoca, por ejemplo:

```text
supabase-raiz-renacer
supabase-estetica-pink
supabase-orbitdesk
```

## 2. La configuración local es la primera fuente de verificación

Al comenzar una tarea:

1. Leer `.env.local`, `.env.example` y cualquier `.mcp.json` aplicable.
2. Obtener el `project_ref` desde el hostname de
   `NEXT_PUBLIC_SUPABASE_URL`.
3. Confirmar que el servidor MCP seleccionado apunta al mismo `project_ref`.
4. Confirmar que el slug esperado existe en esa base.
5. Si alguno de estos datos no coincide, detenerse antes de leer o modificar
   datos.

Nunca se deben copiar claves, tokens o contraseñas a documentación, commits,
mensajes o archivos de reglas.

## 3. Validación obligatoria antes de una tarea de datos

La primera consulta debe ser de identificación y solo lectura. Como mínimo:

```sql
select id, slug, name, status
from public.events
where slug = '<slug esperado>';
```

Después se debe comprobar:

- que el evento pertenece al proyecto correcto;
- que el `id` coincide con el contexto documentado;
- que las tablas esperadas existen;
- que el entorno consultado corresponde a la tarea.

Para una tarea de invitados se debe validar además:

```sql
select
  g.id,
  g.event_id,
  g.full_name,
  g.status,
  e.slug,
  e.name
from public.guests g
left join public.events e on e.id = g.event_id
order by g.created_at desc;
```

Si el esquema difiere, primero consultar las columnas reales en
`information_schema.columns`. No asumir que una columna como
`public_token` existe: puede estar protegida como hash.

## 4. La aplicación debe usar el mismo proyecto en todos los entornos

La URL de Supabase de local, Vercel y cualquier otro entorno debe apuntar al
mismo proyecto cuando se trate del mismo entorno lógico. Se deben comparar:

- `NEXT_PUBLIC_SUPABASE_URL`;
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`;
- `SUPABASE_ACCESS_TOKEN`, cuando aplique al tooling;
- `NEXT_PUBLIC_EVENT_SLUG`;
- el `event_id` que devuelve la aplicación pública;
- el `project_ref` del servidor MCP.

El panel admin y la invitación pública no deben consultar proyectos
diferentes. Si la página pública muestra un `event_id` distinto al obtenido
por MCP, se debe considerar una discrepancia de entorno, no un problema de
datos faltantes.

## 5. Regla de bloqueo ante discrepancias

Se debe detener la operación y reportar la discrepancia cuando ocurra
cualquiera de estas situaciones:

- el `project_ref` del MCP no coincide con la URL local;
- el evento encontrado tiene otro `id` al de producción;
- producción muestra un evento que no existe en la base consultada;
- el panel devuelve cero registros, pero existe evidencia de que los datos
  están en otra instancia;
- hay más de un evento con el mismo slug en fuentes distintas;
- se propone actualizar datos sin confirmar el entorno.

No se debe resolver una discrepancia escribiendo datos en la primera base que
responda. Primero se debe identificar la fuente correcta.

## 6. Regla para producción y Vercel

Un `git push` no demuestra que Vercel use las mismas variables locales. Para
validar producción:

1. Consultar la página pública desplegada.
2. Identificar el evento y sus datos serializados.
3. Comparar el `event_id`, ubicación, configuración y contenido con Supabase.
4. Confirmar que los assets y el bundle pertenecen al commit desplegado.
5. Si el `event_id` o el contenido provienen de otra base, revisar las
   variables de entorno de Vercel antes de migrar o crear invitados.

La base de producción debe quedar documentada con su propio `project_ref`.
Nunca se debe inferir el proyecto de producción a partir del repositorio o
del slug solamente.

## 7. Regla para invitados, pases y RSVP

Los invitados pertenecen a un `event_id`; no basta con buscar por nombre.
Siempre se debe:

1. localizar el evento por slug;
2. confirmar su `id`;
3. consultar `guests` filtrando por ese `event_id`;
4. consultar `passes` y RSVP con el mismo `event_id`;
5. distinguir entre:
   - registro inexistente;
   - registro en otro evento;
   - registro en otro proyecto;
   - datos mock o locales no persistidos.

Los datos de `lib/guests.ts` son únicamente mock y no prueban que exista un
invitado en Supabase. El panel administrativo debe mostrar datos persistidos
del proyecto validado.

## 8. Regla para cambios y migraciones

Antes de cualquier `insert`, `update`, `delete`, migración o RPC que modifique
datos:

- registrar qué proyecto y entorno se validaron;
- identificar el evento por `id`;
- usar filtros por `event_id`;
- evitar duplicados mediante IDs o claves existentes;
- ejecutar una consulta posterior de verificación;
- documentar el resultado y el commit asociado.

Si el usuario solicita sincronizar datos y la fuente correcta no está
confirmada, se debe pedir una decisión explícita. No se deben crear datos
duplicados para “probar”.

## 9. Checklist de inicio para futuras sesiones

```text
[ ] Estoy en el repositorio correcto.
[ ] Leí la configuración local del proyecto.
[ ] Identifiqué el project_ref de Supabase.
[ ] Seleccioné el MCP específico de ese project_ref.
[ ] Confirmé la URL y el slug esperado.
[ ] Consulté el evento y confirmé su event_id.
[ ] Comparé local, MCP y producción cuando aplica.
[ ] No existe discrepancia pendiente.
[ ] Recién ahora consultaré o modificaré datos.
```

## 10. Registro de la discrepancia detectada en Raíz & Renacer

Durante la investigación actual se confirmó:

- el proyecto Supabase consultado por MCP es
  `iycdorcnbckcfkuijmsb`;
- el evento de ese proyecto es `raiz-renacer` con un `event_id` específico;
- `guests` y `passes` están vacíos en esa base;
- producción mostró otro `event_id`, lo que demuestra que sus variables de
  entorno no están alineadas con la conexión local/MCP;
- por esta razón no se debe concluir que un invitado no existe sin consultar
  también la base configurada en producción.

Este registro debe eliminarse o actualizarse cuando Vercel y el MCP queden
alineados en un único proyecto confirmado.
