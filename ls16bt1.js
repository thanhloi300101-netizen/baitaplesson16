function processConfirm(answer) {
    let result;
    if (answer === true) {
        result = "Excellent. we'll play a nice game of chess.";
    } else {
        result = "maybe later then." ;
    }
    return result;
}
let answer = confirm("du you want to play chess?");
let message = processConfirm(answer);
alert(message);