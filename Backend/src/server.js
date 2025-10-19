import activeBackend from "./config/cron.js";
import express from 'express';
import {ENV} from "./config/env.js";


const server = express();
const PORT = ENV.PORT;

server.use(express.json());

// this is used in production mode so that the server dont get shutdown due to inactivity
 if (ENV.NODE_ENV === "production")  activeBackend.start();


 server.get("/", (req, res)=>{
    res.send("API is running....");
 })
 

 
 server.listen(PORT, () => {
   console.log(`Server is running on port http://localhost:${PORT}`);
 }  );
