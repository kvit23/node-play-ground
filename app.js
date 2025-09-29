const EventEmitter = require('node:events');

class MyEmitter extends EventEmitter{}

const myEmitter = new MyEmitter();


/**
myEmitter.on('error', (err)=>{
 console.error('whoops! there was an error');
});

myEmitter.emit('error', new Error('whoops!'));
**/



/**

let m = 0;

myEmitter.on('event', ()=>{
  console.log(++m);
});

myEmitter.emit('event');

myEmitter.emit('event');

myEmitter.emit('event'); 

let x = 0;

myEmitter.once('foo', ()=> {
  console.log(++x);
});

myEmitter.emit('foo');

myEmitter.emit('foo');

myEmitter.emit('event');

**/



