import express from "express";
import configs  from "./utils/config.js";
import cors from "cors";
import logRoutes from "./routes/logRoutes.js"

const app  = express();
app.use(cors({origin: "*" }));
app.use(express.json())
app.use("/", logRoutes);

app.listen(configs.port,()=>{
  console.log("Server is listening to Port",configs.port)
})