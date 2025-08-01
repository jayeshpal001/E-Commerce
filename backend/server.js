const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
require('dotenv').config();
const router = require('./routes/userRoutes');
const dbConnect = require('./config/dbConnect');
const productRoutes = require('./routes/productRoutes');
const path = require('path');
const app = express();
dbConnect();
app.use(express.json());

const PORT = process.env.PORT;
app.use(cookieParser());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use('/images', express.static(path.join(__dirname, 'public/images')));
app.use('/user', router);
app.use('/products', productRoutes);

app.listen(PORT, () => {
    console.log(`Server is starting at port ${PORT}`);
})
