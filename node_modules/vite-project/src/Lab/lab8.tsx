type Point = {
  x: number;
  y: number;
};


function printPoint(point: Point): void {
  console.log("X value:", point.x);
  console.log("Y value:", point.y);
}


printPoint({ x: 10, y: 20 });
