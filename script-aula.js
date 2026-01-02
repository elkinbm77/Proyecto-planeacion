// Variables específicas para planeación de aula
let currentStepAula = 1;
let planAulaData = {
    origen: '',
    componentes: [],
    tema: '',
    tipoPlan: '',
    duracion: '',
    enfoque: '',
    contexto: '',
    nivelDetalle: '',
    estiloPlan: '',
    instrucciones: ''
};

// Navegación para planeación de aula
function nextStepAula(step) {
    // Validar paso actual
    if (!validateStepAula(currentStepAula)) {
        return;
    }
    
    // Guardar datos
    saveStepDataAula(currentStepAula);
    
    // Navegar
    document.getElementById(`step${currentStepAula}`).classList.remove('active');
    document.getElementById(`step${step}`).classList.add('active');
    updateProgressStepsAula(step);
    currentStepAula = step;
}

function prevStepAula(step) {
    document.getElementById(`step${currentStepAula}`).classList.remove('active');
    document.getElementById(`step${step}`).classList.add('active');
    updateProgressStepsAula(step);
    currentStepAula = step;
}

// Validar pasos de aula
function validateStepAula(step) {
    switch(step) {
        case 1:
            // En el paso 1, el botón se habilita cuando se selecciona un origen
            return true;
        case 2:
            const seleccionados = document.querySelectorAll('.data-table input[type="checkbox"]:checked');
            if (seleccionados.length === 0) {
                showNotification('Por favor selecciona al menos un componente curricular', 'warning');
                return false;
            }
            return true;
        case 3:
            const tema = document.getElementById('temaEspecifico').value;
            if (!tema.trim()) {
                showNotification('Por favor ingresa un tema específico para el plan', 'warning');
                return false;
            }
            return true;
        default:
            return true;
    }
}

// Guardar datos de aula
function saveStepDataAula(step) {
    switch(step) {
        case 1:
            planAulaData.origen = 'curricular';
            break;
        case 2:
            planAulaData.componentes = ['EBC-M5-N3', 'DBA-M5-07', 'DBA-M5-08'];
            break;
        case 3:
            planAulaData.tema = document.getElementById('temaEspecifico').value;
            planAulaData.tipoPlan = document.querySelector('input[name="tipoPlan"]:checked')?.nextElementSibling.textContent || '';
            planAulaData.duracion = document.getElementById('duracion').value;
            planAulaData.enfoque = document.getElementById('enfoque').value;
            planAulaData.contexto = document.getElementById('contexto').value;
            break;
        case 4:
            planAulaData.instrucciones = document.getElementById('instruccionesAula').value;
            planAulaData.nivelDetalle = document.querySelector('input[name="nivelDetalle"]:checked')?.nextElementSibling.querySelector('strong').textContent || '';
            planAulaData.estiloPlan = document.querySelector('input[name="estiloPlan"]:checked')?.nextElementSibling.textContent || '';
            break;
    }
}

// Actualizar progress steps de aula
function updateProgressStepsAula(activeStep) {
    document.querySelectorAll('.step').forEach((step, index) => {
        if (index < activeStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

// Funciones específicas de planeación de aula
function seleccionarDeTabla() {
    showNotification('Seleccionando de tabla curricular...', 'info');
    document.getElementById('btnNextStep1').disabled = false;
    planAulaData.origen = 'curricular';
}

function creacionDirecta() {
    showNotification('Iniciando creación directa de plan...', 'info');
    document.getElementById('btnNextStep1').disabled = false;
    planAulaData.origen = 'directo';
}

// Generar plan de clase
function generarPlanClase() {
    const btnGenerar = document.querySelector('.btn-success');
    const originalText = btnGenerar.innerHTML;
    btnGenerar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generando con IA...';
    btnGenerar.disabled = true;
    
    // Simular generación con IA
    setTimeout(() => {
        document.getElementById('step4').classList.remove('active');
        document.getElementById('stepResultAula').classList.add('active');
        btnGenerar.innerHTML = originalText;
        btnGenerar.disabled = false;
        showNotification('Plan de clase generado exitosamente con Agente Inteligente', 'success');
    }, 2500);
}

// Funciones de resultado
function verPlanCompleto() {
    window.location.href = 'ver-plan-clase.html';
}

function exportarPlanPDF() {
    showNotification('Generando PDF del plan de clase...', 'info');
    // En implementación real: lógica de exportación a PDF
}

function exportarPlanWord() {
    showNotification('Exportando a documento Word...', 'info');
    // En implementación real: lógica de exportación a Word
}

// Inicialización específica para planeacion-aula.html
document.addEventListener('DOMContentLoaded', function() {
    // Estilo para fila seleccionada en la tabla
    const style = document.createElement('style');
    style.textContent = `
        .origin-options {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
            margin: 30px 0;
        }
        
        .origin-card {
            border: 2px solid #eee;
            border-radius: var(--border-radius);
            padding: 25px;
            transition: all 0.3s ease;
        }
        
        .origin-card:hover {
            border-color: var(--secondary-color);
            transform: translateY(-5px);
        }
        
        .origin-icon {
            font-size: 2.5rem;
            color: var(--primary-color);
            margin-bottom: 15px;
        }
        
        .origin-content h3 {
            color: var(--primary-color);
            margin-bottom: 10px;
        }
        
        .origin-description {
            color: var(--gray-color);
            line-height: 1.6;
            margin-bottom: 20px;
        }
        
        .selected-component {
            margin: 25px 0;
        }
        
        .component-card {
            border: 2px solid #4CAF50;
            border-radius: var(--border-radius);
            padding: 20px;
            background: #f0f9f0;
        }
        
        .component-header {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 15px;
        }
        
        .component-header i {
            color: #4CAF50;
            font-size: 1.2rem;
        }
        
        .component-header h5 {
            color: var(--primary-color);
            margin: 0;
        }
        
        .component-details p {
            margin: 8px 0;
        }
        
        .table-preview {
            margin: 30px 0;
        }
        
        .table-container {
            overflow-x: auto;
            border: 1px solid #ddd;
            border-radius: var(--border-radius);
        }
        
        .data-table {
            width: 100%;
            border-collapse: collapse;
            min-width: 600px;
        }
        
        .data-table th {
            background: var(--light-color);
            padding: 12px 15px;
            text-align: left;
            font-weight: 600;
            color: var(--primary-color);
        }
        
        .data-table td {
            padding: 10px 15px;
            border-bottom: 1px solid #eee;
        }
        
        .data-table tr:hover {
            background: #f8f9fa;
        }
        
        .data-table tr.selected {
            background: #fff9e6;
        }
        
        .table-info {
            font-size: 0.9rem;
            color: var(--gray-color);
            margin-top: 10px;
            text-align: center;
        }
        
        .plan-preview {
            margin: 30px 0;
        }
        
        .plan-card {
            border: 1px solid #ddd;
            border-radius: var(--border-radius);
            padding: 20px;
            background: white;
            box-shadow: var(--shadow);
        }
        
        .plan-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 15px;
            padding-bottom: 15px;
            border-bottom: 1px solid #eee;
        }
        
        .plan-header h5 {
            color: var(--primary-color);
            margin: 0;
        }
        
        .plan-badge {
            background: var(--secondary-color);
            color: white;
            padding: 5px 10px;
            border-radius: 20px;
            font-size: 0.9rem;
        }
        
        .plan-content p {
            margin: 10px 0;
        }
        
        .plan-content ul {
            margin: 10px 0;
            padding-left: 20px;
        }
        
        .radio-group.horizontal {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
        }
        
        .radio-group.horizontal .radio-label {
            flex: 1;
            min-width: 150px;
            text-align: center;
        }
    `;
    document.head.appendChild(style);
    
    // Habilitar/deshabilitar botón siguiente en paso 1
    const btnNextStep1 = document.getElementById('btnNextStep1');
    if (btnNextStep1) {
        btnNextStep1.disabled = true;
    }
});