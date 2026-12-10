
const appName = "Plant Care";
let counter = 0;

const greet = (name) => `Welcome to ${name}! Visits: ${counter}`;

counter += 1;
console.log(greet(appName));
