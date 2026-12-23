# Escalada · capas técnicas para los Alpes

Web de una sola página para **Escalada**, una marca ficticia de ropa de montaña de Chamonix. La página es una ascensión: arrastras al escalador y la altitud cambia el cielo, el tiempo y la ropa que necesitas.

![Portada](docs/portada.png)
![Boletín con nieve](docs/boletin.png)

*Capturas de referencia de la versión en inglés.*

## Funcionalidades

| Sección | Qué hace |
|---|---|
| Portada | Escalador arrastrable (ratón, dedo o teclado), altitud, temperatura, viento, estrellas, nevada y capas con precio total |
| Capas | Cuatro carteles con desplazamiento horizontal y perfil de montaña que se dibuja |
| Prueba real | Vídeo de tormenta y frases heladas que el viento se lleva |
| Registro | Seis escaladores; al pasar o tocar se ven sus prendas |
| Campamento | La cremallera de la tienda se abre al hacer scroll (escritorio) |
| Viajes | Cinco cumbres dibujadas según su altitud |
| Boletín | Nieve animada que se posa en las letras y los campos, y se quita con el ratón |

Además: contador de la bolsa, diseño adaptado a móvil y soporte de «reducir movimiento».

![Escalada en arista](https://media.kolpusites.com/scree/route-snow-ridge-traverse.webp)

## Cómo abrirla

Descomprime el ZIP y abre `index.html`. Necesitas internet: las fotos, el vídeo, las fuentes y las librerías se cargan desde sus servidores.

También puedes usar un servidor local con `python3 -m http.server` y entrar en `http://localhost:8000`.

## Tecnología

HTML, CSS y JavaScript sin compilación, con GSAP 3.12.5, ScrollTrigger y Lenis 1.1.13. El diseño móvil usa media queries propias (corte en 900 px), sin Bootstrap.

## Estructura

```
index.html       estructura y textos
css/styles.css   estilos y diseño móvil
js/main.js       interacciones y animaciones
README.md    este documento
docs/        capturas
```

## Notas

Los nombres, precios, fechas y personas son de ejemplo. El formulario y la bolsa son de demostración: no envían ni cobran nada.
