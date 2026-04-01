const fs = require('fs');
fs.readFile('./example.txt', (err, data)=> {
    if (err) return console.log(err);
    console.log(data);
    console.log('\n');
    console.log(data.toString());
});