# Nicoll Ramos Mendoza — Cybersecurity Portfolio

Portfolio premium estilo Moncy.dev con React 18, TypeScript, Vite, Three.js, React Three Fiber, GSAP y Lenis smooth scroll.

## ▶️ Correrlo localmente

```bash
# 1. Descomprime el archivo
# 2. Entra a la carpeta
cd nicoll-portfolio

# 3. Instala dependencias
npm install

# 4. Corre el servidor de desarrollo
npm run dev
# → Abre http://localhost:5173 en tu navegador
```

## 🚀 Subir a GitHub

```bash
git init
git add .
git commit -m "feat: portfolio v1 - Nicoll Ramos Mendoza"
git branch -M main
git remote add origin https://github.com/nicoltech/TU-REPO.git
git push -u origin main
```

## ⚡ Deploy en Vercel (gratis, 1 clic)

1. Sube el repo a GitHub
2. Entra a vercel.com → New Project → importa el repo
3. Vercel detecta Vite automáticamente → Deploy
4. Tu URL queda como: `nicoll-ramos.vercel.app`

## 📁 Estructura

```
src/
  components/
    3d/         → Scene.tsx (Avatar RPM + rings + partículas + nodes)
    ui/          → Cursor, Loading, Navbar
    sections/    → Hero, About, Journey, Volunteer, Credentials,
                   Skills, Projects, AegisOne, Contact, Footer
  data/
    content.ts   → TODO tu contenido real del CV
  styles/
    index.css    → Diseño global (Syne font, variables, glass, etc.)
```

## 🎨 Avatar 3D

El avatar usa Ready Player Me. Para personalizarlo:
1. Ve a https://readyplayer.me
2. Crea tu avatar femenino con look cyber
3. Copia la URL del .glb que te da
4. Pégala en `src/data/content.ts` → campo `avatarUrl`
5. Actualiza la URL en `src/components/3d/Scene.tsx` línea del useGLTF
