let ClickSound;
let CoinX = 250;
let CoinY = 200;
let CoinSize = 20;
let Score = 0;

function preload() {
  ClickSound = loadSound("click.mp3");
}

let PlayerX = 350;
let PlayerY = 430;
let PlayerSpeed = 20;

let Words = ["STRINGS", "MEDIA", "VARIABLES", "ARRAYS", "LOOPS", "FUNCTIONS"];

let WordX = 100;
let WordY = 0;
let WordSpeed = 3;
let CurrentWord = 0;

let GameOver = false;

function setup() {
  createCanvas(500, 500);
}

function draw() {
  background(10, 20, 45);

  // Collectible coin
  fill(255, 255, 0);
  circle(CoinX, CoinY, CoinSize);

  // Move coin down the screen
  CoinY = CoinY + 2;

  // Moves the coin back
  if (CoinY > height) {
    CoinY = 0;
    CoinX = random(30, 470);
  }

  // Check if player collects coin
  let distance = dist(PlayerX, PlayerY, CoinX, CoinY);

  if (distance < 30) {
    Score++;
    CoinX = random(30, 470);
    CoinY = 0;
  }

    // Display score
  fill(255);
  textSize(20);
  textAlign(LEFT);
  text("Score: " + Score, 15, 30);

  // Background stars
  fill(255);

  circle(70, 80, 3);
  circle(400, 60, 3);
  circle(250, 180, 3);
  circle(100, 350, 3);
  circle(420, 400, 3);
  circle(300, 450, 3);

  player();

  //movement for word 
  fill(255, 80, 80);
  textSize(35);
  textAlign(CENTER);
  text(Words[CurrentWord], WordX, WordY);

  //Move word down the screen
  if (GameOver == false) {
    WordY = WordY + WordSpeed;
  }

  //Reset word when it reaches bottom
  if (WordY > height) {
    WordY = 0;
    WordX = random(100, 400);

    CurrentWord = CurrentWord + 1;

    if (CurrentWord >= Words.length) {
      CurrentWord = 0;
    }
  }

  //Check collision
  if (WordY > PlayerY - 20 && WordY < PlayerY + 30 &&
      WordX > PlayerX - 40 && WordX < PlayerX + 40) {
    GameOver = true;
  }

  //game over
  if (GameOver == true) {
    fill(255);
    textSize(45);
    text("GAME OVER", 250, 250);
  }
}

//spaceship
function player() {

  fill(150, 150, 150);
  rect(PlayerX - 15, PlayerY - 10, 30, 40);

  fill(100, 100, 100);
  circle(PlayerX - 20, PlayerY + 15, 20);

  circle(PlayerX + 20, PlayerY + 15, 20);

  fill(0, 150, 255);
  triangle(PlayerX - 10, PlayerY - 10,
           PlayerX + 10, PlayerY - 10,
           PlayerX, PlayerY - 30);
}

//player cotroller
function keyPressed() {

  if (keyCode == LEFT_ARROW) {
    PlayerX = PlayerX - PlayerSpeed;
    ClickSound.play();
  }

  else if (keyCode == RIGHT_ARROW) {
    PlayerX = PlayerX + PlayerSpeed;
    ClickSound.play();
  }

  // keep ship inside canvas
  if (PlayerX < 30) {
    PlayerX = 30;
  }

  if (PlayerX > 470) {
    PlayerX = 470;
  }
}
