import express from "express"
import dotenv from "dotenv"
import cors from "cors"

import notesRoutes from "./src/routes/notesRoutes.js"
import connectDB from "./src/db/database.js"

dotenv.config();

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())
app.use(cors())

app.use("/api/notes", notesRoutes); 

connectDB().then(()=>{
    app.listen(port, ()=>{
        console.log(`Server ready to listen at port: ${port}`);
    });
})
.catch((error) => {
    console.error("Server Startup failed: ", error);
})