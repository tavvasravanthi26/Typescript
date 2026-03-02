function greetUserOptional(name, title) {
    if (title) {
        console.log("Hello,".concat(title, " ").concat(name, "!"));
    }
    else {
        console.log("Hello,".concat(name, "!"));
    }
}
greetUserOptional("Lucky");
greetUserOptional("Bhanu", "Dr.");
var add = function (a, b) { return a + b; };
var multiply = function (a, b) { return a * b; };
console.log("Sum:", add(50, 25));
console.log("Product:", multiply(35, 12));
