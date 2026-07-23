// ==============================
// EJERCICIO 1
// ==============================

var canvas = document.getElementById("myCanvas");      // Busca el canvas identificado como myCanvas.
var ctx = canvas.getContext("2d");                     // Habilita las funciones de dibujo bidimensional.

ctx.beginPath();                                       // Comienza el trazado de la primera figura.
ctx.rect(20, 40, 50, 50);                             // Construye un rectángulo desde la coordenada señalada.
ctx.fillStyle = "#FF0000";                            // Selecciona el rojo como color interno.
ctx.fill();                                            // Aplica el relleno sobre la figura.
ctx.closePath();                                       // Cierra el trazado actual.

ctx.beginPath();                                       // Abre un trazado independiente para el círculo.
ctx.arc(240, 160, 20, 0, Math.PI * 2, false);         // Forma una circunferencia completa con radio 20.
ctx.fillStyle = "green";                              // Asigna el color verde a la figura.
ctx.fill();                                            // Pinta el interior de la circunferencia.
ctx.closePath();                                       // Termina el trazado circular.

ctx.beginPath();                                       // Inicia el trazado del último rectángulo.
ctx.rect(160, 10, 100, 40);                           // Crea una figura rectangular de 100 por 40 píxeles.
ctx.strokeStyle = "rgba(0, 0, 255, 0.5)";             // Configura una línea azul semitransparente.
ctx.stroke();                                          // Muestra solamente el contorno de la figura.
ctx.closePath();                                       // Finaliza el trazado del borde.


// ==============================
// EJERCICIO 2
// ==============================

var ballRadius = 10;                                   // Almacena la medida del radio de la pelota.
var x = canvas.width / 2;                              // Calcula el centro horizontal para iniciar la pelota.
var y = canvas.height - 30;                            // Sitúa la pelota cerca de la zona inferior.
var dx = 2;                                            // Indica el avance realizado sobre el eje horizontal.
var dy = -2;                                           // Indica el avance realizado sobre el eje vertical.

function drawBall() {                                  // Agrupa las instrucciones para mostrar la pelota.
    ctx.beginPath();                                   // Abre el trazado que formará el círculo.
    ctx.arc(x, y, ballRadius, 0, Math.PI * 2);         // Dibuja la pelota usando su posición y su radio.
    ctx.fillStyle = "#0095DD";                         // Escoge el azul como color de la pelota.
    ctx.fill();                                        // Colorea toda la superficie del círculo.
    ctx.closePath();                                   // Completa el trazado de la pelota.
}


// ==============================
// EJERCICIO 3
// ==============================

// En esta sección se incluye el control de colisiones con las paredes del canvas.


// ==============================
// EJERCICIO 4
// ==============================

var paddleHeight = 10;                                 // Guarda la altura que tendrá la barra.
var paddleWidth = 75;                                  // Guarda el ancho total de la barra.
var paddleX = (canvas.width - paddleWidth) / 2;        // Calcula la posición inicial centrada de la paleta.
var rightPressed = false;                              // Controla el estado de la flecha hacia la derecha.
var leftPressed = false;                               // Controla el estado de la flecha hacia la izquierda.

document.addEventListener("keydown", keyDownHandler, false); // Escucha el momento en que se pulsa una tecla.
document.addEventListener("keyup", keyUpHandler, false);     // Escucha el momento en que se libera una tecla.

function keyDownHandler(e) {                           // Procesa las teclas que el usuario mantiene presionadas.
    if (e.keyCode == 39) {                             // Reconoce el código de la flecha derecha.
        rightPressed = true;                           // Autoriza el desplazamiento hacia la derecha.
    }
    else if (e.keyCode == 37) {                        // Reconoce el código de la flecha izquierda.
        leftPressed = true;                            // Autoriza el desplazamiento hacia la izquierda.
    }
}

function keyUpHandler(e) {                             // Procesa las teclas que el usuario deja de presionar.
    if (e.keyCode == 39) {                             // Detecta que se liberó la flecha derecha.
        rightPressed = false;                          // Detiene el avance hacia la derecha.
    }
    else if (e.keyCode == 37) {                        // Detecta que se liberó la flecha izquierda.
        leftPressed = false;                           // Detiene el avance hacia la izquierda.
    }
}

function drawPaddle() {                                // Contiene el dibujo de la paleta inferior.
    ctx.beginPath();                                   // Inicia el trazado rectangular.
    ctx.rect(paddleX, canvas.height - paddleHeight, paddleWidth, paddleHeight); // Coloca la paleta en la base.
    ctx.fillStyle = "#0095DD";                         // Selecciona el color azul para la barra.
    ctx.fill();                                        // Rellena completamente la paleta.
    ctx.closePath();                                   // Finaliza el trazado de la barra.
}


// ==============================
// EJERCICIO 5
// ==============================

// En esta etapa se incorpora el rebote contra la paleta y la condición para finalizar el juego.


// ==============================
// EJERCICIO 6
// ==============================

var brickRowCount = 3;                                 // Establece cuántas filas de bloques se crearán.
var brickColumnCount = 5;                              // Establece cuántas columnas de bloques se crearán.
var brickWidth = 75;                                   // Define la medida horizontal de cada bloque.
var brickHeight = 20;                                  // Define la medida vertical de cada bloque.
var brickPadding = 10;                                 // Determina la distancia entre cada ladrillo.
var brickOffsetTop = 30;                               // Separa los ladrillos del límite superior.
var brickOffsetLeft = 30;                              // Separa los ladrillos del límite izquierdo.

var bricks = [];                                       // Prepara la matriz donde se registrarán los ladrillos.

for (var c = 0; c < brickColumnCount; c++) {           // Repite el proceso por cada columna existente.
    bricks[c] = [];                                    // Añade una nueva columna dentro de la matriz.

    for (var r = 0; r < brickRowCount; r++) {          // Repite el proceso por cada fila de la columna.
        bricks[c][r] = { x: 0, y: 0 };                 // Inicializa la ubicación de cada ladrillo.
    }
}

function drawBricks() {                                // Se encarga de representar la formación de ladrillos.
    for (var c = 0; c < brickColumnCount; c++) {       // Recorre una por una todas las columnas.
        for (var r = 0; r < brickRowCount; r++) {      // Recorre las filas correspondientes a cada columna.
            var brickX = (c * (brickWidth + brickPadding)) + brickOffsetLeft; // Obtiene la coordenada X del bloque.
            var brickY = (r * (brickHeight + brickPadding)) + brickOffsetTop; // Obtiene la coordenada Y del bloque.

            bricks[c][r].x = brickX;                   // Registra la posición horizontal calculada.
            bricks[c][r].y = brickY;                   // Registra la posición vertical calculada.

            ctx.beginPath();                           // Comienza el trazado del ladrillo actual.
            ctx.rect(brickX, brickY, brickWidth, brickHeight); // Forma el bloque según sus medidas.
            ctx.fillStyle = "#0095DD";                 // Utiliza el color azul para los ladrillos.
            ctx.fill();                                // Colorea el interior del bloque.
            ctx.closePath();                           // Completa el dibujo del ladrillo.
        }
    }
}

function draw() {                                      // Actualiza todos los elementos visibles del juego.
    ctx.clearRect(0, 0, canvas.width, canvas.height);  // Borra el fotograma anterior del canvas.

    drawBricks();                                      // Presenta nuevamente todos los ladrillos.
    drawBall();                                        // Coloca la pelota en su posición actual.
    drawPaddle();                                      // Coloca la paleta en su posición actual.

    if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) { // Anticipa el choque contra los lados.
        dx = -dx;                                      // Cambia el sentido del movimiento horizontal.
    }

    if (y + dy < ballRadius) {                         // Comprueba si la pelota alcanza el borde superior.
        dy = -dy;                                      // Envía la pelota nuevamente hacia abajo.
    }
    else if (y + dy > canvas.height - ballRadius) {   // Comprueba si la pelota desciende hasta el límite inferior.
        if (x > paddleX && x < paddleX + paddleWidth) { // Revisa si la pelota se encuentra sobre la paleta.
            dy = -dy;                                  // Produce el rebote vertical sobre la barra.
        }
        else {                                         // Se ejecuta cuando la pelota no coincide con la paleta.
            alert("GAME OVER");                        // Comunica que la partida ha terminado.
            document.location.reload();                // Vuelve a cargar el juego desde el inicio.
        }
    }

    if (rightPressed && paddleX < canvas.width - paddleWidth) { // Permite avanzar sin atravesar el extremo derecho.
        paddleX += 7;                                  // Incrementa la ubicación horizontal de la paleta.
    }
    else if (leftPressed && paddleX > 0) {             // Permite retroceder sin atravesar el extremo izquierdo.
        paddleX -= 7;                                  // Disminuye la ubicación horizontal de la paleta.
    }

    x += dx;                                           // Calcula la siguiente coordenada horizontal de la bola.
    y += dy;                                           // Calcula la siguiente coordenada vertical de la bola.
}

setInterval(draw, 10);                                 // Llama repetidamente a draw para generar el movimiento.