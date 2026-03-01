interface Student {
  name: string;
  marks: number;
}
interface StudentList {
  [index: number]: Student;
}


const students: StudentList = [
  { name: "Anil", marks: 85 },
  { name: "Sunita", marks: 90 },
  { name: "Ravi", marks: 78 }
];


for (let i = 0; i < students.length; i++) {
  console.log("Name:", students[i].name);
  console.log("Marks:", students[i].marks);
}
