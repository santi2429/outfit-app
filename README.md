# Outfit

PWA para iPhone: test de estilo → armario con fotos y fit → 3 outfits diarios según estilo, ocasión (Google Calendar) y clima. Sin servidor ni cuentas: los datos viven en el celular. Maquetas: https://claude.ai/artifact/8T2H9pSZuvg5PKEWTDgwdv

## Lo que te toca (una sola vez)

### 1. Publicarla en GitHub Pages (≈5 min)
1. En github.com → **New repository** → nombre `outfit-app`, **Public** → Create.
2. **Add file → Upload files** → arrastra TODOS los archivos de esta carpeta (menos este README si quieres) → Commit.
3. **Settings → Pages** → Source: *Deploy from a branch* → Branch `main` / `(root)` → Save.
4. En 1–2 min queda en **https://santi2429.github.io/outfit-app/**

### 2. Instalar en el iPhone
Safari → el link → compartir → **Agregar a pantalla de inicio**. Ábrela siempre desde el ícono.

### 3. Conectar Google Calendar (≈15 min, opcional pero es lo que adivina la ocasión)
1. Entra a https://console.cloud.google.com → crea un proyecto llamado `Outfit`.
2. **APIs y servicios → Biblioteca** → busca **Google Calendar API** → Habilitar.
3. **APIs y servicios → Pantalla de consentimiento de OAuth** → Externo → nombre `Outfit`, tu correo → guarda. En **Usuarios de prueba** agrega tu correo de Gmail.
4. **Credenciales → Crear credenciales → ID de cliente de OAuth** → tipo **Aplicación web** →
   en **Orígenes de JavaScript autorizados** pon `https://santi2429.github.io` → Crear.
5. Copia el **ID de cliente** (termina en `.apps.googleusercontent.com`).
6. En la app: **Mi estilo → Ajustes → Client ID de Google** → pégalo → **Conectar mi calendario**.

Nota: Google da permiso por 1 hora. Si al abrir la app sale "Toca para actualizar tu calendario", tócalo (un toque, sin volver a dar permisos). Si no quieres hacer esto, usa **Semana habitual** en Ajustes (ej. lunes a viernes = Universidad).

## Cómo funciona
- **Test** (10 preguntas) → estilo principal + secundario en %. Se repite desde Mi estilo.
- **Subir prenda**: foto (mejor con fondo liso y buena luz; o en Fotos del iPhone mantén presionada la prenda → Compartir → Guardar imagen, y sube esa: ya viene sin fondo). Quita el fondo solo (ajustable con "Precisión"), detecta el color y pregunta tipo, **fit** y ocasiones. Dice qué tanto encaja con tu estilo.
- **Hoy**: ocasión = la que elijas > calendario (palabras clave; aprende cuando la corriges) > semana habitual. Genera 3 outfits por reglas: encaje con tu estilo, armonía de colores (máx. 1 color fuerte), proporción de fits, formalidad de la ocasión, clima (capa si hace frío o va a llover) y no repetir lo de los últimos días. ⇄ cambia una prenda. "Elegir" lo guarda y cuenta el uso.
- **Copia de seguridad**: Mi estilo → Descargar copia (incluye fotos).

## Actualizar
Sube los archivos cambiados y cambia `CACHE` en `sw.js` (outfit-v1 → outfit-v2…).

## Archivos
`data.js` estilos, prendas, colores, test y palabras clave · `engine.js` motor de reglas · `photo.js` recorte y color · `context.js` clima (Open-Meteo) y Google Calendar · `app.js` pantallas · `actions.js` acciones y arranque · `store.js` datos locales.
