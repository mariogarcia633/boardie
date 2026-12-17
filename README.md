# Boardie

**Vuestro próximo viaje, decidido y organizado entre todos, en un solo lugar.**

Boardie es una app móvil para planear viajes en grupo con Bellie, una golondrina exploradora: proponéis ideas, las votáis a ciegas, Bellie arma el plan día a día y el grupo guarda reservas y reparte gastos (también en la moneda del destino).

Proyecto de diseño de Mario García López.

## Cómo está hecha

- **Web estática** (`index.html`), servida con GitHub Pages. Se puede instalar en el móvil desde «Añadir a pantalla de inicio».
- **Cuentas y datos** en [Supabase](https://supabase.com) (región UE, París): registro con correo y contraseña, enlace mágico, recuperación de contraseña, invitaciones por correo y borrado de cuenta.
- **Seguridad**: cada viaje solo lo pueden leer y modificar sus miembros (Row Level Security en Postgres). La clave que aparece en el código es la *publicable*: está pensada para ir en el navegador y no da acceso a nada que las reglas no permitan.
- **Bellie sin IA externa**: ideas, plan, lectura de tickets (Tesseract.js) y chat funcionan en el propio dispositivo.
- **Divisas**: el tipo de cambio del BCE se actualiza solo cada día laborable dentro de la base de datos.

## Licencias de terceros

- Tipografías Nunito y Courier Prime — SIL Open Font License 1.1 (`fonts/`).
- Tesseract.js — Apache 2.0 (`vendor/`).
- supabase-js — MIT (`vendor/supabase.js`).
