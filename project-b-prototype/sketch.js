let bubbles = [];

let bubbleColors = [];

let trash;
let cloud;
let child;

let selectedBubble = false;
let draggingCloud = false;

let stage = 1;
let stageStartFrame = 0;

let targetBubbleCount = 6;

let previousCategory = -1;
let sameColorCount = 0;

let targetBackground;
let flashAlpha = 0;

let bubbleSound;
let trashSound;

let ending = false;
let endingFrame = 0;
let fadeAlpha = 0;

let cloudVisible = false;
let cloudAppearFrame = 0;

let stageBlueWorries = [
  // Stage 1: Childhood
  [
    "I don't like studying, I want to play outside.",
    "Why do I have to sit for so long in school?",
    "Why do teachers only like quiet kids with good grades?",
    "I cannot focus on books.",
    "I don't like math classes.",
    "Why do I have so many extracurriculars?",
  ],

  // Stage 2: Teenage years
  [
    "Will I get into my dream high school?",
    "Peer pressure is burning me out.",
    "Why are there always so many subjects to learn?",
    "How to find my academic interest?",
    "I hate group work.",
    "Why do some people seem to pass exams without any pressure?",
    "What if I disappoint my favourite teacher?",
    "Is it true that only the first place will be remembered?",
  ],

  // Stage 3: Young adulthood
  [
    "I'm at a loss about what career path to choose.",
    "Will I find a job that I'm genuinely passionate about?",
    "Everyone else seems to have more internship experience than me.",
    "Will a college degree still be useful in the AI age?",
    "How to choose between applying to grad schools and going to work directly?",
    "Should I follow the mainstream in major choosing?",
    "What if I make the wrong career choice?",
    "How can I balance work and life?",
    "Why is it so difficult to ask for an absence?",
    "When can we stop the meaningless rat race?",
  ],
];

let stageYellowWorries = [
  // Stage 1: Childhood
  [
    "How to make new friends?",
    "Why won't they play with me?",
    "Why does my mom say she loves me but keep yelling at me?",
    "I don't want to lose my friend because of moving.",
    "My dad doesn't fulfill his promise to take me to travel.",
    "Why my parents are arguing all the time?",
  ],

  // Stage 2: Teenage years
  [
    "i don't dare feeling uncomfortable in a conversation.",
    "Why I cannot find a true friend at school?",
    "Will I still be in touch with my friends if we go on different life paths?",
    "Why teachers are not paying more attention on me??",
    "Why I'm the one who's marginalized??",
    "I'm always being rumored about my look.",
    "To fit in, I pretend to like the things I don't like.",
    "My parents don't take my mental problems seriously.",
  ],

  // Stage 3: Young adulthood
  [
    "My social cycle is too narrow.",
    "How to manage social networking based on interest?",
    "I'm afraid of intimacy.",
    "I'm stuck with studnet minds.",
    "I always people-please in relationships.",
    "How do I refuse others?",
    "After leaving school, friends are harder to make.",
    "How can I balance love and work?",
    "Will I be a good partner?",
    "How to choose between family reunions and gatherings with friends?",
  ],
];

let stageGreenWorries = [
  // Stage 1: Childhood
  [
    "Why am I different from the boy next door?",
    "My classmates call me fatty.",
    "I don't know what I'm really good at.",
    "I'm afriad to do anything on my own.",
    "I cannot control my temper.",
    "I'm unaesed about body changes.",
  ],

  // Stage 2: Teenage years
  [
    "I'm stuck in virtual reality and hates the real world.",
    "The gap between my ideal self and my real self hurts.",
    "Who am I? The me others see, or the me I feel inside?",
    "Is it my fault to be sensitive?",
    "What if I make the wrong choice?",
    "Is growing up just accepting that I’ll never be good enough?",
    "How can I become more confident?",
    "Should I follow the mainstream on social identities?",
  ],

  // Stage 3: Young adulthood
  [
    "I have no time to rest unless I take a gap year.",
    "Am I living the life I imagined?",
    "How can I become more independent?",
    "What does a meaningful life look like?",
    "How do I deal with uncertainty?",
    "Am I making the most of my time?",
    "How can I accept my imperfections?",
    "What should I prioritize in life?",
    "Internal friction traps me between ‘I know I should change’ and ‘I can’t move'.",
    "I seem to lose myself in snobbish society.",
  ],
];

let stageRedWorries = [
  // Stage 1: Childhood
  [
    "Am I a burden to the family?",
    "My family don't have money to buy fancy toys.",
    "Why I'm always moving out?",
    "Can I have my favorite toy?",
    "I'm afraid of closed people and pets' passing away.",
    "What if there's no more taking care of me because my parents are too busy?",
  ],

  // Stage 2: Teenage years
  [
    "How can I get enough sleep?",
    "Why am I always tired?",
    "Can my family afford the things I want?",
    "Why can't I stay up late?",
    "How can I take better care of myself?",
    "Will I have enough money for college?",
    "Why do I have long-term insomnia?",
    "I have no way out in a a closed loop between home and school",
  ],

  // Stage 3: Young adulthood
  [
    "Am I able to live on my own?",
    "I don’t dare get sick.",
    "I'm afraid of the age-35 threshold",
    "Will AI replace my job?",
    "Elderly care is becoming my responsibility.",
    "Work drains me so much I have no energy to live.",
    "Will I be able to afford a house?",
    "How do I manage living expenses?",
    "Can I balance my physical and mental needs?",
    "Rent eats my salary.",
  ],
];


async function setup() {
  createCanvas(1000, 600);

  // Load sound files
  bubbleSound = await loadSound("assets/bubble.mp3");
  trashSound = await loadSound("assets/trash.mp3");

  bubbleColors = [
    color(100, 170, 240),
    color(255, 220, 80),
    color(110, 200, 130),
    color(240, 100, 100),
  ];

  targetBackground = color(245, 239, 224);

  // Cloud on the upper-left
  cloud = new Cloud(330, 180);

  // Bed on the lower-right
  child = new Child(650, 430);

  // Trash can on the right of the bed
  trash = new TrashCan(920, 460, 75, 90);

  stageStartFrame = frameCount;
}


function draw() {
  // Background transition
  let currentBackground = lerpColor(
    color(245, 239, 224),
    targetBackground,
    0.08
  );

  background(currentBackground);

  // Draw the child and bed
  child.display();

  // Zzz disappears when the child starts waking up
  if (ending == false) {
    child.displayZzz();
  }

  // Hide the stage name when the ending message appears
  if (stage < 3 || frameCount - stageStartFrame < 1800) {
    displayStageName();
  }

  // Calculate the time in this stage
  let stageTime = frameCount - stageStartFrame;

  // Stage 1: wait before showing the cloud
  if (stage == 1 && stageTime >= 180) {
    cloudVisible = true;
  }

  // Stage 2 and 3: cloud appears immediately
  if (stage > 1) {
    cloudVisible = true;
  }

  if (cloudVisible == true && ending == false) {
    cloud.display();

    // Stage 1: bubbles appear gradually
    if (stage == 1) {
      if (bubbles.length < targetBubbleCount) {
        if (frameCount % 20 == 0) {
          createBubble();
        }
      }
    }

    // Stage 2 and 3: bubbles appear immediately
    if (stage > 1 && bubbles.length == 0) {
      for (let i = 0; i < targetBubbleCount; i++) {
        createBubble();
      }
    }

    for (let i = 0; i < bubbles.length; i++) {
      bubbles[i].move();
      bubbles[i].drag();
      bubbles[i].display();
    }
  }

  // Hide the trash can after the cloud is thrown away
  if (ending == false) {
    trash.display();
  }
  // Next-stage arrow appears after 30 seconds
  if (stageTime >= 1800 && stage < 3) {
    displayNextArrow();
  }

  // Ending message after 30 seconds in Stage 3
  if (stage == 3 && stageTime >= 1800) {
    displayEndingText();
  }

  // Ending animation
  if (ending == true) {
    child.grow();

    // Display the final message
    push();

    fill(100, 90, 80);
    noStroke();

    textFont("Indie Flower");
    textAlign(CENTER, CENTER);
    textSize(25);

    text("Live with the worries and obstacles in life!", width / 2, 65);

    pop();
  }
}

function nextStage() {
  stage++;

  stageStartFrame = frameCount;

  bubbles = [];

  if (stage == 2) {
    targetBubbleCount = 8;

    cloud.w = 364;
    cloud.h = 189;

    cloudVisible = true;
  }

  if (stage == 3) {
    targetBubbleCount = 10;

    cloud.w = 455;
    cloud.h = 238;

    cloudVisible = true;
  }

  for (let i = 0; i < targetBubbleCount; i++) {
    createBubble();
  }
}

function displayStageName() {
  push();

  fill(100, 90, 80);
  noStroke();

  textFont("Indie Flower");
  textAlign(LEFT, TOP);
  textSize(22);

  if (stage == 1) {
    text("Child Stage", 35, 30);
  } else if (stage == 2) {
    text("Teen Stage", 35, 30);
  } else if (stage == 3) {
    text("Youth Stage", 35, 30);
  }

  pop();
}

// Create a bubble

function createBubble() {
  let rad = random(22, 30);

  let x = cloud.x;
  let y = cloud.y;

  let canCreate = false;
  let attempts = 0;

  while (canCreate == false && attempts < 100) {
    x = cloud.x + random(-cloud.w * 0.32, cloud.w * 0.32);
    y = cloud.y + random(-cloud.h * 0.25, cloud.h * 0.25);

    canCreate = true;

    for (let i = 0; i < bubbles.length; i++) {
      let d = dist(x, y, bubbles[i].x, bubbles[i].y);

      if (d < rad + bubbles[i].rad + 10) {
        canCreate = false;
      }
    }

    attempts++;
  }

  if (canCreate == true) {
    let b = new Bubble(x, y, rad);
    bubbles.push(b);
  }
}

class Bubble {
  constructor(x, y, rad) {
    this.x = x;
    this.y = y;

    this.originalX = x;
    this.originalY = y;

    this.rad = rad;
    this.displayRad = rad;

    this.category = chooseCategory();
    this.color = bubbleColors[this.category];

    // Select the worry list for the current stage
    if (this.category == 0) {
      this.message = random(stageBlueWorries[stage - 1]);
    } else if (this.category == 1) {
      this.message = random(stageYellowWorries[stage - 1]);
    } else if (this.category == 2) {
      this.message = random(stageGreenWorries[stage - 1]);
    } else {
      this.message = random(stageRedWorries[stage - 1]);
    }

    this.isPopped = false;
    this.dragging = false;

    this.offset = random(1000);
  }

  move() {
    if (this.dragging == false && draggingCloud == false) {
      this.x =
        this.originalX +
        map(noise(this.offset + frameCount * 0.015), 0, 1, -5, 5);

      this.y =
        this.originalY +
        map(noise(this.offset + 200 + frameCount * 0.015), 0, 1, -5, 5);
    }

    // Slowly enlarge after clicking
    if (this.isPopped == true && this.displayRad < 65) {
      this.displayRad = this.displayRad + 2;
    }
  }

  display() {
    push();

    noStroke();

    // Glass sphere
    fill(red(this.color), green(this.color), blue(this.color), 100);

    circle(this.x, this.y, this.displayRad * 2);

    // Inner reflection
    fill(255, 80);
    circle(
      this.x - this.displayRad * 0.2,
      this.y - this.displayRad * 0.25,
      this.displayRad * 1.25
    );

    // Bright highlight
    fill(255, 230);
    circle(
      this.x - this.displayRad * 0.35,
      this.y - this.displayRad * 0.4,
      this.displayRad * 0.35
    );

    // Lower reflection
    fill(255, 65);
    ellipse(
      this.x + 5,
      this.y + this.displayRad * 0.45,
      this.displayRad * 0.8,
      this.displayRad * 0.25
    );

    // Text in the center of the enlarged bubble
    if (this.isPopped == true) {
      fill(30);
      textFont("Indie Flower");
      textAlign(CENTER, CENTER);
      textSize(13);
      textLeading(16);

      text(this.message, this.x - 55, this.y - 55, 110, 110);
    }

    pop();
  }

  checkMouse() {
    let d = dist(mouseX, mouseY, this.x, this.y);

    if (d < this.displayRad) {
      return true;
    } else {
      return false;
    }
  }

  dragStart() {
    this.dragging = true;
  }

  drag() {
    if (this.dragging == true) {
      this.x = mouseX;
      this.y = mouseY;

      this.originalX = mouseX;
      this.originalY = mouseY;
    }
  }

  release(trash) {
    this.dragging = false;

    if (
      this.x > trash.x - trash.w / 2 &&
      this.x < trash.x + trash.w / 2 &&
      this.y > trash.y - trash.h / 2 &&
      this.y < trash.y + trash.h / 2
    ) {
      return true;
    } else {
      this.originalX = this.x;
      this.originalY = this.y;

      return false;
    }
  }
}

// Change the background according to bubble color
function changeBackground(category) {
  targetBackground = bubbleColors[category];
}

// Select a category while avoiding long runs of the same color
function chooseCategory() {
  let category = floor(random(4));

  if (sameColorCount >= 2) {
    while (category == previousCategory) {
      category = floor(random(4));
    }
  }

  if (category == previousCategory) {
    sameColorCount++;
  } else {
    previousCategory = category;
    sameColorCount = 1;
  }

  return category;
}

// Draw the next-stage arrow
function displayNextArrow() {
  push();

  fill(80);
  noStroke();
  textAlign(CENTER, CENTER);
  textFont("Indie Flower");
  textSize(35);
  text("→", 930, 65);

  pop();
}

// Display the ending message
function displayEndingText() {
  push();

  fill(80);
  noStroke();
  textFont("Indie Flower");
  textAlign(CENTER);
  textSize(23);

  text(
    "Time to wake up! Throw the worries away and live in the moment.",
    width / 2,
    45
  );

  pop();
}

// Cloud class
class Cloud {
  constructor(x, y) {
    this.x = x;
    this.y = y;

    this.w = 330;
    this.h = 180;

    this.startX = x;
    this.startY = y;

    this.offset = random(1000);
    this.dragging = false;
  }

  display() {
    // Floating movement
    if (this.dragging == false && ending == false) {
      this.x =
        this.startX + map(noise(this.offset + frameCount * 0.01), 0, 1, -5, 5);

      this.y =
        this.startY +
        map(noise(this.offset + 100 + frameCount * 0.01), 0, 1, -5, 5);
    }

    push();

    noStroke();
    fill(255);

    // Main cloud
    ellipse(this.x, this.y, this.w, this.h);

    // Cloud bumps
    ellipse(
      this.x - this.w * 0.28,
      this.y - this.h * 0.1,
      this.w * 0.42,
      this.h * 0.85
    );

    ellipse(this.x, this.y - this.h * 0.28, this.w * 0.48, this.h * 0.9);

    ellipse(
      this.x + this.w * 0.28,
      this.y - this.h * 0.1,
      this.w * 0.4,
      this.h * 0.85
    );

    // Two small thought bubbles
    fill(255);
    circle(this.x + this.w * 0.38, this.y + this.h * 0.58, 20);
    circle(this.x + this.w * 0.46, this.y + this.h * 0.75, 12);

    pop();
  }

  checkMouse() {
    let d = dist(mouseX, mouseY, this.x, this.y);

    if (d < this.w * 0.45) {
      return true;
    } else {
      return false;
    }
  }

  moveCloud() {
    let dx = mouseX - pmouseX;
    let dy = mouseY - pmouseY;

    this.x = this.x + dx;
    this.y = this.y + dy;

    this.startX = this.x;
    this.startY = this.y;

    // Move all bubbles together with the cloud
    for (let i = 0; i < bubbles.length; i++) {
      bubbles[i].x = bubbles[i].x + dx;
      bubbles[i].y = bubbles[i].y + dy;

      bubbles[i].originalX = bubbles[i].x;
      bubbles[i].originalY = bubbles[i].y;
    }
  }
}

// Trash can class
class TrashCan {
  constructor(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;

    this.open = false;
    this.shake = 0;
  }

  display() {
    // Check if a bubble is close
    this.open = false;

    for (let i = 0; i < bubbles.length; i++) {
      let d = dist(bubbles[i].x, bubbles[i].y, this.x, this.y);

      if (d < 100) {
        this.open = true;
      }
    }

    push();

    // Shake animation
    let shakeX = 0;

    if (this.shake > 0) {
      shakeX = random(-5, 5);
      this.shake--;
    }

    translate(shakeX, 0);

    rectMode(CENTER);
    noStroke();

    // Trash can body
    fill(175);
    rect(this.x, this.y, this.w, this.h, 12);

    fill(200);
    rect(this.x, this.y + 5, this.w - 15, this.h - 20, 8);

    stroke(130);
    strokeWeight(3);

    line(this.x - 20, this.y - 30, this.x - 20, this.y + 30);
    line(this.x, this.y - 30, this.x, this.y + 30);
    line(this.x + 20, this.y - 30, this.x + 20, this.y + 30);

    // Lid opens when a bubble approaches
    push();

    if (this.open == true) {
      translate(this.x, this.y - this.h / 2 - 10);
      rotate(-0.5);
      fill(130);
      noStroke();
      rect(0, 0, this.w + 15, 18, 5);
    } else {
      fill(130);
      noStroke();
      rect(this.x, this.y - this.h / 2 - 5, this.w + 15, 18, 5);
    }

    pop();

    fill(100);
    rect(this.x, this.y - this.h / 2 - 16, 32, 8, 4);

    pop();
  }

  checkMouse() {
    if (
      mouseX > this.x - this.w / 2 &&
      mouseX < this.x + this.w / 2 &&
      mouseY > this.y - this.h / 2 - 20 &&
      mouseY < this.y + this.h / 2
    ) {
      return true;
    } else {
      return false;
    }
  }

  click() {
    this.shake = 20;
  }
}

// Sleeping child class

class Child {
  constructor(x, y) {
    this.x = x;
    this.y = y;

    this.size = 1;
    this.eyeOpen = false;
  }

  display() {
    push();

    translate(this.x, this.y);
    rotate(-0.45);
    scale(this.size);

    rectMode(CENTER);

    // Wooden bed frame
    noStroke();
    fill(190, 155, 115);
    rect(0, 0, 300, 155, 12);

    // Mattress
    fill(245, 235, 215);
    rect(0, -5, 275, 130, 12);

    // Headboard
    fill(180, 140, 100);
    rect(140, -5, 22, 155, 8);

    // Pillow
    push();
    translate(95, -35);
    rotate(HALF_PI);
    fill(238, 225, 200);
    rect(25, 0, 90, 55, 12);
    pop();

    // Blanket
    fill(225, 211, 185);
    rect(-25, -5, 200, 130, 25);

    // Head
    push();
    translate(85, -15);
    rotate(HALF_PI);

    // Face
    fill(245, 205, 175);
    ellipse(0, 0, 48, 48);

    // Short hair
    fill(75, 55, 45);
    arc(0, -5, 52, 52, PI, TWO_PI);
    ellipse(-21, -5, 15, 25);
    ellipse(21, -5, 15, 22);

    // Eyes
    stroke(70, 50, 45);
    strokeWeight(2);

    if (this.eyeOpen == false) {
      noFill();
      arc(-10, 5, 10, 5, 0, PI);
      arc(10, 5, 10, 5, 0, PI);
    } else {
      // Open eyes
      noStroke();
      fill(70, 50, 45);
      circle(-10, 5, 7);
      circle(10, 5, 7);

      // Small white highlights inside the eyes
      fill(255);
      circle(-11, 3, 2.5);
      circle(9, 3, 2.5);
    }

    // Nose
    noStroke();
    fill(220, 145, 125);
    circle(0, 11, 3);

    pop();

    pop();
  }

  displayZzz() {
    push();

    translate(this.x, this.y);
    rotate(-0.6);

    fill(120, 110, 130);
    noStroke();
    textFont("Indie Flower");
    textAlign(CENTER, CENTER);
    textSize(22);

    let z = map(sin(frameCount * 0.05), -1, 1, 0, 8);

    text("Zzz", 130, -75 - z);

    pop();
  }

  grow() {
    if (this.size < 2.2) {
      this.size = this.size + 0.005;
    }

    if (frameCount - endingFrame > 120) {
      this.eyeOpen = true;
    }
  }
}

// Mouse interaction
function mousePressed() {
  // Click the trash can
  if (trash.checkMouse()) {
    trash.click();
    return;
  }

  // Click the next-stage arrow
  if (stage < 3) {
    let stageTime = frameCount - stageStartFrame;

    if (stageTime >= 1800) {
      if (mouseX > 890 && mouseY < 110) {
        nextStage();
        return;
      }
    }
  }

  // Drag the whole cloud at the end
  if (stage == 3 && frameCount - stageStartFrame >= 1800) {
    if (cloud.checkMouse()) {
      draggingCloud = true;
      return;
    }
  }

  // Select a bubble
  for (let i = bubbles.length - 1; i >= 0; i--) {
    if (bubbles[i].checkMouse()) {
      selectedBubble = bubbles[i];
      selectedBubble.dragStart();

      selectedBubble.isPopped = true;
      changeBackground(selectedBubble.category);

      // Play bubble sound
      bubbleSound.play();

      break;
    }
  }
}

function mouseDragged() {
  if (draggingCloud == true) {
    cloud.moveCloud();
  }
}

function mouseReleased() {
  // Release the whole cloud
  if (draggingCloud == true) {
    draggingCloud = false;
    cloud.dragging = false;

    if (dist(cloud.x, cloud.y, trash.x, trash.y) < 180) {
      ending = true;
      endingFrame = frameCount;

      // Remove all bubbles
      bubbles = [];

      // Hide the cloud
      cloudVisible = false;

      // Reset background
      targetBackground = color(245, 239, 224);
    }

    return;
  }

  // Release a bubble
  if (selectedBubble != false) {
    let isInTrash = selectedBubble.release(trash);

    if (isInTrash == true) {
      let index = bubbles.indexOf(selectedBubble);
      bubbles.splice(index, 1);

      // Play trash can sound
      trashSound.play();

      createBubble();
    }

    selectedBubble = false;
  }
}
