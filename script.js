// Obtener el canvas y su contexto
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Configurar el tamaño del canvas
canvas.width = 800;
canvas.height = 400;

// Posición inicial del personaje
let playerX = 50;
let playerY = canvas.height / 2;

// Variables para la animación
let currentFrame = 0;
const totalFrames = 9;
let animationSpeed = 0;
const frameDelay = 7; // 60 FPS / 3 = 20 FPS de animación (muy fluido)
// Escala de renderizado (1/4 del tamaño actual)
const SCALE = 1 / 4;

// Variables de dirección
let direction = 'right'; // 'right' o 'left'
let lastDirection = 'right';

// Cargar las imágenes
const imagesRight = [];
const imagesLeft = [];
let imagesLoaded = 0;

// Precargar imágenes hacia la derecha
for (let i = 1; i <= totalFrames; i++) {
    const img = new Image();
    img.src = `images/man_right_${i}.png`;
    
    img.onload = () => {
        imagesLoaded++;
        if (imagesLoaded === totalFrames * 2) {
			playerY = (canvas.height - imagesRight[0].height * SCALE) / 2;
        }
    };
    
    imagesRight.push(img);
}

// Precargar imágenes hacia la izquierda
for (let i = 1; i <= totalFrames; i++) {
    const img = new Image();
    img.src = `images/man_left_${i}.png`;
    
    img.onload = () => {
        imagesLoaded++;
        if (imagesLoaded === totalFrames * 2) {
			playerY = (canvas.height - imagesRight[0].height * SCALE) / 2;
        }
    };
    
    imagesLeft.push(img);
}

// Función para dibujar el personaje
function drawPlayer() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Dibujar un fondo blanco
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Obtener el array de imágenes según la dirección
    const currentImages = direction === 'right' ? imagesRight : imagesLeft;
    
    // Dibujar el personaje
	if (currentImages[currentFrame] && currentImages[currentFrame].complete) {
		const frame = currentImages[currentFrame];
		ctx.drawImage(frame, playerX, playerY, frame.width * SCALE, frame.height * SCALE);
    }
}

// Función de animación principal
function animate() {
    requestAnimationFrame(animate);
    
    // Detectar cambio de dirección
    if (direction !== lastDirection) {
        currentFrame = 0; // Reiniciar con la primera imagen
        lastDirection = direction;
    }
    
    // Actualizar la animación si hay movimiento
    animationSpeed++;
    if (animationSpeed >= frameDelay) {
        animationSpeed = 0;
        
        // Solo cambiar de fotograma si hay movimiento
        if (isMovingRight || isMovingLeft) {
            currentFrame = (currentFrame + 1) % totalFrames;
        }
    }
    
    // Dibujar todo
    drawPlayer();
}

// Variables de control de movimiento
let isMovingRight = false;
let isMovingLeft = false;

// Eventos de teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        isMovingRight = true;
        direction = 'right';
    } else if (e.key === 'ArrowLeft') {
        isMovingLeft = true;
        direction = 'left';
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowRight') {
        isMovingRight = false;
    } else if (e.key === 'ArrowLeft') {
        isMovingLeft = false;
    }
});

// Loop de animación que mueve al personaje
function gameLoop() {
    if (isMovingRight) {
        playerX += 3.5;
        
        // Si el personaje se sale por la derecha, regresar a la izquierda
		if (playerX > canvas.width) {
			playerX = -(imagesRight[0] ? imagesRight[0].width * SCALE : 0);
        }
    }
    
    if (isMovingLeft) {
        playerX -= 3.5;
        
		// Si el personaje se sale por la izquierda, regresar a la derecha
		if (playerX < -(imagesLeft[0] ? imagesLeft[0].width * SCALE : 0)) {
            playerX = canvas.width;
        }
    }
    
    setTimeout(gameLoop, 16); // ~60 FPS
}

// Iniciar las animaciones
drawPlayer();
animate();
gameLoop();
