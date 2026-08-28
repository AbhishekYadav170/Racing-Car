/* =========================================
   ELEMENTS
========================================= */

const startScreen =
    document.getElementById(
        "startScreen"
    );

const startBtn =
    document.getElementById(
        "startBtn"
    );

const gameOverScreen =
    document.getElementById(
        "gameOverScreen"
    );

const restartBtn =
    document.getElementById(
        "restartBtn"
    );

const pauseBtn =
    document.getElementById(
        "pauseBtn"
    );

const pauseScreen =
    document.getElementById(
        "pauseScreen"
    );

const resumeBtn =
    document.getElementById(
        "resumeBtn"
    );

const road =
    document.getElementById(
        "road"
    );

const player =
    document.getElementById(
        "player"
    );


const speedText =
    document.getElementById(
        "speed"
    );

const timeText =
    document.getElementById(
        "time"
    );

const scoreText =
    document.getElementById(
        "score"
    );

const distanceText =
    document.getElementById(
        "distance"
    );

const finalScore =
    document.getElementById(
        "finalScore"
    );

const finalDistance =
    document.getElementById(
        "finalDistance"
    );


/* =========================================
   ENEMIES
========================================= */

const enemies = [

    document.getElementById(
        "enemy1"
    ),

    document.getElementById(
        "enemy2"
    ),

    document.getElementById(
        "enemy3"
    ),

    document.getElementById(
        "enemy4"
    )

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

/*
   X = left / right

   Y = up / down

   Percentage is relative
   to the road.
*/

let playerX = 50;

let playerY = 78;


/* =========================================
   PLAYER SPEED
========================================= */

const moveAmount = 2.5;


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


    road.classList.add(
        "racing"
    );


    /*
       Reset player
    */

    updatePlayer();


    /*
       Reset enemy positions
    */

    resetEnemies();

}


/* =========================================
   RESET ENEMIES
========================================= */

function resetEnemies() {

    /*
       3 lanes
    */

    const lanes = [
        33,
        50,
        67
    ];


    /*
       Important:

       Enemy cars start far above
       the screen.

       So no immediate collision.
    */

    const positions = [

        {
            lane: 0,
            y: -250
        },

        {
            lane: 2,
            y: -600
        },

        {
            lane: 1,
            y: -950
        },

        {
            lane: 0,
            y: -1350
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
   UPDATE PLAYER
========================================= */

function updatePlayer() {

    /*
       Keep car inside road.

       Road usable area:
       23% to 77%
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
       Up/down limit.

       Player can move
       almost entire road.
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


    /*
       Convert Y to bottom.

       This makes ↑ move upward
       and ↓ move downward.
    */

    player.style.bottom =
        (100 - playerY) + "%";

}


/* =========================================
   KEYBOARD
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

                /*
                   Increase speed
                */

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

                /*
                   Brake
                */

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
   MOBILE CONTROL
========================================= */

const leftBtn =
    document.getElementById(
        "leftBtn"
    );

const rightBtn =
    document.getElementById(
        "rightBtn"
    );

const upBtn =
    document.getElementById(
        "upBtn"
    );

const downBtn =
    document.getElementById(
        "downBtn"
    );


/* =========================================
   CONTROL FUNCTION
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
       Touch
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


/* =========================================
   BUTTON ACTIONS
========================================= */

control(
    leftBtn,
    function() {

        playerX -= 4;

    }
);


control(
    rightBtn,
    function() {

        playerX += 4;

    }
);


control(
    upBtn,
    function() {

        playerY -= 4;

        speed += 3;

        if (
            speed > 160
        ) {
            speed = 160;
        }

    }
);


control(
    downBtn,
    function() {

        playerY += 4;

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

            road.style.animationPlayState =
                "paused";

        } else {

            pauseScreen.classList.remove(
                "show"
            );

            pauseBtn.textContent =
                "❚❚";

            road.style.animationPlayState =
                "running";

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
               Enemy comes towards
               player.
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
                   Send far away again.
                */

                y =
                    -300 -
                    Math.random() *
                    900;


                /*
                   Choose random lane.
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
                   Passing car gives score.
                */

                score += 100;

            }


            enemy.dataset.y =
                y;


            enemy.style.top =
                y + "px";


            /*
               Check crash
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
       Extra padding makes
       collision more realistic.
    */

    const padding = 9;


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


    road.classList.remove(
        "racing"
    );


    /*
       Small crash effect
    */

    player.style.transform =
        "translateX(-50%) rotate(-12deg)";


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
        300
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
   START LOOP
========================================= */

requestAnimationFrame(
    gameLoop
);