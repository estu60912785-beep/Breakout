// ==========================================
// EJERCICIO 10 MODIFICADO
// Fondo de un solo color
// Ladrillos rojos y verdes
// Una pelota rosada
// Barra inferior verde
// Sin corazones
// ==========================================

var canvas = document.getElementById("myCanvas");
var ctx = canvas.getContext("2d");

// --------------------------
// CONFIGURACIÓN GENERAL
// --------------------------

var backgroundColor = "#d9f2ff"; // Fondo celeste de un solo color

// --------------------------
// PELOTA
// --------------------------

var ballRadius = 10;
var x = canvas.width / 2;
var y = canvas.height - 35;
var dx = 2;
var dy = -2;

// --------------------------
// BARRA INFERIOR
// --------------------------

var paddleHeight = 12;
var paddleWidth = 100;
var paddleX = (canvas.width - paddleWidth) / 2;

var rightPressed = false;
var leftPressed = false;

// --------------------------
// LADRILLOS
// --------------------------

// 6 ladrillos por fila y 4 filas
var brickRowCount = 6;
var brickColumnCount = 4;

var brickWidth = 65;
var brickHeight = 24;
var brickPadding = 7;
var brickOffsetTop = 35;
var brickOffsetLeft = 22;

// --------------------------
// PUNTAJE Y VIDAS
// --------------------------

var score = 0;
var lives = 3;

// --------------------------
// CREAR LOS LADRILLOS
// --------------------------

var bricks = [];

for (var c = 0; c < brickColumnCount; c++) {
    bricks[c] = [];

    for (var r = 0; r < brickRowCount; r++) {
        bricks[c][r] = {
            x: 0,
            y: 0,
            status: 1
        };
    }
}

// --------------------------
// CONTROLES
// --------------------------

document.addEventListener("keydown", keyDownHandler, false);
document.addEventListener("keyup", keyUpHandler, false);
document.addEventListener("mousemove", mouseMoveHandler, false);

function keyDownHandler(e) {
    if (e.keyCode === 39) {
        rightPressed = true;
    } else if (e.keyCode === 37) {
        leftPressed = true;
    }
}

function keyUpHandler(e) {
    if (e.keyCode === 39) {
        rightPressed = false;
    } else if (e.keyCode === 37) {
        leftPressed = false;
    }
}

function mouseMoveHandler(e) {
    var rect = canvas.getBoundingClientRect();
    var relativeX = e.clientX - rect.left;

    if (relativeX > 0 && relativeX < canvas.width) {
        paddleX = relativeX - paddleWidth / 2;

        if (paddleX < 0) {
            paddleX = 0;
        }

        if (paddleX > canvas.width - paddleWidth) {
            paddleX = canvas.width - paddleWidth;
        }
    }
}

// --------------------------
// DIBUJAR EL FONDO
// --------------------------

function drawBackground() {
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// --------------------------
// DIBUJAR LA PELOTA ROSADA
// --------------------------

function drawBall() {
    ctx.beginPath();
    ctx.arc(x, y, ballRadius, 0, Math.PI * 2);

    ctx.fillStyle = "#ff69b4";
    ctx.fill();

    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.closePath();
}

// --------------------------
// DIBUJAR LA BARRA VERDE
// --------------------------

function drawPaddle() {
    ctx.beginPath();

    ctx.rect(
        paddleX,
        canvas.height - paddleHeight - 5,
        paddleWidth,
        paddleHeight
    );

    ctx.fillStyle = "#22b833";
    ctx.fill();

    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.closePath();
}

// --------------------------
// DIBUJAR LOS LADRILLOS
// --------------------------

function drawBricks() {
    for (var c = 0; c < brickColumnCount; c++) {
        for (var r = 0; r < brickRowCount; r++) {

            if (bricks[c][r].status === 1) {
                var brickX =
                    r * (brickWidth + brickPadding) + brickOffsetLeft;

                var brickY =
                    c * (brickHeight + brickPadding) + brickOffsetTop;

                bricks[c][r].x = brickX;
                bricks[c][r].y = brickY;

                ctx.beginPath();
                ctx.rect(brickX, brickY, brickWidth, brickHeight);

                // Alternar rojo y verde
                if ((r + c) % 2 === 0) {
                    ctx.fillStyle = "#22c936";
                } else {
                    ctx.fillStyle = "#f23838";
                }

                ctx.fill();

                ctx.strokeStyle = "black";
                ctx.lineWidth = 2;
                ctx.stroke();

                ctx.closePath();
            }
        }
    }
}

// --------------------------
// DETECTAR COLISIÓN
// --------------------------

function collisionDetection() {
    for (var c = 0; c < brickColumnCount; c++) {
        for (var r = 0; r < brickRowCount; r++) {

            var b = bricks[c][r];

            if (b.status === 1) {
                if (
                    x + ballRadius > b.x &&
                    x - ballRadius < b.x + brickWidth &&
                    y + ballRadius > b.y &&
                    y - ballRadius < b.y + brickHeight
                ) {
                    dy = -dy;
                    b.status = 0;
                    score++;

                    if (score === brickRowCount * brickColumnCount) {
                        alert("¡GANASTE!");
                        document.location.reload();
                    }

                    return;
                }
            }
        }
    }
}

// --------------------------
// MOSTRAR PUNTAJE
// --------------------------

function drawScore() {
    ctx.font = "bold 16px Arial";
    ctx.fillStyle = "black";
    ctx.fillText("Puntaje: " + score, 8, 21);
}

// --------------------------
// MOSTRAR VIDAS COMO NÚMERO
// SIN CORAZONES
// --------------------------

function drawLives() {
    ctx.font = "bold 16px Arial";
    ctx.fillStyle = "black";
    ctx.fillText("Vidas: " + lives, canvas.width - 75, 21);
}

// --------------------------
// REINICIAR POSICIONES
// --------------------------

function resetPositions() {
    x = canvas.width / 2;
    y = canvas.height - 35;
    dx = 2;
    dy = -2;

    paddleX = (canvas.width - paddleWidth) / 2;
}

// --------------------------
// FUNCIÓN PRINCIPAL
// --------------------------

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawBackground();
    drawBricks();
    drawBall();
    drawPaddle();
    drawScore();
    drawLives();

    collisionDetection();

    // Rebote lateral
    if (
        x + dx > canvas.width - ballRadius ||
        x + dx < ballRadius
    ) {
        dx = -dx;
    }

    // Rebote superior
    if (y + dy < ballRadius) {
        dy = -dy;
    }

    // Parte inferior
    else if (
        y + dy > canvas.height - paddleHeight - ballRadius - 5
    ) {
        if (
            x > paddleX &&
            x < paddleX + paddleWidth
        ) {
            dy = -Math.abs(dy);
        } else if (y + dy > canvas.height - ballRadius) {
            lives--;

            if (lives <= 0) {
                alert("GAME OVER");
                document.location.reload();
                return;
            } else {
                resetPositions();
            }
        }
    }

    // Movimiento de la barra
    if (
        rightPressed &&
        paddleX < canvas.width - paddleWidth
    ) {
        paddleX += 7;
    } else if (
        leftPressed &&
        paddleX > 0
    ) {
        paddleX -= 7;
    }

    if (paddleX < 0) {
        paddleX = 0;
    }

    if (paddleX > canvas.width - paddleWidth) {
        paddleX = canvas.width - paddleWidth;
    }

    // Movimiento de la pelota
    x += dx;
    y += dy;

    requestAnimationFrame(draw);
}

// --------------------------
// INICIAR EL JUEGO
// --------------------------

draw();