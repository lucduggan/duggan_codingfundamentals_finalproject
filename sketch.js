let orbArray = [];
let numOrb = 15;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  for (let i = 0; i < numOrb; i++) {

    orbArray.push(new orbs());

  }
}

function draw() {
background(130,200,229,10);

let speed = 0.005;

myCloud(width/3,height/3);
myCloud(width/7,height/9);
myCloud(width/2,height-height/7);
myCloud(width-width/6,height-height/3);


for (let i = 0; i <orbArray.length; i++) {
  orbArray[i].update();
  drawSunRays(orbArray[i].x, orbArray[i].y, orbArray[i].d);
  orbArray[i].display();
}

}

function myCloud(x,y){
  noStroke();
  fill('white');
  circle(x+50,y,100);
  circle(x+100,y+10,70);
  circle(x-5,y+10,70);
}

function drawSunRays(x,y,d){
stroke(255,200,0);
strokeWeight(8);
let rayLength = d * 1.2;
let rayLengthTwo = rayLength-15;

//vertical ray
line(x,y-rayLength,x,y+rayLength);
//horizontal ray
line(x-rayLength,y,x+rayLength,y);
//diagonal ray 1
line(x-rayLengthTwo,y-rayLengthTwo,x+rayLengthTwo,y+rayLengthTwo);
//diagonal ray 2
line(x-rayLengthTwo,y+rayLengthTwo,x+rayLengthTwo,y-rayLengthTwo);

noStroke();
}
