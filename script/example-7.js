// var i;

for (let i = 0; i < 3; i++) {
    function myFunc() {
        console.log(i);
    }
    setTimeout(myFunc, 1000 * i);
    console.dir(myFunc);
    console.log("---");
}

console.log("After for loop");
