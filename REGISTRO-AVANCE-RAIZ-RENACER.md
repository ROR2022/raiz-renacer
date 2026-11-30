# Registro de avance — Raíz & Renacer

Última actualización: 2026-11-30

## Identidad del proyecto

- Proyecto: Raíz & Renacer
- Repositorio: `ROR2022/raiz-renacer`
- Producción: `https://raiz-renacer.vercel.app`
- Slug del evento: `raiz-renacer`
- Supabase `project_ref`: `iycdorcnbckcfkuijmsb`
- Supabase URL: `https://iycdorcnbckcfkuijmsb.supabase.co`
- Servidor MCP correcto: `supabase-orbitdesk`
- Evento:
  - ID: `28cb61b7-4c17-4353-bb8f-f6702fdaf5cb`
  - Nombre: Raíz & Renacer

No usar el MCP genérico `supabase` para este proyecto. Consultar
`REGLAS-SUPABASE-PROYECTOS.md` antes de modificar datos.

## Stack y comandos

- Next.js `16.4.6`
- React `19`
- TypeScript `5.7.3`
- pnpm `12.3.4`
- Supabase
- Vercel
- `lucide-react`
- `qrcode`

Comandos principales:

```text
pnpm typecheck
pnpm build
pnpm release:check
```

## Regla de negocio vigente

La confirmación de asistencia, el pago y la autorización del acceso son
estados independientes:

1. El invitado confirma o rechaza su asistencia.
2. El usuario admin revisa y confirma manualmente el pago.
3. El usuario admin autoriza manualmente el acceso QR.
4. El check-in se registra después de validar el QR.

Confirmar asistencia no confirma el pago ni habilita el QR.
Confirmar el pago tampoco autoriza automáticamente el acceso.

El QR solo es válido cuando se cumplen simultáneamente:

- pase activo;
- `reservation_status = 'approved'`;
- `access_status = 'authorized'`;
- invitado en estado operativo `confirmed`;
- el pase no fue utilizado, revocado ni cancelado.

## Dos formas de iniciar el proceso

### Invitación creada por admin

```text
Admin crea invitado
→ estado inicial: Invitación enviada
→ admin comparte enlace personalizado
→ invitado confirma asistencia
→ pago pendiente
→ admin confirma pago
→ admin autoriza acceso
→ QR válido
```

### Reservación desde invitación general

```text
Cliente completa la invitación general
→ sistema crea el invitado y su enlace personalizado
→ invitado confirma asistencia
→ pago pendiente
→ admin confirma pago
→ admin autoriza acceso
→ QR válido
```

## Modelo de estados

### Asistencia

Se obtiene del último registro de `public.rsvps`:

- `confirmed`: el invitado indicó que asistirá.
- `declined`: el invitado indicó que no asistirá.
- `pending`: todavía no existe respuesta.

### Pago

Se almacena en `guests.reservation_status`:

- `new`
- `pending_payment`
- `payment_review`
- `approved`
- `declined`

### Acceso QR

Se almacena en `guests.access_status`:

- `pending`
- `authorized`
- `revoked`

El estado operativo histórico `guests.status` continúa soportando:

- `pending`
- `sent`
- `confirmed`
- `declined`
- `checked_in`
- `cancelled`

En el panel, el cambio manual a `confirmed` también establece la autorización
de acceso. El RSVP nunca realiza ese cambio.

## Cambios importantes aplicados en Supabase

Se aplicaron directamente en el proyecto `supabase-orbitdesk`:

- Nueva columna `guests.access_status`.
- Restricción para `pending`, `authorized` y `revoked`.
- Migración de registros existentes:
  - `confirmed`/`checked_in` → `authorized`.
  - `cancelled` → `revoked`.
  - restantes → `pending`.
- `submit_public_rsvp`:
  - registra el RSVP;
  - deja el invitado pendiente;
  - deja el pago en `pending_payment`;
  - no autoriza el QR.
- `approve_guest_reservation`:
  - aprueba únicamente el pago;
  - no autoriza el acceso.
- `get_public_pass_by_token`:
  - devuelve `access_status` y `reservation_status`;
  - conserva permisos para `anon` y `authenticated`.
- `validate_event_pass` y `register_event_checkin`:
  - exigen pago aprobado y acceso autorizado.
- Nueva función `reopen_guest_reservation`:
  - cambia el pago aprobado a `payment_review`;
  - restablece el acceso a pendiente;
  - revoca pases activos;
  - conserva la confirmación de asistencia;
  - bloquea la operación si el pase ya fue utilizado.

Importante: las migraciones anteriores se aplicaron directamente en Supabase
y todavía no están versionadas como archivos SQL locales. Si se retoma el
proyecto, conviene crear una carpeta de migraciones versionadas y documentar
estas funciones para evitar divergencias entre entornos.

## Panel administrativo

El panel `/admin/invitados` actualmente:

- consulta invitados persistidos del evento correcto;
- consulta el último RSVP por invitado;
- muestra por separado:
  - asistencia;
  - acceso QR;
  - pago;
- permite cambiar manualmente el estado de acceso;
- permite confirmar pago;
- permite reabrir un pago confirmado por error;
- permite generar y compartir pases;
- muestra mensajes explicativos cuando el QR no puede generarse.

Las invitaciones creadas desde el panel inician por defecto como
`sent` —“Invitación enviada”—.

## Pase y check-in

- El pase público muestra el QR únicamente cuando el acceso está autorizado y
  el pago está aprobado.
- El check-in requiere permisos de administrador.
- Un pase utilizado no puede reabrirse mediante la acción normal de pago.
- El botón de invitación personalizada desde el pase está implementado.
- El compartir por WhatsApp soporta QR y enlace cuando el navegador ofrece
  Web Share API; el fallback comparte el enlace.

## Recursos visuales

La fuente central es:

```text
lib/events/raiz-renacer-assets.ts
```

Recursos principales:

- `raiz-renacer-hero.png`
- `hummus01.jpeg`
- `ravioli01.jpeg`
- `menu-tarta-elote.jpeg`
- `bienvenida-raiz-renacer.jpeg`
- `video-ritual-raiz-renacer.mp4`

La sección “Sabores que cuentan historias” usa:

1. Hummus
2. Ravioli
3. Cordero
4. Tarta de elote

## Commits recientes publicados

- `123da79` — edición manual de estados de invitados.
- `8d2708b` — separación de autorización manual para QR.
- `528eaa5` — mensajes claros para pases pendientes.
- `008930f` — mensajes claros de RSVP y estados del pase.
- `56b4618` — separación de asistencia, pago y autorización QR.
- `007b1b8` — nuevas invitaciones admin con estado `sent`.
- `93dd3f7` — explicación al bloquear generación de QR.
- `c8c451c` — reapertura de pagos confirmados por error.

La rama `main` quedó publicada en GitHub. El último commit de código registrado
es `c8c451c`; después se aplicó una corrección de la función Supabase
`reopen_guest_reservation` para evitar una referencia ambigua a `guest_id`.

## Datos de prueba conocidos

Invitado de prueba:

- Nombre: `Prueba Ramiro 01`
- ID: `22182118-df29-4b53-8838-22884df635e9`
- Último RSVP: asistencia confirmada
- Estado actual esperado:
  - `guest.status = pending`
  - `access_status = pending`
  - `reservation_status = pending_payment`

Este estado es correcto: confirmó asistencia, pero todavía no tiene pago
aprobado ni autorización de acceso.

## Pendientes recomendados al retomar

1. Versionar en archivos SQL las migraciones aplicadas directamente en Supabase.
2. Verificar visualmente en producción el panel con las columnas Asistencia,
   Acceso QR y Pago.
3. Probar los dos caminos completos:
   - invitación creada por admin;
   - reservación desde invitación general.
4. Probar la reversión de pago con un invitado de prueba cuyo pase no haya sido
   utilizado.
5. Confirmar que compartir QR tampoco pueda crear un pase cuando el pago no
   está aprobado.
6. Revisar si se requiere una bitácora formal de cambios de pago y autorización.
7. Validar que la autorización manual y el pago aprobado se mantengan
   separados en todos los mensajes del panel.

## Validación realizada antes de cerrar la sesión

- `pnpm typecheck`: correcto.
- `pnpm build`: correcto.
- Producción `https://raiz-renacer.vercel.app/evento/raiz-renacer`: HTTP 200.
- Funciones de RSVP, pago, autorización y check-in verificadas en Supabase.

