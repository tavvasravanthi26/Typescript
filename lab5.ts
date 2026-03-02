function greetUserOptional(name:string,title?:string):void{
  if(title){
    console.log(`Hello,${title} ${name}!`);
  } 
  else{
    console.log(`Hello,${name}!`);
  }
}
greetUserOptional("Lucky");
greetUserOptional("Bhanu","Dr."); 
type Operation=(a:number,b:number)=>number;
const add:Operation=(a,b)=>a+b;
const multiply:Operation=(a,b)=>a*b;
console.log("Sum:",add(50,25));
console.log("Product:",multiply(35,12));  