# Sistema Solar 3D

![Sistema Solar 3D](public/readme/solarSistem.png)

Una aplicación web interactiva en 3D desarrollada con **React**, **Vite** y **Three.js** que simula el Sistema Solar con animación orbital en tiempo real, efectos de iluminación dinámica, aislamiento de planetas al seleccionarlos y un panel informativo de estilo futurista (Glassmorphism HUD).

---

## ✨ Características Principales

- 🪐 **Simulación Orbital 3D en Tiempo Real**: Planetas orbitando el Sol a velocidades y distancias escaladas cinemáticamente.
- 🎯 **Aislamiento y Enfoque de Planetas**: Al hacer clic en un planeta, la Luna, el Sol o el Cinturón de Asteroides, los demás objetos se ocultan automáticamente para permitir una inspección 360° nítida sin distracciones.
- 💡 **Iluminación Focal Dinámica (`focusLight`)**: Sistema de luz inteligente que ilumina directamente la cara visible del planeta enfocado desde la perspectiva de la cámara.
- 🎛️ **Panel Informativo Pro (Glassmorphic HUD)**: Tarjetas informativas con efecto cristal despulcado, resplandor dinámico por color característico (`--accent`), badges de tipo de cuerpo celeste y una cuadrícula de datos astronómicos (distancia UA/km, diámetro, período orbital, lunas, temperatura, etc.).
- ☄️ **Cinturón de Asteroides 3D**: Renderizado eficiente con `InstancedMesh` para cientos de fragmentos rocosos tridimensionales entre Marte y Júpiter.
- 🌌 **Campo de Estrellas Procedural**: Fondo espacial inmersivo creado con miles de partículas en 3D.
- 🎬 **Pantalla Intro con Carga Gradual**: Animación inicial cinemática con barra de progreso y gráficos orbitales.

---

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca UI
- **Vite** - Bundler ultra rápido
- **Three.js** - Motor gráfico 3D para WebGL
- **OrbitControls** - Control de cámara orbital y zoom intuitivo
- **Canvas API** - Generación procedural de texturas de apoyo

---

## 🚀 Ejecución Local

### Prerrequisitos

Tener instalado **Node.js** (v16+) y un gestor de paquetes como `pnpm` o `npm`.

### Pasos

1. Clonar el repositorio e instalar dependencias:
   ```bash
   pnpm install
   ```

2. Iniciar el servidor de desarrollo:
   ```bash
   pnpm run dev
   ```

3. Abrir en tu navegador la dirección indicada (por defecto `http://localhost:5173`).

---

## 📦 Build de Producción

Para generar los archivos optimizados para despliegue:

```bash
pnpm run build
```

Los archivos resultantes se guardarán en la carpeta `dist/`, listos para ser desplegados en Vercel, Netlify, GitHub Pages u otro hosting estático.

---

## 📁 Estructura del Proyecto

```text
solar-sistem/
├── public/
│   ├── intro/          # Assets de la pantalla intro
│   ├── picture/        # Imágenes y capturas de pantalla
│   ├── readme/         # Imagen promocional para el README
│   └── textures/       # Texturas 2K de los planetas y el Sol
├── src/
│   ├── components/
│   │   ├── Intro.jsx        # Pantalla de carga animada
│   │   └── SolarSystem.jsx  # Escena principal 3D con Three.js
│   ├── App.jsx              # Componente principal
│   └── main.jsx             # Punto de entrada de React
├── index.html               # Plantilla HTML
├── package.json
└── vite.config.js
```

---

## 📄 Licencia

Este proyecto está bajo la Licencia **MIT**. Sientete libre de usarlo, modificarlo y compartirlo.
