let precio = 400000;

const precioSpan = document.querySelector(".precio-inicial");
const cantidadSpan = document.querySelector('.cantidad');
const valorSpan = document.querySelector(".valor-total");

let contador = 0;
let precioTotal = 0;

// Mostrar precio inicial
precioSpan.textContent = precio;

// BOTÓN SUMAR
function suma() {
    contador++;
    cantidadSpan.textContent = contador;
    calcularTotal();
}

// BOTÓN RESTAR
function resta() {
    if (contador > 0) {
        contador--;
        cantidadSpan.textContent = contador;
        calcularTotal();
    }
}

// CALCULAR TOTAL
function calcularTotal() {
    precioTotal = precio * contador;
    valorSpan.textContent = precioTotal;
}
