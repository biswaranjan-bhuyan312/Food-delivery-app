const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const foodRouter = require("./routes/foodRoutes");
const userRouter = require("./routes/userRoute");
const cartRouter = require("./routes/cartRoute");

// app config
const app = express();
const port = process.env.PORT || 8000;

// middleware
dotenv.config();

app.use(express.json());
app.use(cors());

// DB config
connectDB();

// api endpoints
app.use('/api/food',foodRouter)
app.use('/images', express.static('uploads'));
app.use('/api/user', userRouter)

app.use("/api/cart", cartRouter)

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});