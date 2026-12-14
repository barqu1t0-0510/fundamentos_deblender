// =========================================================
// 1. MENÚ RESPONSIVE, BARRA DE PROGRESO Y MODO CLARO/OSCURO
// =========================================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const themeBtn = document.getElementById('themeBtn');
const readingBar = document.getElementById('readingBar');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

themeBtn.addEventListener('click', () => {
  const html = document.documentElement;
  const isLight = html.getAttribute('data-theme') === 'light';
  html.setAttribute('data-theme', isLight ? 'dark' : 'light');
  themeBtn.textContent = isLight ? '☀️' : '🌙';
});

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  readingBar.style.width = `${pct}%`;
});

// =========================================================
// 2. INSPECTOR INTERACTIVO DE LA INTERFAZ DE BLENDER
// =========================================================
const zonesData = {
  topbar: {
    title: 'A. Barra Superior (Topbar)',
    desc: 'Ubica los menús globales (File, Edit, Render, Window) y las pestañas de espacios de trabajo preconfigurados como Layout, Modeling, Sculpting, UV Editing y Shading.',
    shortcut: '💡 Atajo útil: Presiona Ctrl + Espacio sobre cualquier área para maximizarla en pantalla completa.'
  },
  viewport: {
    title: 'B. Vista 3D (3D Viewport)',
    desc: 'Es el lienzo tridimensional central donde visualizas, mueves, rotas, escalas y modelas todos los objetos, luces y cámaras de tu escena.',
    shortcut: '💡 Atajo útil: Presiona N para abrir el panel lateral de coordenadas exactas y T para la barra de herramientas.'
  },
  outliner: {
    title: 'C. Outliner (Esquema de Escena)',
    desc: 'Muestra la jerarquía completa de objetos y colecciones. Desde aquí puedes renombrar piezas (F2), ocultarlas o bloquear su selección.',
    shortcut: '💡 Atajo útil: Presiona M en la Vista 3D para organizar objetos seleccionados en una nueva colección.'
  },
  properties: {
    title: 'D. Editor de Propiedades (Properties)',
    desc: 'Contiene las pestañas de configuración técnica: motor de renderizado, dimensiones de salida, modificadores (llave inglesa), materiales y físicas.',
    shortcut: '💡 Atajo útil: El modificador Subdivision Surface permite suavizar mallas sin alterar su geometría base.'
  },
  timeline: {
    title: 'E. Línea de Tiempo (Timeline)',
    desc: 'Controla los fotogramas (frames) de la escena, permite insertar fotogramas clave (Keyframes) y reproducir animaciones.',
    shortcut: '💡 Atajo útil: Presiona la Barra Espaciadora para iniciar o detener la reproducción.'
  }
};

document.querySelectorAll('.zone-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.zone-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const info = zonesData[btn.dataset.zone];
    document.getElementById('zoneTitle').textContent = info.title;
    document.getElementById('zoneDesc').textContent = info.desc;
    document.getElementById('zoneShortcut').textContent = info.shortcut;
  });
});

// =========================================================
// 3. BUSCADOR EN TIEMPO REAL DE ATAJOS DE TECLADO
// =========================================================
const shortcutFilter = document.getElementById('shortcutFilter');
const rows = document.querySelectorAll('#shortcutsTable tbody tr');

shortcutFilter.addEventListener('input', () => {
  const q = shortcutFilter.value.toLowerCase().trim();
  rows.forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
});

// =========================================================
// 4. SIMULADOR INTERACTIVO DE TRANSFORMACIONES Y EJES 3D
// =========================================================
const rangeX = document.getElementById('rangeX');
const rangeY = document.getElementById('rangeY');
const rangeZ = document.getElementById('rangeZ');
const rangeR = document.getElementById('rangeR');
const rangeS = document.getElementById('rangeS');
const meshPreview = document.getElementById('meshPreview');
const meshTag = document.getElementById('meshTag');
const liveReadout = document.getElementById('liveReadout');
const labStatus = document.getElementById('labStatus');

let activePrim = 'cube';
let wireMode = false;

function refreshLab() {
  const x = Number(rangeX.value);
  const y = Number(rangeY.value);
  const z = Number(rangeZ.value);
  const r = Number(rangeR.value);
  const s = Number(rangeS.value);

  document.getElementById('lblX').textContent = x;
  document.getElementById('lblY').textContent = y;
  document.getElementById('lblZ').textContent = z;
  document.getElementById('lblR').textContent = `${r}°`;
  document.getElementById('lblS').textContent = `${s.toFixed(1)}x`;

  const posX = x + y * 0.35;
  const posY = -z + y * 0.35;

  meshPreview.style.transform = `translate(${posX}px, ${posY}px) rotate(${r}deg) scale(${s})`;
  liveReadout.textContent = `X: ${x} | Y: ${y} | Z: ${z} | Rot: ${r}° | Esc: ${s.toFixed(1)}x`;

  const d1 = z > 50;
  const d2 = activePrim === 'torus' && Math.abs(r) >= 45;
  const d3 = s >= 1.5 && wireMode;

  markMission('m1', d1, 'Desafío 1: Eleva la figura en el Eje Z a más de +50.');
  markMission('m2', d2, 'Desafío 2: Elige el Toroide y rótalo al menos 45°.');
  markMission('m3', d3, 'Desafío 3: Escala la figura a 1.5x o más y activa Modo Alambre.');

  const count = [d1, d2, d3].filter(Boolean).length;
  document.getElementById('missionCount').textContent = `${count} / 3 completados`;

  labStatus.textContent = count === 3
    ? '🎉 ¡Felicidades! Dominaste las transformaciones básicas en el espacio 3D.'
    : `Estado actual → Coordenadas (${x}, ${y}, ${z}) · Rotación ${r}° · Escala ${s.toFixed(1)}x`;
}

function markMission(id, done, label) {
  const li = document.getElementById(id);
  li.classList.toggle('completed', done);
  const parts = label.split(':');
  li.innerHTML = `${done ? '✅' : '⬜'} <strong>${parts[0]}:</strong>${parts[1]}`;
}

[rangeX, rangeY, rangeZ, rangeR, rangeS].forEach(input => {
  input.addEventListener('input', refreshLab);
});

document.querySelectorAll('.prim-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.prim-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activePrim = btn.dataset.prim;
    meshPreview.className = `mesh-obj prim-${activePrim}${wireMode ? ' wire' : ''}`;
    const labels = { cube: 'CUBO', cone: 'CONO', cylinder: 'CILINDRO', torus: 'TOROIDE' };
    meshTag.textContent = labels[activePrim];
    refreshLab();
  });
});

document.getElementById('wireframeBtn').addEventListener('click', () => {
  wireMode = !wireMode;
  meshPreview.classList.toggle('wire', wireMode);
  refreshLab();
});

document.getElementById('resetLabBtn').addEventListener('click', () => {
  rangeX.value = 0;
  rangeY.value = 0;
  rangeZ.value = 0;
  rangeR.value = 0;
  rangeS.value = 1.0;
  wireMode = false;
  activePrim = 'cube';
  document.querySelectorAll('.prim-btn').forEach(b => b.classList.toggle('active', b.dataset.prim === 'cube'));
  meshPreview.className = 'mesh-obj prim-cube';
  meshTag.textContent = 'CUBO';
  refreshLab();
});

// =========================================================
// 5. EVALUACIÓN DE CONOCIMIENTOS Y REGISTRO + CERTIFICADOS PDF
// =========================================================
const bankQuestions = [
  {
    q: '1. ¿Qué es Blender y qué tipo de licencia utiliza?',
    opts: [
      'Una suite gratuita y de código abierto (GNU GPL) para creación 3D.',
      'Un programa exclusivo de pago para edición de audio.',
      'Un visor web que solo abre archivos PDF.'
    ],
    ans: 0,
    fb: 'Blender es software libre (Open Source) multiplataforma para modelado, animación y renderizado 3D.'
  },
  {
    q: '2. ¿Qué área de la interfaz de Blender muestra la jerarquía de todos los objetos, cámaras y luces?',
    opts: ['Timeline', 'Outliner', 'Topbar'],
    ans: 1,
    fb: 'El Outliner organiza en forma de lista y colecciones todos los elementos de la escena.'
  },
  {
    q: '3. ¿Cómo se rota (orbita) la vista alrededor de un objeto en la Vista 3D usando el mouse?',
    opts: [
      'Con clic izquierdo sostenido',
      'Manteniendo presionada la rueda central del mouse y arrastrando',
      'Haciendo doble clic sobre el fondo'
    ],
    ans: 1,
    fb: 'Mantener presionado el botón central (rueda) del mouse permite orbitar libremente la cámara.'
  },
  {
    q: '4. En el sistema de coordenadas de Blender, ¿qué eje representa la altura vertical (color azul)?',
    opts: ['Eje X', 'Eje Y', 'Eje Z'],
    ans: 2,
    fb: 'Blender utiliza un sistema Z-Up donde X es Rojo (ancho), Y es Verde (fondo) y Z es Azul (altura).'
  },
  {
    q: '5. ¿Cuál de estas primitivas 3D es una superficie plana de 4 vértices sin grosor?',
    opts: ['Plano (Plane)', 'Toroide (Torus)', 'Esfera UV (UV Sphere)'],
    ans: 0,
    fb: 'El Plano (Plane) es una figura bidimensional sin espesor usada como suelo o base de modelado.'
  },
  {
    q: '6. ¿Qué tecla activa la herramienta de rotación en Blender?',
    opts: ['Tecla G', 'Tecla R', 'Tecla S'],
    ans: 1,
    fb: 'R activa Rotate (Rotar), G activa Grab (Mover) y S activa Scale (Escalar).'
  },
  {
    q: '7. ¿Qué tecla permite alternar entre Modo Objeto y Modo Edición?',
    opts: ['Tecla Tab', 'Tecla Shift', 'Tecla Enter'],
    ans: 0,
    fb: 'Presionar Tab cambia rápidamente entre Object Mode y Edit Mode.'
  },
  {
    q: '8. ¿Qué elementos componen una malla poligonal (Mesh) en Modo Edición?',
    opts: [
      'Capas, trazados y degradados',
      'Vértices, aristas y caras',
      'Focos, lentes y fotogramas'
    ],
    ans: 1,
    fb: 'Toda malla 3D está formada por vértices (1), aristas (2) y caras (3).'
  },
  {
    q: '9. ¿Qué combinación de teclas abre el menú para añadir nuevas primitivas 3D?',
    opts: ['Ctrl + Z', 'Shift + A', 'Alt + F4'],
    ans: 1,
    fb: 'Shift + A despliega el menú Add para insertar mallas, luces y cámaras.'
  },
  {
    q: '10. Verdadero o Falso: En Modo Edición, la tecla E permite extruir una cara o arista para generar nuevo volumen.',
    opts: ['Verdadero', 'Falso'],
    ans: 0,
    fb: 'Verdadero. Extrude (E) proyecta nueva geometría a partir de los elementos seleccionados.'
  }
];

const STORAGE_KEY = 'blender_academy_records_v1';

const defaultRecords = [
  {
    name: 'Mateo Barco (Autor)',
    course: '3ro Bachillerato · Dibujo Técnico',
    date: '13/12/2026',
    score: 10,
    summary: '10/10 respuestas correctas. Dominio completo del entorno 3D.'
  },
  {
    name: 'Camila Andrade',
    course: '3ro Bachillerato · Informática',
    date: '13/12/2026',
    score: 9,
    summary: '9/10 respuestas correctas. Excelente desempeño en ejes y transformaciones.'
  },
  {
    name: 'Sebastián Quito',
    course: '3ro Bachillerato · Ciencias',
    date: '13/12/2026',
    score: 8,
    summary: '8/10 respuestas correctas. Buen manejo de primitivas y atajos básicos.'
  }
];

function loadRecords() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [...defaultRecords];
}

function saveRecords(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

let testRecords = loadRecords();
let lastGeneratedCert = testRecords[0];

function renderRecordsTable() {
  const tbody = document.getElementById('recordsBody');
  tbody.innerHTML = '';

  testRecords.forEach((rec, index) => {
    const passed = rec.score >= 7;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${index + 1}</strong></td>
      <td><strong>${rec.name}</strong></td>
      <td>${rec.course}</td>
      <td>${rec.date}</td>
      <td><strong>${rec.score} / 10</strong></td>
      <td><span class="${passed ? 'badge-pass' : 'badge-warn'}">${passed ? 'Aprobado' : 'En Refuerzo'}</span></td>
      <td>
        <button type="button" class="btn btn-outline btn-xs" onclick="openCertificatePdf(${index})">
          📄 Ver / PDF
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  // Actualizar métricas
  const total = testRecords.length;
  const avg = total > 0 ? (testRecords.reduce((acc, r) => acc + Number(r.score), 0) / total).toFixed(1) : '0.0';
  const passCount = testRecords.filter(r => r.score >= 7).length;
  const passRate = total > 0 ? Math.round((passCount / total) * 100) : 0;

  document.getElementById('statTotal').textContent = total;
  document.getElementById('statAvg').textContent = `${avg} / 10`;
  document.getElementById('statPass').textContent = `${passRate}%`;
}

window.openCertificatePdf = function(index) {
  const rec = testRecords[index];
  if (!rec) return;
  document.body.classList.remove('printing-records');
  document.getElementById('certStudentName').textContent = rec.name;
  document.getElementById('certStudentCourse').textContent = rec.course;
  document.getElementById('certScoreValue').textContent = `${rec.score} / 10 pts`;
  document.getElementById('certStatusValue').textContent = rec.score >= 7 ? 'APROBADO' : 'REQUIERE REFUERZO';
  document.getElementById('certDateValue').textContent = rec.date;
  document.getElementById('certDetailsList').innerHTML = `<strong>Observación técnica del reporte:</strong> ${rec.summary}`;
  window.print();
};

renderRecordsTable();

// Construir preguntas del cuestionario
const questionsWrapper = document.getElementById('questionsWrapper');

function buildExam() {
  questionsWrapper.innerHTML = '';
  bankQuestions.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'q-item';
    card.id = `qbox-${idx}`;

    const choices = item.opts.map((text, i) => `
      <label class="opt-row">
        <input type="radio" name="q_${idx}" value="${i}">
        <span>${text}</span>
      </label>
    `).join('');

    card.innerHTML = `
      <div class="q-text">${item.q}</div>
      <div class="opt-list">${choices}</div>
      <div class="q-note" id="qnote-${idx}"></div>
    `;
    questionsWrapper.appendChild(card);
  });
}

buildExam();

const examForm = document.getElementById('examForm');
const examWarning = document.getElementById('examWarning');
const examResult = document.getElementById('examResult');

examForm.addEventListener('submit', (e) => {
  e.preventDefault();
  examWarning.hidden = true;

  const studentName = document.getElementById('studentName').value.trim();
  const studentCourse = document.getElementById('studentCourse').value.trim() || '3ro Bachillerato · Dibujo Técnico';

  if (!studentName) {
    examWarning.textContent = '⚠️ Por favor ingresa tu nombre completo antes de finalizar para generar tu registro y certificado PDF.';
    examWarning.hidden = false;
    document.getElementById('studentName').focus();
    return;
  }

  const missing = [];
  bankQuestions.forEach((_, idx) => {
    if (!document.querySelector(`input[name="q_${idx}"]:checked`)) {
      missing.push(idx + 1);
    }
  });

  if (missing.length > 0) {
    examWarning.textContent = `⚠️ Debes responder todas las preguntas antes de calificar. Te faltan: ${missing.join(', ')}.`;
    examWarning.hidden = false;
    return;
  }

  let total = 0;
  const wrongList = [];

  bankQuestions.forEach((item, idx) => {
    const val = Number(document.querySelector(`input[name="q_${idx}"]:checked`).value);
    const box = document.getElementById(`qbox-${idx}`);
    const note = document.getElementById(`qnote-${idx}`);

    if (val === item.ans) {
      total++;
      box.classList.remove('bad');
      box.classList.add('ok');
      note.style.color = '#16a34a';
      note.textContent = `✅ Correcto. ${item.fb}`;
    } else {
      box.classList.remove('ok');
      box.classList.add('bad');
      note.style.color = '#dc2626';
      note.textContent = `❌ Incorrecto. Respuesta correcta: "${item.opts[item.ans]}". ${item.fb}`;
      wrongList.push(`Pregunta ${idx + 1}`);
    }
  });

  document.getElementById('gradeValue').textContent = total;
  const title = document.getElementById('gradeTitle');
  const sub = document.getElementById('gradeSubtitle');

  if (total >= 9) {
    title.textContent = `¡Excelente trabajo, ${studentName}! Dominas los fundamentos de Blender.`;
    sub.textContent = 'Tu calificación ha sido guardada en el registro y ya puedes descargar tu certificado PDF.';
  } else if (total >= 7) {
    title.textContent = `¡Muy bien, ${studentName}! Has aprobado la evaluación.`;
    sub.textContent = 'Tu resultado quedó registrado en la tabla inferior con opción a reporte PDF.';
  } else {
    title.textContent = `${studentName}, debes reforzar algunos conceptos.`;
    sub.textContent = 'Revisa las preguntas marcadas en rojo y vuelve a intentarlo.';
  }

  const summaryText = wrongList.length
    ? `${total}/10 aciertos. Temas a reforzar: ${wrongList.join(', ')}.`
    : '10/10 aciertos. Comprensión sobresaliente de todos los módulos.';

  document.getElementById('gradeErrors').innerHTML = wrongList.length
    ? `<p style="margin-top:8px;"><strong>Preguntas a repasar:</strong> ${wrongList.join(', ')}</p>`
    : `<p style="margin-top:8px; color:#16a34a;"><strong>¡Puntaje perfecto!</strong> 10 de 10 respuestas correctas.</p>`;

  const today = new Date().toLocaleDateString('es-EC');
  const newRecord = {
    name: studentName,
    course: studentCourse,
    date: today,
    score: total,
    summary: summaryText
  };

  testRecords.unshift(newRecord);
  saveRecords(testRecords);
  renderRecordsTable();
  lastGeneratedCert = newRecord;

  examResult.hidden = false;
  examResult.scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('printCertBtn').addEventListener('click', () => {
  openCertificatePdf(0);
});

document.getElementById('resetExamBtn').addEventListener('click', () => {
  buildExam();
  examWarning.hidden = true;
  examResult.hidden = true;
});

// Registro manual de pruebas de usuarios
document.getElementById('manualRecordForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('manualName').value.trim();
  const role = document.getElementById('manualRole').value.trim() || '3ro Bachillerato';
  const score = Math.min(10, Math.max(0, Number(document.getElementById('manualScore').value)));
  if (!name) return;

  testRecords.unshift({
    name,
    course: role,
    date: new Date().toLocaleDateString('es-EC'),
    score,
    summary: `${score}/10 puntos registrados durante la validación de usuario.`
  });
  saveRecords(testRecords);
  renderRecordsTable();
  e.target.reset();
});

document.getElementById('clearRecordsBtn').addEventListener('click', () => {
  testRecords = [...defaultRecords];
  saveRecords(testRecords);
  renderRecordsTable();
});

document.getElementById('exportLogPdfBtn').addEventListener('click', () => {
  document.body.classList.add('printing-records');
  window.print();
  document.body.classList.remove('printing-records');
});

// Modal para ampliar capturas de certificados
const imgModal = document.getElementById('imgModal');
const modalImg = document.getElementById('modalImg');
const modalCaption = document.getElementById('modalCaption');

document.querySelectorAll('.cert-img-frame').forEach(frame => {
  frame.addEventListener('click', () => {
    const imgEl = frame.querySelector('img');
    if (imgEl && imgEl.style.display !== 'none') {
      modalImg.src = frame.dataset.img;
      modalCaption.textContent = frame.dataset.caption;
      imgModal.hidden = false;
    }
  });
});

document.getElementById('closeModalBtn').addEventListener('click', () => {
  imgModal.hidden = true;
});

imgModal.addEventListener('click', (e) => {
  if (e.target === imgModal) imgModal.hidden = true;
});