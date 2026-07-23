// ==============================
// EJERCICIO 1
// ==============================

var canvas = document.getElementById("myCanvas");      // Obtiene la superficie donde se realizarán los dibujos.
var ctx = canvas.getContext("2d");                     // Inicializa el contexto gráfico en 2D.

ctx.beginPath();                                       // Empieza el trazado de una figura nueva.
ctx.rect(20, 40, 50, 50);                             // Crea un rectángulo en la ubicación indicada.
ctx.fillStyle = "#FF0000";                            // Selecciona el color rojo para rellenar.
ctx.fill();                                            // Colorea el interior del rectángulo.
ctx.closePath();                                       // Finaliza el dibujo de esta figura.

ctx.beginPath();                                       // Inicia el trazado del círculo.
ctx.arc(240, 160, 20, 0, Math.PI * 2, false);         // Dibuja una circunferencia completa.
ctx.fillStyle = "green";                              // Cambia el color de relleno a verde.
ctx.fill();                                            // Pinta el círculo.
ctx.closePath();                                       // Cierra el trazado.

ctx.beginPath();                                       // Comienza un nuevo dibujo.
ctx.rect(160, 10, 100, 40);                           // Forma un rectángulo con las medidas indicadas.
ctx.strokeStyle = "rgba(0, 0, 255, 0.5)";             // Configura un borde azul semitransparente.
ctx.stroke();                                          // Muestra únicamente el contorno.
ctx.closePath();                                       // Finaliza el trazado.


// ==============================
// EJERCICIO 2
// ==============================

var ballRadius = 10;                                   // Define el tamaño del radio de la pelota.
var x = canvas.width / 2;                              // Ubica la pelota inicialmente en el centro horizontal.
var y = canvas.height - 30;                            // Ubica la pelota cerca del borde inferior.
var dx = 2;                                            // Establece el desplazamiento horizontal.
var dy = -2;                                           // Establece el desplazamiento vertical.

function drawBall() {                                  // Función encargada de representar la pelota.
    ctx.beginPath();                                   // Inicia el trazado del círculo.
    ctx.arc(x, y, ballRadius, 0, Math.PI * 2);         // Dibuja la pelota usando las coordenadas actuales.
    ctx.fillStyle = "#0095DD";                         // Asigna un color azul a la pelota.
    ctx.fill();                                        // Rellena la figura circular.
    ctx.closePath();                                   // Da por terminado el dibujo.
}


// ==============================
// EJERCICIO 3
// ==============================

// Aquí se añade el comportamiento para que la pelota rebote en los bordes del área de juego.


// ==============================
// EJERCICIO 4
// ==============================

var paddleHeight = 10;                                 // Guarda la altura de la barra.
var paddleWidth = 75;                                  // Guarda el ancho de la barra.
var paddleX = (canvas.width - paddleWidth) / 2;        // Calcula la posición inicial de la paleta.
var rightPressed = false;                              // Indica si la flecha derecha está activa.
var leftPressed = false;                               // Indica si la flecha izquierda está activa.

document.addEventListener("keydown", keyDownHandler, false); // Escucha cuando una tecla es presionada.
document.addEventListener("keyup", keyUpHandler, false);     // Escucha cuando una tecla deja de presionarse.

function keyDownHandler(e) {                           // Analiza la tecla que acaba de pulsarse.
    if (e.keyCode == 39) {                             // Verifica si corresponde a la flecha derecha.
        rightPressed = true;                           // Permite mover la paleta hacia la derecha.
    }
    else if (e.keyCode == 37) {                        // Verifica si corresponde a la flecha izquierda.
        leftPressed = true;                            // Permite mover la paleta hacia la izquierda.
    }
}

function keyUpHandler(e) {                             // Analiza la tecla que fue liberada.
    if (e.keyCode == 39) {                             // Comprueba si se soltó la flecha derecha.
        rightPressed = false;                          // Cancela el movimiento hacia la derecha.
    }
    else if (e.keyCode == 37) {                        // Comprueba si se soltó la flecha izquierda.
        leftPressed = false;                           // Cancela el movimiento hacia la izquierda.
    }
}

function drawPaddle() {                                // Dibuja la barra utilizada para rebotar la pelota.
    ctx.beginPath();                                   // Inicia un nuevo trazado.
    ctx.rect(paddleX, canvas.height - paddleHeight, paddleWidth, paddleHeight); // Coloca la barra en la parte inferior.
    ctx.fillStyle = "#0095DD";                         // Define el color azul para la paleta.
    ctx.fill();                                        // Rellena la barra.
    ctx.closePath();                                   // Finaliza el dibujo.
}


// ==============================
// EJERCICIO 5
// ==============================

// En este paso se incorpora la detección del rebote sobre la paleta y el fin de la partida.


// ==============================
// EJERCICIO 6
// ==============================

var brickRowCount = 5;                                 // Indica cuántos ladrillos tendrá cada columna.
var brickColumnCount = 3;                              // Indica cuántas columnas existirán.
var brickWidth = 75;                                   // Establece el ancho de cada bloque.
var brickHeight = 20;                                  // Establece la altura de cada bloque.
var brickPadding = 10;                                 // Define la distancia entre ladrillos.
var brickOffsetTop = 30;                               // Deja un margen desde la parte superior.
var brickOffsetLeft = 30;                              // Deja un margen desde el lado izquierdo.


// ==============================
// EJERCICIO 7
// ==============================

var bricks = [];                                       // Crea la estructura donde se almacenarán los ladrillos.

for (var c = 0; c < brickColumnCount; c++) {           // Recorre cada columna de ladrillos.
    bricks[c] = [];                                    // Inicializa la columna correspondiente.

    for (var r = 0; r < brickRowCount; r++) {          // Recorre cada ladrillo de la columna.
        bricks[c][r] = { x: 0, y: 0, status: 1 };      // Guarda posición y estado inicial del bloque.
    }
}

function collisionDetection() {                        // Comprueba si la pelota impacta un ladrillo.
    for (var c = 0; c < brickColumnCount; c++) {       // Revisa todas las columnas.
        for (var r = 0; r < brickRowCount; r++) {      // Revisa todos los ladrillos.
            var b = bricks[c][r];                      // Guarda una referencia al ladrillo actual.

            if (b.status == 1) {                       // Solo evalúa los ladrillos visibles.
                if (
                    x > b.x &&                         // Verifica el límite izquierdo.
                    x < b.x + brickWidth &&            // Verifica el límite derecho.
                    y > b.y &&                         // Verifica el límite superior.
                    y < b.y + brickHeight              // Verifica el límite inferior.
                ) {
                    dy = -dy;                          // Cambia el sentido vertical de la pelota.
                    b.status = 0;                      // Oculta el ladrillo al destruirlo.
                    score++;                           // Incrementa el marcador del jugador.

                    if (score == brickRowCount * brickColumnCount) { // Comprueba si ya no quedan ladrillos.
                        alert("YOU WIN, CONGRATS!");   // Informa que el jugador ganó.
                        document.location.reload();    // Reinicia el juego desde el principio.
                    }
                }
            }
        }
    }
}

function drawBricks() {                                // Se encarga de dibujar únicamente los ladrillos activos.
    for (var c = 0; c < brickColumnCount; c++) {       // Recorre todas las columnas.
        for (var r = 0; r < brickRowCount; r++) {      // Recorre todos los bloques de la columna.
            if (bricks[c][r].status == 1) {            // Comprueba que el ladrillo siga disponible.
                var brickX = r * (brickWidth + brickPadding) + brickOffsetLeft; // Calcula la coordenada horizontal.
                var brickY = c * (brickHeight + brickPadding) + brickOffsetTop; // Calcula la coordenada vertical.

                bricks[c][r].x = brickX;               // Guarda la posición X del ladrillo.
                bricks[c][r].y = brickY;               // Guarda la posición Y del ladrillo.

                ctx.beginPath();                       // Inicia el dibujo del bloque.
                ctx.rect(brickX, brickY, brickWidth, brickHeight); // Dibuja el ladrillo.
                ctx.fillStyle = "#0095DD";             // Asigna el color azul.
                ctx.fill();                            // Colorea el ladrillo.
                ctx.closePath();                       // Finaliza el dibujo del bloque.
            }
        }
    }
}


// ==============================
// EJERCICIO 8
// ==============================

var score = 0;                                         // Inicializa el contador de puntos.

function drawScore() {                                 // Muestra el puntaje obtenido durante la partida.
    ctx.font = "16px Arial";                           // Configura el tipo y tamaño de la fuente.
    ctx.fillStyle = "#0095DD";                         // Define el color con el que se escribirá el texto.
    ctx.fillText("Score: " + score, 8, 20);            // Presenta el marcador en la esquina superior.
}

function draw() {                                      // Ejecuta continuamente toda la lógica del juego.
    ctx.clearRect(0, 0, canvas.width, canvas.height);  // Limpia el contenido del fotograma anterior.

    drawBricks();                                      // Dibuja los ladrillos disponibles.
    drawBall();                                        // Dibuja la pelota.
    drawPaddle();                                      // Dibuja la paleta.
    drawScore();                                       // Actualiza el marcador en pantalla.
    collisionDetection();                              // Verifica impactos contra los ladrillos.

    if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) { // Detecta contacto con los laterales.
        dx = -dx;                                      // Invierte el movimiento horizontal.
    }

    if (y + dy < ballRadius) {                         // Comprueba si la pelota alcanza el borde superior.
        dy = -dy;                                      // Hace rebotar la pelota hacia abajo.
    }
    else if (y + dy > canvas.height - ballRadius) {   // Comprueba si la pelota llega a la parte inferior.
        if (x > paddleX && x < paddleX + paddleWidth) { // Verifica si coincide con la posición de la paleta.
            dy = -dy;                                  // Produce el rebote sobre la barra.
        }
        else {                                         // Se ejecuta cuando la pelota no toca la paleta.
            alert("GAME OVER");                        // Informa que el jugador perdió.
            document.location.reload();                // Reinicia el juego automáticamente.
        }
    }

    if (rightPressed && paddleX < canvas.width - paddleWidth) { // Comprueba si puede avanzar a la derecha.
        paddleX += 7;                                  // Desplaza la barra hacia ese lado.
    }
    else if (leftPressed && paddleX > 0) {             // Comprueba si puede avanzar a la izquierda.
        paddleX -= 7;                                  // Desplaza la barra hacia el lado contrario.
    }

    x += dx;                                           // Actualiza la posición horizontal de la pelota.
    y += dy;                                           // Actualiza la posición vertical de la pelota.
}

setInterval(draw, 10);                                 // Ejecuta la animación cada 10 milisegundos.