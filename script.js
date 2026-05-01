const myName = "Cedric";

const greet = (name) => {
  return `Hey ${name}, welcome!`;
};

const friends = ["Liam", "Noah", "Ava"];

const messages = friends.map(person => greet(person));

console.log(messages);