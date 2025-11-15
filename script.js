// --- script.js ---

document.addEventListener('DOMContentLoaded', () => {
    
    // --- LÓGICA DE BARRAS DE PROGRESO ---

    // 1. Define tus habilidades y su nivel de dominio (en porcentaje)
    // ¡Ajusta estos porcentajes para que reflejen tu nivel real!
    const habilidadesTecnicas = [
        { nombre: 'React / React Native', nivel: 90 },
        { nombre: 'Node.JS / Express.JS', nivel: 85 },
        { nombre: 'Python / Django', nivel: 75 },
        { nombre: 'SQL / NoSQL', nivel: 80 },
        { nombre: 'HTML / CSS / JS', nivel: 95 },
        { nombre: 'AWS Cloud', nivel: 70 }
    ];

    const contenedorBarras = document.getElementById('habilidades-barras');

    // 2. Renderizar y animar las barras de progreso
    habilidadesTecnicas.forEach(habilidad => {
        const item = document.createElement('div');
        item.classList.add('habilidad-item');
        
        item.innerHTML = `<p>${habilidad.nombre} (${habilidad.nivel}%)</p>`;
        
        const barraFondo = document.createElement('div');
        barraFondo.classList.add('barra-progreso-fondo');
        
        const barra = document.createElement('div');
        barra.classList.add('barra-progreso');
        
        // Inicializa a 0% para la animación
        barra.style.width = '0%'; 
        
        barraFondo.appendChild(barra);
        item.appendChild(barraFondo);
        contenedorBarras.appendChild(item);

        // Anima la barra al nivel real después de un pequeño retraso
        setTimeout(() => {
            barra.style.width = `${habilidad.nivel}%`;
        }, 100); 
    });


    // --- LÓGICA DEL DARK MODE ---
    const toggleButton = document.createElement('button');
    toggleButton.textContent = '🌙 Modo Oscuro';
    // Estilos del botón inyectados directamente (aunque podrías moverlos a style.css)
    toggleButton.style.cssText = 'position: fixed; top: 15px; right: 15px; padding: 10px 15px; cursor: pointer; background-color: #004080; color: white; border: none; border-radius: 5px; font-weight: bold; z-index: 1000; transition: background-color 0.3s;';
    document.body.appendChild(toggleButton);

    toggleButton.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        // Cambia el texto y el color del botón
        if (document.body.classList.contains('dark-mode')) {
             toggleButton.textContent = '☀️ Modo Claro';
             toggleButton.style.backgroundColor = '#8cafff'; 
        } else {
             toggleButton.textContent = '🌙 Modo Oscuro';
             toggleButton.style.backgroundColor = '#004080';
        }
    });
});