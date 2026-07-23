// ==============================
// EJERCICIO 1
// ==============================

var canvas = document.getElementById("myCanvas");      // Selecciona el área de dibujo del documento.
var ctx = canvas.getContext("2d");                     // Habilita el modo de dibujo en 2 dimensiones.

ctx.beginPath();                                       // Comienza una nueva figura.
ctx.rect(20, 40, 50, 50);                             // Crea un rectángulo en las coordenadas indicadas.
ctx.fillStyle = "#FF0000";                            // Asigna el color rojo al relleno.
ctx.fill();                                            // Colorea el interior del rectángulo.
ctx.closePath();                                       // Da por terminado el dibujo.

ctx.beginPath();                                       // Empieza un nuevo trazado.
ctx.arc(240, 160, 20, 0, Math.PI * 2, false);         // Dibuja una circunferencia completa.
ctx.fillStyle = "green";                              // Selecciona el color verde.
ctx.fill();                                            // Pinta el círculo.
ctx.closePath();                                       // Finaliza este trazado.

ctx.beginPath();                                       // Inicia otra figura independiente.
ctx.rect(160, 10, 100, 40);                           // Genera un rectángulo de 100 por 40 píxeles.
ctx.strokeStyle = "rgba(0, 0, 255, 0.5)";             // Configura un borde azul semitransparente.
ctx.stroke();                                          // Dibuja únicamente el contorno.
ctx.closePath();                                       // Cierra el trazado actual.


// ==============================
// EJERCICIO 2
// ==============================

var ballRadius = 10;                                   // Guarda el tamaño del radio de la pelota.
var x = canvas.width / 2;                              // Sitúa la pelota en el centro horizontal.
var y = canvas.height - 30;                            // Coloca la pelota cerca de la base del canvas.
var dx = 2;                                            // Define el desplazamiento horizontal por cada actualización.
var dy = -2;                                           // Define el desplazamiento vertical por cada actualización.

function drawBall() {                                  // Función encargada de mostrar la pelota.
    ctx.beginPath();                                   // Empieza un nuevo dibujo.
    ctx.arc(x, y, ballRadius, 0, Math.PI * 2);         // Traza un círculo usando las coordenadas actuales.
    ctx.fillStyle = "#0095DD";                         // Establece el color azul para la pelota.
    ctx.fill();                                        // Rellena el círculo con el color indicado.
    ctx.closePath();                                   // Termina el dibujo de la pelota.
}


// ==============================
// EJERCICIO 3
// ==============================

function draw() {                                      // Ejecuta continuamente la lógica del juego.
    ctx.clearRect(0, 0, canvas.width, canvas.height);  // Borra el contenido anterior del canvas.
    drawBall();                                        // Vuelve a dibujar la pelota.

    // Comprueba si la pelota alcanza alguno de los extremos laterales.
    if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) {
        dx = -dx;                                      // Cambia el sentido del movimiento horizontal.
    }

    // Comprueba si la pelota toca la parte superior o inferior.
    if (y + dy > canvas.height - ballRadius || y + dy < ballRadius) {
        dy = -dy;                                      // Cambia el sentido del movimiento vertical.
    }

    x += dx;                                           // Calcula la nueva posición horizontal.
    y += dy;                                           // Calcula la nueva posición vertical.
}

setInterval(draw, 10);                                 // Actualiza la animación aproximadamente cada 10 ms.