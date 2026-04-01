/* function hello(name) {
    console.log(name + '님, 안녕하세요!');
}
hello('이지은');
 모듈, 패키지, 라이브러리
module 프로그램을 기능별로 작은 단위로 쪼갠 것, 다른 곳에서 사용할 수 있도록 파일 형태로 저장
모듈 안에서 사용한 함수나 변수를 내보낼 수 있음, 다른 코드 안에서 특정 모듈을 가져와서 사용-> 재사용 가능한 파일 하나
package 자주 사용하는 기능 모듈들을 묶어 놓은 것, 배포의 단위가 됨
library 모듈보다 더 큰 단위, 라이브러리나 모듈을 한꺼번에 묶어서 모듈이라고 하기도 함.
패키지 매니저 npm node package manager
어플을 개발할 때 다양한 패키지를 관리할 수 있게 해주는 도구 
const c = require('ansi-colors');
function hello(name) {
    console.log(c.yellow(name)+ '님, 안녕하세요');
}
hello('jieun lee');
// function 함수명 (인수, ...) { // 함수 로직 return 반환값;} 
function getTriangle(base,height) {
    return base * height / 2;
}
console.log('삼각형의 면적: '+ getTriangle(5,2));
//함수 리터럴 표현으로정의 익명함수, 변수에 배정해서 사용 
var getTriangle = function(base, height) {
    return base * height /2 ;
};
console.log('삼각형의 면적: ' + getTriangle(5,2));
//화살표 함수 다른 언어에서는 람다 함수라고 함 (인수, ...) => {함수 본체}
//인수가 1개인 경우 괄호 생략 가능 인수=> {함수 본체}
//함수본체가 1줄인 경우 { } 생략 가능, return 키워드 생략 가능
let getTriangle = (base, height) => {
    return base * height / 2;
};
console.log('삼각형의 면적' + getTriangle(6,2));
let getTriangle = (base, height) => base * height /2;
let getCircle = radius => radius* radius * Math.PI;
let getTriangle = (base, height) => (base * height) /2;
let getCircle = (radius) => radius * radius * Math.PI;
console.log('삼각형의 면적: ' + getTriangle(2, 5));
console.log('원의 면적: ' + getCircle(7));
function displayA() {
    console.log('A');
}
function displayB() {
    console.log('B');
}
function displayC() {
    console.log('C');
}
displayA();
displayB();
displayC();
function displayA() {
    console.log('A');
}
function displayB() {
    setTimeout(()=> {
        console.log('B')
    }, 2000);
}
function displayC() {
    console.log('C');
}
displayA();
displayB();
displayC();
// 이 경우에는 A,C가 먼저 나오고 2초뒤에 B가 나오도록 설계되었다.
function displayA() {
    console.log('A');
}
function displayB(callback) {
    setTimeout(()=>{
        console.log('B');
        callback();
    }, 2000);
}
function displayC(){
    console.log('C');
}
displayA();
displayB(displayC);
//자바스크립트의 비동기 처리방법
콜백함수 기존부터 사용
함수안에 또 다른 함수를 매개변수로 넘겨 실행순서를 제어. 콜백함수가 많아지면 가독성이 떨어진다.callback
프로미스 에크마스크립트 2015부터 도입
프로미스 객체와 콜백 함수를 사용해 실행 순서 제어
async await 에크마스크립트 2017 부터 도입. 
async await 예약어를 사용해서 실행순서 제어. 
const order = (coffee) => {
    console.log(`${coffee}주문 접수`);
}
const display = (result) => {
    console.log(`${result} 완료!`);
}
function order(coffee, callback) {

}
function display(result) {

}
order("아메리카노", display)
const order = (coffee, callback) => {
    console.log(`${coffee}주문접수`);
    setTimeout(()=>{
        callback(coffee);
    }, 3000);
};
const display = (result) => {
    console.log(`${result}완료`);
};
order("아메리카노", display);
Promise , callback hell 을 피할 수 있는 방법
promise 객체를 생성할 때 비동기 작업함수를 전달
비동기 작업함수의 매개변수
resolve함수 작업 성공시 호출할 함수
reject함수 작업 실패시 호출할 함수
promise 객체의 메서드
then(result): 작업성공시 resolve 함수의 매개변수가 전달
catch(err): 작업 실패시 reject 함수의 매개변수가 전달
let likePizza = true;
const pizza = new Promise((resolve, reject)=>{
    if(likePizza)
    resolve('피자를 주문합니다.');
else
    reject('피자를 주문하지 않습니다');
    });
pizza
.then(result => console.log(result))
.catch(err => console.log(err)); 
let likePizza = true;
const pizza = new Promise((resolve, reject)=> {
    if(likePizza)
        resolve('you order pizza!');
    else
    reject('you didnt order pizza...');
});
pizza
.then((result)=> console.log(result))
.catch((err)=> console.log(err));
async await promise의 then 을 여러 번 사용하는 경우 복잡해짐.
비동기 처리를 동기 스타일로 표현할 수 있는 기법 주의! async가 선언된 함수 내에서만 await 사용가능
async function() { ... await 함수} 
fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=> response.json())
.then((data)=>console.log(data))
.catch((err)=> console.log(err));

async function init() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        console.log(users);
    } catch (err) {
        console.log(err);
    }
}
init();
프로그래밍에서 가장 기본적인 개념, 모듈
module 기능별로 만들어 놓은 함수, 파일 형태로 저장하고 필요할 때마다 가져와서 사용
CommonJS 모듈 시스템과 ES 모듈 시스템
노드가 출시될 당시 모듈 운영에 대한 표준이 없었음
CommonJS require() 함수를 통해 모듈을 사용
ES 모듈 시스템 자바스크림트 표준 모듈 시스템 
const user = '지은';
const hello = (name) => {
    console.log(`${name}님, 좋은 아침입니다!`);
};
hello(user);

const user = '지은';
const hello = (name) => {
    console.log(`${name}sama, konnichiwa~`);
};
모듈 내보내기 module.exports = 외부로 내보낼 함수 또는 변수
const user = '지은';
module.exports = user;

const hello = (name)=> {
    console.log(`${name}sama, konnichiwa~`);
};
module.exports = hello;
exports.hello = (name) => {
    console.log(`${name}sama, konnichiwa~`);
};
모듈 가져오기 require function require(모듈 파일 경로) 

const user = require('./user');
const hello = require('./hello');
console.log(user);
console.log(hello);
hello(user);
두개 이상의 변수 내보내기 및 가져오기 

const user1 = 'Kim';
const user2 = 'Lee';
const user3 = 'Choi';
module.exports = { user1, user2}; 

const {user1, user2} = require('./users-1');
const hello = require('./hello');
hello(user1);
hello(user2);
module.exports = { user1, user2};
const { user1, user2} = require("./user-1");
파일시스템 fs 파일이나 폴더에 접근할 수 있는 기능을 제공한다. 예를 들어 파일 읽기 쓰기 삭제 이동 이름 변경이나 폴더 작업을 처리할수 있습니다.
http 서버를 만들고 요청을 처리하는 기능을 제공합니다. 익스프레스 같은 프레임워크없이 서버를 만드는 방법도 존재합니다.
경로 path 경로와 관련된 작업을 하는 기능을 제공합니다. 예를 들어 파일 경로를 지정하거나 상대 경로를 게산하는 작업을 할수 있습니다.
스트림 streams 데이터 스트림을 처리하는 기능을 제공합니다. 예를 들어 파일이나 네트워크와 같은 스트림에서 데이터를 읽거나 쓰는 작업을 할 수 있습니다.
암호화 crypto 암호화와 관련된 기능을 제공합니다. 해시 함수, 암호화 알고리즘, 암호화 및 복호화 등을 지원합니다.
운영체제 os 운영체제와 상호 작용하는 기능을 제공합니다. 예를 들어 운영체제의 정보를 알아내거나 시스템 리소스 정보를 확인할 수 있습니다.
유틸리티 util 다양한 유틸리티 함수를 제공합니다. 예를 들어 객체 상속, 비동기 처리를 promise로 변환하는 등의 작업을 할 수 있습니다.
이벤트 events 이벤트 기반 프로그래밍을 지원하는 기능을 제공합니다. 이벤트 생성, 등록, 처리 등을 할 수 있으며, 커스텀 이벤트를 사용하여 비동기처리를 할 수 있습니다. 
글로벌 모듈 _dirname 현재 모듈의 디렉토리 경로
_filename 현재 모듈의 파일 경로 
console.log(`현재 모듈이 있는 폴더 경로: ${__dirname}`);
console.log(`현재 모듈이 있는 파일 경로: ${__filename}`);
파일 확장자를 .mjs로 지정
CommomJS module system and ES module system use together
you dont set module system in the package.json 
ES 모듈 시스템에서 모듈 내보내기 - export, export default
변수나 함수 앞에 export 를 붙인다. 변수는 반드시 상수여야 함 exports 대상

export const goodbye = (name) => {
    console.log(`${name}님, 안녕히가세요~`);
};
기본으로 내보내기 export default 대상
const goodbye = (name) => {
    console.log(`${name}님, 안녕히 가세요.`);
};
export default goodbye;
여러 개 내보내기, 객체로 묶어서 내보냄 export{ 대상1, 대상2, ...} 
const hi = (name) => {
    console.log(`${name}님, 안녕하세요!`);
};
const goodbye = (name) => {
    console.log(`${name}님 안녕히 가세요!`);
};
export{ hi, goodbye};
ES 모듈 시스템 사용법 import ~from / import 변수명/함수명 from 모듈_파일 
import { goodbye} from './goodbye-1.mjs';
goodbye('지은');
import { hi, goodbye} from './greeting-1.mjs';
hi('지은');
goodbye('지은');
import ~ as 가져오는 함수나 변수의 이름을 바꿔서 받을 수 있음 
import { goodbye as bye} from './goodbye-1.mjs';
bye('지은');
import { hi as hello, goodbye as bye} from './greetng-1.mjs';
hello('지은');
bye('지은');
import * as 모듈에서 가져와야 할 것이 너무 많은 경우 사용, 해당 이름의 객체로 묶어 줌
import * as say from './greeting-1.mjs';
say.hi('지은');
say.goodbye('지은');
export default 가져오기 
import say from './greeting-2.mjs';
say.hi('지은');
say.goodbye('지은');
path module 
파일 경로나 디렉터리 경로를 다룸: 운영체제 간에 경로를 구분하는 구분자가 다름-> 경로 구분자를 동일
경로를 나누거나 합칠 수 있음 절대경로와 상태 경로
경로를 다루는 주요 함수
path 모듈 가져오기 const path = require('path');
경로 합치기 path.join(path1, path2, ...) */
