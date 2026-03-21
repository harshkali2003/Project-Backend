require("./config/db.config");
const express = require("express");
const cors = require("cors");

const Auth = require("./routes/auth.routes");
const Notes = require("./routes/notes.route");

const app = express();

app.use(express.json());
app.use(cors({
    methods : ['GET' , 'POST' , 'PUT' , 'PATCH' , 'DELETE'],
    origin : ["https://notesul.netlify.app" , "http://localhost:5173"],
    credentials : true,
}))

app.use("/" , Auth);
app.use("/notes" , Notes);

app.listen(process.env.PORT , () => {
    console.log(`Server is listning at ${process.env.PORT}`);
});