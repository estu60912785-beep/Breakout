// ==============================
// EJERCICIO 1
// ==============================

var canvas = document.getElementById("myCanvas");      // Obtiene la referencia del elemento canvas.
var ctx = canvas.getContext("2d");                     // Activa el contexto donde se realizarán los dibujos.

ctx.beginPath();                                       // Da inicio a una nueva figura.
ctx.rect(20, 40, 50, 50);                             // Crea un rectángulo en la posición indicada.
ctx.fillStyle = "#FF0000";                            // Selecciona el color rojo para el relleno.
ctx.fill();                                            // Pinta completamente el rectángulo.
ctx.closePath();                                       // Finaliza la figura actual.

ctx.beginPath();                                       // Empieza un nuevo dibujo.
ctx.arc(240, 160, 20, 0, Math.PI * 2, false);         // Traza un círculo con radio de 20 píxeles.
ctx.fillStyle = "green";                              // Cambia el color de relleno a verde.
ctx.fill();                                            // Aplica el color al círculo.
ctx.closePath();                                       // Cierra el dibujo del círculo.

ctx.beginPath();                                       // Inicia otra figura independiente.
ctx.rect(160, 10, 100, 40);                           // Dibuja un rectángulo con las dimensiones indicadas.
ctx.strokeStyle = "rgba(0, 0, 255, 0.5)";             // Configura un borde azul con transparencia.
ctx.stroke();                                          // Muestra únicamente el contorno.
ctx.closePath();                                       // Termina el trazado.


// ==============================
// EJERCICIO 2
// ==============================

var ballRadius = 10;                                   // Almacena el tamaño del radio de la pelota.
var x = canvas.width / 2;                              // Sitúa la pelota en el centro horizontal del canvas.
var y = canvas.height - 30;                            // Ubica la pelota cerca de la parte inferior.
var dx = 2;                                            // Cantidad de píxeles que avanzará horizontalmente.
var dy = -2;                                           // Cantidad de píxeles que avanzará verticalmente.

function drawBall() {                                  // Dibuja la pelota en la pantalla.
    ctx.beginPath();                                   // Comienza un nuevo trazado.
    ctx.arc(x, y, ballRadius, 0, Math.PI * 2);         // Crea un círculo usando las coordenadas actuales.
    ctx.fillStyle = "#0095DD";                         // Establece el color azul de la pelota.
    ctx.fill();                                        // Colorea la figura.
    ctx.closePath();                                   // Finaliza el trazado.
}


// ==============================
// EJERCICIO 3
// ==============================

// En esta parte se incorpora la lógica que permite que la pelota rebote al tocar los límites del canvas.


// ==============================
// EJERCICIO 4
// ==============================

var paddleHeight = 10;                                 // Especifica la altura de la barra de juego.
var paddleWidth = 75;                                  // Especifica el ancho de la barra.
var paddleX = (canvas.width - paddleWidth) / 2;        // Coloca la barra en el centro al iniciar.
var rightPressed = false;                              // Controla si la tecla derecha está activa.
var leftPressed = false;                               // Controla si la tecla izquierda está activa.

document.addEventListener("keydown", keyDownHandler, false); // Escucha cuando una tecla es presionada.
document.addEventListener("keyup", keyUpHandler, false);     // Escucha cuando una tecla deja de presionarse.

function keyDownHandler(e) {                           // Se ejecuta al presionar una tecla.
    if (e.keyCode == 39) {                             // Comprueba si fue la flecha derecha.
        rightPressed = true;                           // Habilita el desplazamiento hacia la derecha.
    }
    else if (e.keyCode == 37) {                        // Comprueba si fue la flecha izquierda.
        leftPressed = true;                            // Habilita el desplazamiento hacia la izquierda.
    }
}

function keyUpHandler(e) {                             // Se ejecuta cuando se libera una tecla.
    if (e.keyCode == 39) {                             // Comprueba si se soltó la flecha derecha.
        rightPressed = false;                          // Cancela el movimiento hacia la derecha.
    }
    else if (e.keyCode == 37) {                        // Comprueba si se soltó la flecha izquierda.
        leftPressed = false;                           // Cancela el movimiento hacia la izquierda.
    }
}

function drawPaddle() {                                // Representa la barra del jugador.
    ctx.beginPath();                                   // Inicia un nuevo dibujo.
    ctx.rect(paddleX, canvas.height - paddleHeight, paddleWidth, paddleHeight); // Dibuja la barra en la parte inferior.
    ctx.fillStyle = "#0095DD";                         // Asigna el color azul.
    ctx.fill();                                        // Rellena la barra.
    ctx.closePath();                                   // Finaliza el dibujo.
}

function draw() {                                      // Coordina toda la animación del juego.
    ctx.clearRect(0, 0, canvas.width, canvas.height);  // Elimina el contenido anterior del canvas.
    drawBall();                                        // Vuelve a dibujar la pelota.
    drawPaddle();                                      // Dibuja la barra del jugador.

    if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) { // Detecta contacto con los lados.
        dx = -dx;                                      // Cambia el sentido del movimiento horizontal.
    }

    if (y + dy > canvas.height - ballRadius || y + dy < ballRadius) { // Detecta contacto con la parte superior o inferior.
        dy = -dy;                                      // Cambia el sentido del movimiento vertical.
    }

    if (rightPressed && paddleX < canvas.width - paddleWidth) { // Verifica si la barra puede avanzar a la derecha.
        paddleX += 7;                                  // Desplaza la barra algunos píxeles.
    }
    else if (leftPressed && paddleX > 0) {             // Verifica si la barra puede avanzar a la izquierda.
        paddleX -= 7;                                  // Desplaza la barra hacia el lado izquierdo.
    }

    x += dx;                                           // Actualiza la coordenada X de la pelota.
    y += dy;                                           // Actualiza la coordenada Y de la pelota.
}

setInterval(draw, 10);                                 // Repite la animación continuamente cada 10 ms.