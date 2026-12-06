const Engine = Matter.Engine;
const World = Matter.World;
const Bodies = Matter.Bodies;
const Constraint = Matter.Constraint;
var poly, ground, stand1, stand2, polygon, engine, world;

function preload(){

  

}

function setup() {
  
  createCanvas(1200,600);
  
  engine = Engine.create();
  world = engine.world;
  Engine.run(engine);

  ground = new Ground();

  stand1 = new Stand(490,350,250,10);
  stand2 = new Stand(800,200,200,10);
 
  
  block1 = new Box(400,275,30,40);
  block2 = new Box(430,275,30,40);
  block3 = new Box(460,275,30,40);
  block4 = new Box(490,275,30,40);
  block5 = new Box(520,275,30,40);
  block6 = new Box(550,275,30,40);
  block7 = new Box(580,275,30,40);
  block8 = new Box (430,235,30,40);
  block9 = new Box(460,235,30,40);
  block10 = new Box(490,235,30,40);
  block11 = new Box(520,235,30,40);
  block12 = new Box(550,235,30,40);
  block13 = new Box(460,195,30,40);
  block14 = new Box(490,195,30,40);
  block15 = new Box(520,195,30,40);
  block16 = new Box(490,155,30,40);

  blocks1 = new Box(740,175,30,40);
  blocks2 = new Box(770,175,30,40);
  blocks3 = new Box(800,175,30,40);
  blocks4 = new Box(830,175,30,40);
  blocks5 = new Box(860,175,30,40);
  blocks6 = new Box(770,135,30,40);
  blocks7 = new Box(800,135,30,40);
  blocks8 = new Box(830,135,30,40);
  blocks9 = new Box(800,95,30,40);

  poly = Bodies.circle(50,200,20 ,{density:2});
  World.add(world, poly);

  slingShot = new Slingshot(this.poly, {x:150, y:400})


}

function draw() {
  background("lightgray");  
  textSize(20);
  fill("gray");
  text("Press space to get a chance",100,30);

  ground.display();

  stand1.display();
  stand2.display();

  slingShot.display();

  strokeWeight(0);
  stroke(0);
  fill("skyblue");
  block1.display();
  block2.display();
  block3.display();
  block4.display();
  block5.display();
  block6.display();
  block7.display();
  // stage 2
  fill("yellow");
  block8.display();
  block9.display();
  block10.display();
  block11.display();
  block12.display();
  // stage 3
  fill("blue");
  block13.display();
  block14.display();
  block15.display();
  // stage 4
  fill("magenta");
  block16.display();

   // stand2 
  // stage 1
  fill("gold");
  blocks1.display();
  blocks2.display();
  blocks3.display();
  blocks4.display();
  blocks5.display();
  // stage2
  fill("purple");
  blocks6.display();
  blocks7.display();
  blocks8.display();

  fill("pink")
  blocks9.display();

  imageMode(CENTER)
  
  push();
  translate(poly.position.x, poly.position.y);
  rotate(poly.angle);
  fill("orange");
  stroke("black");
  strokeWeight(2);
  beginShape();
  for (let i = 0; i < 6; i++) {
    vertex(20*cos(i*TWO_PI/6), 20*sin(i*TWO_PI/6));
  }
  endShape(CLOSE);
  pop();


  
}


function mouseDragged() {
  if (slingShot.sling.bodyA) {
    Matter.Body.setPosition(poly, {x:mouseX, y:mouseY});
  }
}

function mouseReleased() {
  if (slingShot.sling.bodyA) {
    const anchor = slingShot.pointB;
    const pos = poly.position;
    Matter.Body.setVelocity(poly, {
      x: (anchor.x - pos.x) * 0.15,
      y: (anchor.y - pos.y) * 0.15
    });
    slingShot.fly();
  }
}

function keyPressed() {
  if (keyCode === 32) {
    Matter.Body.setPosition(poly, {x:150, y:400});
    Matter.Body.setVelocity(poly, {x:0, y:0});
    Matter.Body.setAngularVelocity(poly, 0);
    slingShot.attach(poly);
  }
}
