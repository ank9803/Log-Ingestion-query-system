import dotenv from "dotenv";
dotenv.config();
export default {
    port : process.env.PORT,
    frontend_url : "http://locahost:5173"
}

