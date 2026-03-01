
interface User {
  readonly id: number;
  name: string;
  age?: number;   
}
const user: User = {
  id: 5,
  name: "Chiru",
  age: 20
};
console.log("ID:", user.id);
console.log("Name:", user.name);
console.log("Age:", user.age);

