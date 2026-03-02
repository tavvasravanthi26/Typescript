interface Student{
  name:string;
  marks:number;
}
interface StudentList extends Array<Student>{}
const students:StudentList=[
  {name:"Sanketh",marks:80},
  {name:"Vamshi",marks:90},
  {name:"Amrutha",marks:95}
];
students.forEach((student)=>{
  console.log("Name:",student.name);
  console.log("Marks:",student.marks);
});
type PointType={
  x:number;
  y:number;
};
interface PointInterface{
  x:number;
  y:number;
}
function printPoint(point:PointType | PointInterface):void{
  console.log("x:",point.x);
  console.log("y:",point.y);
}
const p1:PointType={x:20,y:30};
const p2:PointInterface={x:40,y:50};
printPoint(p1);
printPoint(p2);              