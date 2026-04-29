import express from 'express'



const app = express() ;

app.get('/health',(req,res)=>{
    console.log('health is ok')
})

app.listen(3000,()=>{

    console.log('server is running');
    
})









