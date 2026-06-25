document.getElementById('gameForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        titulo: document.getElementById('titulo').value,
        genero: document.getElementById('genero').value,
        horas: document.getElementById('horas').value,
        email: document.getElementById('email').value
    };

    try {
        const response = await fetch('/api/juegos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            alert('¡Juego guardado correctamente!');
            document.getElementById('gameForm').reset();
            // Aquí podrías llamar a una función para refrescar la lista
        } else {
            alert('Error al guardar en el servidor');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('No se pudo conectar con el servidor');
    }
});