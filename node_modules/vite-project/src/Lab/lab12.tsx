
enum Direction {
  Up,
  Down,
  Left,
  Right
}


enum Status {
  PENDING = "PENDING",
  SUCCESS = "SUCCESS",
  FAILED = "FAILED"
}


function printStatusOrDirection(
  value: Direction | Status
): void {
  console.log("Value is:", value);
}


let moveDirection: Direction = Direction.Up;
let currentStatus: Status = Status.SUCCESS;


printStatusOrDirection(moveDirection);
printStatusOrDirection(currentStatus);


console.log("Direction:", moveDirection); 
console.log("Status:", currentStatus);    
