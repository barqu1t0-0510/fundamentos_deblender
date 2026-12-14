# Blender Academy 3D — Fundamentos del Modelado 3D

## Descripción
Plataforma educativa web e interactiva desarrollada para la asignatura de **Dibujo Técnico** (Tercero de Bachillerato), diseñada para que estudiantes y usuarios sin experiencia previa aprendan los fundamentos del modelado tridimensional en **Blender** mediante contenidos teóricos ilustrados, recursos interactivos y una evaluación automática.

## Objetivo
Facilitar la comprensión visual y práctica de los conceptos esenciales de Blender (interfaz, navegación 3D, ejes cartesianos X/Y/Z, primitivas geométricas, transformaciones, modos de trabajo, estructura de mallas y atajos de teclado), integrando tres etapas pedagógicas: **Aprender**, **Practicar** y **Evaluar**.

## Tecnologías utilizadas
- **HTML5:** Estructura semántica organizada en 14 secciones temáticas y formularios interactivos.
- **CSS3:** Diseño personalizado responsivo (adaptable a computadora, tableta y móvil) con variables cromáticas, soporte para modo claro/oscuro, Flexbox y CSS Grid.
- **JavaScript (Vanilla):** Lógica del simulador interactivo 3D, inspector de interfaz, filtro de atajos en tiempo real y cuestionario autocalificable.
- **Blender:** Herramienta de modelado 3D utilizada para la elaboración de las capturas propias del tutorial práctico.
- **GitHub y GitHub Pages:** Control de versiones y publicación del sitio web mediante enlace HTTPS.

## Funcionalidades implementadas
1. **Contenido teórico completo (14 secciones):** Desde la introducción a Blender hasta el tutorial paso a paso de modelado de una taza low-poly.
2. **Inspector interactivo de la interfaz:** Permite explorar cada área del espacio de trabajo de Blender y visualizar su función y atajos.
3. **Buscador dinámico de atajos:** Filtra en tiempo real los comandos y combinaciones de teclas principales.
4. **Modo Claro / Oscuro y barra de progreso:** Mejora la experiencia de lectura y adaptación visual.
5. **Laboratorio Simulador 3D (Actividad interactiva):** Permite elegir primitivas geométricas, modificar traslación en los ejes X, Y y Z, rotar, escalar, alternar vista alambre y completar 3 desafíos prácticos con retroalimentación visual.
6. **Evaluación automática de conocimientos:** Cuestionario de 10 preguntas con validación obligatoria, calificación automática sobre 10 puntos, retroalimentación detallada de errores y botón de reinicio.

## Estructura del proyecto
```text
blender-basico/
├── index.html
├── README.md
├── css/
│   └── estilos.css
├── js/
│   └── script.js
└── img/
    ├── paso1.png
    ├── paso2.png
    ├── paso3.png
    ├── paso4.png
    └── paso5.png