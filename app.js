let contenedor = document.querySelector("#contenedor");
let btnAutos = document.querySelector("#btn-autos");
let btnCamionetas = document.querySelector("#btn-camionetas");
let btnMotos = document.querySelector("#btn-motos");

function cargarVehiculos(archivo) {
  fetch(archivo)
    .then(function(respuesta) {
      return respuesta.json();
    })
    .then(function(datos) {
      contenedor.innerHTML = "";
      datos.forEach(function(vehiculo) {
        contenedor.innerHTML += `
          <div class="tarjeta">
            <p class="ficha">Ficha N° ${vehiculo.numero}</p>
            <img src="${vehiculo.imagen}" alt="${vehiculo.modelo}">
            <h3>${vehiculo.modelo}</h3>
            <p><strong>Marca:</strong> ${vehiculo.marca}</p>
            <p><strong>Año:</strong> ${vehiculo.año}</p>
            <p><strong>Motor:</strong> ${vehiculo.motor}</p>
            <p>${vehiculo.descripcion}</p>
          </div>
        `;
      });
    });
}

btnAutos.addEventListener("click", function() {
  cargarVehiculos("autos.json");
});

btnCamionetas.addEventListener("click", function() {
  cargarVehiculos("camionetas.json");
});

btnMotos.addEventListener("click", function() {
  cargarVehiculos("motos.json");
});

cargarVehiculos("autos.json");