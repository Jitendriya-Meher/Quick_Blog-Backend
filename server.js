import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import connectDB from './config/db.js';
import adminRouter from './routes/adminRoutes.js';
import blogRouter from './routes/blogRouter.js';

const app = express();

// middlewares
app.use(  cors() );
app.use( express.json() );


// connect to db
connectDB();

// routes
app.get("/" , (req, res) => {
    
    res.send("API is Working");

});

app.use("/api/admin", adminRouter);
app.use("/api/blog", blogRouter);

const PORT = process.env.PORT || 3000;

app.listen( PORT , () => {

    console.log(`Server is running on port ${PORT}`);

});

export default app;