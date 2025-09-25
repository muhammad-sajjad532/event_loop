console.log("Script start");

document.getElementById("clickMe").addEventListener("click", function cb() {
    console.log("call back");
});
console.log("Script end");

//setTimeout with fetch
console.log("start");
setTimeout(() => {
    console.log("setTimeout")
}, 5000);

fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(function fetch(){
        console.log("fetching")
    });

    console.log("end");

