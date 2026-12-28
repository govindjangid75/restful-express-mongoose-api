import dotenv from 'dotenv';
import app from './src/app.js';

dotenv.config();
const PORT = process.env.PORT || 3000;


const start=async ()=>{
    // connect to database
    await connectDB();
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT} in ${process.env.NODE_ENV} mode`);
    })
}

start().catch((err)=>{
    console.error('Error starting the server:', err);
    process.exit(1); // Exit the process with an error code
})




