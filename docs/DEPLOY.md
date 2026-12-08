# Despliegue (requiere autorización del propietario)

1. Crear el repositorio en GitHub y hacer push de `main` (manual).
2. Settings → Pages → Source: **GitHub Actions**.
3. (Opcional) Settings → Variables: `SITE_URL` (p. ej. `https://usuario.github.io` o dominio propio) y `BASE_PATH` (`/` o `/nombre-repo/`). Sin ellas se toman de `actions/configure-pages`.
4. Actions → **Deploy to GitHub Pages** → Run workflow. No hay despliegue automático.
5. Tras publicar: `robots.txt` pasa a `Allow` y las páginas a `index, follow` automáticamente (solo con `SITE_URL` https público). Enviar `sitemap-index.xml` a Google Search Console.

Local, simulando ruta de repositorio:
```bash
BASE_PATH=/jsdevworks-portfolio SITE_URL=https://usuario.github.io npm run build
BASE_PATH=/jsdevworks-portfolio npm run preview
```
