# Propuesta de integración de recursos

## Raíz & Renacer: Alquimia de los sentidos

## 1. Objetivo

Integrar los recursos visuales y narrativos de `public\recursos` en la invitación pública para que el usuario no reciba solamente una confirmación de asistencia, sino una experiencia digital completa:

1. Abrir una invitación personalizada.
2. Entender el concepto de la velada.
3. Conocer la fecha, ubicación, precio y condiciones de reserva.
4. Recorrer la narrativa de la ceremonia.
5. Descubrir a las personas que guían la experiencia.
6. Explorar el menú de cuatro tiempos y sus maridajes.
7. Confirmar asistencia y obtener su pase.
8. Llegar a WhatsApp con el contexto correcto.

La integración debe conservar la arquitectura multi-evento existente. Los recursos de Raíz & Renacer deben ser contenido de un evento, no convertirse en valores globales que condicionen futuras invitaciones.

---

## 2. Diagnóstico de la aplicación actual

### Lo que ya existe

La aplicación cuenta con una estructura adecuada para integrar esta experiencia:

- `components/invitation.tsx` funciona como orquestador de la invitación.
- La invitación está separada en componentes de bienvenida, detalles, experiencia, personas, menú, RSVP, CTA y pie.
- `lib/events/queries.ts` ya carga:
  - El evento.
  - La configuración visual y funcional.
  - El contenido visible de `event_content`.
  - El menú visible de `event_menu_items`.
- `PublicEvent` ya expone `event`, `settings`, `content` y `menu`.
- `event_settings` ya contempla colores, tipografías, música, imágenes de hero, logo, textura, WhatsApp y redes sociales.
- La invitación personalizada ya conoce al invitado y sus acompañantes.
- El control de ubicación puede exigir confirmación antes de revelarla.

### Lo que actualmente limita la integración

Hay una diferencia entre los datos que la aplicación ya consulta y los datos que los componentes realmente utilizan:

- `event.content` se carga, pero las secciones siguen usando textos estáticos de `invitation-data.ts` y de los propios componentes.
- `event.menu` se carga, pero `MenuSection` utiliza el arreglo estático `menu`.
- `event.settings.hero_image_url`, `logo_image_url` y `texture_image_url` existen, pero `lib/images.ts` mantiene imágenes globales, Cloudinary y fallbacks de Unsplash.
- El hero usa `eventImages.heroImage`, actualmente `/raiz-hero.png`, en lugar de la imagen principal de `public\recursos`.
- `InvitationHero` y `EventDetails` todavía contienen la fecha, la descripción de la experiencia y algunos textos fijos.
- `PeopleSection` utiliza imágenes y nombres estáticos, y no existe todavía un modelo de contenido para guías, chef o colaboradores.
- El contenido visual del catálogo todavía no está conectado a una galería, a un video o a una sección editorial.

### Conclusión técnica

No conviene insertar todas las imágenes directamente en `invitation.tsx`. La mejor estrategia es convertir la experiencia en contenido estructurado por evento y dejar que los componentes reciban datos ya preparados.

---

## 3. Dirección narrativa propuesta

La experiencia debe seguir un recorrido emocional y funcional:

### A. Umbral: abrir la invitación

La pantalla inicial debe conservar el sobre y la apertura animada. Debe mostrar:

- Marca: Mistik Society.
- Nombre: Raíz & Renacer.
- Subtítulo: Alquimia de los sentidos.
- Fecha y ubicación general.
- Nombre del invitado cuando exista un enlace personalizado.

No se debe colocar aquí el flyer completo. El sobre debe funcionar como una entrada elegante, no como una pantalla saturada.

### B. Hero: presentar el universo

Usar como imagen principal una composición gastronómica o editorial que tenga suficiente espacio negativo para texto. La imagen recomendada para el hero inicial es:

- `WhatsApp Image 2026-11-27 at 12.18.59 PM.jpeg`

Alternativas:

- `WhatsApp Image 2026-11-27 at 12.19.14 PM.jpeg` para un hero editorial de campaña.
- `WhatsApp Image 2026-11-27 at 12.33.16 PM.jpeg` para una entrada gastronómica más visual.

Contenido del hero:

- Raíz & Renacer.
- Alquimia de los sentidos.
- 19 de diciembre de 2026.
- Tepoztlán, Morelos o “Ubicación secreta” según configuración.
- Cena de cuatro tiempos · Ceremonia holística · Música · Aromas.

La fecha y la ubicación deben derivarse del evento, no quedar hardcodeadas en `InvitationHero`.

### C. Bienvenida: activar la reflexión

Mantener la pregunta:

> ¿Cuándo fue la última vez que realmente saboreaste tu vida?

Integrar:

- `WhatsApp Image 2026-11-27 at 12.19.14 PM.jpeg` como pieza editorial o fondo de apoyo.
- Las cuatro frases:
  - Honrar lo vivido.
  - Liberar lo que pesa.
  - Abrirte a recibir.
  - Volver a saborear la vida.

La imagen debe acompañar el texto, no sustituirlo. El texto debe seguir siendo HTML para accesibilidad, SEO y lectura en móvil.

### D. Detalles: responder las preguntas prácticas

Esta sección debe concentrar:

- Fecha.
- Hora.
- Ubicación o condición de revelación.
- Precio por persona.
- Tipo de experiencia.
- Cupo limitado.
- Requisito de reserva.
- Cuenta regresiva.

El flyer vertical puede mostrarse como una tarjeta secundaria o abrirse en un visor, pero no debe ser la única fuente de información porque el texto incrustado en una imagen no es accesible ni responsive.

Imagen de referencia:

- `WhatsApp Image 2026-11-27 at 12.40.00 PM.jpeg`

Esta imagen es idéntica a `WhatsApp Image 2026-11-27 at 12.21.20 PM.jpeg`. Debe conservarse catalogada, pero para la interfaz conviene elegir un solo archivo canónico para no duplicar descargas.

### E. Recorrido sensorial: explicar la ceremonia

La sección actual de `ExperienceSection` ya tiene cuatro elementos, pero el contenido del catálogo permite alinearlos mejor:

1. **Raíz** — Honrar lo vivido.
2. **Liberación** — Soltar lo que pesa.
3. **Apertura** — Permitirnos recibir.
4. **Renacer** — Volver a saborear la vida.

Se recomienda reemplazar los nombres genéricos Tierra/Fuego/Sentidos/Renacer por el lenguaje de la ceremonia, o presentar ambos niveles:

- Tema ceremonial.
- Elemento sensorial asociado.
- Descripción breve.
- Momento del menú o del ritual relacionado.

La imagen `WhatsApp Image 2026-11-27 at 12.22.13 PM.jpeg` funciona como una pieza editorial de resumen. Puede aparecer después de las tarjetas como una lámina visual, pero no debe ser el contenido principal.

### F. Itinerario: hacer visible la secuencia

Agregar una sección específica de itinerario, preferentemente después del recorrido sensorial:

- Bienvenida.
- Umbral.
- Inicio de música suave guiada y ceremonia.
- Tema Raíz.
- Tema Liberación.
- Tema Apertura.
- Tema Renacer.
- Cierre de ceremonia.

Fuente visual:

- `WhatsApp Image 2026-11-27 at 12.21.58 PM.jpeg`

La aplicación debe renderizar el itinerario como HTML estructurado y utilizar la imagen como apoyo opcional o visor ampliable. Así el contenido se puede leer en móvil, indexar, traducir y actualizar desde administración.

### G. Personas: presentar a quienes guían

La sección debe distinguir claramente:

- Alejandra Pavón — guía de ceremonias holísticas, terapeuta integral y coach de vida.
- Chef Abraham L. Delgado / Chef Tlatoli — responsable de la experiencia gastronómica, carnes, parrilla y cocina a la brasa.

Recursos:

- `WhatsApp Image 2026-11-27 at 12.18.59 PM.jpeg` ya contiene retratos de ambos y puede funcionar como referencia editorial.
- `WhatsApp Image 2026-11-27 at 12.48.34 PM-2.jpeg` es el nuevo perfil editorial ampliado de Alejandra y debe ser la fuente principal para su semblanza.
- `WhatsApp Image 2026-11-27 at 12.48.34 PM.jpeg` es un duplicado exacto del perfil profesional del chef existente.
- `foto-Alejandra.jpeg` y `foto-Chef.jpeg` son los retratos limpios recomendados para las tarjetas públicas.
- `WhatsApp Image 2026-11-27 at 12.18.27 PM (2).jpeg` contiene el perfil del chef.
- `WhatsApp Image 2026-11-27 at 12.18.27 PM (1).jpeg` contiene el retrato de Alejandra.

La tarjeta pública debe usar `foto-Alejandra.jpeg` y `foto-Chef.jpeg` como retratos principales, y mostrar la semblanza como HTML accesible. Para Alejandra, el contenido debe incluir su trabajo como terapeuta integral y coach de vida, su acompañamiento de procesos de transformación y el Método ALE: Acepta, Localiza y Elige.

La tarjeta pública no debe depender de una imagen que tenga información de contacto personal. Las dos versiones del perfil del chef contienen teléfono y correo; antes de publicarlas se debe confirmar autorización. Lo ideal es usar un recorte o retrato sin datos de contacto como imagen y mostrar solo la biografía aprobada como texto.

### H. Espacio: transmitir el lugar

Crear una sección breve de ambiente y ubicación con:

- `WhatsApp Image 2026-11-27 at 12.18.27 PM.jpeg` — sala/terraza con vista.
- `WhatsApp Image 2026-11-27 at 12.18.27 PM (1).jpeg` — terraza y montañas.

Esta sección debe vender la sensación del lugar, no revelar información privada antes de la condición definida para el evento. Si la ubicación es secreta, las imágenes deben evitar señales que identifiquen la dirección exacta antes del RSVP.

### I. Menú: convertir los cuatro tiempos en una exploración

El nuevo recurso `cena-detalles.jpeg` debe ser la referencia visual oficial del menú. Puede mostrarse después del acordeón de platillos como una lámina ampliable, pero la información debe seguir existiendo como HTML.

El menú debe utilizar datos de `event_menu_items`, con imagen propia por platillo:

1. **De la tierra**
   - Hummus de habas con tostada de maíz criollo y brotes del huerto.
   - Maridaje: gin, pepino, limón eureka y syrup de lemongrass.
   - Imagen sugerida: plato de entrada o una imagen de cocina/huerto.

2. **Del fuego al maíz**
   - Ravioli de hongos y pork belly con betabel ahumado.
   - Maridaje: jerez, manzana verde, miel de agave y limón eureka.
   - Imagen sugerida: composición de fuego o preparación a la parrilla.

3. **Cordero o salmón glaseado**
   - Cordero a las brasas o salmón glaseado, higo tatemado, queso feta y brotes.
   - Maridaje: tequila blanco, toronja, limón eureka y soda de albahaca.
   - Imagen sugerida: `WhatsApp Image 2026-11-27 at 12.33.16 PM.jpeg` o `WhatsApp Image 2026-11-27 at 12.33.16 PM (2).jpeg`.

4. **Tarta de queso cremosa**
   - Tarta de elote con queso en hoja de totomoxtle.
   - Maridaje: espresso, Licor 43 y jarabe de maíz tostado.
   - Imagen sugerida: `WhatsApp Image 2026-11-27 at 12.33.15 PM (1).jpeg`.

La lámina también comunica que se trata de una cena ceremonial de cierre de año, con cupo exclusivo de 20 personas y llamado a reservar. Estos datos deben modelarse como contenido operativo o editorial, no depender únicamente de la imagen.

El componente actual de menú ya tiene interacción desplegable. La prioridad es reemplazar el arreglo estático por `event.menu` y resolver las imágenes mediante `image_asset_id` o una configuración de assets por evento.

### J. Video: cerrar la narrativa antes de la acción

El video:

- `WhatsApp Video 2026-11-27 at 12.22.23 PM.mp4`

puede aparecer entre la sección de bienvenida y los detalles, o justo antes del RSVP. La recomendación es colocarlo después de la bienvenida:

- reproducción silenciosa y en bucle;
- controles accesibles;
- poster estático;
- `prefers-reduced-motion` respetado;
- sin forzar reproducción con sonido;
- carga diferida para no bloquear la apertura.

El texto principal del video debe existir también como texto HTML fuera del video:

> ¿Qué estoy esperando para comenzar a disfrutar mi vida?

---

## 4. Mapa recomendado de recursos

| Recurso | Sección principal | Papel recomendado |
|---|---|---|
| `12.18.59 PM.jpeg` | Hero / portada | Imagen editorial principal |
| `12.19.14 PM.jpeg` | Bienvenida | Reflexión y campaña |
| `12.21.20 PM.jpeg` o `12.40.00 PM.jpeg` | Detalles | Flyer complementario, no fuente única |
| `12.21.58 PM.jpeg` | Itinerario | Referencia visual del programa |
| `12.22.13 PM.jpeg` | Recorrido sensorial | Resumen de los cuatro conceptos |
| `12.33.16 PM.jpeg` | Menú / hero gastronómico | Cordero emplatado |
| `12.33.16 PM (1).jpeg` | Fuego | Parrilla y humo |
| `12.33.16 PM (2).jpeg` | Galería / menú | Cordero en exterior |
| `12.33.16 PM (3).jpeg` | Miniatura | Preparación en parrilla |
| `12.33.15 PM.jpeg` | Fuego / ritual | Parrilla dramática |
| `12.33.15 PM (1).jpeg` | Menú | Postre de totomoxtle |
| `cena-detalles.jpeg` | Menú y maridaje | Lámina vertical oficial con los cuatro tiempos, bebidas, fecha, ubicación y cupo |
| `12.18.27 PM.jpeg` | Espacio | Sala y vista panorámica |
| `12.18.27 PM (1).jpeg` | Espacio / ubicación | Terraza y montañas |
| `12.18.27 PM (2).jpeg` | Perfil del chef | Solo con autorización de datos |
| `12.48.34 PM-2.jpeg` | Perfil de Alejandra | Semblanza profesional y Método ALE |
| `12.48.34 PM.jpeg` | Perfil del chef | Duplicado exacto; contiene datos de contacto |
| `foto-Alejandra.jpeg` | Personas | Retrato limpio vertical de Alejandra |
| `foto-Chef.jpeg` | Personas | Retrato limpio vertical del chef |
| Video `12.22.23 PM.mp4` | Bienvenida / narrativa | Mensaje audiovisual |

---

## 5. Modelo de datos recomendado

### 5.1 Mantener los datos del evento existentes

Utilizar `events` para los datos operativos:

- `name`
- `subtitle`
- `description`
- `event_date`
- `location_label`
- `location_url`
- `price`
- `status`

Utilizar `event_settings` para:

- colores;
- tipografías;
- música;
- hero;
- logo;
- textura;
- WhatsApp;
- correo;
- Instagram;
- cuenta regresiva;
- visibilidad y privacidad de ubicación.

### 5.2 Ampliar `event_content`

Usar `section_key` para contenido editorial estructurado. Claves sugeridas:

- `hero`
- `welcome`
- `details`
- `experience`
- `itinerary`
- `space`
- `rsvp`
- `footer`

Cada registro puede conservar `title`, `subtitle`, `body`, `sort_order` e `is_visible`. Para listas como rituales e itinerario, conviene crear una tabla hija o almacenar JSON validado, en lugar de colocar toda la estructura en un solo campo de texto.

### 5.3 Crear contenido para guías y colaboradores

Se recomienda una tabla `event_people`:

- `id`
- `event_id`
- `role`
- `name`
- `title`
- `bio`
- `method_label`
- `image_asset_id`
- `sort_order`
- `is_visible`

Esto permite que futuras experiencias tengan diferentes guías, chefs o artistas.

Para este evento, el contenido inicial de `event_people` debe guardar también una semblanza ampliada y el método de trabajo de cada guía. En particular:

- Alejandra Pavón:
  - título: `Terapeuta integral y coach de vida`;
  - método: `Acepta · Localiza · Elige`;
  - biografía: acompañamiento de procesos de transformación personal, emocional y espiritual;
  - frase: `No se trata solo de cambiar lo que vives, sino de transformar la manera en que eliges vivirlo.`
- Chef ejecutivo:
  - título: `Especialista en carnes, parrilla y cocina a la brasa`;
  - biografía: experiencia en restaurantes, festivales, formación gastronómica y desarrollo de menús;
  - no guardar teléfono o correo como contenido público por defecto.

### 5.4 Crear un registro de assets

Se recomienda una tabla `event_assets`:

- `id`
- `event_id`
- `asset_type`: `image`, `video`, `audio`, `document`
- `purpose`: `hero`, `gallery`, `menu`, `person`, `itinerary`, `space`, `video_poster`
- `file_url`
- `alt_text`
- `caption`
- `width`
- `height`
- `sort_order`
- `is_visible`

`event_menu_items.image_asset_id` ya anticipa este modelo. La integración debe aprovecharlo en lugar de asociar imágenes por índice fijo.

### 5.5 Evitar dependencias por nombres de WhatsApp

Los nombres actuales de WhatsApp son útiles para localizar recursos, pero no deben convertirse en identificadores permanentes dentro del código. Una vez aprobados, conviene renombrar o registrar assets con nombres semánticos:

- `raiz-renacer-hero.jpeg`
- `raiz-renacer-itinerario.jpeg`
- `raiz-renacer-menu-cordero.jpeg`
- `raiz-renacer-menu-postre.jpeg`
- `raiz-renacer-espacio-terraza.jpeg`

Si se conservan los nombres originales, se deben centralizar en un único mapa de assets.

---

## 6. Arquitectura de componentes propuesta

### Primera etapa

Modificar los componentes actuales sin rehacer toda la experiencia:

- `InvitationHero`
  - recibir `heroImage`, fecha, ubicación y textos del evento;
  - eliminar fecha hardcodeada.
- `WelcomeSection`
  - recibir contenido editorial y frases.
- `EventDetails`
  - recibir fecha, hora, precio y textos desde el evento.
- `ExperienceSection`
  - recibir los cuatro temas desde contenido del evento.
- `PeopleSection`
  - recibir un arreglo de personas y assets.
- `MenuSection`
  - utilizar `event.menu`;
  - mostrar `image_asset_id` o URL resuelta.
- Crear `ItinerarySection`.
- Crear `MediaSection` para video y piezas editoriales.
- Crear `GallerySection` para espacio y gastronomía.

### Segunda etapa

Extraer un adaptador de contenido:

```ts
type InvitationContent = {
  hero: ...
  welcome: ...
  details: ...
  experience: ...
  itinerary: ...
  people: ...
  menu: ...
  gallery: ...
}
```

El adaptador debe transformar `PublicEvent` y sus assets en una estructura segura para la UI. Los componentes no deberían conocer nombres de tablas ni valores null de Supabase.

### Tercera etapa

Agregar administración:

- cargar imágenes por evento;
- asignar imagen a hero, galería, persona o platillo;
- editar textos;
- ordenar secciones;
- mostrar u ocultar contenido;
- previsualizar la invitación antes de publicar.

---

## 7. Rendimiento y experiencia móvil

La mayoría de los recursos son imágenes grandes o verticales. La integración debe contemplar:

- usar `next/image` para imágenes visibles;
- declarar `sizes` correctos;
- cargar el hero con `priority`;
- usar `loading="lazy"` para galería e itinerario;
- convertir JPEG a WebP o AVIF cuando sea conveniente;
- generar una imagen poster para el video;
- no cargar todas las imágenes al abrir el sobre;
- evitar fondos CSS para imágenes cuyo contenido deba ser accesible;
- mantener `alt` descriptivo en cada imagen;
- respetar `prefers-reduced-motion`;
- probar en iPhone Safari, especialmente video, sticky elements y overlays.

Para móvil se recomienda:

- una imagen principal por sección;
- tarjetas verticales;
- carruseles solo cuando agreguen valor;
- evitar mostrar simultáneamente el flyer completo y el texto equivalente;
- mantener el CTA y RSVP visibles sin recorrer una galería interminable.

---

## 8. Accesibilidad y contenido

- Todo texto importante debe existir como HTML, no solo dentro de imágenes.
- Cada imagen debe tener un `alt` útil; las imágenes decorativas deben usar `alt=""`.
- El video debe tener poster, subtítulo o texto alternativo y controles accesibles.
- Los acordeones del menú deben conservar `aria-expanded` y foco visible.
- El itinerario debe poder recorrerse con teclado y lector de pantalla.
- Los botones de “ver imagen” deben indicar que abren una vista ampliada.
- No debe publicarse el teléfono o correo del chef desde la imagen sin autorización explícita.
- El flyer debe considerarse material promocional, no la única fuente de información legal u operativa.

---

## 9. Plan de implementación por fases

### Fase 1 — Contenido visual canónico

1. Confirmar cuáles archivos son duplicados y elegir una versión canónica.
2. Confirmar autorización de uso de retratos y datos personales.
3. Renombrar o registrar los assets semánticamente.
4. Definir textos oficiales de fecha, precio, menú, guías e itinerario.
5. Seleccionar imagen de hero, imágenes de menú, espacio y poster del video.

### Fase 2 — Integración sin cambiar el modelo

1. Crear un mapa local de assets para Raíz & Renacer.
2. Reemplazar los fallbacks actuales de `lib/images.ts`.
3. Hacer que `InvitationHero` y `EventDetails` utilicen los datos del evento.
4. Hacer que `MenuSection` utilice `event.menu`.
5. Integrar galería, itinerario y video.
6. Mantener textos por defecto para no romper otros eventos.

### Fase 3 — Contenido administrable

1. Crear `event_assets`.
2. Crear `event_people`.
3. Agregar imágenes y textos en administración.
4. Asociar assets a platillos y secciones.
5. Incorporar vista previa.

### Fase 4 — Optimización y publicación

1. Optimizar formatos y tamaños.
2. Probar carga inicial y navegación en móvil.
3. Revisar privacidad de ubicación y datos personales.
4. Validar enlaces de RSVP, WhatsApp y pase.
5. Publicar solo después de comprobar el flujo completo de invitado.

---

## 10. Criterios de aceptación

La integración se considerará completa cuando:

- La apertura conserve la invitación personalizada.
- El hero muestre una imagen de Raíz & Renacer y datos del evento.
- La fecha y precio provengan del evento, sin valores hardcodeados.
- El itinerario se pueda leer como texto y consultar como imagen.
- El video funcione en móvil sin sonido forzado.
- El menú se cargue desde `event_menu_items`.
- Cada platillo pueda tener una imagen distinta.
- Las personas y sus biografías estén separadas de los assets.
- La ubicación continúe protegida por la regla de RSVP.
- El usuario pueda confirmar, contactar por WhatsApp y abrir su pase.
- La invitación siga funcionando si un recurso opcional no está disponible.
- Otro evento pueda utilizar la misma arquitectura con contenido diferente.
- No se publiquen datos de contacto personales sin autorización.

## 11. Recomendación final

La primera implementación debe concentrarse en la experiencia de Raíz & Renacer, pero construirse sobre datos por evento. El orden recomendado es:

1. Hacer dinámicos hero, detalles y menú.
2. Incorporar itinerario, galería y video.
3. Separar personas y assets en datos administrables.
4. Optimizar imágenes y validar móvil.

Así se obtiene una invitación visualmente completa en el corto plazo sin sacrificar la capacidad multi-evento que ya tiene el proyecto.
