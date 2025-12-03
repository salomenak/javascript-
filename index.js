// variables

let message;

message = 'Hello World!';


console.log(message);

let message1 = 'Hello World!';
console.log(message1);

let user = 'john';
let age = 25;
let message2 = 'hello';


let user2 ='john',
    age2= 25,
    message3 = 'hello';
console.log(message3);


let hello = "Hello World";

let message;
message = hello;  //copies the value of hello variable and assigns the same value to message
console.log(hello);
console.log(message);


//A variable should be declared only once.
// let variable = 'this';
//
// let variable = 'that' //syntax error

let $ = 1;
let _ = 2;
console.log($ + _);


//incorrect variable names
// let 1a; // cannot start with a digit
//
// let my-name; // hyphens '-' aren't allowed in the name

// let let = 5; // can't name a variable "let", error!
// let return = 5; // also can't name it "return", error!


//constants

const myBirthday = '21.07.2006';

const COLOR_RED = "#F00";
const COLOR_GREEN = "#0F0";
const COLOR_BLUE = "#00F";
const COLOR_ORANGE = "#FF7F00";

// ...when we need to pick a color
let color = COLOR_ORANGE;
console.log(color); // #FF7F00


function comment() {
    /* This is a one line JavaScript comment */
    console.log("Hello world!");
}
comment();


function comment() {
    // This is a one line JavaScript comment
    console.log("Hello world!");
}
comment();


const decl = 1; // Variable declaration
function fn() {} // Function declaration
const obj = { key: "value" }; // Object keys
// Class declaration
class C {
    #priv = "value"; // Private field
}
lbl: console.log(1); // Label


// const longString =
//     "This is a very long string which needs \
//   to wrap across multiple lines because \
//   otherwise my code is unreadable.";
//
//
// const longString =
//     "This is a very long string which needs " +
//     "to wrap across multiple lines because " +
//     "otherwise my code is unreadable.";


function foo() {
    return 1 + 1
}

function foo() {
    return (
        1 + 1
    )
}


const add = (a, b) =>
    a + b

