//Functions
//Block of code that performs particular task
;

function sayHello(){
console.log('Musa')
}

sayHello() ///Calling the function
sayHello()
sayHello()
sayHello() 

//arguments
function add(a,b,c){
    console.log(a+b+c)
}
add(5,10,4) ///parameters
add(10,20,30)
add(1,2,3)  

function multiply(a,b){
    console.log(a*b)
}
multiply(5,10)
multiply(2,3)

//returning a value
function subtract(a,b){
    return a-b
}   
let result = subtract(10,5)
console.log(result)


function addNumbers(...numbers) {
    let sum = 0;
    for (let n of numbers) {
        sum += n;
    }
    console.log(sum);
}

addNumbers(5,10,15,20,25)

function add(){
    let ans=0;
    for(let i=0; i<arguments.length; i++){
    console.log(arguments[i])
    ans+=arguments[i]
    }
    return ans
}
let sum = add(5,10,15,20,25)
console.log(sum)    

//two ways
//arguments
//spread operator

function addnNumbersV2(...numbers) {
    let sum = 0;
    for (let i=0; i<numbers.length; i++)     {
        sum += numbers[i];
    }
    return;
}

addnNumbersV2(5,10,15,20,25)
// it is spread operator, it is used to spread the elements of an array or object into individual elements. It can be used in function calls, array literals, and object literals. In the context of function parameters, it allows us to pass a variable number of arguments to a function as an array.