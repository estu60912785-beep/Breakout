// ==============================
// EJERCICIO 1
// ==============================

var canvas = document.getElementById("myCanvas");      // Selecciona el canvas donde se mostrarán las figuras.
var ctx = canvas.getContext("2d");                     // Permite utilizar herramientas gráficas en dos dimensiones.

ctx.beginPath();                                       // Abre un trazado nuevo para la primera figura.
ctx.rect(20, 40, 50, 50);                             // Forma un rectángulo desde las coordenadas indicadas.
ctx.fillStyle = "#FF0000";                            // Elige el rojo como color interior.
ctx.fill();                                            // Aplica el relleno al rectángulo.
ctx.closePath();                                       // Cierra el trazado de esta figura.

ctx.beginPath();                                       // Prepara un trazado separado para el círculo.
ctx.arc(240, 160, 20, 0, Math.PI * 2, false);         // Construye una circunferencia completa de radio 20.
ctx.fillStyle = "green";                              // Configura el relleno de color verde.
ctx.fill();                                            // Pinta la parte interna del círculo.
ctx.closePath();                                       // Concluye el trazado circular.

ctx.beginPath();                                       // Inicia el dibujo de una tercera figura.
ctx.rect(160, 10, 100, 40);                           // Genera un rectángulo de 100 píxeles de ancho y 40 de alto.
ctx.strokeStyle = "rgba(0, 0, 255, 0.5)";             // Establece un contorno azul con nivel de transparencia.
ctx.stroke();                                          // Traza solamente los límites del rectángulo.
ctx.closePath();                                       // Termina el trazado del contorno.


// ==============================
// EJERCICIO 2
// ==============================

var ballRadius = 10;                                   // Guarda el radio utilizado para crear la pelota.
var x = canvas.width / 2;                              // Calcula el punto central horizontal del área.
var y = canvas.height - 30;                            // Inicia la pelota a poca distancia del límite inferior.
var dx = 2;                                            // Determina el avance de la pelota sobre el eje X.
var dy = -2;                                           // Determina el avance de la pelota sobre el eje Y.

function drawBall() {                                  // Contiene las instrucciones para representar la pelota.
    ctx.beginPath();                                   // Empieza el trazado circular.
    ctx.arc(x, y, ballRadius, 0, Math.PI * 2);         // Crea la pelota en su ubicación actual.
    ctx.fillStyle = "#0095DD";                         // Escoge un tono azul para la pelota.
    ctx.fill();                                        // Colorea completamente la circunferencia.
    ctx.closePath();                                   // Finaliza el dibujo de la pelota.
}


// ==============================
// EJERCICIO 3
// ==============================

// En esta etapa se incorpora el cambio de dirección de la pelota cuando alcanza los límites del canvas.


// ==============================
// EJERCICIO 4
// ==============================

var paddleHeight = 10;                                 // Establece el grosor vertical de la paleta.
var paddleWidth = 75;                                  // Establece la longitud horizontal de la paleta.
var paddleX = (canvas.width - paddleWidth) / 2;        // Calcula la posición necesaria para centrar la paleta.
var rightPressed = false;                              // Registra el estado de la tecla de dirección derecha.
var leftPressed = false;                               // Registra el estado de la tecla de dirección izquierda.

document.addEventListener("keydown", keyDownHandler, false); // Ejecuta una función cuando el usuario presiona una tecla.
document.addEventListener("keyup", keyUpHandler, false);     // Ejecuta una función cuando el usuario deja de presionarla.

function keyDownHandler(e) {                           // Revisa qué tecla acaba de ser pulsada.
    if (e.keyCode == 39) {                             // Identifica el código correspondiente a la flecha derecha.
        rightPressed = true;                           // Señala que debe comenzar el movimiento hacia la derecha.
    }
    else if (e.keyCode == 37) {                        // Identifica el código correspondiente a la flecha izquierda.
        leftPressed = true;                            // Señala que debe comenzar el movimiento hacia la izquierda.
    }
}

function keyUpHandler(e) {                             // Comprueba qué tecla acaba de ser liberada.
    if (e.keyCode == 39) {                             // Detecta que se dejó de pulsar la flecha derecha.
        rightPressed = false;                          // Desactiva el desplazamiento hacia la derecha.
    }
    else if (e.keyCode == 37) {                        // Detecta que se dejó de pulsar la flecha izquierda.
        leftPressed = false;                           // Desactiva el desplazamiento hacia la izquierda.
    }
}

function drawPaddle() {                                // Reúne las instrucciones necesarias para mostrar la paleta.
    ctx.beginPath();                                   // Inicia el trazado rectangular.
    ctx.rect(paddleX, canvas.height - paddleHeight, paddleWidth, paddleHeight); // Coloca la paleta sobre el límite inferior.
    ctx.fillStyle = "#0095DD";                         // Utiliza el mismo tono azul de la pelota.
    ctx.fill();                                        // Pinta toda la superficie de la paleta.
    ctx.closePath();                                   // Termina el dibujo de la barra.
}

function draw() {                                      // Controla el dibujado y movimiento de los elementos.
    ctx.clearRect(0, 0, canvas.width, canvas.height);  // Elimina el fotograma anterior antes de crear el siguiente.
    drawBall();                                        // Muestra nuevamente la pelota.
    drawPaddle();                                      // Muestra nuevamente la paleta.

    if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) { // Revisa si la pelota alcanzará una pared lateral.
        dx = -dx;                                      // Invierte el avance que se realiza sobre el eje X.
    }

    if (y + dy > canvas.height - ballRadius || y + dy < ballRadius) { // Revisa si alcanzará un límite vertical.
        dy = -dy;                                      // Invierte el avance que se realiza sobre el eje Y.
    }

    if (rightPressed && paddleX < canvas.width - paddleWidth) { // Permite avanzar mientras no se supere el extremo derecho.
        paddleX += 7;                                  // Aumenta la coordenada horizontal de la paleta.
    }
    else if (leftPressed && paddleX > 0) {             // Permite retroceder mientras no se supere el extremo izquierdo.
        paddleX -= 7;                                  // Reduce la coordenada horizontal de la paleta.
    }

    x += dx;                                           // Suma el desplazamiento horizontal a la posición de la pelota.
    y += dy;                                           // Suma el desplazamiento vertical a la posición de la pelota.
}


// ==============================
// EJERCICIO 5
// ==============================

function draw() {                                      // Sustituye la animación anterior agregando la pérdida de la partida.
    ctx.clearRect(0, 0, canvas.width, canvas.height);  // Vacía el área para actualizar correctamente el movimiento.
    drawBall();                                        // Representa la pelota en sus coordenadas actuales.
    drawPaddle();                                      // Representa la barra controlada por el jugador.

    if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) { // Anticipa el contacto con una pared lateral.
        dx = -dx;                                      // Hace que la pelota se dirija hacia el lado contrario.
    }

    if (y + dy < ballRadius) {                         // Comprueba si la pelota llegará al techo del canvas.
        dy = -dy;                                      // Produce el rebote desde la parte superior.
    }
    else if (y + dy > canvas.height - ballRadius) {   // Evalúa si la pelota está llegando a la zona inferior.
        if (x > paddleX && x < paddleX + paddleWidth) { // Revisa si la coordenada de la pelota coincide con la paleta.
            dy = -dy;                                  // Devuelve la pelota hacia arriba después del impacto.
        }
        else {                                         // Se ejecuta cuando la pelota pasa fuera del alcance de la paleta.
            alert("GAME OVER");                        // Informa al jugador que la partida terminó.
            document.location.reload();                // Recarga el documento para reiniciar todos los valores.
        }
    }

    if (rightPressed && paddleX < canvas.width - paddleWidth) { // Verifica que exista espacio antes de avanzar a la derecha.
        paddleX += 7;                                  // Mueve la paleta siete píxeles hacia ese lado.
    }
    else if (leftPressed && paddleX > 0) {             // Verifica que exista espacio antes de avanzar a la izquierda.
        paddleX -= 7;                                  // Mueve la paleta siete píxeles hacia ese lado.
    }

    x += dx;                                           // Calcula la siguiente ubicación horizontal de la pelota.
    y += dy;                                           // Calcula la siguiente ubicación vertical de la pelota.
}

setInterval(draw, 10);                                 // Solicita un nuevo fotograma cada diez milisegundos.