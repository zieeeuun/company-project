let obj = {result:0};
obj.add = function(x,y) {
    function inner() {
        this.result = x+y; //이 부분은 레시피
    }
    inner(); //실행을 위한 코드 (실제 호출은 여기서 일어난다)
}
obj.add(3,4)

console.log(obj)
console.log(result)