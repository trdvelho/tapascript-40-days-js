let personName = "Thiago";
let age = "41";
let isStudent = true;
const favoriteProgrammingLanguage = "JavaScript";
console.log("Name:", personName, "Age:", age, "Is Student:", isStudent, "Favorite Programming Language:", favoriteProgrammingLanguage);

//favoriteProgrammingLanguage = "Python";

console.log("New Favorite Programming Language:", favoriteProgrammingLanguage);

let personObject = {
    name: "Thiago",
    age: 41,
    isStudent: true,
    favoriteProgrammingLanguage: "JavaScript"
};

console.log("Person Object:", personObject);

let newPersonObject = personObject;
newPersonObject.age = 42;

console.log("Updated Person Object:", personObject);

let numbersArray = [1, 2, 3, 4, 5];

console.log("Numbers Array:", numbersArray);
let newNumbersArray = numbersArray;
newNumbersArray.push(6);

console.log("Updated Numbers Array:", numbersArray);
