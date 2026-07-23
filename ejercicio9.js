// ==============================
// EJERCICIO 1
// ==============================

var canvas = document.getElementById("myCanvas");      // Selecciona el canvas que se usará para dibujar.
var ctx = canvas.getContext("2d");                     // Permite trabajar con gráficos en dos dimensiones.

ctx.beginPath();                                       // Abre el trazado de una nueva figura.
ctx.rect(20, 40, 50, 50);                             // Crea un rectángulo en la ubicación indicada.
ctx.fillStyle = "#FF0000";                            // Elige el color rojo para el interior.
ctx.fill();                                            // Aplica el relleno al rectángulo.
ctx.closePath();                                       // Cierra el trazado actual.

ctx.beginPath();                                       // Inicia un nuevo dibujo independiente.
ctx.arc(240, 160, 20, 0, Math.PI * 2, false);         // Forma un círculo completo.
ctx.fillStyle = "green";                              // Asigna el color verde.
ctx.fill();                                            // Colorea el interior del círculo.
ctx.closePath();                                       // Termina el trazado circular.

ctx.beginPath();                                       // Empieza el trazado de otra figura.
ctx.rect(160, 10, 100, 40);                           // Construye un rectángulo con esas dimensiones.
ctx.strokeStyle = "rgba(0, 0, 255, 0.5)";             // Selecciona un contorno azul semitransparente.
ctx.stroke();                                          // Marca únicamente los bordes de la figura.
ctx.closePath();                                       // Finaliza el trazado.


// ==============================
// EJERCICIO 2
// ==============================

var ballRadius = 10;                                   // Guarda el tamaño del radio de la pelota.
var x = canvas.width / 2;                              // Coloca inicialmente la pelota en el centro horizontal.
var y = canvas.height - 30;                            // Sitúa la pelota cerca del límite inferior.
var dx = 2;                                            // Define cuánto avanzará en dirección horizontal.
var dy = -2;                                           // Define cuánto avanzará en dirección vertical.

function drawBall() {                                  // Reúne las instrucciones para dibujar la pelota.
    ctx.beginPath();                                   // Inicia el trazado del círculo.
    ctx.arc(x, y, ballRadius, 0, Math.PI * 2);         // Genera la pelota según su ubicación actual.
    ctx.fillStyle = "#0095DD";                         // Escoge el azul como color de la pelota.
    ctx.fill();                                        // Rellena completamente la figura.
    ctx.closePath();                                   // Termina el dibujo de la pelota.
}


// ==============================
// EJERCICIO 3
// ==============================

// En esta parte se configura el cambio de dirección al tocar los límites del canvas.


// ==============================
// EJERCICIO 4
// ==============================

var paddleHeight = 10;                                 // Determina la altura de la paleta.
var paddleWidth = 75;                                  // Determina el ancho de la paleta.
var paddleX = (canvas.width - paddleWidth) / 2;        // Calcula la ubicación inicial centrada.
var rightPressed = false;                              // Guarda si se está usando la flecha derecha.
var leftPressed = false;                               // Guarda si se está usando la flecha izquierda.

document.addEventListener("keydown", keyDownHandler, false); // Se activa cuando una tecla es presionada.
document.addEventListener("keyup", keyUpHandler, false);     // Se activa cuando una tecla es liberada.

function keyDownHandler(e) {                           // Revisa cuál tecla fue pulsada.
    if (e.keyCode == 39) {                             // Identifica la flecha derecha.
        rightPressed = true;                           // Habilita el movimiento hacia ese lado.
    }
    else if (e.keyCode == 37) {                        // Identifica la flecha izquierda.
        leftPressed = true;                            // Habilita el movimiento hacia ese lado.
    }
}

function keyUpHandler(e) {                             // Revisa cuál tecla dejó de pulsarse.
    if (e.keyCode == 39) {                             // Confirma que se soltó la flecha derecha.
        rightPressed = false;                          // Detiene el movimiento derecho.
    }
    else if (e.keyCode == 37) {                        // Confirma que se soltó la flecha izquierda.
        leftPressed = false;                           // Detiene el movimiento izquierdo.
    }
}

function drawPaddle() {                                // Dibuja la barra controlada por el jugador.
    ctx.beginPath();                                   // Inicia el trazado rectangular.
    ctx.rect(paddleX, canvas.height - paddleHeight, paddleWidth, paddleHeight); // Coloca la barra en la parte baja.
    ctx.fillStyle = "#0095DD";                         // Define el color azul de la paleta.
    ctx.fill();                                        // Colorea toda la barra.
    ctx.closePath();                                   // Finaliza el dibujo.
}


// ==============================
// EJERCICIO 5
// ==============================

// En este paso se incorpora el rebote con la paleta y la condición de derrota.


// ==============================
// EJERCICIO 6
// ==============================

var brickRowCount = 5;                                 // Establece cuántos ladrillos habrá horizontalmente.
var brickColumnCount = 3;                              // Establece cuántas filas de ladrillos se crearán.
var brickWidth = 75;                                   // Define la longitud de cada ladrillo.
var brickHeight = 20;                                  // Define el alto de cada ladrillo.
var brickPadding = 10;                                 // Señala la separación entre los bloques.
var brickOffsetTop = 30;                               // Deja un espacio desde la parte superior.
var brickOffsetLeft = 30;                              // Deja un espacio desde el lado izquierdo.


// ==============================
// EJERCICIO 7
// ==============================

var bricks = [];                                       // Inicializa la estructura donde se guardan los ladrillos.

for (var c = 0; c < brickColumnCount; c++) {           // Repite el proceso por cada fila.
    bricks[c] = [];                                    // Crea una lista para almacenar sus ladrillos.

    for (var r = 0; r < brickRowCount; r++) {          // Recorre cada posición dentro de la fila.
        bricks[c][r] = { x: 0, y: 0, status: 1 };      // Registra coordenadas y estado visible del bloque.
    }
}

function collisionDetection() {                        // Comprueba si la pelota impactó algún ladrillo.
    for (var c = 0; c < brickColumnCount; c++) {       // Examina todas las filas.
        for (var r = 0; r < brickRowCount; r++) {      // Examina cada ladrillo de la fila.
            var b = bricks[c][r];                      // Guarda temporalmente el bloque actual.

            if (b.status == 1) {                       // Solo revisa los ladrillos que aún existen.
                if (
                    x > b.x &&                         // Verifica que la pelota pasó el límite izquierdo.
                    x < b.x + brickWidth &&            // Verifica que no superó el límite derecho.
                    y > b.y &&                         // Comprueba que está debajo del borde superior.
                    y < b.y + brickHeight              // Comprueba que está encima del borde inferior.
                ) {
                    dy = -dy;                          // Modifica el sentido vertical de la pelota.
                    b.status = 0;                      // Marca el ladrillo como destruido.
                    score++;                           // Añade un punto al marcador.

                    if (score == brickRowCount * brickColumnCount) { // Revisa si todos los bloques fueron eliminados.
                        alert("YOU WIN, CONGRATS!");   // Comunica que el jugador ganó la partida.
                        document.location.reload();    // Recarga la página para comenzar nuevamente.
                    }
                }
            }
        }
    }
}

function drawBricks() {                                // Muestra todos los ladrillos que continúan activos.
    for (var c = 0; c < brickColumnCount; c++) {       // Recorre cada fila de bloques.
        for (var r = 0; r < brickRowCount; r++) {      // Recorre los ladrillos de la fila.
            if (bricks[c][r].status == 1) {            // Confirma que el ladrillo todavía debe mostrarse.
                var brickX = r * (brickWidth + brickPadding) + brickOffsetLeft; // Obtiene su posición horizontal.
                var brickY = c * (brickHeight + brickPadding) + brickOffsetTop; // Obtiene su posición vertical.

                bricks[c][r].x = brickX;               // Guarda la coordenada X del bloque.
                bricks[c][r].y = brickY;               // Guarda la coordenada Y del bloque.

                ctx.beginPath();                       // Inicia el trazado del ladrillo.
                ctx.rect(brickX, brickY, brickWidth, brickHeight); // Forma el bloque con las medidas establecidas.
                ctx.fillStyle = "#0095DD";             // Selecciona el azul para el relleno.
                ctx.fill();                            // Pinta el interior del ladrillo.
                ctx.closePath();                       // Termina el dibujo del bloque.
            }
        }
    }
}


// ==============================
// EJERCICIO 8
// ==============================

var score = 0;                                         // Coloca el marcador inicial en cero.

function drawScore() {                                 // Se encarga de mostrar los puntos obtenidos.
    ctx.font = "16px Arial";                           // Configura la fuente y el tamaño del texto.
    ctx.fillStyle = "#0095DD";                         // Asigna el color azul al marcador.
    ctx.fillText("Score: " + score, 8, 20);            // Escribe la puntuación en la zona superior.
}


// ==============================
// EJERCICIO 9
// ==============================

document.addEventListener("mousemove", mouseMoveHandler, false); // Escucha los movimientos realizados con el mouse.

function mouseMoveHandler(e) {                         // Permite desplazar la paleta mediante el cursor.
    var relativeX = e.clientX - canvas.offsetLeft;    // Calcula la ubicación horizontal dentro del canvas.

    if (relativeX > 0 && relativeX < canvas.width) {   // Valida que el cursor se encuentre dentro del área.
        paddleX = relativeX - paddleWidth / 2;        // Coloca la paleta centrada respecto al mouse.
    }
}

function draw() {                                      // Actualiza todos los elementos del juego.
    ctx.clearRect(0, 0, canvas.width, canvas.height);  // Borra el fotograma anterior.

    drawBricks();                                      // Vuelve a mostrar los ladrillos activos.
    drawBall();                                        // Dibuja la pelota en su posición actual.
    drawPaddle();                                      // Dibuja la paleta.
    drawScore();                                       // Presenta el puntaje actualizado.
    collisionDetection();                              // Comprueba los impactos contra los ladrillos.

    if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) { // Detecta si la pelota llega a una pared lateral.
        dx = -dx;                                      // Cambia su dirección horizontal.
    }

    if (y + dy < ballRadius) {                         // Revisa si la pelota alcanza el borde superior.
        dy = -dy;                                      // Produce el rebote hacia abajo.
    }
    else if (y + dy > canvas.height - ballRadius) {   // Revisa si la pelota llega a la parte inferior.
        if (x > paddleX && x < paddleX + paddleWidth) { // Verifica si queda dentro del ancho de la paleta.
            dy = -dy;                                  // Hace que la pelota vuelva a subir.
        }
        else {                                         // Se ejecuta cuando la pelota no alcanza la barra.
            alert("GAME OVER");                        // Informa que la partida terminó.
            document.location.reload();                // Reinicia todos los elementos del juego.
        }
    }

    if (rightPressed && paddleX < canvas.width - paddleWidth) { // Permite desplazarse sin salir por el lado derecho.
        paddleX += 7;                                  // Aumenta la posición horizontal de la barra.
    }
    else if (leftPressed && paddleX > 0) {             // Permite desplazarse sin salir por el lado izquierdo.
        paddleX -= 7;                                  // Reduce la posición horizontal de la barra.
    }

    x += dx;                                           // Calcula la siguiente coordenada X de la pelota.
    y += dy;                                           // Calcula la siguiente coordenada Y de la pelota.
}

setInterval(draw, 10);                                 // Repite la animación cada diez milisegundos.