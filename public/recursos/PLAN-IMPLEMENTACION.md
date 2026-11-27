# Plan detallado de implementación

## Integración de recursos de Raíz & Renacer

## 1. Objetivo del plan

Convertir los recursos visuales y narrativos de `public\recursos` en una experiencia completa dentro de la invitación web, manteniendo:

- el funcionamiento actual de invitaciones personalizadas;
- RSVP y pases;
- revelación protegida de ubicación;
- configuración de WhatsApp por evento;
- compatibilidad multi-evento;
- posibilidad de administrar futuras experiencias sin hardcodearlas.

El plan está dividido en entregas incrementales. Cada fase debe dejar la aplicación funcionando y verificable antes de iniciar la siguiente.

---

## 2. Estado inicial y restricciones

### Situación actual

- `Invitation` ya está dividido en componentes.
- `PublicEvent` ya carga evento, configuración, contenido y menú.
- `event_content` y `event_menu_items` ya existen en el flujo público.
- Varios componentes todavía usan textos e imágenes estáticos.
- `lib/images.ts` usa una mezcla de archivos locales, Cloudinary y fallbacks de Unsplash.
- Los recursos de Raíz & Renacer están en `public\recursos`.
- `public\recursos\WhatsApp Image 2026-11-27 at 12.40.00 PM.jpeg` es duplicado exacto de `12.21.20 PM.jpeg`.

### Restricciones

1. No eliminar ni invalidar rutas existentes.
2. No convertir la información de Raíz & Renacer en valores globales para todos los eventos.
3. No exponer datos personales del chef sin autorización.
4. No revelar la ubicación antes de cumplir la regla configurada para el evento.
5. No cargar todas las imágenes y el video durante la pantalla inicial del sobre.
6. No depender de índices de arreglos para relacionar imágenes con platillos.
7. Mantener fallbacks seguros cuando falte contenido opcional.

---

## 3. Resultado esperado

La invitación debe presentar este recorrido:

1. Sobre personalizado.
2. Hero visual de Raíz & Renacer.
3. Mensaje de bienvenida e intención.
4. Fecha, precio, tipo de experiencia y cuenta regresiva.
5. Video breve de introducción.
6. Recorrido de Raíz, Liberación, Apertura y Renacer.
7. Itinerario ceremonial.
8. Personas que guían la experiencia.
9. Espacio y atmósfera de Tepoztlán.
10. Menú interactivo de cuatro tiempos con maridajes e imágenes.
11. RSVP.
12. Pase personalizado, WhatsApp y CTA final.

---

## 4. Fase 0 — Preparación y decisiones editoriales

### Objetivo

Cerrar las decisiones de contenido antes de modificar la UI o el esquema de datos.

### Tareas

#### 0.1 Definir recursos canónicos

- Elegir una sola versión del flyer:
  - recomendada: `flyer-raiz-renacer.jpeg`;
  - conservar `12.40.00 PM.jpeg` catalogada como duplicado.
- Seleccionar la imagen definitiva del hero.
- Seleccionar una imagen por platillo.
- Seleccionar imágenes de espacio y personas.
- Definir el poster del video.
- Registrar `menu-completo-raiz-renacer.jpeg` como lámina oficial de menú y maridaje.
- Registrar `perfil-alejandra.jpeg` y `perfil-chef-abraham.jpeg` como retratos públicos canónicos.

#### 0.2 Confirmar contenido oficial

Validar:

- nombre oficial del evento;
- subtítulo;
- fecha y hora;
- precio;
- ubicación pública;
- condición de revelación;
- nombres y cargos;
- menú y maridajes;
- itinerario;
- texto de bienvenida;
- texto de RSVP.

#### 0.3 Confirmar permisos

Confirmar autorización para:

- retrato de Alejandra;
- uso de la semblanza profesional de Alejandra y del Método ALE;
- retrato y biografía del chef;
- teléfono y correo que aparecen en la imagen del perfil;
- imágenes del espacio;
- uso promocional del video.

### Entregables

- Lista de assets canónicos.
- Texto aprobado.
- Decisión de privacidad.
- Lista de contenido que será público y contenido que requiere RSVP.

### Criterio de salida

No debe existir ninguna ambigüedad sobre qué imagen o texto se mostrará en cada sección.

---

## 5. Fase 1 — Normalización local de assets

### Objetivo

Establecer nombres y rutas consistentes antes de conectarlos a componentes.

### Tareas

#### 1.1 Crear mapa semántico provisional

Crear un archivo como:

`lib/events/raiz-renacer-assets.ts`

Con claves semánticas:

```ts
export const raizRenacerAssets = {
  hero: "/recursos/raiz-renacer-portada.jpeg",
  welcome: "/recursos/raiz-renacer-ritual.jpeg",
  itinerary: "/recursos/raiz-renacer-itinerario.jpeg",
  concepts: "/recursos/raiz-renacer-conceptos.jpeg",
  menu: {
    main: "/recursos/raiz-renacer-cordero.jpeg",
    dessert: "/recursos/raiz-renacer-postre.jpeg",
  },
  space: [
    "/recursos/raiz-renacer-terraza.jpeg",
    "/recursos/raiz-renacer-montana.jpeg",
  ],
  video: "/recursos/raiz-renacer-video.mp4",
}
```

Los nombres anteriores son una propuesta semántica. Si se conservan los nombres de WhatsApp, el mapa debe ser el único lugar donde se registren.

#### 1.2 Revisar el pipeline de imágenes

Determinar si los assets se servirán:

- directamente desde `public`;
- desde Cloudinary;
- o mediante una futura tabla `event_assets`.

Para la primera entrega se puede usar `public\recursos`, pero el código debe consumir el mapa y no construir rutas manualmente en varios componentes.

#### 1.3 Preparar versiones optimizadas

Generar, cuando sea necesario:

- WebP o AVIF;
- miniaturas;
- poster del video;
- recortes para hero desktop y mobile.

#### 1.4 Normalizar perfiles editoriales

- Registrar `WhatsApp Image 2026-11-27 at 12.48.34 PM-2.jpeg` como perfil ampliado de Alejandra.
- Registrar `WhatsApp Image 2026-11-27 at 12.48.34 PM.jpeg` como duplicado del perfil del chef.
- Usar `perfil-alejandra.jpeg` y `perfil-chef-abraham.jpeg` en las tarjetas públicas.
- Usar la versión de Alejandra para la tarjeta pública y para una vista ampliada de semblanza.
- No publicar directamente la pieza del chef hasta confirmar autorización de teléfono y correo.
- Extraer la información escrita de ambos perfiles como datos HTML administrables.

#### 1.5 Normalizar menú y maridajes

- Registrar `menu-completo-raiz-renacer.jpeg` como asset de propósito `menu_details`.
- Actualizar los cuatro platillos y maridajes con el contenido de la nueva lámina.
- Guardar “cupo exclusivo de 20 personas” como dato del evento, no solo como texto de imagen.
- Mostrar la lámina como complemento visual ampliable después del menú HTML.
- Mantener una sola fuente canónica para evitar diferencias entre la imagen y el contenido accesible.

### Archivos probables

- `lib/events/raiz-renacer-assets.ts`
- `lib/images.ts`
- `public/recursos/*`

### Validación

- Ninguna ruta apunta a un archivo inexistente.
- Las imágenes tienen dimensiones y peso razonables.
- El video tiene poster y no bloquea la carga inicial.

---

## 6. Fase 2 — Adaptador de contenido del evento

### Objetivo

Separar la estructura que recibe la UI de la forma en que Supabase almacena los datos.

### Tareas

#### 2.1 Definir tipos de contenido

Crear tipos para:

- hero;
- bienvenida;
- conceptos;
- itinerario;
- personas;
- galería;
- video;
- menú.
- perfiles editoriales de personas;
- frase o método destacado de cada persona.
- lámina de menú y maridajes.

Archivo sugerido:

`lib/events/invitation-content.ts`

#### 2.2 Crear un adaptador

Crear una función que reciba `PublicEvent` y devuelva una estructura normalizada:

```ts
function buildInvitationContent(event: PublicEvent | null): InvitationContent
```

Responsabilidades:

- aplicar valores de Supabase;
- usar valores por defecto;
- resolver URLs de imágenes;
- filtrar contenido invisible;
- evitar que componentes de UI conozcan columnas o tablas;
- preservar compatibilidad con eventos antiguos.

#### 2.3 Definir defaults por evento

Los defaults de Raíz & Renacer deben estar aislados del resto de eventos. No deben reemplazar silenciosamente el contenido de otro evento.

### Archivos probables

- `lib/events/types.ts`
- `lib/events/invitation-content.ts`
- `components/invitation/invitation-types.ts`
- `components/invitation/use-invitation-state.ts`

### Validación

- TypeScript no requiere casts inseguros.
- Un evento sin contenido opcional sigue renderizando.
- El adaptador devuelve siempre una estructura válida.

---

## 7. Fase 3 — Hacer dinámicas las secciones existentes

### Objetivo

Eliminar hardcodes críticos sin cambiar todavía toda la composición visual.

### 3.1 Hero

Modificar:

- `components/invitation/invitation-hero.tsx`
- `components/invitation.tsx`

Cambios:

- recibir imagen como prop;
- usar fecha del evento;
- usar ubicación derivada del evento;
- usar subtítulo del evento;
- mantener fallback si no hay imagen;
- conservar prioridad de carga solo para la imagen principal.

Eliminar:

- fecha fija;
- textos de ubicación fijos;
- dependencia directa de `eventImages.heroImage`.

### 3.2 Detalles del evento

Modificar:

- `components/invitation/event-details.tsx`

Cambios:

- recibir título y descripción desde contenido;
- usar fecha y precio del evento;
- usar configuración de countdown;
- respetar `show_location`;
- respetar `location_reveal_requires_rsvp`;
- mostrar hora derivada de `event_date`.

### 3.3 Bienvenida

Modificar:

- `components/invitation/welcome-section.tsx`
- `components/invitation/invitation-data.ts`

Cambios:

- pasar pregunta, cuerpo y frases desde contenido;
- conservar defaults de Raíz & Renacer;
- permitir que el mensaje personalizado del invitado aparezca sin romper el diseño.

### 3.4 Experiencia sensorial

Modificar:

- `components/invitation/experience-section.tsx`

Cambios:

- usar los temas oficiales:
  - Raíz;
  - Liberación;
  - Apertura;
  - Renacer;
- recibir descripción y orden;
- mantener arte visual generado por CSS como fallback.

### Validación de fase

- La invitación sigue abriendo y animando correctamente.
- La fecha mostrada coincide con `events.event_date`.
- Un cambio en contenido de Supabase se refleja sin modificar el componente.
- El evento de prueba no pierde sus defaults.

---

## 8. Fase 4 — Integrar itinerario, galería y video

### 4.1 Crear `ItinerarySection`

Archivo:

`components/invitation/itinerary-section.tsx`

Responsabilidades:

- mostrar la secuencia ceremonial en HTML;
- mostrar temas y descripciones;
- permitir lectura vertical en móvil;
- incluir un botón para ampliar la lámina visual;
- no depender exclusivamente de texto incrustado en imagen.

Datos:

- `event_content` con `section_key = "itinerary"`;
- o una futura tabla `event_itinerary_items`.

### 4.2 Crear `MediaSection`

Archivo:

`components/invitation/media-section.tsx`

Responsabilidades:

- mostrar el video de forma opcional;
- usar poster;
- no reproducir audio automáticamente;
- mostrar controles;
- respetar reducción de movimiento;
- cargar el video de forma diferida.

### 4.3 Crear `GallerySection`

Archivo:

`components/invitation/gallery-section.tsx`

Responsabilidades:

- mostrar imágenes del espacio y gastronomía;
- usar `next/image`;
- abrir vista ampliada;
- manejar imágenes verticales y horizontales;
- incluir captions opcionales.

### Orden sugerido

```text
Welcome
Media
EventDetails
Experience
Itinerary
People
Gallery
Menu
RSVP
```

### Validación de fase

- El video no aparece antes de abrir la invitación.
- La galería no carga todas las imágenes en el primer render.
- El itinerario es legible sin ampliar.
- La vista ampliada se puede cerrar con teclado y botón visible.

---

## 9. Fase 5 — Integrar personas y perfiles

### Objetivo

Evitar que `PeopleSection` sea exclusivo de Alejandra y el chef actual.

### Primera versión

Usar datos derivados de defaults:

- Alejandra Pavón.
- Chef Abraham L. Delgado.

Usar como fuente editorial de Alejandra `WhatsApp Image 2026-11-27 at 12.48.34 PM-2.jpeg`. La imagen aporta una semblanza más completa que la tarjeta actual y debe traducirse a texto accesible:

- terapeuta integral y coach de vida;
- acompañamiento de procesos de transformación personal, emocional y espiritual;
- atención a ansiedad, duelo, cambios de vida y dificultades relacionales;
- creadora del Método ALE: Acepta, Localiza y Elige;
- frase destacada sobre transformar la manera de elegir cómo vivir.

El perfil nuevo del chef (`WhatsApp Image 2026-11-27 at 12.48.34 PM.jpeg`) es idéntico al archivo anterior. Debe registrarse como duplicado, no descargarse ni mostrarse además de la versión canónica.

Modificar:

- `components/invitation/people-section.tsx`
- `components/invitation/invitation-types.ts`

Recibir:

- nombre;
- cargo;
- biografía;
- semblanza ampliada;
- frase destacada;
- método o especialidad;
- imagen;
- visibilidad.

### Segunda versión

Crear tabla `event_people`:

```sql
create table event_people (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references events(id) on delete cascade,
  role text not null,
  name text not null,
  title text,
  bio text,
  method_label text,
  image_asset_id uuid,
  sort_order integer not null default 0,
  is_visible boolean not null default true
);
```

La migración real debe seguir las convenciones de seguridad y RLS ya usadas en el proyecto.

La tabla debe permitir guardar la semblanza completa y una frase destacada sin incrustarlas en una imagen. Los datos de contacto del chef deben quedar fuera del contenido público por defecto.

### Validación

- Ninguna tarjeta pública muestra teléfono o correo dentro de la imagen sin autorización.
- La sección puede ocultarse si no hay personas configuradas.
- Los nombres y biografías no están hardcodeados en el JSX final.
- La semblanza de Alejandra se puede leer completa en HTML y no depende de ampliar la imagen.
- El Método ALE aparece como contenido estructurado: Acepta, Localiza y Elige.

---

## 10. Fase 6 — Menú dinámico con imágenes

### Objetivo

Usar `event_menu_items` en lugar de `menu` estático.

La nueva imagen `menu-completo-raiz-renacer.jpeg` debe aparecer como complemento visual del menú, no como sustituto del contenido HTML.

### Cambios

Modificar:

- `components/invitation/menu-section.tsx`
- `components/invitation.tsx`
- `components/invitation/invitation-types.ts`
- `lib/events/types.ts`

El componente debe recibir:

```ts
type MenuSectionProps = {
  items: EventMenuItem[]
  dishOpen: number | null
  onToggle: (index: number) => void
}
```

### Assets

Resolver `image_asset_id` mediante:

1. una tabla `event_assets`, o
2. un mapa temporal por evento durante la primera fase.

No asociar imágenes únicamente por posición. Si se reordena el menú, cada platillo debe conservar su imagen.

### Contenido inicial

Registrar cuatro items:

1. De la tierra.
2. Del fuego al maíz.
3. Cordero o salmón glaseado.
4. Tarta de queso cremosa.

### Validación

- El menú público cambia al editar `event_menu_items`.
- Un platillo sin imagen sigue mostrando descripción y maridaje.
- El acordeón mantiene `aria-expanded`.
- Las imágenes cargan correctamente en móvil.
- La lámina oficial de menú se puede abrir en tamaño completo.
- El texto HTML coincide con los cuatro tiempos y maridajes de `menu-completo-raiz-renacer.jpeg`.
- El cupo exclusivo de 20 personas aparece como dato del evento.

---

## 11. Fase 7 — Modelo de assets administrable

### Objetivo

Dejar de depender de rutas locales y permitir que cada evento tenga sus propios recursos.

### Tabla propuesta

```sql
create table event_assets (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references events(id) on delete cascade,
  asset_type text not null check (asset_type in ('image', 'video', 'audio', 'document')),
  purpose text not null,
  file_url text not null,
  alt_text text,
  caption text,
  width integer,
  height integer,
  sort_order integer not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now()
);
```

### Propósitos iniciales

- `hero`
- `welcome`
- `concepts`
- `itinerary`
- `menu`
- `person`
- `space`
- `video`
- `video_poster`
- `gallery`

### Tareas

1. Crear migración.
2. Agregar RLS.
3. Agregar tipos TypeScript.
4. Incluir assets en `getPublicEventBySlug`.
5. Crear servicio administrativo.
6. Crear UI de carga y asignación.
7. Migrar los recursos actuales.

### Validación

- Un asset de un evento nunca aparece en otro evento.
- Los assets invisibles no se exponen públicamente.
- El archivo eliminado no deja referencias rotas silenciosas.
- La administración muestra preview y texto alternativo.

---

## 12. Fase 8 — Administración de contenido

### Objetivo

Permitir que el contenido se gestione sin modificar código.

### Pantallas sugeridas

#### Configuración visual

- colores;
- tipografías;
- logo;
- textura;
- hero;
- música;
- poster;
- redes y contactos.

#### Contenido editorial

- hero;
- bienvenida;
- conceptos;
- itinerario;
- espacio;
- RSVP;
- footer.

#### Personas

- nombre;
- cargo;
- biografía;
- imagen;
- orden;
- visibilidad.

#### Menú

- nombre del tiempo;
- descripción;
- maridaje;
- imagen;
- orden;
- visibilidad.

#### Assets

- subir;
- previsualizar;
- asignar propósito;
- editar alt text;
- ocultar;
- eliminar o desvincular.

### Reglas administrativas

- Mostrar advertencia si una imagen contiene datos personales.
- Mostrar advertencia si un asset no tiene texto alternativo.
- No publicar cambios incompletos sin confirmación.
- Mantener borrador y publicado si el flujo existente lo permite.

---

## 13. Fase 9 — Optimización y calidad

### Imágenes

- Convertir las imágenes grandes a WebP o AVIF.
- Generar tamaños para móvil y escritorio.
- Usar `next/image`.
- Evitar `background-image` cuando se necesite `alt`.
- Mantener una sola copia canónica del flyer.

### Video

- Crear poster.
- Comprimir el MP4.
- Usar carga diferida.
- Evitar autoplay con audio.
- Configurar `playsInline`.

### Accesibilidad

- Revisar jerarquía de encabezados.
- Revisar foco de acordeones y modales.
- Validar contraste.
- Agregar alt text.
- Probar navegación sin mouse.
- Probar lector de pantalla en secciones críticas.

### Móvil

Probar como mínimo:

- iPhone Safari.
- Android Chrome.
- viewport de 320 px.
- viewport de 390 px.
- orientación vertical.
- conexión lenta.
- modo de ahorro de datos.

---

## 14. Fase 10 — Pruebas funcionales

### Invitación pública

- La página del evento publicado carga.
- La página de evento no publicado no se expone.
- El sobre abre una sola vez.
- La música se inicia solo después de interacción.
- La imagen hero aparece correctamente.
- El video no bloquea la interacción.

### Invitado personalizado

- El nombre del invitado aparece.
- El mensaje personal se conserva.
- El límite de acompañantes se respeta.
- El token no cambia al consultar o copiar enlaces.

### RSVP

- Se puede confirmar asistencia.
- Se puede rechazar asistencia.
- Se registran acompañantes.
- Se registran restricciones alimentarias.
- El enlace a la invitación se genera correctamente.
- El pase se muestra solo cuando corresponde.

### Ubicación

- La ubicación permanece oculta según configuración.
- Se revela después de RSVP cuando aplica.
- El enlace de mapa funciona solo cuando está disponible.

### Contenido

- El menú se obtiene desde Supabase.
- El itinerario aparece como texto.
- El contenido invisible no aparece.
- Un asset faltante no rompe toda la invitación.

---

## 15. Comandos de validación

Después de cada fase de código:

```powershell
pnpm typecheck
git diff --check
```

Antes de publicar:

```powershell
pnpm release:check
pnpm build
```

Validación manual adicional:

1. Crear o seleccionar un evento de prueba.
2. Asociar contenido y assets.
3. Crear un invitado.
4. Copiar y abrir su enlace.
5. Probar RSVP.
6. Revisar revelación de ubicación.
7. Abrir el pase.
8. Probar en móvil.

---

## 16. Orden recomendado de commits

Se recomienda dividir el trabajo en commits pequeños y reversibles:

1. `Add event resource map`
2. `Use event data in invitation hero and details`
3. `Render invitation menu from event data`
4. `Add itinerary and media sections`
5. `Add event people content`
6. `Add event assets schema`
7. `Add admin asset management`
8. `Optimize invitation media`

Cada commit debe pasar typecheck y no debe mezclar cambios de contenido con migraciones no relacionadas.

---

## 17. Prioridad de implementación

### Prioridad alta

1. Hacer dinámicos hero, fecha, precio y detalles.
2. Usar `event.menu`.
3. Integrar imagen hero y menú.
4. Incorporar itinerario como HTML.
5. Mantener RSVP, ubicación y pase funcionando.

### Prioridad media

1. Video.
2. Galería de espacio.
3. Datos dinámicos de personas y semblanzas editoriales.
4. Poster y optimización multimedia.

### Prioridad posterior

1. Tabla `event_assets`.
2. Tabla `event_people`.
3. Administración completa de contenido.
4. Vista previa antes de publicar.
5. Editor de orden y visibilidad por sección.

---

## 18. Criterio final de terminado

La implementación estará terminada cuando un administrador pueda configurar Raíz & Renacer desde sus datos de evento, assets y contenido, y un invitado pueda recorrer la experiencia completa sin encontrar textos o imágenes incorrectos, enlaces rotos, información privada no autorizada ni diferencias críticas entre escritorio y móvil.

La primera entrega no necesita resolver todo el CMS. Debe priorizar una experiencia pública completa y sólida, usando el modelo actual de eventos como base y dejando las tablas administrativas preparadas para la siguiente iteración.

