const stars = document.getElementById("stars");

// CREATE FLOATING SPARKLES
for (let i = 0; i < 80; i++) {

    let star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay =
        Math.random() * 4 + "s";

    star.style.animationDuration =
        (2 + Math.random() * 4) + "s";

    stars.appendChild(star);

}


// COLOURFUL FIREWORKS
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let fireworks = [];
let active = false;

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


function createFirework() {

    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height * 0.6;

    let colors = [
        "#ff4da6",
        "#ffcc33",
        "#55ddff",
        "#b56cff",
        "#ff5555",
        "#55ff99",
        "#ffffff"
    ];

    let color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < 55; i++) {

        let angle = Math.random() * Math.PI * 2;
        let speed = Math.random() * 5 + 1;

        fireworks.push({

            x: x,
            y: y,

            dx: Math.cos(angle) * speed,
            dy: Math.sin(angle) * speed,

            color: color,
            life: 65

        });

    }

}


function animate() {

    ctx.clearRect(
        0, 0, canvas.width, canvas.height
    );

    if (active && Math.random() < 0.09) {

        createFirework();

    }

    for (let i = fireworks.length - 1; i >= 0; i--) {

        let f = fireworks[i];

        ctx.beginPath();

        ctx.arc(f.x, f.y, 2.5, 0, Math.PI * 2);

        ctx.fillStyle = f.color;

        ctx.fill();

        f.x += f.dx;
        f.y += f.dy;

        f.dy += 0.025;

        f.life--;

        if (f.life <= 0) {

            fireworks.splice(i, 1);

        }

    }

    requestAnimationFrame(animate);

}


// START FIREWORKS AT THE LAST SECTION
let lastPage = document.getElementById("newyear");

let observer = new IntersectionObserver(function(entries) {

    if (entries[0].isIntersecting) {

        active = true;

    } else {

        active = false;

    }

});

observer.observe(lastPage);

animate();

// PLAY BACKGROUND MUSIC

function playMusic() {
    let music = document.getElementById("bgMusic");
    music.play();
}