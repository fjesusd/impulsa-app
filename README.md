# Impulsa · Conócete jugando

App móvil (PWA) de autoconocimiento con mecánicas de juego. Inspirada en la categoría de apps tipo *“despierta jugando”*, con contenido, nombre y diseño propios.

## Funciones

| Pantalla | Qué hace |
|---|---|
| **Onboarding** | Nombre, áreas a explorar (Mente, Dinero, Emociones, Propósito) e intención. |
| **Hoy** | Reto mental diario (una creencia limitante que cuestionar, con otra forma de verla y una pregunta), 3 misiones diarias que cambian cada día, racha 🔥 y nivel. |
| **Rutas** | 16 lecciones de 3 a 5 min en 4 rutas, con idea clave y quiz. Las lecciones Premium están bloqueadas. |
| **Dilemas** | Rondas de 5 situaciones reales; cada respuesta revela un patrón (Complacer, Controlar, Evitar, Consciente) y se acumula en tu perfil. |
| **Diario** | Bitácora privada con estado de ánimo y preguntas guía; guarda también las reflexiones de los retos. |
| **Comunidad** | Muro para compartir descubrimientos, dar ⚡ impulsos y ranking de quién más impulsa. |
| **Perfil** | XP, racha, estadísticas, escalera de niveles (Base → Horizonte), patrón dominante, código de invitación y suscripción. |
| **Premium** | Paywall semanal/anual (modo demo, sin cobros). |

Todo el progreso se guarda en `localStorage` del dispositivo.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/ listo para publicar en cualquier hosting estático
```

## Pendiente para producción

- **Backend** (p. ej. Supabase/Firebase): cuentas, sincronización, muro y ranking reales (hoy usan contenido de ejemplo).
- **Pagos reales**: StoreKit / Google Play Billing (vía Capacitor + RevenueCat) o Stripe en web.
- **Tiendas**: empaquetar con Capacitor para publicar en App Store y Google Play.
- **Notificaciones push** para recordar el reto diario y proteger la racha.
- **Contenido**: ampliar retos, misiones, dilemas y lecciones (`src/data/content.ts`).
