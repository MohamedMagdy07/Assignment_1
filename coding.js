// Assignment (1)
//1.
let stringToConvert = "123";
console.log(Number(stringToConvert)+7);
//2.
let booleanValue = 0;
if (booleanValue) {
    console.log("Valid");
}else{
    console.log("Invalid");
}
//3.
for(let i=1;i<=10;i++){
    if(i%2===0){
        continue;
    }
    console.log(i);
}
//4.
let arrOfNumbers = [1,2,3,4,5,6,7,8];
let filterArr=arrOfNumbers.filter((value)=>value%2===0);
console.log(filterArr);
//5.
let arr1=[1,5,8];
let arr2=[7,9,10];
const arrMerger= function (arr1,arr2){
    return [...arr1, ...arr2];
}
console.log(arrMerger(arr1,arr2));
//6.
let numberToDay= 6;
switch(numberToDay){
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
            console.log("Tuesday");
            break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid number");
}
//7.
let arrOfStrings = ['Mohamed','Magdy','Says','Hello'];
console.log(arrOfStrings.map(value=>value.length));
//8.
let devisableNumber = 15;
(function (Number) {
        if(Number%3===0 && Number%5===0){
            console.log("Devisable by Both")
        }else{
            console.log("Not Devisable by Both");
        }
})(devisableNumber);
//9.
let number=5
let square = (value)=>value**2;
console.log(square(number))
//10.
const person = {name: 'John', age: 25}
const {name, age} = person;
console.log(`${name} is ${age} years old`);
//11.
const sum= (p1,p2,...p)=>{
    let total=p1+p2;
    for (const value of p) {
        total+=value;
    }
    console.log(total);
}
sum(1,2,3,4,5);
//12.   This Code will run last cuz  of timeout
const promiseFunction = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        const myBooleanValue=true;
        if(myBooleanValue)resolve('success');
        else reject('error');
    },3000)
})
promiseFunction.then((msg)=>{
    console.log(msg)}).catch((err)=>{
    console.log(err)})
//13.
const findTheGreatestNumber = (arr)=>{
  let result=arr[0];
  arr.forEach((value)=>{
      if(value>result){
          result=value;
      }
  })
return result;
};
console.log(findTheGreatestNumber([1,3,7,2,4]));
//14.
const obj= {name: "John", age: 30}
const getObjKeys = obj => Object.keys(obj);
console.log(getObjKeys(obj));
//15.
const quote= "The quick brown fox"
const splitString = string => string.split(' ');
console.log(splitString(quote));