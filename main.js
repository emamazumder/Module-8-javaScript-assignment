// 1. Array 

const fruits = ["Apple", "Mango", "Lichi", "Jackfruit"];
console.log(fruits)

fruits.push("Orange");
fruits.pop();


// 2. Array method
//using map

const numbers = [10, 20, 30, 40, 50];

const doubledNum = numbers.map(num => {
    return num*2;
});
console.log(doubledNum);

//using filter

const filterNum = numbers.filter(num => num > 25);
console.log(filterNum);


// 3. Object

const student = {
    name: "Rahim",
    age: 22
};
console.log(Object.keys(student));

console.log(Object.hasOwn(student,"age"));  //checking if student object has the age property or not


// 4. Spread Operator

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const allArray = [...arr1, ...arr2];
console.log(allArray);


// 5. Rest Operator

function sum (...number) {
    let result = 0;
    number.forEach(number => {
        result = result + number;
    })
    return result;
}
console.log(sum(10,20,30));


// 6. Hoisting

console.log(a);
var a = 10;
The output of this code will be undefined

