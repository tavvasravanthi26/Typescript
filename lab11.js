var students = [
    { name: "Sanketh", marks: 80 },
    { name: "Vamshi", marks: 90 },
    { name: "Amrutha", marks: 95 }
];
students.forEach(function (student) {
    console.log("Name:", student.name);
    console.log("Marks:", student.marks);
});
function printPoint(point) {
    console.log("x:", point.x);
    console.log("y:", point.y);
}
var p1 = { x: 20, y: 30 };
var p2 = { x: 40, y: 50 };
printPoint(p1);
printPoint(p2);
