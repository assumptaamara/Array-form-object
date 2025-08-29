//Objects

const myObjects = {
  name: "Assumpta",
  school: "UNN",
  Level: "300",
  dept: "Comp/Stat",
  email: "example@gmail.com",
  address: "hilltop",
  topic: "objects",
  hobby: "watching movies",
  cgpa: "God abeg",
  talent: "sleeping",
}
//to delete 2 elements
delete myObjects.email;
delete myObjects.address;
//to add 3 elements
myObjects.state = "Enugu";
myObjects.color = "blue";
myObjects.country = "London";
//print
console.log(myObjects);

//Arrays
items = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
//delete 2 numbers
items.pop();
items.pop();
//change to animals
items[0] = "cat";
items[1] = "dog";
items[2] = "goat";
items[3] = "cow";
items[4] = "fish";
items[5] = "chicken";
console.log(items);

//conditions
let age = 20;
if (age >= 18) {
  console.log("You're an adult");
} else {
  console.log("Your're not an adult");
}
