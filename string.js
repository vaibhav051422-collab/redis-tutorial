import {client} from './client.js';
async function init(){
    // const result=await client.get("msg:3");
    await client.set("msg:5","hello world");
    await client.expire("msg:5",10);
    const result=await client.get("msg:5");
    console.log(result);
}
init();