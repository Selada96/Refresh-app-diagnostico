# Stand de los deseos by Dropi · Guía de refresh

## Cómo abrirlo en Visual Studio Code
1. Abre la carpeta `stand-de-los-deseos` en VS Code (Archivo → Abrir carpeta).
2. Instala la extensión **Live Server** (Ritwick Dey).
3. Clic derecho en `index.html` → **Open with Live Server**.

También funciona con doble clic en `index.html`.

## Estructura
```
index.html            Contenido y estructura
css/styles.css        Estilos, diseño responsive y animaciones CSS
js/main.js            Animaciones al hacer scroll, menú, demo interactiva, checklist
assets/img/           Imágenes (Dropi Claus)
```

## Dónde editar
- **Colores**: variables al inicio de `css/styles.css` (`:root`).
- **Preguntas de la demo**: arreglo `Q` en `js/main.js`.
- **Puntos de quiebre responsive**: 940px, 880px, 860px, 720px y 520px en `styles.css`.
- **Animaciones**: clase `.rv` (aparición al hacer scroll); se desactivan solas si el usuario tiene activado "reducir movimiento".
