//  let a = document.getElementById("1");
//  console.dir(a);
//  let b = document.getElementsByClassName("heading");
//  console.dir( b);
//  console.log(b);
// let para = document.getElementsByTagName("p");
// console.dir(para);
// let a = document.querySelectorAll("p");
// console.dir(a);
// let b = document.querySelectorAll("#num");
// console.dir(b);
// let c = document.querySelectorAll(".heading");
// console.dir(c);
// let div = document.querySelector("div");
// console.dir(div);
// let heading = document.querySelector("h1");
// console.dir(heading);
//
// let a = document.querySelectorAll(".box");
// // console.dir(a);
// // console.log(a);
// // a[0].innerText =  "AMAN";
// // a[1].innerText = "PIYUSH";
// // a[2].innerTExt = "abhishek";
// let idx = 1;
// for(div of a){
//     div.innerText = "new unique value ${idx}";
//     idx++;
// et divs = document.querySelector("div");
// console.log(divs);

// let id = divs.getAttribute("id");
// console.log(id);
// let name = divs.getAttribute("name");
// console.log(name);
// let para = document.querySelector("p");
// console.log(para);
// let cl = para.setAttribute("class","abhishek");
// console.log(cl);// }
//
// let newbtn = document.createElement("button");
// newbtn.innerText = "clickme";
// console.log(newbtn);
// let div = document.querySelector("div");
// div.after(newbtn);
// let heading = document.createElement("h1");
// heading.innerHTML = "<i>this is new heading</i>";
// console.log(heading);
//  document.querySelector("body").prepend(heading);
//  let para = document.querySelector("p");
//  para.remove();
//  heading.remove();
// let btn = document.querySelector("#btn1");
// // btn.onclick = (e) =>{
// //     console.log(e);
// //     console.log(e.type); 
// //     console.log(e.target); 
// //     console.log("button was clicked");
// //     let a=92;
// //     a++;
// //     console.log(a);
// // }
// btn.addEventListener("click", () => {
//     console.log("button was clicked-1");
// });
// btn.addEventListener("click", (event) => {
//     console.log("button was clicked-2");
   
// });
// const handler = () => {
//      console.log("button was clicked-3");
// };
// btn.addEventListener("click", handler );
// btn.addEventListener("click", (event) => {
//     console.log("button was clicked-4");  
// });
// btn.removeEventListener("click",handler);
// // let divs = document.querySelector("div");
// // // divs.onmouseover = (evt) =>{
// // //     console.log(evt);
// // //     console.log("you are in side div");
// // //     // divs.style.backgroundColor = "yellow";
// // // };
// let mode ="light";
// let body = document.querySelector("body");
// let button = document.querySelector("button");
// button.addEventListener("click", ()=>{
// if(mode === "Light"){
//     console.log("Light mode");
//     mode = "dark";
// body.classList.add("dark");
// body.classList.remove("light");
// }else{
//     console.log("dark mode");
//     mode ="Light";
//    body.classList.add("light");
// body.classList.remove("dark");
// }
// });
// let boxes = document.querySelectorAll("#box");
// let resetbtn = document.querySelector("#reset");
// let turn0 = true;
// let msg = document.querySelector("#msg");
// let msgContainer = document.querySelector(".msg-container");
// const winPatterns =[
//     [0,1,2],
//     [3,4,5],
//     [6,7,8],
//     [0,3,6],
//     [1,4,7],
//     [2,5,8],
//     [0,4,8],
//     [2,4,6],
// ];
//  const resetGame = () => {
//     turn0 = true;
//     enableBoxes();
//     msgContainer.classList.add("hide");
//  };
// boxes.forEach((box) => {
//     box.addEventListener("click", () =>{
//         console.log("button was clicked");
//         if(turn0){
//             box.innerText = "o";
//             turn0 = false;
//         }else{
//         box.innerText = "x";
//         turn0 = true;
//     }
//     box.disabled = true;
//      checkWinner();
//  });
// });
//  const disableBoxes = () => {
//     for(let box of boxes){
//         box.disabled = true;
//     }
//  }
// const enableBoxes = () => {
//     for(let box of boxes){
//         box.disabled = false;
//         box.innerText = "";
//     }
//  }
//  const showWinner = (winner) => {
//     msg.innerText = `winner is ${winner}`;
//     msgContainer.classList.remove("hide");
//     disableBoxes();

//  }



// const checkWinner = () => {
//     for(pattern of winPatterns){
//         // console.log(pattern);
//         // console.log(pattern[0],pattern[1],pattern[2]); 
//         // console.log(boxes[pattern[0]].innerText,boxes[pattern[1]].innerText,boxes[pattern[2]].innerText); 
//       let posval1 = boxes[pattern[0]].innerText;
//        let posval2 = boxes[pattern[1]].innerText;
//         let posval3 = boxes[pattern[2]].innerText;
//        if(posval1 !== "" && posval2 !== "" && posval3 !== ""){
//          if(posval1 === posval2 && posval2 === posval3){
//             console.log("winner",posval1);
//             showWinner(posval1);

//         }
//     }

//     }    
// }
// newgame.addEventListener("click", resetGame);
// resetbtn.addEventListener("click", resetGame);
// const students = {
//     name: "abhishek ",
//     age:21,
//     mark:60,
//     print : function(){
//         console.log(this.name);
//     },
// };
// const employee = {
//     calTax() {
//         console.log("tax rate is 10%");
//     },
// };
// const abhiShek = Object.create(employee);
// abhiShek.salary =100000;
// class Car {
//     start(){
//         console.log("car started");
    
//       }
//     stop(){
//         console.log("car stoppped");
//     }
//     setBrand(brand){
//         this.brandname = brand;
//     }
// }
// let abc = new Car();
// abc.setBrand("TATA");
// let bmw = new Car();
// bmw.setBrand("unitedstate");
// class Person {
//      constructor(){
//        console.log("enter parents constructor");
//       this.species ="homo sopiens";
//      }
//       // hello(){
//       //   console.log("hello from personclass");
//       // }
//       eat(){
//         console.log("person is eating");
//       }
      
//       // code(){
//       //   console.log("person is coder");
//       // }
// }
// class engineer extends Person{
//   constructor(branch){
//     console.log("enter child constructor");
//     super();//to nvoke parents classs constructor
//     this.branch =  branch;
//     console.log(" exit enter child constructor");
//   }
//     work(){
//         console.log("engineer can do anything");
//     }
// }
// let emgobj = new engineer("chemical engg");
// let data ="secret information";
// class user{
//   constructor(name,email){
//     this.name = name;
//     this.email = email;
//   }
//   viewData(){
//     console.log("website data");
//   }
// }
// class admin extends user{
//   constrctor(){
//     this.name ="name";
//     this.email ="email";
//   }
//   editData(){
//     data = "new data";
// }
// }
// let student1 = new user("abhishek","abhishekk33972@gmail.com");
// let student2 = new user("aman","abhishekk372@gmail.com");

// let admin1 = new admin("ssff","gdfaega");

// console.log("one");
// console.log("two");
// console.log("third");
// function hello(){
//     console.log("abhishek");
// }
// console.log("one");
// setTimeout( () =>{
//     console.log("hello");
// },4000);
// console.log("two");
// console.log("third");
// console.log("four");
// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b, sumCallback){
//     sumCallback(a,b);
// }
// calculator(2,3, sum);
// const getPromise = () =>{
//   return  new Promise((resolve,reject) => {
//     console.log("i am promise");
//     resolve("succes");
//     // reject("some error");
// });
// };
// let promise = getPromise();
// promise.then((res) => {
//     console.log("promise fullfill",res);
// });
// promise.catch((err) => {
//     console.log("reject",err);

// });
// // function getData(dataid ,getNextData){
//     return new Promise((resolve,reject) =>{
//         setTimeout(() =>{
//         // console.log("data",dataid);
//         // resolve("succcesful");
//         reject("some errror");
//         if(getNextData){
//             getNextData();
//          }
//          },10000);
//     });
// }
function asyncFunc(){
    return new Promise((resolve,reject) =>{
        setTimeout(() =>{
            console.log("data1");
            resolve("succcess");
        },5000);
    });
}
console.log("fetching data one");
 asyncFunc().then((res) =>{
    console.log(res);
    console.log("fetching data two");
asyncFunc2().then((res) =>{
    console.log(res);
});

});

function asyncFunc2(){
    return new Promise((resolve,reject) =>{
        setTimeout(() =>{
            console.log("dat2");
            resolve("succcess");
        },5000);
    });
}




