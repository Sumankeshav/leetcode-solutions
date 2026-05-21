let user = {
  sayHi() {
    // ignored
    alert("Hello");
  },
  [Symbol("id")]: 123, // ignored
  somethingNull: null, // ignored
  something: undefined, // ignored
  title: "Conference",
  room: {
    number: 23,
    participants: ["john", "ann"],
  },
};
//JSON.stringify can't convert function,Symbolic key and value, and properties that stored undefined.
console.log(JSON.stringify(user));
let arr = { arr: ["Ht", 3, 5, 6, null] };
console.log(JSON.stringify(arr));
