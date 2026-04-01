const users = require('./users-1.js') //객체
const helloFunc = require('./hello.js') //함수

console.log(users)

helloFunc(users.user1) //객체명. 속성명
helloFunc(users.user2)
helloFunc(users.user3)

const { user1, user2} = require('./user-1.js') //객체

console.log(user1)
console.log(user2)