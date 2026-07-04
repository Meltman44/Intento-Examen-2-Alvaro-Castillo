document.getElementById('btnBuscar').addEventListener('click', function() {
    const termino = document.getElementById('terminoBusqueda').value.trim();
    alert('Estás buscando: ' + termino);
});

document.querySelectorAll('.likes button').forEach(button => {
    button.addEventListener('click', () => {
        const span = button.nextElementSibling;
        const current = parseInt(span.textContent);
        span.textContent = current + 1;
    });
});

document.querySelectorAll('.corazon button').forEach(button => {
    button.addEventListener('click', () => {
        const span = button.nextElementSibling;
        const current = parseInt(span.textContent);
        span.textContent = current + 1;
    });
});

function desaparecer(boton) {
    boton.style.display = "none";
}