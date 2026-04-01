const fs = require('fs');
let files = fs.readdirSync('./');
console.log(files);
//현재 디렉터리 읽기 비동기 처리로 디렉터리 읽기 readdir 함수
//fs.readdir(경로 [,옵션], 콜백)
//옵션 encoding:기본값 utf8 withFileTypes 기본값은 false, true면 문자열로 된 배열이 아닌 디렉터리 항목으로 된 배열로 변환
//콜백함수 (err,files)
