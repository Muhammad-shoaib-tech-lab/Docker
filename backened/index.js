import express from "express";
import cors from "cors";
const PORT = 5000;
const app = express();


app.use(express.json());
app.use(cors({
   origion : [
    "http://localhost:3000",
    "http://localhost:5173",
        "http://localhost:5174",

   ],
   credentials:true,
}));


app.get("/api/message",(req,res)=>{
    res.json({
        message:"Hello From Server",
    })
})


app.listen(PORT,"0.0.0.0",()=>{
    console.log(`Server is running at http://localhost:${PORT}`);
})