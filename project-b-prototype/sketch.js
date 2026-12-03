let bubbles = [];


let blueWorries = [
  "Will I get into a good school?",
  "Can I pass my final exam?",
  "Am I smart enough?",
  "Why am I suffering from peer pressure?",
  "Will I get into my dream university?",
  "What if I disappoint my teacher?",
  "Can I keep up with everyone?",
  "Am I on the correct major path?",
  "What should I pursue in the future?",
  "Will I ever find a job I like?"
];

let yellowWorries = [
  "Will I make new friends?",
  "Why do my friends ignore me?",
  "How to get along with relatives?",
  "What if my friends leave me?",
  "Why can't I fit in?",
  "Will I find someone who can share real feelings?",
  "Am I a good listener?",
  "Why do I feel lonely?",
  "Will my relationship last?",
  "How can I spend more time with my family?"
];

let greenWorries = [
  "How kind should I be?",
  "Am I good enough?",
  "What do I really want?",
  "How can I become more confident?",
  "What if I make the wrong choice?",
  "Is selfishness a crime?",
  "How can I find my passion?",
  "Why am I always judging myself?",
  "What does success mean to me?",
  "Have I made the most of my life?"
];

let redWorries = [
  "How can I tell others that I'm hungry?",
  "Will I have enough money?",
  "Why can't my parents spend more time with me?",
  "How can I stop staying up late?",
  "Can I afford to live on my own?",
  "Will I have a safe place to live?",
  "How can I take care of my health?",
  "Will I have enough savings?",
  "Can I go to places I crave?",
  "What if I regret not taking care of myself better?"
];

// Four colors
let bubbleColors = [];

let nextMessageIndex = 0;
let trash;
let selectedBubble = false;

function setup() {
  createCanvas(1000, 600);

  bubbleColors = [
    color(100, 170, 240),  // Blue: Academics
    color(255, 220, 80),  // Yellow: Relationships
    color(110, 200, 130), // Green: Personal growth
    color(240, 100, 100)  // Red: Survival
  ];

  trash = new TrashCan(850, 475, 90, 100);

  for (let i = 0; i < 10; i++) {
    createBubble();
  }
}

function draw() {
  background(230, 220, 245);

  // Draw the white dream cloud
  drawCloud();

  // Display and move bubbles
  for (let i = 0; i < bubbles.length; i++) {
    let b = bubbles[i];

    b.drag();
    b.display();
  }

  trash.display();
}

// Draw the dream cloud
function drawCloud() {
  push();

  noStroke();
  fill(255);

  // Main cloud body
  ellipse(360, 300, 580, 230);

  // Cloud bumps
  ellipse(190, 260, 250, 220);
  ellipse(350, 205, 270, 220);
  ellipse(520, 260, 240, 200);

  pop();
}

// Check whether a point is inside an ellipse
function insideEllipse(x, y, cx, cy, w, h, margin) {
  let dx = x - cx;
  let dy = y - cy;

  let ellipseW = w / 2 - margin;
  let ellipseH = h / 2 - margin;

  if (ellipseW > 0 && ellipseH > 0) {
    if (
      dx * dx / (ellipseW * ellipseW) +
      dy * dy / (ellipseH * ellipseH) < 1
    ) {
      return true;
    }
  }

  return false;
}

// Check whether a bubble can appear inside the cloud
function insideCloud(x, y, rad) {
  let inside = false;

  if (insideEllipse(x, y, 360, 300, 580, 230, rad + 5)) {
    inside = true;
  }

  if (insideEllipse(x, y, 190, 260, 250, 220, rad + 5)) {
    inside = true;
  }

  if (insideEllipse(x, y, 350, 205, 270, 220, rad + 5)) {
    inside = true;
  }

  if (insideEllipse(x, y, 520, 260, 240, 200, rad + 5)) {
    inside = true;
  }

  return inside;
}

// Create a new bubble
function createBubble() {
  let rad = random(22, 30);

  // Try to find a position inside the cloud
  for (let attempt = 0; attempt < 300; attempt++) {
    let x = random(80, 650);
    let y = random(100, 420);

    let canCreate = true;

    // Check the cloud boundary
    if (insideCloud(x, y, rad) == false) {
      canCreate = false;
    }

    // Check whether the new bubble overlaps other bubbles
    for (let i = 0; i < bubbles.length; i++) {
      let b = bubbles[i];

      let dst = dist(x, y, b.x, b.y);

      if (dst < rad + b.rad + 8) {
        canCreate = false;
      }
    }

    // Create the bubble if the position is suitable
    if (canCreate == true) {
      let b = new Bubble(x, y, rad);
      bubbles.push(b);
      break;
    }
  }
}

class Bubble {
  constructor(x, y, rad) {
    this.x = x;
    this.y = y;

    this.originalX = x;
    this.originalY = y;

    this.rad = rad;

    // Randomly choose one of the four categories
    this.category = floor(random(4));
    this.color = bubbleColors[this.category];

    // Randomly choose a worry from the matching category
    if (this.category == 0) {
      this.message = random(blueWorries);
    } else if (this.category == 1) {
      this.message = random(yellowWorries);
    } else if (this.category == 2) {
      this.message = random(greenWorries);
    } else {
      this.message = random(redWorries);
    }

    this.dragging = false;
    this.isPopped = false;
  }

  display() {
    push();

    noStroke();
    fill(this.color);

    let size = this.rad;

    if (this.isPopped) {
      size = 65;
    }

    circle(this.x, this.y, size * 2);

    pop();

    this.displayText();
  }

  checkMouse() {
    let dst = dist(this.x, this.y, mouseX, mouseY);

    if (dst < this.rad) {
      return true;
    } else {
      return false;
    }
  }

  dragStart() {
    this.dragging = true;
  }

  drag() {
    if (this.dragging) {
      this.x = mouseX;
      this.y = mouseY;
    }
  }

  release(trash) {
    this.dragging = false;

    // Check whether the bubble is inside the trash can
    if (
      this.x > trash.x - trash.w / 2 &&
      this.x < trash.x + trash.w / 2 &&
      this.y > trash.y - trash.h / 2 &&
      this.y < trash.y + trash.h / 2
    ) {
      return true;
    } else {
      // Return to the original position
      this.x = this.originalX;
      this.y = this.originalY;

      return false;
    }
  }

  popUp() {
    this.isPopped = true;
  }

  displayText() {
    if (this.isPopped) {
      push();

      translate(this.x, this.y);

      textAlign(CENTER, CENTER);
      textSize(15);
      textLeading(18);

      noStroke();
      fill(0);

      // The text box is centered around the bubble
      text(this.message, -55, -55, 110, 110);

      pop();
    }
  }
}

class TrashCan {
  constructor(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
  }

  display() {
    push();

    rectMode(CENTER);
    noStroke();

    // Trash can body
    fill(115);
    rect(this.x, this.y, this.w, this.h, 12);

    // Front panel
    fill(145);
    rect(this.x, this.y + 5, this.w - 15, this.h - 20, 8);

    // Vertical lines on the body
    stroke(90);
    strokeWeight(4);

    line(this.x - 20, this.y - 30, this.x - 20, this.y + 30);
    line(this.x, this.y - 30, this.x, this.y + 30);
    line(this.x + 20, this.y - 30, this.x + 20, this.y + 30);

    // Trash can lid
    noStroke();
    fill(85);
    rect(this.x, this.y - this.h / 2 - 5, this.w + 15, 18, 5);

    // Lid handle
    fill(70);
    rect(this.x, this.y - this.h / 2 - 16, 32, 8, 4);

    // Bottom feet
    fill(75);
    rect(this.x - 25, this.y + this.h / 2 - 2, 15, 8, 3);
    rect(this.x + 25, this.y + this.h / 2 - 2, 15, 8, 3);

    pop();
  }
}

// Click and select a bubble
function mousePressed() {
  for (let i = bubbles.length - 1; i >= 0; i--) {
    if (bubbles[i].checkMouse()) {
      selectedBubble = bubbles[i];

      selectedBubble.dragStart();

      // Show the worry only the first time
      if (selectedBubble.isPopped == false) {
        selectedBubble.popUp();
      }

      break;
    }
  }
}

// Release bubble
function mouseReleased() {
  if (selectedBubble) {
    let isInTrash = selectedBubble.release(trash);

    if (isInTrash) {
      // Remove the old bubble
      let index = bubbles.indexOf(selectedBubble);
      bubbles.splice(index, 1);

      // Create a new bubble
      createBubble();
    }

    selectedBubble = false;
  }
}
