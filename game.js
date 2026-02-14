let shooter = document.getElementById('shooter');
let gameArea = document.getElementById('gameArea');
let scoreElement = document.getElementById('score');
let score = 0;

let shooterPosition = { x: 380, y: 560 };
let bullets = [];
let targets = [];
let bulletSpeed = 5;
let targetSpeed = 1;

function updateShooterPosition() {
    shooter.style.left = `${shooterPosition.x}px`;
}

function createBullet() {
    let bullet = document.createElement('div');
    bullet.classList.add('bullet');
    bullet.style.left = `${shooterPosition.x + 17}px`; // center bullet
    bullet.style.bottom = `${shooterPosition.y + 40}px`;
    gameArea.appendChild(bullet);
    bullets.push(bullet);
}

function moveBullets() {
    bullets.forEach((bullet, index) => {
        let bulletBottom = parseInt(bullet.style.bottom);
        if (bulletBottom > gameArea.offsetHeight) {
            gameArea.removeChild(bullet);
            bullets.splice(index, 1);
        } else {
            bullet.style.bottom = `${bulletBottom + bulletSpeed}px`;
        }
    });
}

function createTarget() {
    let target = document.createElement('div');
    target.classList.add('target');
    let targetX = Math.random() * (gameArea.offsetWidth - 40);
    target.style.left = `${targetX}px`;
    target.style.top = `0px`;
    gameArea.appendChild(target);
    targets.push(target);
}

function moveTargets() {
    targets.forEach((target, index) => {
        let targetTop = parseInt(target.style.top);
        if (targetTop > gameArea.offsetHeight) {
            gameArea.removeChild(target);
            targets.splice(index, 1);
        } else {
            target.style.top = `${targetTop + targetSpeed}px`;
        }
    });
}

function detectCollisions() {
    bullets.forEach((bullet, bulletIndex) => {
        targets.forEach((target, targetIndex) => {
            let bulletRect = bullet.getBoundingClientRect();
            let targetRect = target.getBoundingClientRect();
            if (
                bulletRect.left < targetRect.right &&
                bulletRect.right > targetRect.left &&
                bulletRect.top < targetRect.bottom &&
                bulletRect.bottom > targetRect.top
            ) {
                // Collision detected
                gameArea.removeChild(bullet);
                gameArea.removeChild(target);
                bullets.splice(bulletIndex, 1);
                targets.splice(targetIndex, 1);
                score++;
                scoreElement.textContent = `Score: ${score}`;
            }
        });
    });
}

function gameLoop() {
    moveBullets();
    moveTargets();
    detectCollisions();
    if (Math.random() < 0.02) {
        createTarget();
    }
    requestAnimationFrame(gameLoop);
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && shooterPosition.x > 0) {
        shooterPosition.x -= 10;
        updateShooterPosition();
    } else if (e.key === 'ArrowRight' && shooterPosition.x < gameArea.offsetWidth - 40) {
        shooterPosition.x += 10;
        updateShooterPosition();
    } else if (e.key === ' ' || e.key === 'ArrowUp') {
        createBullet();
    }
});

gameLoop();
