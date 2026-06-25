document.addEventListener('DOMContentLoaded', () => {
    cargarPersonajes();
});

function cargarPersonajes() {
    const listaProducto = document.getElementById('listaProductos');
    fetch('https://rickandmortyapi.com/api/character')
        .then(res => res.json())
        .then(personajes => {
            listaProducto.innerHTML = '';
            personajes.results.forEach(personaje => {
                const tarjetaProducto = document.createElement('div');
                tarjetaProducto.classList.add('card');
                tarjetaProducto.innerHTML = `
                <img src="${personaje.image}" alt="${personaje.name}">
                   <div class="info">
                    <h3>${personaje.name}</h3>
                        <p><strong>Status:</strong> ${personaje.status}</p>
                        <p><strong>Specie:</strong> ${personaje.species}</p>
                        <p><strong>Gender:</strong> ${personaje.gender}</p>
                        <p><strong>Origin:</strong> ${personaje.origin.name}</p>
                        </div>
                        `;
                listaProducto.appendChild(tarjetaProducto);

            });

        });

}