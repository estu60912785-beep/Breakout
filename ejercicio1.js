var canvas = document.getElementById("myCanvas");      // Busca el elemento canvas para poder trabajar sobre él.
var ctx = canvas.getContext("2d");                     // Activa el contexto 2D donde se realizarán los dibujos.

ctx.beginPath();                                       // Comienza un nuevo dibujo independiente.
ctx.rect(20, 40, 50, 50);                             // Crea un rectángulo ubicado en las coordenadas indicadas.
ctx.fillStyle = "#FF0000";                            // Asigna el color rojo al relleno.
ctx.fill();                                            // Pinta el interior del rectángulo.
ctx.closePath();                                       // Cierra el dibujo actual.

ctx.beginPath();                                       // Inicia un nuevo dibujo para el círculo.
ctx.arc(240, 160, 20, 0, Math.PI * 2, false);         // Genera un círculo completo con radio de 20 píxeles.
ctx.fillStyle = "green";                              // Cambia el color de relleno a verde.
ctx.fill();                                            // Colorea el círculo.
ctx.closePath();                                       // Finaliza el dibujo del círculo.

ctx.beginPath();                                       // Comienza otro trazado independiente.
ctx.rect(160, 10, 100, 40);                           // Dibuja un rectángulo con dimensiones de 100x40 píxeles.
ctx.strokeStyle = "rgba(0, 0, 255, 0.5)";             // Establece un borde azul con transparencia.
ctx.stroke();                                          // Dibuja únicamente el contorno del rectángulo.
ctx.closePath();                                       // Termina el trazado actual.