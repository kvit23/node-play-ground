const {Buffer} = require("buffer");


/*
const memoryContainer = Buffer.alloc(4);


memoryContainer[0] = 0xf4;
memoryContainer[1] = 0xf5;
memoryContainer[2] = 0xf6;
memoryContainer[3] = 0xf7;


console.log(memoryContainer);

console.log(memoryContainer[0]);
console.log(memoryContainer[1]);
console.log(memoryContainer[2]);
console.log(memoryContainer[3]);


console.log(memoryContainer.toString("hex"));
*/

const buff = Buffer.from("486921", "hex");
console.log(buff.toString('utf8'));
