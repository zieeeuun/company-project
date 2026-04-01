const hello = (name) => {
    console.log( `$(name) welcome~`)
}

MediaSourceHandle.export = hello; //다른파일에서 사용할 수 있게 내보내기