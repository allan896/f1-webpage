document.getElementById('mostrarInfo').addEventListener('click', function() {
    var info = document.getElementById('infoAdicional');
    info.style.display = info.style.display === 'none' ? 'block' : 'none';
});

document.getElementById('formContacto').addEventListener('submit', function(event) {
    event.preventDefault();
    var nombre = document.getElementById('nombre').value;
    var email = document.getElementById('email').value;
    var equipo = document.getElementById('equipo').value;
    var mensaje = document.getElementById('mensaje').value;
    alert(`Gracias, ${nombre}! Tu mensaje sobre ${equipo} ha sido enviado.`);
    this.reset();
});