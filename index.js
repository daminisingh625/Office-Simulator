// let canvas = document.getElementById('canvas');
// let ctx = canvas.getContext('2d');
// canvas.width = window.innerWidth * 0.4;   // match your 40vw
// canvas.height = window.innerHeight * 0.9;


// // Debug click tool to get coordinates
// canvas.addEventListener('click', (e) => {
//   console.log(e.offsetX, e.offsetY);
// });

// // Section definition
// const section = {
//   name: "Cabin 1",
//   x: 0,
//   y: 0,
//   width: 611,
//   height: 160
// };
// const section2 = {
//   name: "Hall",
//   x: 0,
//   y: 160,
//   width: 328,
//   height: 374
// }
// //section3

// const section3 = {
//   name: "Chill Zone",
//   x: 0,
//   y: 532,
//   width: 158,
//   height: 131
// }
// //section4

// const section4 = {
//   name: "Cafe",
//   x: 157,
//   y: 533,
//   width: 171,
//   height: 131
// }
// // Wall definition
// const wall = {
//   x1: 0,
//   y1: 157,
//   x2: 231,
//   y2: 157
// };


// const wall2 = {
//   x1: 53,
//   y1: 532,
//   x2: 257,
//   y2: 530
// }

// const wall3 = {
//   x1: 155,
//   y1: 534,
//   x2: 155,
//   y2: 668
// }

// const wall4 = {
//   x1: 0,
//   y1: 157,
//   x2: 231,
//   y2: 157
// }
// //player made 
// const player = {
//   x: 20, 
//   y: 20, 
//   radius: 10,
//   speed: 5
// };

// // Draw everything
// function drawScene() {
//   // Draw section background
//   ctx.fillStyle = '#859feeff';
//   ctx.fillRect(section.x, section.y, section.width, section.height);
//   // Draw section label
//   ctx.fillStyle = "black";
//   ctx.font = "14px Arial";
//   ctx.fillText(section.name, section.x + 10, section.y + 18);

//   ctx.fillStyle = '#3b4a75ff';
//   ctx.fillRect(section2.x, section2.y, section2.width, section2.height);
//   //section2 label 
//   ctx.fillStyle = "black";
//   ctx.font = "14px Arial";
//   ctx.fillText(section2.name, section2.x + 10, section2.y + 18);


//   ctx.fillStyle = '#c1e775ff';
//   ctx.fillRect(section3.x, section3.y, section3.width, section3.height);
//   //section3 label 
//   ctx.fillStyle = "black";
//   ctx.font = "14px Arial";

//   ctx.fillStyle = '#75dce7ff';
//   ctx.fillRect(section4.x, section4.y, section4.width, section4.height);
//   //section4.label 
//   ctx.fillStyle = "black";
//   ctx.font = "14px Arial";

//   // Draw wall
//   ctx.beginPath();
//   ctx.moveTo(wall.x1, wall.y1);
//   ctx.lineTo(wall.x2, wall.y2);
//   ctx.strokeStyle = "black";
//   ctx.lineWidth = 10;
//   ctx.stroke();

//   //wall2

//   ctx.beginPath();
//   ctx.moveTo(wall2.x1, wall2.y1);
//   ctx.lineTo(wall2.x2, wall2.y2);
//   ctx.strokeStyle = "black";
//   ctx.lineWidth = 10;
//   ctx.stroke();


//   //wall3

//    ctx.beginPath();
//   ctx.moveTo(wall3.x1, wall3.y1);
//   ctx.lineTo(wall3.x2, wall3.y2);
//   ctx.strokeStyle = "black";
//   ctx.lineWidth = 10;
//   ctx.stroke();

//   //drawplayer 
//   drawPlayer();
// }

// // Initial render
// drawScene();


// function drawPlayer() {
//   ctx.beginPath();
//   ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
//   // ctx.fillStyle = "blue";
//   ctx.fill();
// }

// document.addEventListener('keydown', (e) => {
//   let nextX = player.x;
//   let nextY = player.y;

//   if (e.key === "ArrowUp") nextY -= player.speed;
//   if (e.key === "ArrowDown") nextY += player.speed;
//   if (e.key === "ArrowLeft") nextX -= player.speed;
//   if (e.key === "ArrowRight") nextX += player.speed;

//   // Step 2: Check canvas bounds
//   const withinCanvas =
//     nextX - player.radius >= 0 &&
//     nextX + player.radius <= canvas.width &&
//     nextY - player.radius >= 0 &&
//     nextY + player.radius <= canvas.height;

//   // Step 3: Check wall collision
//   const touchingWall =
//     nextY + player.radius >= wall.y1 &&
//     nextY - player.radius <= wall.y1 &&
//     nextX >= wall.x1 &&
//     nextX <= wall.x2;

//   if (withinCanvas && !touchingWall) {
//     player.x = nextX;
//     player.y = nextY;
//   }

//   drawScene();
// });

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth * 0.4;
canvas.height = window.innerHeight * 0.9;

// Debug click tool
canvas.addEventListener('click', (e) => {
  console.log(e.offsetX, e.offsetY);
});

// Sections
const sections = [
  { name: "Cabin 1", x: 0, y: 0, width: 611, height: 160, color: '#859feeff' },
  { name: "Hall", x: 0, y: 160, width: 4008, height: 374, color: '#3b4a75ff' },
  { name: "Chill Zone", x: 0, y: 532, width: 158, height: 131, color: '#c1e775ff' },
  { name: "Cafe", x: 157, y: 533, width: 230, height: 131, color: '#75dce7ff' }
];

const walls = [
  { x1: 0, y1: 157, x2: 231, y2: 157 },   // horizontal
  { x1: 53, y1: 532, x2: 257, y2: 532 },  // fixed horizontal 
  { x1: 155, y1: 534, x2: 155, y2: 668 }, // vertical
  { x1: 0, y1: 157, x2: 231, y2: 157 }    // duplicate horizontal
];

const player = {
  x: 20,
  y: 20,
  radius: 10,
  speed: 5
};

// Draw everything
function drawScene() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  sections.forEach(drawSection);
  drawWalls();
  drawPlayer();
}

function drawSection(sec) {
  ctx.fillStyle = sec.color;
  ctx.fillRect(sec.x, sec.y, sec.width, sec.height);
  ctx.fillStyle = "black";
  ctx.font = "14px Arial";
  ctx.fillText(sec.name, sec.x + 10, sec.y + 18);
}

function drawWalls() {
  ctx.strokeStyle = "black";
  ctx.lineWidth = 10;
  walls.forEach(w => {
    ctx.beginPath();
    ctx.moveTo(w.x1, w.y1);
    ctx.lineTo(w.x2, w.y2);
    ctx.stroke();
  });
}

function drawPlayer() {
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
  ctx.fillStyle = "blue";
  ctx.fill();
}

// Wall collision logic with ±1px tolerance
function isCollidingWithWall(x, y, radius, wall) {
  const isHorizontal = Math.abs(wall.y1 - wall.y2) < 2;
  const isVertical = Math.abs(wall.x1 - wall.x2) < 2;

  if (isHorizontal) {
    return (
      y + radius >= wall.y1 - 1 &&
      y - radius <= wall.y1 + 1 &&
      x >= Math.min(wall.x1, wall.x2) &&
      x <= Math.max(wall.x1, wall.x2)
    );
  }

  if (isVertical) {
    return (
      x + radius >= wall.x1 - 1 &&
      x - radius <= wall.x1 + 1 &&
      y >= Math.min(wall.y1, wall.y2) &&
      y <= Math.max(wall.y1, wall.y2)
    );
  }

  return false;
}

// Movement logic
document.addEventListener('keydown', (e) => {
  let nextX = player.x;
  let nextY = player.y;

  if (e.key === "ArrowUp") nextY -= player.speed;
  if (e.key === "ArrowDown") nextY += player.speed;
  if (e.key === "ArrowLeft") nextX -= player.speed;
  if (e.key === "ArrowRight") nextX += player.speed;

  const withinCanvas =
    nextX - player.radius >= 0 &&
    nextX + player.radius <= canvas.width &&
    nextY - player.radius >= 0 &&
    nextY + player.radius <= canvas.height;

  const touchingAnyWall = walls.some(w =>
    isCollidingWithWall(nextX, nextY, player.radius, w)
  );

  if (withinCanvas && !touchingAnyWall) {
    player.x = nextX;
    player.y = nextY;
  }

  drawScene();
});

// Initial render
drawScene();
