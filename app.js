// Array Loops questions:

// 1. Use map() to double each number in the array: [1, 2, 3, 4, 5].
//Solution
// let num = [1, 2, 3, 4, 5];

// let doulbledNum = num.map(function(item){

//     return item * 2;
// });

// console.log(doulbledNum);






// 2. Use map() to convert an array of strings to uppercase: ["apple", "banana",
// "cherry"].
//Solution
// let str = ["apple", "banana","cherry"];

// let upperStr = str.map(function(item){
//      return item.toUpperCase();
// })

// console.log(upperStr);

// 3. Use map() to extract the names from an array of objects:
// [{name: "Alice"}, {name: "Bob"}, {name: "Charlie"}].
//Solution
// let nameArr = [{name: "Alice"}, {name: "Bob"}, {name: "Charlie"}];

// let extractedNames = nameArr.map(function(item){
//   return item.name;
// })
// console.log(extractedNames);


// 4. Use map() to return the length of each word in the array: ["dog", "elephant",
// "tiger"].

//Solution
// let animalArr = ["dog", "elephant","tiger"];

// let length = animalArr.map(function(item){
// return item.length;
// })

// console.log(length);


// 5. Use map() to add a suffix -done to each task in an array: ["task1", "task2",
// "task3"].
//Solution

// let tasks =  ["task1", "task2","task3"];

// let doneTasks = tasks.map(function(item){
// return item + " -done";
// })
// console.log(doneTasks);


// 6. Use map() to square each number in an array: [2, 4, 6, 8].
//Solution
// let numArr = [2, 4, 6, 8];

// let squaredNum = numArr.map(function(item){
// return item **item;
// })

// console.log(squaredNum);

// 7. Use map() to convert an array of prices to strings with a $ sign.
//Solution
// let priceArr = [1,2,3,4,5,6,7];

// let convertedArr = priceArr.map(function(item){
// return  "$" + item.toString()  ;
// });

// console.log(convertedArr);




// 8. Use map() to format an array of dates into readable strings.
//Solution



// 9. Use map() to create an array of booleans indicating if each number is even.
//Solution
// let num = [1,2,3,4,5,6,7,7,8];

// let checkEven = num.map(function(item){
//  if(item % 2 === 0){
//     return true;
//  }
//  return false;
// });

// console.log(checkEven);



// 10. Use map() to append the index to each string in an array.
//Solution
// let str = ["hi","hello","hey","hurray"];

// let indexofArr = str.map(function(item,index){
//     return item + index;
// });

// console.log(indexofArr);

// 11. Use filter() to keep only the even numbers: [1, 2, 3, 4, 5, 6].
//Solution
// let arr = [1, 2, 3, 4, 5, 6];

// let evenNum = arr.filter(function(item){
// if(item % 2 === 0){
//     return item;
// }

// });
// console.log(evenNum);


// 12. Use filter() to remove all negative numbers from an array: [-3, 4, -1, 7, -5].
//Solution

// let num =[-3, 4, -1, 7, -5];

// let negativeNum = num.filter(function(item){
//     if(item < 1){
//         return item;
//     }
// });

// console.log(positiveNum);



// 13. Use filter() to get names longer than 4 characters: ["Joe", "Elizabeth",
// "Tom", "Anna"].
//Solution
// let names = ["Joe", "Elizabeth","Tom", "Anna"];

// let longNames = names.filter(function(item){
//     if(item.length >4){
//         return item;
//     }
// });

// console.log(longNames);


// 14. Use filter() to find all users who are active:
// [{name: "Alice", active: true}, {name: "Bob", active: false}].
//Solutioon

// let users =  [{name: "Alice", active: true}, {name: "Bob", active: false}];

// let activeUsers = users.filter(function(item){
//     if(item.active = true){
//         return item.name;
//     }
// });

// console.log(activeUsers);



// 15. Use filter() to get all words starting with the letter "a".
//Solution
// let words = ["about","hello","good"];

// let wordStartWithA = words.filter(function(item){
//     if(item.charAt[0] === "a"){
//         return item;
//     }
// });

// console.log(wordStartWithA);

// 16. Use filter() to keep only numbers greater than 10.
//Solution
// let num = [5,7,9,10,11,12,13,14];

// let numMoreThan10 = num.filter(function(item){
//     if(item > 10){
//         return item;
//     }
// })

// console.log(numMoreThan10);


// 17. Use filter() to remove all falsy values from an array.
//Solution
// let arr = [1,2,3,true,-0,"",undefined,null];

// let falsyValues = arr.filter(function(item){
//     if(item === true && item === -0 && item === 0 && item === null && item === undefined && item === "" && item === false){
//         return item;
//     }
// });

// console.log(falsyValues);


// 18. Use filter() to get strings that include the word "code".
//Solution
// let str = ["Vibecode","javascript","hello"];

// let wordWithCode = str.filter(function(item){
//     if(item.includes("code")){
//         return item;
//     }
// });

// console.log(wordWithCode);



// 19. Use filter() to exclude null or undefined values.


// 20. Use filter() to return products with price less than 100:
// [{name: "Phone", price: 99}, {name: "Tablet", price: 120}].
// 21. Use reduce() to sum all numbers in an array: [1, 2, 3, 4].
// 22. Use reduce() to find the maximum number in an array.
// 23. Use reduce() to count how many times each element appears:
// ["apple", "banana", "apple", "orange", "banana"].