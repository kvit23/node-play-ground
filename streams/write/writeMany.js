//const fs = require('node:fs/promises');

//time taken over 12s
// (async () => {

//    console.time("writeMany"); 
//    const fileHandel = await fs.open("test.txt", "w");

//    for(let i = 0; i < 1000000; i++ )
//    {
//      await fileHandel.write(`${i}`);
//    }

//    console.timeEnd("writeMany");

// })()



// const fs = require("node:fs");

//time taken over 1.2

// (async () => {

//      console.time("writeMany"); 
//      fs.open("test.txt", "w",(err, fd) => {

//         for(let i = 0; i < 1000000; i++ )
//         {
            
//             const buff = Buffer.from(`${i}`);

//             fs.writeSync(fd, ` ${i} `, buff);
//         } 

//         console.timeEnd("writeMany");
      
//     });

   
// })();


// const fs = require('node:fs/promises');
//
// //using streams
// //dont do it this way
// //time taken over 267ms
// //memory usage: 200mg
//
// (async () => {
//
//    console.time("writeMany");
//
//    const fileHandel = await fs.open("test.txt", "w");
//
//    const stream  = fileHandel.createWriteStream();
//
//    for(let i = 0; i < 1000000; i++ )
//    {
//      const buff = Buffer.from(` ${i} `, 'utf-8');
//
//      stream.write(buff);
//    }
//
//    console.timeEnd("writeMany");
//
// })()


const fs = require('node:fs/promises');

(async () => {

    console.time("writeMany");

    const fileHandel = await fs.open("test.txt", "w");

    const stream  = fileHandel.createWriteStream();

    console.log(stream.writableHighWaterMark);

    // const buff = Buffer.alloc(16383 , "a");
    //
    // console.log(stream.write(buff));
    // console.log(stream.write(Buffer.alloc(1, "a")));
    // console.log(stream.write(Buffer.alloc(1, "a")));
    // console.log(stream.write(Buffer.alloc(1, "a")));
    //
    //
    // stream.on("drain", () => {
    //     console.log("we are safe to write more");
    // });

    let i  = 0;

    const numberOfWrites = 1000000;

    const writeMany = () => {

        while(i < numberOfWrites)
        {
            const buff = Buffer.from(` ${i} `, 'utf-8');
            i++;

            if(i === numberOfWrites - 1)
            {
                return stream.end(buff);
            }

            if(!stream.write(buff))break;

        }

    };

    writeMany();

    stream.on("drain", ()=> {
        writeMany();
    });

    stream.on("finish", ()=> {
        console.timeEnd("writeMany");
        fileHandel.close();
    })




})()