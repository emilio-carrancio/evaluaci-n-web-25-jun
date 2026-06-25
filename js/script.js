const form = document.getElementById('miFormulario');
const contenedor = document.getElementById('contenedor-juegos');


document.addEventListener('DOMContentLoaded', renderizarJuegos);

form.addEventListener('submit', (e) => {
    e.preventDefault();
   
    const titulo = document.getElementById('titulo').value.trim();
    const genero = document.getElementById('genero').value.trim();
    const horas = document.getElementById('horas').value;
    const email = document.getElementById('email').value.trim();

    let errores = [];
    if (titulo.length < 3) errores.push("Título corto.");
    if (genero === "") errores.push("Género requerido.");
    if (horas <= 0) errores.push("Horas > 0.");
    if (!email.includes('@')) errores.push("Email inválido.");
   
    if (errores.length > 0) {
        alert(errores.join('\n'));
        return;
    }

    const nuevoJuego = { id: Date.now(), titulo, genero, horas, email };
    let juegos = JSON.parse(localStorage.getItem('listaJuegos')) || [];
    juegos.push(nuevoJuego);
    localStorage.setItem('listaJuegos', JSON.stringify(juegos));

    form.reset();
    renderizarJuegos();
});

function renderizarJuegos() {
    contenedor.innerHTML = "";
    const juegos = JSON.parse(localStorage.getItem('listaJuegos')) || [];
   
    juegos.forEach(juego => {
        const div = document.createElement('div');
        div.className = 'juego-card'; 
        div.innerHTML = `
            <h3>${juego.titulo}</h3>
            <p><strong>Género:</strong> ${juego.genero}</p>
            <p><strong>Horas:</strong> ${juego.horas}</p>
            <button onclick="borrarJuego(${juego.id})">Borrar</button>
        `;
        contenedor.append(div);
    });
}

function borrarJuego(id) {
    let juegos = JSON.parse(localStorage.getItem('listaJuegos'));
    juegos = juegos.filter(j => j.id !== id);
    localStorage.setItem('listaJuegos', JSON.stringify(juegos));
    renderizarJuegos();
}
