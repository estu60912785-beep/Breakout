// ==============================
// EJERCICIO 1
// ==============================

var canvas = document.getElementById("myCanvas");      // Localiza el canvas dentro de la página.
var ctx = canvas.getContext("2d");                     // Activa las herramientas gráficas en dos dimensiones.

ctx.beginPath();                                       // Inicia el trazado de la primera figura.
ctx.rect(20, 40, 50, 50);                             // Forma un rectángulo en las coordenadas indicadas.
ctx.fillStyle = "#FF0000";                            // Selecciona el rojo como color de relleno.
ctx.fill();                                            // Colorea la parte interna del rectángulo.
ctx.closePath();                                       // Concluye el trazado actual.

ctx.beginPath();                                       // Prepara un nuevo trazado para el círculo.
ctx.arc(240, 160, 20, 0, Math.PI * 2, false);         // Genera una circunferencia completa de radio 20.
ctx.fillStyle = "green";                              // Escoge el color verde para el círculo.
ctx.fill();                                            // Pinta el interior de la figura circular.
ctx.closePath();                                       // Termina el trazado del círculo.

ctx.beginPath();                                       // Comienza el dibujo de otra figura.
ctx.rect(160, 10, 100, 40);                           // Construye un rectángulo de 100 por 40 píxeles.
ctx.strokeStyle = "rgba(0, 0, 255, 0.5)";             // Define una línea azul con transparencia.
ctx.stroke();                                          // Dibuja solamente el contorno del rectángulo.
ctx.closePath();                                       // Cierra el trazado de la figura.


// ==============================
// EJERCICIO 2
// ==============================

var ballRadius = 10;                                   // Guarda la medida utilizada como radio de la pelota.
var x = canvas.width / 2;                              // Sitúa inicialmente la pelota en el centro horizontal.
var y = canvas.height - 30;                            // Coloca la pelota cerca de la zona inferior.
var dx = 2;                                            // Controla el avance de la pelota sobre el eje X.
var dy = -2;                                           // Controla el avance de la pelota sobre el eje Y.

function drawBall() {                                  // Contiene las instrucciones para mostrar la pelota.
    ctx.beginPath();                                   // Inicia el trazado circular.
    ctx.arc(x, y, ballRadius, 0, Math.PI * 2);         // Crea el círculo usando la ubicación actual.
    ctx.fillStyle = "#0033FF";                         // Aplica un tono azul al objeto.
    ctx.fill();                                        // Rellena por completo la pelota.
    ctx.closePath();                                   // Finaliza el dibujo circular.
}


// ==============================
// EJERCICIO 3
// ==============================

// En esta sección se incorpora el cambio de dirección cuando la pelota golpea los límites del canvas.


// ==============================
// EJERCICIO 4
// ==============================

var paddleHeight = 10;                                 // Establece el grosor vertical de la barra.
var paddleWidth = 75;                                  // Establece la longitud horizontal de la barra.
var paddleX = (canvas.width - paddleWidth) / 2;        // Calcula la posición inicial centrada de la paleta.
var rightPressed = false;                              // Registra si se mantiene pulsada la flecha derecha.
var leftPressed = false;                               // Registra si se mantiene pulsada la flecha izquierda.

document.addEventListener("keydown", keyDownHandler, false); // Escucha cuándo el usuario presiona una tecla.
document.addEventListener("keyup", keyUpHandler, false);     // Escucha cuándo el usuario deja de presionarla.

function keyDownHandler(e) {                           // Examina qué tecla comenzó a pulsarse.
    if (e.keyCode == 39) {                             // Reconoce el código de la flecha hacia la derecha.
        rightPressed = true;                           // Permite que la paleta avance hacia ese lado.
    }
    else if (e.keyCode == 37) {                        // Reconoce el código de la flecha hacia la izquierda.
        leftPressed = true;                            // Permite que la paleta avance hacia ese lado.
    }
}

function keyUpHandler(e) {                             // Examina qué tecla acaba de liberarse.
    if (e.keyCode == 39) {                             // Detecta que se soltó la flecha derecha.
        rightPressed = false;                          // Suspende el desplazamiento hacia la derecha.
    }
    else if (e.keyCode == 37) {                        // Detecta que se soltó la flecha izquierda.
        leftPressed = false;                           // Suspende el desplazamiento hacia la izquierda.
    }
}

function drawPaddle() {                                // Agrupa las instrucciones para representar la paleta.
    ctx.beginPath();                                   // Inicia el trazado rectangular.
    ctx.rect(paddleX, canvas.height - paddleHeight, paddleWidth, paddleHeight); // Ubica la barra en la parte inferior.
    ctx.fillStyle = "#0095DD";                         // Selecciona el color azul de la paleta.
    ctx.fill();                                        // Pinta completamente la barra.
    ctx.closePath();                                   // Completa el dibujo de la paleta.
}


// ==============================
// EJERCICIO 5
// ==============================

// En este punto se añade la colisión con la paleta y la condición que termina la partida.


// ==============================
// EJERCICIO 6
// ==============================

var brickRowCount = 3;                                 // Indica el número de filas que tendrá la formación.
var brickColumnCount = 5;                              // Indica el número de columnas que tendrá la formación.
var brickWidth = 75;                                   // Guarda la medida horizontal de cada ladrillo.
var brickHeight = 20;                                  // Guarda la medida vertical de cada ladrillo.
var brickPadding = 10;                                 // Define la separación existente entre los bloques.
var brickOffsetTop = 30;                               // Deja un margen desde la parte superior del canvas.
var brickOffsetLeft = 30;                              // Deja un margen desde el extremo izquierdo.


// ==============================
// EJERCICIO 7
// ==============================

var bricks = [];                                       // Prepara la matriz donde se almacenarán los ladrillos.

for (var c = 0; c < brickColumnCount; c++) {           // Repite el proceso por cada columna.
    bricks[c] = [];                                    // Crea una lista interna para la columna actual.

    for (var r = 0; r < brickRowCount; r++) {          // Recorre cada fila de la columna.
        bricks[c][r] = { x: 0, y: 0, status: 1 };      // Registra posición y disponibilidad inicial del ladrillo.
    }
}

function drawBricks() {                                // Representa únicamente los ladrillos que permanecen activos.
    for (var c = 0; c < brickColumnCount; c++) {       // Recorre todas las columnas de la matriz.
        for (var r = 0; r < brickRowCount; r++) {      // Recorre todas las filas de cada columna.
            if (bricks[c][r].status == 1) {            // Verifica que el bloque todavía no haya sido destruido.
                var brickX = c * (brickWidth + brickPadding) + brickOffsetLeft; // Obtiene la ubicación horizontal.
                var brickY = r * (brickHeight + brickPadding) + brickOffsetTop; // Obtiene la ubicación vertical.

                bricks[c][r].x = brickX;               // Guarda la coordenada X calculada.
                bricks[c][r].y = brickY;               // Guarda la coordenada Y calculada.

                ctx.beginPath();                       // Abre el trazado correspondiente al ladrillo.
                ctx.rect(brickX, brickY, brickWidth, brickHeight); // Construye el bloque en su posición.
                ctx.fillStyle = "#0095DD";             // Asigna el color azul al ladrillo.
                ctx.fill();                            // Colorea toda la superficie del bloque.
                ctx.closePath();                       // Termina el trazado del ladrillo actual.
            }
        }
    }
}

function collisionDetection() {                        // Revisa si la pelota entra en contacto con algún ladrillo.
    for (var c = 0; c < brickColumnCount; c++) {       // Examina cada una de las columnas.
        for (var r = 0; r < brickRowCount; r++) {      // Examina cada una de las filas.
            var b = bricks[c][r];                      // Guarda temporalmente el bloque que se está evaluando.

            if (b.status == 1) {                       // Continúa únicamente si el ladrillo está visible.
                if (
                    x > b.x &&                         // Comprueba que la pelota sobrepasó el extremo izquierdo.
                    x < b.x + brickWidth &&            // Comprueba que aún no superó el extremo derecho.
                    y > b.y &&                         // Comprueba que está por debajo del borde superior.
                    y < b.y + brickHeight              // Comprueba que está por encima del borde inferior.
                ) {
                    dy = -dy;                          // Cambia el sentido vertical después del impacto.
                    b.status = 0;                      // Marca el ladrillo como destruido.
                }
            }
        }
    }
}

function draw() {                                      // Coordina la actualización constante de todos los elementos.
    ctx.clearRect(0, 0, canvas.width, canvas.height);  // Borra el fotograma anterior antes de generar el siguiente.

    drawBricks();                                      // Vuelve a mostrar los ladrillos disponibles.
    drawBall();                                        // Dibuja la pelota en su ubicación actual.
    drawPaddle();                                      // Dibuja la paleta en su ubicación actual.
    collisionDetection();                              // Analiza posibles impactos contra los ladrillos.

    if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) { // Anticipa el contacto con los lados.
        dx = -dx;                                      // Invierte el movimiento horizontal de la pelota.
    }

    if (y + dy < ballRadius) {                         // Verifica si la pelota alcanzará el techo.
        dy = -dy;                                      // Cambia su recorrido para dirigirla hacia abajo.
    }
    else if (y + dy > canvas.height - ballRadius) {   // Verifica si la pelota llegará a la parte inferior.
        if (x > paddleX && x < paddleX + paddleWidth) { // Determina si se encuentra dentro del ancho de la paleta.
            dy = -dy;                                  // Produce el rebote de la pelota sobre la barra.
        }
        else {                                         // Se ejecuta cuando la paleta no logra detener la pelota.
            alert("GAME OVER");                        // Informa que el jugador perdió la partida.
            document.location.reload();                // Recarga el documento y reinicia el juego.
        }
    }

    if (rightPressed && paddleX < canvas.width - paddleWidth) { // Comprueba que la barra pueda avanzar a la derecha.
        paddleX += 7;                                  // Aumenta la coordenada horizontal de la paleta.
    }
    else if (leftPressed && paddleX > 0) {             // Comprueba que la barra pueda avanzar a la izquierda.
        paddleX -= 7;                                  // Reduce la coordenada horizontal de la paleta.
    }

    x += dx;                                           // Calcula la próxima posición horizontal de la pelota.
    y += dy;                                           // Calcula la próxima posición vertical de la pelota.
}

setInterval(draw, 10);                                 // Actualiza la animación cada diez milisegundos.