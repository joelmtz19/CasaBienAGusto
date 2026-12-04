# CasaBienAGusto

Sitio de Casa Bien A Gusto (Tuxpan, Ver.), hecho con React + Vite + Tailwind.

## Componentes animados

- **Aceternity UI**: Aurora Background (portada), Card Hover Effect (amenidades), Focus Cards (galería)
- **Magic UI**: Number Ticker (cifras), Shimmer Button (reservar), Marquee (tira de fotos)
- **React Bits**: SplitText (título de portada), BlurText (títulos de sección), SpotlightCard (servicios)

## Uso

```bash
npm install
npm run dev      # servidor local
npm run build    # genera la carpeta dist/ para publicar
```

## Fotos

- `public/img/galeria/`: versiones comprimidas (WebP, máx. 1400 px) que usa el sitio.
- `fotos-originales/`: fotos en tamaño original. No se publican.

Para agregar una foto nueva, ponla en `fotos-originales/galeria/`, crea su versión `.webp` en `public/img/galeria/` y agrega su nombre (sin extensión) en `src/App.tsx`.

## Publicación

Cada push a `main` publica el sitio en GitHub Pages con `.github/workflows/deploy.yml`.
Requiere, una sola vez: **Settings → Pages → Source: GitHub Actions**.

El sitio anterior (plantilla Bootstrap) quedó en `legacy/`.
