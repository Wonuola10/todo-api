const express = require('express');
const cors = require('cors');
const moongoose = require('mongoose');
const routes = require('./routes/todoRoutes');
const router = require('./routes/todoRoutes');
const live_url = 
    "mongodb+srv://wonuolashonde_db_user:Shonde123456@cluster0.degyxti.mongodb.net/usersDB"
const local_url = "mongodb://localhost:27017/userDB";

moongoose
    .connect(live_url)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("Connecion Error: ", err));

const app = express();
app.use(cors());
app.use(express.json());
app.use("/todos", router); 

app.get('/', (req, res) => {
    res.send('Hello World!');
});
const port =  3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});