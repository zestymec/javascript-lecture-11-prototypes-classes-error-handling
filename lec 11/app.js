// const employe = {
//     calcTax() {
//         console.log(
//             "tax rate is 10%"
//         );
//     }
// }
// const karanarjun = {
//     salary: 20000,
//     calcTax() {
//         "tax rate is 20%"
//     }
// }
// karanarjun.__proto__ = employe;

// let product = {
//     name: "Smartphone",
//     price: 25000,
//     inStock: true,
//     colors: ["black", "white", "blue"]
// };

// console.log("Product: " + product.name + " - Price: Rs " + product.price + 1);

// let person = { name: "Umer", age: 20, city: "Lahore" };

// for (let key in person) {
//   console.log(key + ": " + person[key]);
// }
// prototypes
// let qasim = {
//     name : "uah",
//     class : "blue"

// }
// console.log(qasim)
// function Car(model, color) {
//     this.model = model;
//     this.color = color;
//   }

//   Car.prototype.drive = function() {
//     console.log("Driving my " + this.color + " " + this.model);
//   };

//   let car1 = new Car("Honda", "Red");
//   let car2 = new Car("Toyota", "Black");

//   car1.drive();   
//   car2.drive();  
// classes
// class railway{
//     submit(){
//         alert("form submitted")
//     }
//     cancell(){
//         alert("form cancelled")
//     }
// }
// let umer = new railway();
// let arslan = new railway();
// umer.submit();
// arslan.cancell();
// class Parent {
//     hello() {
//         console.log("hello from parent");
//     }
// }

// class Child extends Parent { 
// }

// let obj = new Child();
// obj.hello(); 
//erorr handling
let a = 1;
let b = 2;
console.log(a+b);
try {
    console.log(a+x);
}catch(err){
    console.log(err);
}

console.log(a+b);
console.log(a+b);
