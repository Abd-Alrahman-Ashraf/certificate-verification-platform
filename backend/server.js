const express=require('express');
const bodyParser=require('body-parser');
const cors=require('cors');
const connectDB=require('./config/db');

const app=express();
connectDB();

app.use(cors());
app.use(bodyParser.json());

app.use('/api/users',require('./routes/users'));
app.use('/api/certificates',require('./routes/certificates'));

const PORT=process.env.PORT||5000;
app.listen(PORT,()=>console.log(`Server running on port ${PORT}`));
