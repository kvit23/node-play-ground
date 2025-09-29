const {Buffer} = require("buffer");


const buffer = Buffer.alloc(10000, 0);

console.log(Buffer.poolSize >>> 1);

//Buffer.allocUnsafe(10000); //not safe method 


for(let i = 0; i < buffer.length; i++)
{
  if(buffer[i] !== 0)
  {
    console.log(`Element at position ${i} has value: ${buffer[i].toString(2)}`); 
  }
}


const unsafeBuffer = Buffer.allocUnsafe(10000);

for(let i = 0; i < unsafeBuffer.length; i++)
{
  if(unsafeBuffer[i] !== 0)
  {
    console.log(`Element at position ${i} has value: ${unsafeBuffer[i].toString(2)}`); 
  }
}
