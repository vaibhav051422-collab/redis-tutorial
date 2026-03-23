import {client} from './client.js';
const fieldAdded=await client.hset(
    "bike:1",
    {
        model:"pulsar",
        brand:"bajaj",
        type:"sports",
        price:"100000"
    },
)
const price=await client.hget("bike:1",'model');
const ans=await client.hmget("bike:1",['model','brand']);

console.log(price);
console.log(ans);