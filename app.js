/* const favMovie = "avtar";
let guess = prompt("guess my noive");

while( (guess != favMovie) && (guess != "quit")){
    console.log("");
    guess = prompt("please try again");
} */

let todo = [];

let req = prompt("Please enter your request");

while(true){
    if(req == "quit") {
        console.log("Quit app");
        break;
    }

    if(req == "list") {
        console.log("-------------------------");
        for(let i = 0; i<todo.length; i++) {
            console.log(i, todo[i]);
        }
        console.log("-------------------------");
    } else if(req == "add") {
        let task = prompt("please enter the task you want to add");
        todo.push(task);
        console.log("task added");
    } else if(req == "delete") {
        let idx = prompt("Please enter the task index");
        todo.splice(idx, 1);
        console.log("task deleted");
    } else {
        console.log("wrong request");
    }
    
    req = prompt("Please enter your request");
}