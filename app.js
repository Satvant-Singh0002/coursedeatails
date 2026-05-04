const express = require('express');
const app = express();

const homeRouter =require('./routers/home');
const studentRouter = require('./routers/student');
const courseRouter = require('./routers/course');

//integrating routers
app.use('/',homeRouter);
app.use('/students',studentRouter);
app.use('/courses',courseRouter);
const port = 4000;
app.use((req,res)=>{
    res.status(404).send("Page not found");
})
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})
