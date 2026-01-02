// Variables globales
let currentStep = 1;
let planeacionData = {
    area: '',
    gradoDesde: 1,
    gradoHasta: 5,
    periodo: 2025,
    componentes: [],
    estructura: '',
    modoGeneracion: 'completa',
    instrucciones: ''
};

// Navegación entre pasos
function nextStep(step) {
    // Validar paso actual antes de avanzar
    if (!validateStep(currentStep)) {
        return;
    }
    
    // Guardar datos del paso actual
    saveStepData(currentStep);
    
    // Ocultar paso actual
    document.getElementById(`step${currentStep}`).classList.remove('active');
    
    // Mostrar siguiente paso
    document.getElementById(`step${step}`).classList.add('active');
    
    // Actualizar progress steps
    updateProgressSteps(step);
    
    // Actualizar resumen si es necesario
    if (step === 2 || step === 3) {
        updateSummary();
    }
    
    currentStep = step;
}

function prevStep(step) {
    // Ocultar paso actual
    document.getElementById(`step${currentStep}`).classList.remove('active');
    
    // Mostrar paso anterior
    document.getElementById(`step${step}`).classList.add('active');
    
    // Actualizar progress steps
    updateProgressSteps(step);
    
    currentStep = step;
}

// Validar paso
function validateStep(step) {
    switch(step) {
        case 1:
            const area = document.getElementById('area').value;
            if (!area) {
                alert('Por favor selecciona un área');
                return false;
            }
            return true;
        case 2:
            const componentes = document.querySelectorAll('.components-section input[type="checkbox"]:checked');
            if (componentes.length === 0) {
                alert('Por favor selecciona al menos un componente');
                return false;
            }
            return true;
        default:
            return true;
    }
}

// Guardar datos del paso
function saveStepData(step) {
    switch(step) {
        case 1:
            planeacionData.area = document.getElementById('area').value;
            planeacionData.gradoDesde = document.getElementById('gradoDesde').value;
            planeacionData.gradoHasta = document.getElementById('gradoHasta').value;
            planeacionData.periodo = document.getElementById('periodo').value;
            break;
        case 2:
            // Guardar componentes seleccionados
            planeacionData.componentes = [];
            document.querySelectorAll('.components-section input[type="checkbox"]:checked').forEach(cb => {
                planeacionData.componentes.push(cb.nextElementSibling.textContent.trim());
            });
            
            // Guardar estructura seleccionada
            const estructuraSeleccionada = document.querySelector('input[name="estructura"]:checked');
            if (estructuraSeleccionada) {
                planeacionData.estructura = estructuraSeleccionada.nextElementSibling.textContent.trim();
            }
            break;
        case 3:
            planeacionData.instrucciones = document.getElementById('instrucciones').value;
            
            // Guardar modo de generación
            const modoSeleccionado = document.querySelector('input[name="modoGeneracion"]:checked');
            if (modoSeleccionado) {
                planeacionData.modoGeneracion = modoSeleccionado.nextElementSibling.querySelector('strong').textContent;
            }
            break;
    }
}

// Actualizar progress steps
function updateProgressSteps(activeStep) {
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
    });
    
    for (let i = 1; i <= activeStep; i++) {
        document.querySelectorAll('.step')[i-1]?.classList.add('active');
    }
}

// Actualizar resumen
function updateSummary() {
    // Paso 2
    if (document.getElementById('resumenSeleccionado')) {
        const areaText = document.getElementById('area').options[document.getElementById('area').selectedIndex].text;
        document.getElementById('resumenSeleccionado').textContent = 
            `Área: ${areaText} - Grados: ${planeacionData.gradoDesde}° a ${planeacionData.gradoHasta}°`;
    }
    
    // Paso 3
    if (document.getElementById('resumenArea')) {
        const areaText = document.getElementById('area').options[document.getElementById('area').selectedIndex].text;
        document.getElementById('resumenArea').textContent = areaText;
        document.getElementById('resumenGrados').textContent = `${planeacionData.gradoDesde}° a ${planeacionData.gradoHasta}°`;
        document.getElementById('resumenComponentes').textContent = `${planeacionData.componentes.length} columnas en tabla`;
        document.getElementById('resumenEstructura').textContent = planeacionData.estructura || 'Organizada por Pensamientos';
    }
}

// Generar tabla curricular
function generarTablaCurricular() {
    // Mostrar animación de carga
    const btnGenerar = document.querySelector('.btn-success');
    const originalText = btnGenerar.innerHTML;
    btnGenerar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generando...';
    btnGenerar.disabled = true;
    
    // Simular proceso de generación con IA
    setTimeout(() => {
        // Ocultar paso 3 y mostrar resultado
        document.getElementById('step3').classList.remove('active');
        document.getElementById('stepResult').classList.add('active');
        
        // Restaurar botón
        btnGenerar.innerHTML = originalText;
        btnGenerar.disabled = false;
        
        // Mostrar notificación
        showNotification('Tabla curricular generada exitosamente con IA', 'success');
    }, 2000);
}

// Navegación desde Dashboard
function nuevaPlaneacionCurricular() {
    window.location.href = 'planeacion-curricular.html';
}

function verPlaneacionesExistentes() {
    window.location.href = 'ver-tabla.html';
}

function nuevoPlanClase() {
    window.location.href = 'planeacion-aula.html';
}

function verPlanesClase() {
    window.location.href = 'ver-plan-clase.html';
}

// Funciones de resultado
function verTablaGenerada() {
    window.location.href = 'ver-tabla.html';
}

function exportarExcel() {
    showNotification('Descargando archivo Excel...', 'info');
    // En una implementación real, aquí iría la lógica para generar el Excel
}

function crearPlanClase() {
    window.location.href = 'planeacion-aula.html';
}

// Mostrar notificación
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
    `;
    
    // Estilos dinámicos
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27AE60' : type === 'error' ? '#E74C3C' : '#3498DB'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remover después de 5 segundos
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Estilos para notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    .notification button {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        margin-left: 10px;
    }
`;
document.head.appendChild(style);

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    // Configurar eventos
    if (document.getElementById('area')) {
        document.getElementById('area').addEventListener('change', updateSummary);
        document.getElementById('gradoDesde').addEventListener('change', updateSummary);
        document.getElementById('gradoHasta').addEventListener('change', updateSummary);
        document.getElementById('todosGrados').addEventListener('change', function() {
            if (this.checked) {
                document.getElementById('gradoDesde').value = '1';
                document.getElementById('gradoHasta').value = '11';
                updateSummary();
            }
        });
    }
    
    // Actualizar progress steps inicial
    if (document.querySelector('.progress-steps')) {
        updateProgressSteps(1);
    }
    
    // Mostrar primer paso
    if (document.querySelector('.form-step')) {
        document.querySelector('.form-step').classList.add('active');
    }
});