class orbs {

 constructor(){
 this.x = random(width);
 this.y = random(height);
 this.d = random (20,40);

 this.noiseX = random(-1000,1000);
 this.noiseY = random(-1000,1000);
 this.noiseD = random(-1000,1000);

this.r = 255;
this.g = 231;
this.b = 0;

}


display() {
  noStroke();
  fill(this.r, this.g, this.b);
  circle(this.x,this.y,this.d);
}

update() {

 this.noiseX += 0.005;
 this.noiseY += 0.005;
 this.noiseD += 0.005;

 this.x = this.x + map(noise(this.noiseX), 0,1,-1,1);
 this.y = this.y + map(noise(this.noiseY),0,1, -1,1);
 this.d = this.d + map(noise(this.noiseD),0,1,-0.5,0.5);

 if (this.x<0)this.x=0;
 if (this.x>width)this.x=width;
 if (this.y<0)this.y=0;
 if (this.y>height)this.y=height;

}

}