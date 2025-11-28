let dotsize;
function setup() {
  createCanvas(400, 400);
  colorMode(HSL,1)
  noStroke()
  dotsize = random(0.2,0.4)
}
 function cosn(v){
  return cos( v * TWO_PI) *0.5 +0.5
 }
 function invCosn(v){
  return 1 - cosn(v);
 }

function draw() {
  
  let frames = 1000;
  
  let radius = sqrt(0.5)+dotsize;
  let PHI = (1 + sqrt(5))/2;
  let t = fract(frameCount/ frames);
  scale(width,height)
  background(0);
  fill(1)
  let count = 9000 //*invCosn(t);
  for(let i =0;i<count; i++){
    let f = i/count;
    let a = i/PI - i/PHI ;
    let dist = f * radius
    let x = 0.5 + cos(a * TWO_PI) * dist;
    let y =0.5 + sin(a * TWO_PI) * dist;
    let sig =pow(cosn(f - t * 15 ),3);
    let r = sig * f *dotsize;
    let hue=fract(f * 0.6 + t) ;
    let sat =1;
    let light= 0.5 *sig +0.3;
    let clr =color(hue,sat,light)
    fill(clr)
    circle(x,y,r)
  }

 
}
