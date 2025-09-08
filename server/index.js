const express=require('express');
const cors=require('cors');
const mongoose=require('mongoose');

const app=express();
app.use(cors());
app.use(express.json());
const url='mongodb://localhost:27017/examprep'
mongoose.connect(url)
    .then(()=>{
        console.log("successfully Connected")
    })
    .catch((err)=>{
        console.log(`cd error is ${er}`)
    })
     //apis started
     app.use('/api/examinee',require('./routes/examineeRoute'))
     // admin api
     app.use('/api/admin',require('./routes/adminRoute'));
     //session api
     app.use('/api/session/',require('./routes/sessionRoute'))
     //subject api
     app.use('/api/Subject/',require('./routes/subjectRoute'))
     // question api
     app.use('/api/question/',require('./routes/questionRoute'))
     //exam api
     app.use('/api/exams/',require('./routes/examinationRoute'))
     //msg api
     app.use('/api/message',require('./routes/messageRoute'))
     //api ended
     
    app.listen(5000,()=>{
        console.log("Server Connected on http://localhost:5000");
    })