import {client} from './client.js';
async function init(){
    await client.lpush("mylist","item1");
    await client.lpush("mylist","item2");
    await client.lpush("mylist","item3");
    const result=await client.rpop("mylist");
    console.log(result);


}
init();