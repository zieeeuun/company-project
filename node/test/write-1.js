fs = require('fs');
const data = fs.writeFileSync('./example.txt', 'utf-8');
fs.writeFileSync('./text-1.txt', data);