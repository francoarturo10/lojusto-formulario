// Usando w3.js para manipulación simple
w3.addClass("#contactForm", "w3-animate-opacity");

document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const mensaje = document.getElementById("mensaje").value;

    // Mostrar resultado simple
    // document.getElementById("resultado").innerText = `Gracias ${nombre}, tu mensaje ha sido enviado.`;
    alert(`Gracias ${nombre}, tu mensaje ha sido enviado.`);

    // Limpiar el formulario
    w3.getElements("#contactForm input, #contactForm textarea").forEach(el => el.value = "");
});
