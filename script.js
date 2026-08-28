/* =========================================
   ELEMENTS
========================================= */

const startScreen =
    document.getElementById("startScreen");

const startBtn =
    document.getElementById("startBtn");

const gameOverScreen =
    document.getElementById("gameOverScreen");

const restartBtn =
    document.getElementById("restartBtn");

const pauseBtn =
    document.getElementById("pauseBtn");

const quitBtn =
    document.getElementById("quitBtn");

const pauseScreen =
    document.getElementById("pauseScreen");

const resumeBtn =
    document.getElementById("resumeBtn");

const road =
    document.getElementById("road");

const player =
    document.getElementById("player");


/* HUD */

const speedText =
    document.getElementById("speed");

const timeText =
    document.getElementById("time");

const scoreText =
    document.getElementById("score");

const distanceText =
    document.getElementById("distance");


/* FINAL RESULTS */

const finalScore =
    document.getElementById("finalScore");

const finalDistance =
    document.getElementById("finalDistance");


/* =========================================
   ENEMIES
========================================= */

const enemies = [

    document.getElementById("enemy1"),

    document.getElementById("enemy2"),

    document.getElementById("enemy3"),

    document.getElementById("enemy4")

];


/* =========================================
   GAME VARIABLES
========================================= */

let gameRunning = false;

let paused = false;

let speed = 45;

let score = 0;

let distance = 0;

let gameTime = 0;


/* =========================================
   PLAYER POSITION
========================================= */

let playerX = 50;

let playerY = 78;


/*
   FAST STEERING
*/

const moveAmount = 6;


/* =========================================
   START GAME
========================================= */

startBtn.addEventListener(
    "click",
    startGame
);

restartBtn.addEventListener(
    "click",
    startGame
);


function startGame() {

    gameRunning = true;

    paused = false;

    speed = 45;

    score = 0;

    distance = 0;

    gameTime = 0;

    playerX = 50;

    playerY = 78;


    /* Hide screens */

    startScreen.style.display =
        "none";

    gameOverScreen.classList.remove(
        "show"
    );

    pauseScreen.classList.remove(
        "show"
    );


    pauseBtn.textContent =
        "❚❚";


    /* Reset player */

    player.style.transform =
        "translateX(-50%)";


    updatePlayer();


    /* Reset enemies */

    resetEnemies();

}


/* =========================================
   RESET ENEMIES
========================================= */

function resetEnemies() {

    const lanes = [
        33,
        50,
        67
    ];


    /*
       Enemy cars are placed
       far away from player.
    */

    const positions = [

        {
            lane: 0,
            y: -300
        },

        {
            lane: 2,
            y: -750
        },

        {
            lane: 1,
            y: -1200
        },

        {
            lane: 0,
            y: -1650
        }

    ];


    enemies.forEach(
        (enemy, index) => {

            const data =
                positions[index];


            enemy.style.left =
                lanes[data.lane] + "%";


            enemy.style.top =
                data.y + "px";


            enemy.dataset.y =
                data.y;


            enemy.dataset.lane =
                data.lane;

        }
    );

}


/* =========================================
   PLAYER POSITION
========================================= */

function updatePlayer() {

    /*
       Keep player inside road.
    */

    playerX =
        Math.max(
            23,
            Math.min(
                77,
                playerX
            )
        );


    /*
       Up/down movement.
    */

    playerY =
        Math.max(
            15,
            Math.min(
                88,
                playerY
            )
        );


    player.style.left =
        playerX + "%";


    player.style.bottom =
        (100 - playerY) + "%";

}


/* =========================================
   KEYBOARD CONTROLS
========================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (
            !gameRunning ||
            paused
        ) {
            return;
        }


        /*
           Prevent page scrolling
        */

        if (
            [
                "ArrowUp",
                "ArrowDown",
                "ArrowLeft",
                "ArrowRight"
            ].includes(event.key)
        ) {

            event.preventDefault();

        }


        switch(event.key) {


            /* LEFT */

            case "ArrowLeft":

                playerX -= moveAmount;

                break;


            /* RIGHT */

            case "ArrowRight":

                playerX += moveAmount;

                break;


            /* UP */

            case "ArrowUp":

                playerY -= moveAmount;

                speed += 2;

                if (
                    speed > 160
                ) {

                    speed = 160;

                }

                break;


            /* DOWN */

            case "ArrowDown":

                playerY += moveAmount;

                speed -= 4;

                if (
                    speed < 25
                ) {

                    speed = 25;

                }

                break;

        }


        updatePlayer();

    }
);


/* =========================================
   MOBILE BUTTONS
========================================= */

const leftBtn =
    document.getElementById("leftBtn");

const rightBtn =
    document.getElementById("rightBtn");

const upBtn =
    document.getElementById("upBtn");

const downBtn =
    document.getElementById("downBtn");


/* =========================================
   MOBILE CONTROL
========================================= */

function control(
    button,
    action
) {

    button.addEventListener(
        "click",
        function() {

            if (
                !gameRunning ||
                paused
            ) {
                return;
            }

            action();

            updatePlayer();

        }
    );


    /*
       Touch support
    */

    button.addEventListener(
        "touchstart",
        function(event) {

            event.preventDefault();

            if (
                !gameRunning ||
                paused
            ) {
                return;
            }

            action();

            updatePlayer();

        },
        {
            passive: false
        }
    );

}


/* LEFT */

control(
    leftBtn,
    function() {

        playerX -= 8;

    }
);


/* RIGHT */

control(
    rightBtn,
    function() {

        playerX += 8;

    }
);


/* UP */

control(
    upBtn,
    function() {

        playerY -= 5;

        speed += 3;

        if (
            speed > 160
        ) {

            speed = 160;

        }

    }
);


/* DOWN */

control(
    downBtn,
    function() {

        playerY += 5;

        speed -= 5;

        if (
            speed < 25
        ) {

            speed = 25;

        }

    }
);


/* =========================================
   PAUSE
========================================= */

pauseBtn.addEventListener(
    "click",
    function() {

        if (!gameRunning) {
            return;
        }


        paused =
            !paused;


        if (paused) {

            pauseScreen.classList.add(
                "show"
            );

            pauseBtn.textContent =
                "▶";

        } else {

            pauseScreen.classList.remove(
                "show"
            );

            pauseBtn.textContent =
                "❚❚";

        }

    }
);


/* =========================================
   RESUME
========================================= */

resumeBtn.addEventListener(
    "click",
    function() {

        paused = false;

        pauseScreen.classList.remove(
            "show"
        );

        pauseBtn.textContent =
            "❚❚";

    }
);


/* =========================================
   QUIT GAME
========================================= */

quitBtn.addEventListener(
    "click",
    function() {

        /*
           Stop game
        */

        gameRunning = false;

        paused = false;


        /*
           Hide other screens
        */

        pauseScreen.classList.remove(
            "show"
        );

        gameOverScreen.classList.remove(
            "show"
        );


        /*
           Reset values
        */

        speed = 45;

        score = 0;

        distance = 0;

        gameTime = 0;

        playerX = 50;

        playerY = 78;


        /*
           Reset HUD
        */

        speedText.textContent =
            "0";

        scoreText.textContent =
            "0";

        distanceText.textContent =
            "0.00";

        timeText.textContent =
            "00:00";


        /*
           Reset player
        */

        player.style.transform =
            "translateX(-50%)";


        updatePlayer();


        /*
           Reset enemies
        */

        resetEnemies();


        /*
           Show START screen
        */

        startScreen.style.display =
            "flex";

        pauseBtn.textContent =
            "❚❚";

    }
);


/* =========================================
   GAME LOOP
========================================= */

function gameLoop() {

    requestAnimationFrame(
        gameLoop
    );


    if (
        !gameRunning ||
        paused
    ) {
        return;
    }


    /* =====================================
       NATURAL SPEED
    ===================================== */

    if (
        speed < 100
    ) {

        speed += 0.025;

    }


    speedText.textContent =
        Math.floor(speed);


    /* =====================================
       DISTANCE
    ===================================== */

    distance +=
        speed * 0.00003;


    distanceText.textContent =
        distance.toFixed(2);


    /* =====================================
       SCORE
    ===================================== */

    score +=
        speed * 0.001;


    scoreText.textContent =
        Math.floor(score);


    /* =====================================
       ENEMY MOVEMENT
    ===================================== */

    enemies.forEach(
        enemy => {

            let y =
                Number(
                    enemy.dataset.y
                );


            /*
               Enemy cars move down
            */

            y +=
                speed * 0.045;


            /*
               Enemy crossed screen
            */

            if (
                y >
                window.innerHeight + 150
            ) {

                /*
                   Put enemy far above
                */

                y =
                    -400 -
                    Math.random() *
                    1000;


                /*
                   Random lane
                */

                const lane =
                    Math.floor(
                        Math.random() * 3
                    );


                const lanePositions = [
                    33,
                    50,
                    67
                ];


                enemy.dataset.lane =
                    lane;


                enemy.style.left =
                    lanePositions[lane] +
                    "%";


                /*
                   Passing enemy
                   gives bonus
                */

                score += 100;

            }


            enemy.dataset.y =
                y;


            enemy.style.top =
                y + "px";


            /*
               Check collision
            */

            checkCollision(
                enemy
            );

        }
    );

}


/* =========================================
   COLLISION
========================================= */

function checkCollision(
    enemy
) {

    if (!gameRunning) {
        return;
    }


    const playerRect =
        player.getBoundingClientRect();


    const enemyRect =
        enemy.getBoundingClientRect();


    /*
       Collision padding.

       Car ko bilkul touch karne
       par hi crash hoga.
    */

    const padding = 8;


    const collision =

        playerRect.left +
            padding
        <
        enemyRect.right -
            padding

        &&

        playerRect.right -
            padding
        >
        enemyRect.left +
            padding

        &&

        playerRect.top +
            padding
        <
        enemyRect.bottom -
            padding

        &&

        playerRect.bottom -
            padding
        >
        enemyRect.top +
            padding;


    if (collision) {

        crashGame();

    }

}


/* =========================================
   CRASH
========================================= */

function crashGame() {

    if (!gameRunning) {
        return;
    }


    gameRunning = false;


    /*
       Crash rotation
    */

    player.style.transform =
        "translateX(-50%) rotate(-12deg)";


    /*
       Show Game Over
    */

    setTimeout(
        function() {

            finalScore.textContent =
                Math.floor(score);


            finalDistance.textContent =
                distance.toFixed(2)
                + " KM";


            gameOverScreen.classList.add(
                "show"
            );


            player.style.transform =
                "translateX(-50%)";

        },
        250
    );

}


/* =========================================
   TIMER
========================================= */

setInterval(
    function() {

        if (
            !gameRunning ||
            paused
        ) {
            return;
        }


        gameTime++;


        const minutes =
            Math.floor(
                gameTime / 60
            );


        const seconds =
            gameTime % 60;


        timeText.textContent =

            String(minutes)
                .padStart(2, "0")

            + ":" +

            String(seconds)
                .padStart(2, "0");

    },
    1000
);


/* =========================================
   START GAME LOOP
========================================= */

requestAnimationFrame(
    gameLoop
);