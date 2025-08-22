// --- 1. Definición de las Preguntas ---
const questions = [
    // Preguntas Directamente Relacionadas con la Tabla de Resultados (con ponderación)
    {
        question: "¿A qué estrato socioeconómico pertenece su hogar?",
        options: ["Estrato 1 o 2", "Estrato 3 o 4", "Estrato 5 o 6"],
        pointsMapping: {
            "Estrato 1 o 2": 3,
            "Estrato 3 o 4": 1,
            "Estrato 5 o 6": 0
        }
    },
    {
        question: "¿Cuántas personas viven en su hogar?",
        options: ["1 a 3 personas", "4 a 6 personas", "Más de 6 personas"],
        pointsMapping: {
            "1 a 3 personas": 1,
            "4 a 6 personas": 2,
            "Más de 6 personas": 3
        }
    },
    {
        question: "¿Cuál es la principal fuente de energía actual en su hogar?",
        options: ["Red eléctrica", "Generador de diésel o gasolina", "Velas/leña/carbón"],
        pointsMapping: {
            "Red eléctrica": 0,
            "Generador de diésel o gasolina": 2,
            "Velas/leña/carbón": 4
        }
    },
    {
        question: "En un mes promedio, ¿cuál es su consumo de energía eléctrica o el equivalente si usa otras fuentes?",
        options: ["Menos de 60 kWh", "Entre 60 y 150 kWh", "Más de 150 kWh"],
        pointsMapping: {
            "Menos de 60 kWh": 1,
            "Entre 60 y 150 kWh": 2,
            "Más de 150 kWh": 3
        }
    },
    {
        question: "¿Con qué frecuencia experimenta cortes de energía inesperados en su comunidad?",
        options: ["Rara vez o nunca", "Varias veces al mes", "Varias veces a la semana o todos los días"],
        pointsMapping: {
            "Rara vez o nunca": 0,
            "Varias veces al mes": 2,
            "Varias veces a la semana o todos los días": 4
        }
    },
    {
        question: "¿Cuánto dinero gasta mensualmente en el servicio de energía?",
        options: ["Menos de $50.000 COP", "Entre $50.000 y $150.000 COP", "Más de $150.000 COP"],
        pointsMapping: {
            "Menos de $50.000 COP": 1,
            "Entre $50.000 y $150.000 COP": 2,
            "Más de $150.000 COP": 3
        }
    },
    {
        question: "¿Qué tipo de electrodomésticos o equipos utilizan regularmente en el hogar?",
        options: ["Solo iluminación y carga de celulares", "Televisor, radio, ventilador", "Nevera, lavadora, computadoras, microondas"],
        pointsMapping: {
            "Solo iluminación y carga de celulares": 2,
            "Televisor, radio, ventilador": 1,
            "Nevera, lavadora, computadoras, microondas": 0
        }
    },
    {
        question: "¿Dispone de un techo, terreno o área abierta en su propiedad con buena exposición al sol?",
        options: ["Sí, con amplio espacio y sin sombras", "Sí, con espacio limitado", "No, el espacio es muy reducido o está sombreado"],
        pointsMapping: {
            "Sí, con amplio espacio y sin sombras": 0,
            "Sí, con espacio limitado": 1,
            "No, el espacio es muy reducido o está sombreado": 2
        }
    },
    {
        question: "¿Qué tanto conocimiento tiene sobre las energías limpias y sus beneficios?",
        options: ["Ninguno o muy poco", "He oído hablar, pero no sé mucho", "Tengo buen conocimiento y entiendo las ventajas"],
        pointsMapping: {
            "Ninguno o muy poco": 2,
            "He oído hablar, pero no sé mucho": 1,
            "Tengo buen conocimiento y entiendo las ventajas": 0
        }
    },
    {
        question: "¿Estaría interesado en invertir en una solución de energía limpia si se le ofrece un plan de financiación o subsidio?",
        options: ["Sí, estoy muy interesado", "Tal vez, si es accesible", "No, no me interesa"],
        pointsMapping: {
            "Sí, estoy muy interesado": 0,
            "Tal vez, si es accesible": 1,
            "No, no me interesa": 2
        }
    }
];

// --- 2. Lógica del Test ---
let currentQuestionIndex = 0;
let score = 0;
let selectedOptionValue = null;
let userAnswers = [];

const quizContainer = document.getElementById('quiz-container');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedbackMessage = document.getElementById('feedback-message');
const submitButton = document.getElementById('submit-button');
const resultsContainer = document.getElementById('results-container');
const scoreText = document.getElementById('score-text');
const restartButton = document.getElementById('restart-button');
const progressText = document.getElementById('progress-text');

function loadQuestion() {
    feedbackMessage.textContent = '';
    selectedOptionValue = null;
    submitButton.disabled = true;
    submitButton.textContent = (currentQuestionIndex === questions.length - 1) ? "Finalizar" : "Siguiente";

    resultsContainer.classList.add('hidden');
    quizContainer.classList.remove('hidden');

    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    optionsContainer.innerHTML = '';
    progressText.textContent = `Pregunta ${currentQuestionIndex + 1} de ${questions.length}`;

    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('btn', 'btn-outline-primary', 'option-btn');
        button.addEventListener('click', () => selectOption(button, option));
        optionsContainer.appendChild(button);
    });
}

function selectOption(button, optionValue) {
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-outline-primary');
    });
    button.classList.remove('btn-outline-primary');
    button.classList.add('btn-primary');
    selectedOptionValue = optionValue;
    submitButton.disabled = false;
    feedbackMessage.textContent = '';
}

function checkAnswer() {
    if (selectedOptionValue === null) {
        feedbackMessage.textContent = "Por favor, selecciona una opción antes de continuar.";
        feedbackMessage.classList.add('text-danger');
        return;
    }
    feedbackMessage.classList.remove('text-danger');

    const currentQuestion = questions[currentQuestionIndex];
    const pointsToAdd = currentQuestion.pointsMapping[selectedOptionValue];
    if (pointsToAdd !== undefined) {
        score += pointsToAdd;
    }
    userAnswers.push({ question: currentQuestion.question, answer: selectedOptionValue });

    document.querySelectorAll('.option-btn').forEach(btn => btn.disabled = true);
    submitButton.disabled = true;

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1000);
}

function showResults() {
    quizContainer.classList.add('hidden');
    resultsContainer.classList.remove('hidden');

    let recomendacion = "";

    // Mapea las respuestas para tener un analisi mas coherente
    const energiaActual = userAnswers.find(answer => answer.question.includes("principal fuente de energía actual"))?.answer;
    const gasto = userAnswers.find(answer => answer.question.includes("gasta mensualmente en el servicio de energía"))?.answer;
    const cortes = userAnswers.find(answer => answer.question.includes("frecuencia experimenta cortes de energía"))?.answer;
    const exposicionSol = userAnswers.find(answer => answer.question.includes("buena exposición al sol"))?.answer;

    // recomendaciones 
    
    if (energiaActual === "Velas/leña/carbón" || energiaActual === "Generador de diésel o gasolina") {
        recomendacion = `
            <h3>Diagnóstico: Precariedad Energética Extrema</h3>
            <p>Tu hogar se encuentra en una situación de precariedad energética grave. El acceso a la energía es mínimo o nulo, y dependes de fuentes costosas, peligrosas y contaminantes. La electrificación es una necesidad urgente.</p>
        `;
        if (exposicionSol === "Sí, con amplio espacio y sin sombras") {
            recomendacion += `<p><strong>Sugerencia:</strong> <strong>Sistema Solar Aislado (Off-Grid).</strong> Es la solución más viable y sostenible para tu caso. Un kit solar básico puede proporcionar energía para iluminación y carga de celulares.</p>`;
        } else if (gasto === "Más de $150.000 COP") {
             recomendacion += `<p><strong>Sugerencia:</strong> <strong>Sistema de Energía Eólica.</strong> Si tu zona tiene vientos constantes, un micro-aerogenerador puede ser una alternativa eficiente, especialmente en días sin sol. Te ayudará a reducir los altos costos de tu generador actual.</p>`;
        } else {
             recomendacion += `<p><strong>Sugerencia:</strong> <strong>Sistemas de Bioenergía.</strong> Si tienes acceso a residuos orgánicos (agrícolas, estiércol), un biodigestor puede ser una excelente solución para cocinar y generar electricidad de manera económica y sostenible.</p>`;
        }

    } else if (energiaActual === "Red eléctrica") {
        if (cortes === "Varias veces a la semana o todos los días") {
            recomendacion = `
                <h3>Diagnóstico: Oportunidad de Transición Energética</h3>
                <p>Tu situación energética presenta desafíos por la inestabilidad de la red eléctrica. Un corte de energía afecta tus actividades diarias. La estabilidad y el ahorro son tus principales metas.</p>
            `;
            if (exposicionSol === "Sí, con amplio espacio y sin sombras") {
                recomendacion += `<p><strong>Sugerencia:</strong> <strong>Sistema Solar Híbrido.</strong> Combina paneles solares con la red y un banco de baterías. Así, cuando hay un corte, la casa se alimenta de las baterías, asegurando que tus equipos esenciales sigan funcionando.</p>`;
            } else {
                recomendacion += `<p><strong>Sugerencia:</strong> <strong>Sistema de Respaldo con Baterías.</strong> Si no tienes buena exposición solar, puedes instalar un sistema de baterías que se cargue con la red y te provea de energía durante los cortes. Es una forma de ganar estabilidad sin depender del sol.</p>`;
            }

        } else if (gasto === "Más de $150.000 COP") {
            recomendacion = `
                <h3>Diagnóstico: Necesidad de Optimización y Ahorro</h3>
                <p>Tu hogar goza de una situación energética estable, pero tu gasto mensual es alto. La energía renovable es una excelente oportunidad para reducir costos y volverte más sostenible.</p>
            `;
            if (exposicionSol === "Sí, con amplio espacio y sin sombras") {
                recomendacion += `<p><strong>Sugerencia:</strong> <strong>Sistema Solar On-Grid (Conectado a la red).</strong> Es la inversión más rentable para reducir tu factura de energía a largo plazo, ya que los excedentes se inyectan a la red y se te abonan.</p>`;
            } else {
                recomendacion += `<p><strong>Sugerencia:</strong> <strong>Estrategias de Eficiencia Energética.</strong> Antes de invertir en un sistema de generación, enfócate en la eficiencia. Cambiar bombillos, usar electrodomésticos de bajo consumo y optimizar tus hábitos te ayudará a reducir tu gasto de forma significativa.</p>`;
            }

        } else {
            recomendacion = `
                <h3>Diagnóstico: Situación Energética Estable</h3>
                <p>Tu hogar tiene un acceso estable y de bajo costo a la energía. Si bien una solución renovable no es una necesidad, puede ser una gran inversión a futuro para aumentar tu independencia energética.</p>
                <p><strong>Sugerencia:</strong> <strong>Evalúa a futuro el Sistema Solar On-Grid.</strong> Monitorea tu consumo. Si tu gasto o necesidad de energía aumenta, esta será la opción más rentable para ti. Puedes comenzar investigando planes de financiación y subsidios.</p>
            `;
        }
    } else {
        // En caso de que no se capture alguna de las respuestas esperadas
        recomendacion = `
            <h3>Diagnóstico: No podemos dar un diagnóstico completo</h3>
            <p>Necesitamos más información sobre tu consumo y situación energética para darte una recomendación precisa.</p>
            <p><strong>Sugerencia:</strong> Si bien la energía solar es una opción versátil, te recomendamos consultar con un experto que pueda evaluar tu situación específica y sugerirte la mejor solución.</p>
        `;
    }
    
    scoreText.innerHTML = `
        <div class="card-body">
            <h5 class="card-title">Puntuación Total: ${score} puntos</h5>
            <div class="mt-4">
                ${recomendacion}
            </div>
        </div>
    `;
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    loadQuestion();
}

submitButton.addEventListener('click', checkAnswer);
restartButton.addEventListener('click', restartQuiz);
document.addEventListener('DOMContentLoaded', loadQuestion);
