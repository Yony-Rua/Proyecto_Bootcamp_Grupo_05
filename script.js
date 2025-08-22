                                       //CONTRASEÑA
// Variables globales para almacenar temporalmente los datos del usuario
      let usuarioGuardado = ""; 
      let contraseñaGuardada = "";

      // Función para mostrar mensajes dinámicos al usuario
      function mostrarMensaje(texto, tipo = "info") {
        const messageDiv = document.getElementById("message"); 
        let color = "text-primary"; 

        if (tipo === "error") color = "text-danger"; 
        if (tipo === "success") color = "text-success"; 

        // Inserta el mensaje en el div con el color correspondiente
        messageDiv.innerHTML = `<p class="${color}">${texto}</p>`;
      }

      // Función para crear un nuevo usuario
      function crearUsuario() {
        const usuario = document.getElementById("username").value.trim();      
        const contraseña = document.getElementById("password").value.trim();  

        if (!usuario || !contraseña) {                                       
          mostrarMensaje("Faltan datos", "error");         
          return;                                      
        }

        usuarioGuardado = usuario;               // Guarda el usuario ingresado en la variable
        contraseñaGuardada = contraseña;         // Guarda la contraseña en la variable

        mostrarMensaje("Usuario creado correctamente", "success");   

        // Limpiar los campos del formulario
      document.getElementById("userForm").reset();

      // Borrar el mensaje después de 2 segundos
      setTimeout(() => {
        document.getElementById("message").innerHTML = "";
      }, 2000);  
      
      }

        // Función para ingresar con un usuario ya creado
      function ingresar() {
      const usuario = document.getElementById("username").value.trim();    
      const contraseña = document.getElementById("password").value.trim();   

      // Verifica si faltan datos
      if (!usuario || !contraseña) {
        mostrarMensaje("Faltan datos", "error");
        return;
      }

      // Verifica si usuario y contraseña son exactamente correctos
      if (usuario === usuarioGuardado && contraseña === contraseñaGuardada) {
        mostrarMensaje(`Bienvenido ${usuarioGuardado}`, "success");

        // Espera 4 segundos antes de redirigir
        setTimeout(() => {
          window.location.href = "02_pagina_inicio.html";
        }, 4000);
        
      } else if (
        usuarioGuardado.includes(usuario) || contraseñaGuardada.includes(contraseña)
      ) {
        // Si existe coincidencia parcial en usuario o contraseña
        mostrarMensaje("Datos de usuario o contraseña incorrectos", "error");
      } else {
        // No hay coincidencia alguna
        mostrarMensaje("Usuario No Existe", "error");
      }
    }


      // Función para la acción del botón "Salir"
      function salir() {
        mostrarMensaje("Sesión finalizada", "info");     
      }





                               // ---- Lógica del Carrusel (para pagina_inicio.html) ----
// Esto se ejecuta cuando la página se carga.
document.addEventListener('DOMContentLoaded', function() {
    // Intentamos encontrar los elementos del carrusel en la página.
    let contenedorImagenesCarrusel = document.getElementById('carousel-images-container');
    let botonAnteriorCarrusel = document.getElementById('carousel-prev');
    let botonSiguienteCarrusel = document.getElementById('carousel-next');
    let puntosCarrusel = document.getElementById('carousel-dots');

    // Solo si encontramos todos los elementos del carrusel, activamos su funcionalidad.
    if (contenedorImagenesCarrusel && botonAnteriorCarrusel && botonSiguienteCarrusel && puntosCarrusel) {
        let indiceActualCarrusel = 0; // Guardamos qué imagen se está mostrando.
        let totalImagenesCarrusel = contenedorImagenesCarrusel.children.length; // Contamos cuántas imágenes hay.

        // Esta función actualiza la imagen visible en el carrusel y los puntos indicadores.
        function actualizarCarrusel() {
            // Movemos el contenedor de imágenes para mostrar la imagen correcta.
            contenedorImagenesCarrusel.style.transform = 'translateX(-' + indiceActualCarrusel * 100 + '%)';
            
            // Actualizamos el color de los puntos para indicar la imagen actual.
            let todosLosPuntos = puntosCarrusel.children;
            for (let i = 0; i < todosLosPuntos.length; i++) {
                todosLosPuntos[i].classList.remove('bg-indigo-500', 'opacity-100'); // Quitamos el estilo de "activo".
                todosLosPuntos[i].classList.add('bg-white', 'opacity-50'); // Ponemos el estilo de "inactivo".
            }
            // Marcamos el punto de la imagen actual como "activo".
            todosLosPuntos[indiceActualCarrusel].classList.add('bg-indigo-500', 'opacity-100');
            todosLosPuntos[indiceActualCarrusel].classList.remove('bg-white', 'opacity-50');
        }

        // Cuando hacemos clic en el botón "Siguiente".
        botonSiguienteCarrusel.addEventListener('click', function() {
            indiceActualCarrusel = (indiceActualCarrusel + 1) % totalImagenesCarrusel; // Avanzamos al siguiente índice (vuelve al principio si llega al final).
            actualizarCarrusel(); 
        });

        // Cuando hacemos clic en el botón "Anterior".
        botonAnteriorCarrusel.addEventListener('click', function() {
            indiceActualCarrusel = (indiceActualCarrusel - 1 + totalImagenesCarrusel) % totalImagenesCarrusel; // Retrocedemos al índice anterior (vuelve al final si llega al principio).
            actualizarCarrusel(); 
        });

        // Cuando hacemos clic en uno de los puntos indicadores.
        puntosCarrusel.addEventListener('click', function(evento) {
            if (evento.target.tagName === 'BUTTON') {
                let indice = Array.from(puntosCarrusel.children).indexOf(evento.target);
                indiceActualCarrusel = indice;
                actualizarCarrusel();
            }
        });

        actualizarCarrusel(); // Llamamos a la función una vez al principio para mostrar la primera imagen.
    }
});




                                           // ---- Lógica del Formulario de Encuesta (para encuesta.html) ----
document.addEventListener('DOMContentLoaded', function() {
    // Buscamos los elementos clave de nuestro formulario de encuesta.
    let miFormularioDeEncuesta = document.getElementById('formEncuesta');
    let mensajeRetroalimentacionEncuesta = document.getElementById('survey-feedback');
    let listaDeElectrodomesticos = document.getElementById('electrodomesticos-list');
    let botonAgregarElectrodomestico = document.getElementById('add-electrodomestico');
    let mostrarGastoKwhDia = document.getElementById('total-gasto-kwh-dia');
    let mostrarGastoCopMensual = document.getElementById('total-gasto-cop-mensual');
    let campoCostoKwh = document.getElementById('costoKwh');

    // Solo si todos los elementos importantes existen, activamos la lógica de la encuesta.
    if (miFormularioDeEncuesta && mensajeRetroalimentacionEncuesta && listaDeElectrodomesticos && botonAgregarElectrodomestico && mostrarGastoKwhDia && mostrarGastoCopMensual && campoCostoKwh) {
        let contadorElectrodomesticos = 0; // Usamos un contador para dar nombres únicos a los campos dinámicos.

        // Esta función añade un nuevo grupo de campos para un electrodoméstico.
        function agregarCampoElectrodomestico() {
            let nuevoDivElectrodomestico = document.createElement('div'); // Creamos un nuevo div.
            nuevoDivElectrodomestico.classList.add('electrodomestico-item'); // Le añadimos una clase para estilos.
            
            // Aquí definimos el HTML para los campos de Nombre, Potencia y Horas de Uso.
            nuevoDivElectrodomestico.innerHTML = `
                <div class="input-group">
                    <label for="el_nombre_${contadorElectrodomesticos}">Nombre:</label>
                    <input type="text" id="el_nombre_${contadorElectrodomesticos}" name="electrodomestico_nombre_${contadorElectrodomesticos}" placeholder="Ej. Nevera" required>
                </div>
                <div class="input-group">
                    <label for="el_potencia_${contadorElectrodomesticos}">Potencia (Watts):</label>
                    <input type="number" id="el_potencia_${contadorElectrodomesticos}" name="electrodomestico_potencia_${contadorElectrodomesticos}" placeholder="Watts (W)" min="0" step="0.1" required>
                </div>
                <div class="input-group">
                    <label for="el_horas_uso_${contadorElectrodomesticos}">Horas de Uso:</label>
                    <input type="number" id="el_horas_uso_${contadorElectrodomesticos}" name="electrodomestico_horas_uso_${contadorElectrodomesticos}" placeholder="Horas/día" min="0" step="0.1" required>
                </div>
                <button type="button" class="remove-btn">
                    <!-- Ícono de papelera para eliminar el electrodoméstico. -->
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm6 0a1 1 0 11-2 0v6a1 1 0 112 0V8z" clip-rule="evenodd" />
                    </svg>
                </button>
            `;
            listaDeElectrodomesticos.appendChild(nuevoDivElectrodomestico); // Añadimos el nuevo div a la lista.

            // Añadimos un "escuchador de eventos" al botón de eliminar.
            nuevoDivElectrodomestico.querySelector('.remove-btn').addEventListener('click', function() {
                nuevoDivElectrodomestico.remove(); // Eliminamos el div del electrodoméstico.
                calcularGastoTotal(); // Volvemos a calcular el gasto total.
            });

            // Añadimos "escuchadores de eventos" a los campos de número para que el cálculo se actualice al escribir.
            nuevoDivElectrodomestico.querySelectorAll('input[type="number"]').forEach(function(campoInput) {
                campoInput.addEventListener('input', calcularGastoTotal);
            });

            contadorElectrodomesticos++; // Aumentamos el contador para el siguiente electrodoméstico.
        }

        // Esta función calcula el gasto energético total del hogar.
        function calcularGastoTotal() {
            let totalKwhDiaCalculado = 0; // Variable para sumar el consumo diario en kWh.
            // Recorremos cada electrodoméstico añadido.
            listaDeElectrodomesticos.querySelectorAll('.electrodomestico-item').forEach(function(itemElectrodomestico) {
                let campoPotencia = itemElectrodomestico.querySelector('input[name^="electrodomestico_potencia_"]');
                let campoHoras = itemElectrodomestico.querySelector('input[name^="electrodomestico_horas_uso_"]');
                
                let potenciaEnWatts = parseFloat(campoPotencia.value) || 0; // Obtenemos la potencia (convertimos a número).
                let horasDeUso = parseFloat(campoHoras.value) || 0; // Obtenemos las horas de uso (convertimos a número).
                
                // Calculamos el consumo diario en kWh para este electrodoméstico y lo sumamos al total.
                // (Potencia en Watts * Horas de Uso) / 1000 = kWh/día
                totalKwhDiaCalculado += (potenciaEnWatts * horasDeUso) / 1000;
            });

            let costoPorKwh = parseFloat(campoCostoKwh.value) || 0; // Obtenemos el costo del kWh.
            let totalKwhMensual = totalKwhDiaCalculado * 30; // Calculamos el consumo mensual (asumiendo 30 días).
            let gastoTotalCopMensual = totalKwhMensual * costoPorKwh; // Calculamos el gasto total en COP mensual.

            // Mostramos los resultados en la página.
            mostrarGastoKwhDia.textContent = totalKwhDiaCalculado.toFixed(2) + ' kWh/día';
            mostrarGastoCopMensual.textContent = gastoTotalCopMensual.toLocaleString('es-CO', { style: 'currency', currency: 'COP' }) + '/mes';
            
            // Devolvemos los valores calculados para que puedan ser usados al guardar la encuesta.
            return { 
                totalKwhDia: totalKwhDiaCalculado, 
                totalKwhMensual: totalKwhMensual, 
                totalCopMensual: gastoTotalCopMensual 
            };
        }

        // botón "Agregar Electrodoméstico".
        botonAgregarElectrodomestico.addEventListener('click', agregarCampoElectrodomestico);

        // Cuando se cambia el valor del costo del kWh, volvemos a calcular el gasto.
        campoCostoKwh.addEventListener('input', calcularGastoTotal);

        // Añadimos un campo de electrodoméstico por defecto al cargar la página.
        agregarCampoElectrodomestico();
        calcularGastoTotal(); // Calculamos el gasto inicial al cargar.

        // Cuando se envía el formulario de la encuesta.
        miFormularioDeEncuesta.addEventListener('submit', function(evento) {
            evento.preventDefault(); // Evitamos que la página se recargue por defecto.

            let datosDelFormulario = new FormData(miFormularioDeEncuesta); // Obtenemos todos los datos del formulario.
            let objetoDatosEncuesta = {}; 
            
            // Guardamos los datos generales del formulario.
            objetoDatosEncuesta.nombre = datosDelFormulario.get('nombre');
            objetoDatosEncuesta.direccion = datosDelFormulario.get('direccion');
            objetoDatosEncuesta.estrato = datosDelFormulario.get('estrato');
            objetoDatosEncuesta.personas = datosDelFormulario.get('personas');
            objetoDatosEncuesta.costoKwh = parseFloat(datosDelFormulario.get('costoKwh')) || 0; // Guardamos el costo del kWh.

            objetoDatosEncuesta.electrodomesticos = []; //  array para los electrodomésticos.
            // Recorre cada electrodoméstico para guardar sus datos.
            listaDeElectrodomesticos.querySelectorAll('.electrodomestico-item').forEach(function(itemElectrodomestico, indice) {
                let nombreElectro = itemElectrodomestico.querySelector('input[name="electrodomestico_nombre_' + indice + '"]')?.value || '';
                let potenciaElectro = parseFloat(itemElectrodomestico.querySelector('input[name="electrodomestico_potencia_' + indice + '"]')?.value) || 0;
                let horasElectro = parseFloat(itemElectrodomestico.querySelector('input[name="electrodomestico_horas_uso_' + indice + '"]')?.value) || 0;
                
                objetoDatosEncuesta.electrodomesticos.push({
                    nombre: nombreElectro,
                    potenciaWatts: potenciaElectro,
                    horasUso: horasElectro
                });
            });

            // Volvemos a calcular los gastos totales justo antes de guardar.
            let resultadosCalculados = calcularGastoTotal();
            objetoDatosEncuesta.totalGastoKwhDia = resultadosCalculados.totalKwhDia;
            objetoDatosEncuesta.totalGastoKwhMensual = resultadosCalculados.totalKwhMensual;
            objetoDatosEncuesta.totalGastoCopMensual = resultadosCalculados.totalCopMensual;

            // Obtenemos las encuestas que ya están guardadas en el almacenamiento local (localStorage).
            // Si no hay ninguna, creamos un array vacío.
            let todasLasEncuestas = JSON.parse(localStorage.getItem('surveys')) || [];
            todasLasEncuestas.push(objetoDatosEncuesta); // Añadimos nuestra nueva encuesta al array.
            localStorage.setItem('surveys', JSON.stringify(todasLasEncuestas)); // Guardamos el array actualizado en localStorage.
            console.log("Encuesta guardada en localStorage:", objetoDatosEncuesta);

            // Mostramos un mensaje de éxito en el formulario.
            mensajeRetroalimentacionEncuesta.textContent = "¡Encuesta enviada con éxito! Gracias por tu participación.";
            mensajeRetroalimentacionEncuesta.classList.remove('bg-red-100', 'text-red-700'); 
            mensajeRetroalimentacionEncuesta.classList.add('bg-green-100', 'text-green-700'); 
            mensajeRetroalimentacionEncuesta.style.display = 'block'; 

            // Limpiamos el formulario para una nueva entrada.
            miFormularioDeEncuesta.reset(); 
            listaDeElectrodomesticos.innerHTML = ''; // Borramos los electrodomésticos de la lista.
            contadorElectrodomesticos = 0; // Reiniciamos el contador de electrodomésticos.
            agregarCampoElectrodomestico(); // Añadimos un nuevo campo vacío para empezar de nuevo.
            calcularGastoTotal(); // Reiniciamos los cálculos mostrados a cero.
        });
    }
});

                  // ---- Lógica para mostrar resultados de encuestas y borrar datos ----
document.addEventListener('DOMContentLoaded', function() {
    // Buscamos los elementos donde mostraremos los resultados y el botón de borrar.
    let contenedorResultadosEncuestas = document.getElementById('survey-results-container');
    let mensajeSinResultados = document.getElementById('no-results-message');
    let botonBorrarDatos = document.getElementById('clear-results-btn'); 

    // Función principal que carga y muestra los resultados.
    function cargarResultadosEncuestas() {
        let encuestasGuardadas = JSON.parse(localStorage.getItem('surveys')) || [];
        console.log("Encuestas cargadas de localStorage:", encuestasGuardadas);

        if (encuestasGuardadas.length === 0) {
            mensajeSinResultados.style.display = 'block';
            contenedorResultadosEncuestas.innerHTML = '';
        } else {
            mensajeSinResultados.style.display = 'none';
            contenedorResultadosEncuestas.innerHTML = '';

            let tablaDeResultados = document.createElement('table');
            tablaDeResultados.classList.add('table-auto', 'w-full', 'rounded-lg', 'overflow-hidden', 'shadow-md');
            
            let encabezadoTabla = document.createElement('thead');
            encabezadoTabla.innerHTML = `
                <tr class="bg-indigo-600 text-white">
                    <th class="p-4 text-left">Nombre</th>
                    <th class="p-4 text-left">Dirección</th>
                    <th class="p-4 text-left">Estrato</th>
                    <th class="p-4 text-left">Personas</th>
                    <th class="p-4 text-left">Electrodomésticos (Potencia W, Horas/día)</th>
                    <th class="p-4 text-left">Costo kWh (COP)</th>
                    <th class="p-4 text-left">Gasto Total Mensual (kWh)</th>
                    <th class="p-4 text-left">Gasto Total Mensual (COP)</th>
                </tr>
            `;
            tablaDeResultados.appendChild(encabezadoTabla);

            let cuerpoTabla = document.createElement('tbody');
            encuestasGuardadas.forEach(function(encuestaIndividual) {
                let filaTabla = document.createElement('tr');
                filaTabla.classList.add('border-b', 'border-gray-200', 'hover:bg-gray-100');
                
                let htmlElectrodomesticos = encuestaIndividual.electrodomesticos ? encuestaIndividual.electrodomesticos.map(function(electro) {
                    return `<li>${electro.nombre} (${electro.potenciaWatts} W, ${electro.horasUso}h/día)</li>`;
                }).join('') : 'N/A';

                filaTabla.innerHTML = `
                    <td class="p-4">${encuestaIndividual.nombre || ''}</td>
                    <td class="p-4">${encuestaIndividual.direccion || ''}</td>
                    <td class="p-4">${encuestaIndividual.estrato || ''}</td>
                    <td class="p-4">${encuestaIndividual.personas || ''}</td>
                    <td class="p-4"><ul class="list-disc list-inside">${htmlElectrodomesticos}</ul></td>
                    <td class="p-4 text-right">${(encuestaIndividual.costoKwh || 0).toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    <td class="p-4 text-right">${(encuestaIndividual.totalGastoKwhMensual || 0).toFixed(2)}</td>
                    <td class="p-4 text-right">${(encuestaIndividual.totalGastoCopMensual || 0).toLocaleString('es-CO', { style: 'currency', currency: 'COP' })}</td>
                `;
                cuerpoTabla.appendChild(filaTabla);
            });
            tablaDeResultados.appendChild(cuerpoTabla);
            contenedorResultadosEncuestas.appendChild(tablaDeResultados);
        }
    }

    // Solo si encontramos los elementos necesarios para los resultados y el botón, los activamos.
    if (contenedorResultadosEncuestas && mensajeSinResultados && botonBorrarDatos) {
        cargarResultadosEncuestas();

        // Agregamos el evento de clic al botón de borrar.
        botonBorrarDatos.addEventListener('click', function() {
            // Eliminamos la clave 'surveys' del localStorage.
            localStorage.removeItem('surveys');
            alert('¡Se han borrado todos los datos de las encuestas!');
            // Volvemos a cargar los resultados para que se actualice la vista.
            cargarResultadosEncuestas();
        });
    }

   
    //  agrupa los estratos por pares para los gráficos.
    function getEstratoGroup(estrato) {
        if (estrato === '1' || estrato === '2') {
            return 'Estratos 1 y 2';
        }
        if (estrato === '3' || estrato === '4') {
            return 'Estratos 3 y 4';
        }
        if (estrato === '5' || estrato === '6') {
            return 'Estratos 5 y 6';
        }
        return 'Otros';
    }

                                            // --- LÓGICA PARA LOS GRÁFICOS ---
    function loadAndRenderCharts() {
        const surveysData = JSON.parse(localStorage.getItem('surveys'));
        if (!surveysData || surveysData.length === 0) {
            console.log("No hay datos de encuestas para generar los gráficos.");
            return;
        }

        // 1. Procesamiento de datos para el Gráfico de Barras
        const estratoCounts = {
            'Estratos 1 y 2': 0,
            'Estratos 3 y 4': 0,
            'Estratos 5 y 6': 0
        };
        
        surveysData.forEach(survey => {
            const estratoGroup = getEstratoGroup(survey.estrato);
            if (estratoCounts.hasOwnProperty(estratoGroup)) {
                estratoCounts[estratoGroup]++;
            }
        });

        const labelsBarChart = Object.keys(estratoCounts);
        const dataBarChart = Object.values(estratoCounts);

        const ctxBar = document.getElementById('barChart').getContext('2d');
        new Chart(ctxBar, {
            type: 'bar',
            data: {
                labels: labelsBarChart,
                datasets: [{
                    label: 'Número de Encuestas por Grupo de Estrato',
                    data: dataBarChart,
                    backgroundColor: 'rgba(59, 130, 246, 0.7)',
                    borderColor: 'rgba(59, 130, 246, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Número de Encuestas por Grupo de Estrato'
                    },
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Número de Encuestas'
                        },
                        ticks: {
                            precision: 0
                        }
                    }
                }
            }
        });

        // 2. Procesamiento de datos para el Gráfico Circular
        const estratoConsumptionSum = {
            'Estratos 1 y 2': 0,
            'Estratos 3 y 4': 0,
            'Estratos 5 y 6': 0
        };
        const estratoSurveyCount = {
            'Estratos 1 y 2': 0,
            'Estratos 3 y 4': 0,
            'Estratos 5 y 6': 0
        };

        surveysData.forEach(survey => {
            const estratoGroup = getEstratoGroup(survey.estrato);
            const totalConsumption = parseFloat(survey.totalGastoKwhMensual);

            if (estratoConsumptionSum.hasOwnProperty(estratoGroup)) {
                estratoConsumptionSum[estratoGroup] += totalConsumption;
                estratoSurveyCount[estratoGroup]++;
            }
        });

        const labelsPieChart = Object.keys(estratoConsumptionSum);
        const dataPieChart = labelsPieChart.map(estrato => 
            estratoSurveyCount[estrato] > 0 ? estratoConsumptionSum[estrato] / estratoSurveyCount[estrato] : 0
        );
        
        const ctxPie = document.getElementById('pieChart').getContext('2d');
        new Chart(ctxPie, {
            type: 'pie',
            data: {
                labels: labelsPieChart,
                datasets: [{
                    label: 'Consumo Promedio (kWh/mes)',
                    data: dataPieChart,
                    backgroundColor: [
                        'rgba(59, 130, 246, 0.7)',
                        'rgba(34, 197, 94, 0.7)',
                        'rgba(239, 68, 68, 0.7)'
                    ],
                    borderColor: [
                        'rgba(59, 130, 246, 1)',
                        'rgba(34, 197, 94, 1)',
                        'rgba(239, 68, 68, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Consumo Promedio de Energía por Grupo de Estrato (kWh/mes)'
                    }
                }
            }
        });
    }

                                  // --- LÓGICA PARA LA TABLA DE ESTADÍSTICAS ---
    function displayPythonAnalysis() {
        const surveysData = JSON.parse(localStorage.getItem('surveys'));
        const container = document.getElementById('estadisticas-container');
        if (!container) return;
        container.innerHTML = '';

        if (!surveysData || surveysData.length === 0) {
            container.innerHTML = '<p class="text-gray-500">No hay datos de encuestas para realizar el análisis estadístico.</p>';
            return;
        }

        const estadisticas = {};
        surveysData.forEach(survey => {
            const estrato = survey.estrato;
            if (!estadisticas[estrato]) {
                estadisticas[estrato] = {
                    totalGastoCop: 0,
                    count: 0
                };
            }
            // Usamos totalGastoCopMensual para la suma
            estadisticas[estrato].totalGastoCop += parseFloat(survey.totalGastoCopMensual);
            estadisticas[estrato].count++;
        });

        const sortedEstratos = Object.keys(estadisticas).sort((a, b) => parseInt(a) - parseInt(b));

        let htmlContent = '';
        htmlContent += `
            <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-800 mb-2">Promedio de Gasto Mensual por Estrato</h3>
                <table class="w-full text-left table-auto border-collapse">
                    <thead class="bg-gray-200">
                        <tr>
                            <th class="p-3">Estrato</th>
                            <th class="p-3">Promedio COP Mensual</th>
                        </tr>
                    </thead>
                    <tbody>
        `;
        sortedEstratos.forEach(estrato => {
            const promedio = (estadisticas[estrato].totalGastoCop / estadisticas[estrato].count);
            // se formatea el número como moneda colombiana
            const promedioFormateado = promedio.toLocaleString('es-CO', {
                style: 'currency',
                currency: 'COP',
                minimumFractionDigits: 0
            });
            htmlContent += `
                        <tr>
                            <td class="p-3 border-b border-gray-300">Estrato ${estrato}</td>
                            <td class="p-3 border-b border-gray-300">${promedioFormateado}</td>
                        </tr>
            `;
        });
        htmlContent += `
                    </tbody>
                </table>
            </div>
        `;
        container.innerHTML = htmlContent;
    }

    // ---al cargar la pagina---
    window.onload = function() {
        if (typeof cargarResultadosEncuestas === 'function') {
            cargarResultadosEncuestas();
        }
        loadAndRenderCharts();
        displayPythonAnalysis();
    };
});