// let str = "Hello, Woraeiould"

// let vowel = "aeiou"

// let count = 0 

// for (let i = 0; i < str.length; i++) {
//     if (vowel.includes(str[i])) {
//         count++
// }}

// console.log(count)



// var arr = [1, 2, 3, 4, 5]

// var rev = 

// for (let i = arr.length-1; i > 0; i--) {
//     rev += arr[i]
// }

// console.log(rev)




// var str = "Hello, Woraeiould from the other side"

// var ward = str.split(" ")

// var result = ""

// for (let i = 0; i < ward.length; i++) {
//     var word = ward[i]
//     var newword = word[0].toUpperCase() + word.slice(1)
//     result += newword + " "

//     if (i > word.length-1) {
//         result += ""
//     }

// }

// console.log(result)




// var arr = [1, 2,1,3,5,3, 4, 5,5,10,30,20,10]

// var sum = 0

// for (let i = 0; i < arr.length; i++) {
//     var flag = 0
//     for (let j = 0; j < i; j++) {
//         if (arr[i] === arr[j]) {
//             flag = 1
//         }
//     }
//     if (flag >= 1) {
//     sum += arr[i]
//     console.log(arr)
// }
// }


// console.log(sum)

// function longWord(str) {
//     var long = ""
//     str = str.split(" ")
//     for (let i = 0; i < str.length; i++) {
//         if (long.length < str[i].length){
//             long = str[i]
//         }
//     }
//     return long

// }

// console.log(longWord("Hello World to indvibeinfo tech in bangladeshiioii nahi india"))




// Simran =>>>>>>>>>>


// function countiongVowel(str) {
//     let str1 = str.toLowerCase()
//     let count = 0 
//     let vowel = "aeiou"
//     for (let i = 0; i < str1.length; i++) {
//         if (vowel.includes(str[i])) {
//             count++
//         }
// } return count}

// var d = countiongVowel("Hello, Worould")
// console.log(d)


// function longWord(str1) {
//     let long = ""
//     let str = str1.split(" ")
//     for (let i = 0; i < str.length; i++) {
//         if (long.length < str[i].length) {
//             long = str[i]
//         }
//     }
//     return long
// }
// var d = longWord("Hello World to indvibeinfo tech in bangladeshiioii nahi india")
// console.log(d)


// function revArr(arr) {
//     let arr2 = []
//     for (let i = arr.length-1; i >= 0; i--) {
//         arr2.push(arr[i])
//     }
//     return arr2
// }

// var d = revArr([1, 2, 3, 4, 5])
// console.log(d)


// function sumDup(arr) {
   
//     var sum = 0
//     for (let i = 0; i < arr.length; i++) {
//          var flag = 0
//         for (let j = 0; j < i; j++) {
//             if (arr[i] == arr[j] && i != j) {
//                 flag = 1
//                 break
//             }
// }

//         if (flag === 1) {
//             sum += arr[i]
//         }
//         }
//     return sum
//     }

//     var d = sumDup([1, 1,3,4,1,4,4])
//     console.log(d)


// function capatalize(str) {
//     var result = ""

//     for (let i = 0; i < str.length; i++) {
//         var word = str[i]
//         var capt = word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
//         result += capt + " "
//     }
//     return result
// }

// var d = capatalize("Hello World to indvibeinfo tech in bangladeshiioii nahi india")
// console.log(d)


// satyendra ==>>>>>>>>>>


// str = "Hello, Woraeiould"

// str1 = str.split(" ")

// for (let i = 0; i < str1.length; i++) {
//     for (let j = 0; j < str.length; j++) {
//         if (str1[i] >= str[j]) {
//             var temp = str1[i]
//             str1[i] = str1[j]
//             str1[j] = temp
//         } 
//         str2 = str1.join(" ")
//         console.log(str2[str2.length-1])
//     }
// }

// var arr = [1, 2, 3, 4, 5]
// var sum = 0
// for (let i = 0; i < arr.length; i++) {
//     var flag = 0
//     for (let j = 0; j < i; j++) {
//         if (arr[i] == arr[j] && i != j) {
//             var flag = 1
//             break
//         }
       
//     }
//      if (flag == 0) {
//             console.log(sum += arr[i])
//         }
// }


// var arr = [1, 2, 3, 4, 5]
// for (let i = arr.length-1; i >= 0; i--) {
//     console.log(arr[i])
// }


// str = "Hello, Woraeiould hi my name is satyendra"
// str1 = str.split(" ")
// for (let i = 0; i < str1.length; i++) {
//     str1[i] = str1[i][0].toUpperCase() + str1[i].slice(1)

// }
// a = str1.join(" ")
// console.log(a)



// Vishal =>>>>>>>>>>>


// var arr = [1, 2, 3, 4, 5, 3, 2, 1]
// dipliElement = 0
// uique = 0
// for (let i = 0; i < arr.length; i++) {
//     for(let j = 0; j < arr.length; j++){

//     }
// }


let str = "Hello, Woraeiould my name is vishal";
let str2 = str.split(" ");  // string ko words me tod do
let str3 = [];

for (let i = 0; i < str2.length; i++) {
    str3.push(str2[i][0].toUpperCase() + str2[i].slice(1));
}

var b = str3.join(" "); // array ko wapas string me jodo
console.log(b);
