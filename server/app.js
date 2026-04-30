import express from 'express'

import dotenv from  'dotenv'

import cannectdB from './db/config.js';

const app = express() ;
dotenv.config();
 
cannectdB();

app.get('/health',(req,res)=>{
    console.log("health is ok")
    res.send('health is ok')
})

app.listen(3000,()=>{

    console.log('server is running');
    
})









