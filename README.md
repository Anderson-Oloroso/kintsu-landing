# Kintsu — Landing Page Oficial (`v1.0.2`)

Landing page estática, semántica, accesible y 100% libre de frameworks para la aplicación Android offline-first **Kintsu** (*Disciplina serena para días imperfectos*).

## Características principales

- **HTML5 semántico y SEO completo:** único `<h1>`, landmarks accesibles, enlace *Saltar al contenido*, OpenGraph y Twitter Card.
- **Bitema (Oscuro / Claro) + Bilingüe (ES / EN):** persistencia en `localStorage` (`kintsu_landing_theme` y `kintsu_landing_lang`).
- **Simulador interactivo de Modo Rescate:** prueba en vivo los niveles de energía `1–5` con recalibración automática de las 3 Victorias Troncales.
- **Descarga directa de APK + Verificación SHA-256 + QR SVG nativo:** generador QR ISO/IEC 18004 escrito en ES Module puro (`js/qr.js`), sin APIs externas ni dependencias.

## Estructura del proyecto

```text
kintsu-landing/
├── index.html          # Documento principal semántico y accesible
├── netlify.toml        # Configuración de publicación y cabeceras de seguridad
├── assets/             # Logos, ícono, captura Android y fondos editoriales
├── styles/
│   ├── tokens.css      # Variables de diseño (bitema, tipografía, espaciado)
│   └── main.css        # Estilos responsivos y estados interactivos
└── js/
    ├── config.js       # Metadatos del release (versión, URL APK, SHA-256)
    ├── i18n.js         # Diccionario ES / EN
    ├── qr.js           # Generador QR SVG puro (Byte mode + Reed-Solomon)
    └── app.js          # Hidratación, tema, idioma, simulador y modal
```

## Previsualización local

Por usar ES Modules (`type="module"`), sirve la carpeta con un servidor HTTP local:

```bash
# Opción 1: Node.js
npx serve .

# Opción 2: Python 3
python -m http.server 8080
```

Luego abre `http://localhost:3000` (con `serve`) o `http://localhost:8080` (con Python).

## Cómo actualizar el APK en futuras versiones

Edita únicamente [`js/config.js`](./js/config.js) y actualiza los campos del objeto `KINTSU_RELEASE`:

- `version` (ej. `v1.0.3`)
- `apkSizeLabel` (ej. `93.10 MB`)
- `sha256` (hash SHA-256 del nuevo APK)
- `apkDownloadUrl` (URL directa del archivo `.apk`)
- `updatedDate`

Al recargar la página, todos los enlaces de descarga, metadatos técnicos, el hash copiable y el código QR SVG se actualizan automáticamente.

## Despliegue

### Netlify
1. Conecta este repositorio en Netlify o ejecuta `netlify deploy --prod`.
2. `netlify.toml` ya define `publish = "."` y las cabeceras de seguridad (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`).

### GitHub Pages
1. Sube la carpeta a un repositorio en GitHub.
2. En **Settings → Pages**, selecciona la rama principal (`main`) y la carpeta raíz (`/ (root)`).

---

Autor: **Henrik Anderson Oloroso García (`@Anderson-Oloroso`) · Lotus Neo**
