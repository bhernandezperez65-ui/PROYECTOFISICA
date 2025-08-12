// Variable para guardar el gráfico si ya existe
let chart = null;

// Esta función realiza todos los cálculos con los vectores A y B
function calcular() {
  // Obtener valores de los inputs
  const ax = parseFloat(document.getElementById("a_x").value);
  const ay = parseFloat(document.getElementById("a_y").value);
  const bx = parseFloat(document.getElementById("b_x").value);
  const by = parseFloat(document.getElementById("b_y").value);

  // Operaciones básicas entre vectores
  const suma = [ax + bx, ay + by];
  const resta = [ax - bx, ay - by];
  const productoEscalar = ax * bx + ay * by;

  // Mostrar los resultados de forma horizontal (más ordenado visualmente)
  document.getElementById("resultados").innerHTML = `
    <div class="resultado-item">
      <span class="resultado-label">Suma</span>
      <span class="resultado-valor">(${suma[0]}, ${suma[1]})</span>
    </div>
    <div class="resultado-item">
      <span class="resultado-label">Resta</span>
      <span class="resultado-valor">(${resta[0]}, ${resta[1]})</span>
    </div>
    <div class="resultado-item">
      <span class="resultado-label">Producto Escalar</span>
      <span class="resultado-valor">${productoEscalar}</span>
    </div>
  `;

  // Mostrar resultados con explicación paso a paso
  document.getElementById("resultados-grafica").innerHTML = `
    <p><strong>🟦 Vector A:</strong> (${ax}, ${ay})</p>
    <p><strong>🟥 Vector B:</strong> (${bx}, ${by})</p>
    <p><strong>➕ Suma:</strong> (${suma[0]}, ${suma[1]})</p>
    <div class="explicacion">Suma componente a componente: (${ax} + ${bx}, ${ay} + ${by}) = (${suma[0]}, ${suma[1]})</div>
    <p><strong>➖ Resta:</strong> (${resta[0]}, ${resta[1]})</p>
    <div class="explicacion">Resta componente a componente: (${ax} - ${bx}, ${ay} - ${by}) = (${resta[0]}, ${resta[1]})</div>
    <p><strong>✴️ Producto escalar:</strong> ${productoEscalar}</p>
    <div class="explicacion">Producto escalar: ${ax} × ${bx} + ${ay} × ${by} = ${ax * bx} + ${ay * by} = ${productoEscalar}</div>
  `;

  // Preparar el gráfico
  const ctx = document.getElementById("vectorChart").getContext("2d");
  if (chart) chart.destroy(); // Si ya existe un gráfico, lo borro para dibujar uno nuevo

  // Encuentro el valor máximo para ajustar los ejes
  const valores = [ax, ay, bx, by, suma[0], suma[1], resta[0], resta[1]];
  const maxValor = Math.max(...valores.map(Math.abs)) + 1;

  // Crear el nuevo gráfico con los vectores
  chart = new Chart(ctx, {
    type: 'scatter',
    data: {
      datasets: [
        {
          label: 'Vector A',
          data: [{ x: 0, y: 0 }, { x: ax, y: ay }],
          showLine: true,
          borderColor: '#e53935',
          backgroundColor: '#e53935',
          tension: 0.3
        },
        {
          label: 'Vector B',
          data: [{ x: 0, y: 0 }, { x: bx, y: by }],
          showLine: true,
          borderColor: '#1e88e5',
          backgroundColor: '#1e88e5',
          tension: 0.3
        },
        {
          label: 'Suma A + B',
          data: [{ x: 0, y: 0 }, { x: suma[0], y: suma[1] }],
          showLine: true,
          borderColor: '#43a047',
          backgroundColor: '#43a047',
          borderDash: [5, 5],
          tension: 0.3
        }
      ]
    },
    options: {
      animation: {
        duration: 1000,
        easing: 'easeOutQuart'
      },
      scales: {
        x: {
          type: 'linear',
          position: 'bottom',
          min: -maxValor,
          max: maxValor,
          ticks: {
            stepSize: 1,
            color: '#555',
            font: { size: 12 }
          },
          grid: {
            color: (context) => context.tick.value === 0 ? '#000' : '#ddd',
            lineWidth: (context) => context.tick.value === 0 ? 2 : 1
          },
          title: {
            display: true,
            text: 'Eje X',
            color: '#333',
            font: { size: 14, weight: 'bold' }
          }
        },
        y: {
          min: -maxValor,
          max: maxValor,
          ticks: {
            stepSize: 1,
            color: '#555',
            font: { size: 12 }
          },
          grid: {
            color: (context) => context.tick.value === 0 ? '#000' : '#ddd',
            lineWidth: (context) => context.tick.value === 0 ? 2 : 1
          },
          title: {
            display: true,
            text: 'Eje Y',
            color: '#333',
            font: { size: 14, weight: 'bold' }
          }
        }
      },
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: {
            color: '#333',
            font: { size: 13 }
          }
        }
      }
    }
  });
}

// -----------------------------
// Funciones para el teclado
// -----------------------------

let campoActivo = null; // Guarda cuál campo está seleccionado

// Agrega un número al input activo
function insertarNumero(numero) {
  if (!campoActivo) {
    campoActivo = document.getElementById("a_x"); // Si no hay campo activo, se elige el primero
    campoActivo.focus();
  }

  if (campoActivo) {
    const valorActual = campoActivo.value;
    // Evitar doble punto decimal
    if (numero === '.' && valorActual.includes('.')) return;
    campoActivo.value = valorActual + numero;
  }
}

// Limpia todos los campos e información mostrada
function limpiarPantalla() {
  document.getElementById("a_x").value = "";
  document.getElementById("a_y").value = "";
  document.getElementById("b_x").value = "";
  document.getElementById("b_y").value = "";
  const resultados = document.getElementById("resultados");
  if (resultados) resultados.innerHTML = "";
  const explicacion = document.getElementById("resultados-grafica");
  if (explicacion) explicacion.innerHTML = "";
  if (chart) {
    chart.destroy();
    chart = null;
  }
  const canvas = document.getElementById("vectorChart");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  campoActivo = null;
}

// Cambia el signo del número en el campo activo
function cambiarSigno() {
  if (campoActivo && campoActivo.value !== "") {
    const valor = parseFloat(campoActivo.value);
    campoActivo.value = -valor;
  }
}

// Elimina el último carácter del campo activo (como retroceso)
function limpiarCampo() {
  if (campoActivo) {
    campoActivo.value = campoActivo.value.slice(0, -1);
  }
}

// Cambia al siguiente campo en orden
function navegarCampo() {
  const campos = [
    document.getElementById("a_x"),
    document.getElementById("a_y"),
    document.getElementById("b_x"),
    document.getElementById("b_y")
  ];

  if (!campoActivo) {
    campoActivo = campos[0];
  } else {
    const indiceActual = campos.indexOf(campoActivo);
    const siguienteIndice = (indiceActual + 1) % campos.length;
    campoActivo = campos[siguienteIndice];
  }

  campoActivo.focus();
  campoActivo.select();
}

// Cambia al campo anterior (navegación hacia la izquierda)
function navegarCampoIzquierda() {
  const campos = [
    document.getElementById("a_x"),
    document.getElementById("a_y"),
    document.getElementById("b_x"),
    document.getElementById("b_y")
  ];

  if (!campoActivo) {
    campoActivo = campos[0];
  } else {
    const indiceActual = campos.indexOf(campoActivo);
    const anteriorIndice = indiceActual === 0 ? campos.length - 1 : indiceActual - 1;
    campoActivo = campos[anteriorIndice];
  }

  campoActivo.focus();
  campoActivo.select();
}

// -----------------------------
// Detectar campo activo y navegación con teclado
// -----------------------------
document.addEventListener('DOMContentLoaded', function() {
  const campos = [
    document.getElementById("a_x"),
    document.getElementById("a_y"),
    document.getElementById("b_x"),
    document.getElementById("b_y")
  ];

  // Cada vez que se hace clic o se enfoca un campo, se guarda como activo
  campos.forEach(campo => {
    campo.addEventListener('focus', function() {
      campoActivo = this;
    });

    campo.addEventListener('click', function() {
      campoActivo = this;
    });
  });

  // Permite moverse con Tab o Enter entre campos
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab' || e.key === 'Enter') {
      e.preventDefault();
      navegarCampo();
    }
  });
});
