document.getElementById('gameForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        titulo: document.getElementById('titulo').value,
        genero: document.getElementById('genero').value,
        horas: document.getElementById('horas').value,
        email: document.getElementById('email').value
    };

    const response = await fetch('/api/juegos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    if (response.ok) {
        alert('Juego guardado con éxito');
        document.getElementById('gameForm').reset();
    } else {
        alert('Error al guardar');
    }
});