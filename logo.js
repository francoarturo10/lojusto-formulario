document.addEventListener('DOMContentLoaded', (event) => {
    const canvas = document.getElementById('logoCanvas');
    const ctx = canvas.getContext('2d'); // Obtener el contexto 2D para dibujar

    if (ctx) {
        // Función para dibujar el logo
        function drawLogo() {
            // Limpiar el canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // --- Dibujar el elemento gráfico: Una hamburguesa estilizada ---

            const centerX = canvas.width / 2;
            const centerY = 80;

            // Pan inferior (marrón claro)
            ctx.fillStyle = '#f7d794';
            ctx.beginPath();
            ctx.ellipse(centerX, centerY + 30, 80, 20, 0, 0, Math.PI * 2);
            ctx.fill();

            // Carne (marrón oscuro)
            ctx.fillStyle = '#7a3e3e';
            ctx.fillRect(centerX - 70, centerY + 10, 140, 20);

            // Queso (amarillo)
            ctx.fillStyle = '#f1c40f';
            ctx.fillRect(centerX - 70, centerY + 5, 140, 5);

            // Lechuga (verde)
            ctx.fillStyle = '#2ecc71';
            ctx.fillRect(centerX - 70, centerY, 140, 5);


            // Pan superior (marrón claro, con forma redondeada)
            ctx.fillStyle = '#f7d794';
            ctx.beginPath();
            // Dibujar la parte superior de la hamburguesa como un arco grande
            ctx.arc(centerX, centerY, 70, Math.PI, 0, false);
            ctx.lineTo(centerX + 70, centerY); // Asegurarse de cerrar la forma con la base de la lechuga
            ctx.lineTo(centerX - 70, centerY);
            ctx.fill();
            
            // --- Dibujar el texto del restaurante ---

            // Configurar la fuente y el color para el nombre del restaurante
            ctx.font = 'bold 30px Impact, sans-serif'; // Fuente impactante para comida rápida
            ctx.fillStyle = '#e74c3c'; // Rojo vibrante
            ctx.textAlign = 'center'; 

            // Escribir el nombre
            ctx.fillText('Lo Justo', centerX, 170); 

            // Configurar la fuente para el eslogan
            ctx.font = '16px sans-serif';
            ctx.fillStyle = '#333';

            // Escribir el eslogan
            ctx.fillText('¡Sabor y Calidad!', centerX, 195);
        }

        // Llamar a la función para dibujar el logo
        drawLogo();
    } else {
        console.error('El elemento canvas no es compatible con este navegador.');
    }
});