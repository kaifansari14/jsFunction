5.// Arrow Functions.

function sayHello() {
    console.log("baby");
}
sayHello();
let add = function(baby1, baby2){
    return baby1 + baby2;
}
let total = add (10,50);
console.log(total); // 60

// ES6 2015

let add1 = (baby1,baby2) => {
    return baby1 + baby2 
}
