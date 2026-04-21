const shootSound = new Audio('/sounds/shoot.wav');
const hitSound = new Audio('/sounds/explosion.wav');

export const playShootSound = () => {
    shootSound.currentTime = 0;
    shootSound.play().catch(() => {});
};

export const playHitSound = () => {
    hitSound.currentTime = 0;
    hitSound.play().catch(() => {});
};



