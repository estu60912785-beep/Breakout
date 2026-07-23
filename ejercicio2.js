// ==============================
// EJERCICIO 1
// ==============================

var canvas = document.getElementById("myCanvas");      // Localiza el canvas que se encuentra en la página.
var ctx = canvas.getContext("2d");                     // Prepara el espacio de dibujo en dos dimensiones.

ctx.beginPath();                                       // Da inicio a una nueva figura.
ctx.rect(20, 40, 50, 50);                             // Crea un cuadrado de 50x50 píxeles en la posición indicada.
ctx.fillStyle = "#FF0000";                            // Establece el color rojo para el relleno.
ctx.fill();                                            // Colorea completamente la figura.
ctx.closePath();                                       // Finaliza el dibujo del rectángulo.

ctx.beginPath();                                       // Comienza un nuevo trazado para otra figura.
ctx.arc(240, 160, 20, 0, Math.PI * 2, false);         // Dibuja un círculo con un radio de 20 píxeles.
ctx.fillStyle = "green";                              // Selecciona el color verde.
ctx.fill();                                            // Aplica el color al círculo.
ctx.closePath();                                       // Termina el trazado del círculo.

ctx.beginPath();                                       // Inicia un nuevo dibujo.
ctx.rect(160, 10, 100, 40);                           // Genera un rectángulo con las dimensiones indicadas.
ctx.strokeStyle = "rgba(0, 0, 255, 0.5)";             // Configura un borde azul con transparencia.
ctx.stroke();                                          // Dibuja únicamente el contorno de la figura.
ctx.closePath();                                       // Cierra el trazado actual.


// ==============================
// EJERCICIO 2
// ==============================

var x = canvas.width / 2;                              // Ubica la bola en el centro del ancho del canvas.
var y = canvas.height - 30;                            // Coloca la bola cerca del borde inferior.
var dx = 2;                                            // Indica cuántos píxeles avanzará horizontalmente.
var dy = -2;                                           // Indica cuántos píxeles avanzará verticalmente.

function drawBall() {                                  // Se encarga de representar la bola en pantalla.
    ctx.beginPath();                                   // Inicia un nuevo dibujo.
    ctx.arc(x, y, 10, 0, Math.PI * 2);                 // Traza una circunferencia con radio de 10 píxeles.
    ctx.fillStyle = "#0095DD";                         // Asigna el color azul a la bola.
    ctx.fill();                                        // Rellena completamente el círculo.
    ctx.closePath();                                   // Finaliza el dibujo de la bola.
}

function draw() {                                      // Ejecuta continuamente la animación.
    ctx.clearRect(0, 0, canvas.width, canvas.height);  // Limpia el canvas para evitar que queden rastros.
    drawBall();                                        // Vuelve a dibujar la bola en su nueva posición.
    x += dx;                                           // Desplaza la bola sobre el eje horizontal.
    y += dy;                                           // Desplaza la bola sobre el eje vertical.
}

setInterval(draw, 10);                                 // Repite la función draw cada 10 milisegundos.