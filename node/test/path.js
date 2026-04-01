/* const path = require('path');

const fullPath = path.join('some', 'work','ex.txt');
console.log(fullPath);

const path = require('path');

const fullPath = path.join('some','work','ex.txt');
console.log(fullPath);

console.log(`파일 절대 경로: ${__filename}`);

const dir = path.dirname(__filename);
console.log(`경로만: ${dir}`);

const path = require('path');
const fn = path.basename(__filename);
const fn2 = path.basename(__filename, '.js');
console.log(`파일 이름: ${fn}`);
console.log(`파일 이름(확장자 제외): ${fn2}`); 

const path = require('path');
const ext = path.extname(__filename);
console.log(`파일 확장자: ${ext}`);
console.log(path.basename(__filename, ext));

경로를 객체로 반환하기 parse function path.parse(경로) 

const path = require('path');
const parsePath = path.parse(__filename);
console.log(parsePath);

FS 모듈- Fie System 비동기 처리 방법에 따라 사용하는 함수가 다름 동기처리함수 콜백처리함수 Promise API 
FS 모듈 가져오기 const fs = require('fs'); fs.함수명 fs.readFile('exmple.txt',(err,data)=> {...});
현재 디렉터리 읽기 - 동기 처리로 디렉터리 읽기 readdirSync 함수
fs.readdirSync(경로 [, 옵션]) 경로: 파일 목록을 표시할 경로를 지정 옵션 encoding 기본값 utf8 */
