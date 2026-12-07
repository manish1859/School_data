const express = require('express');
const connect = require('./config/db');
const app = express();
const cors = require('cors');
const router = require('./router');
const path = require("path");

const port =  4600;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(express.static(path.join(__dirname, "public")));

app.use('/api', router);


app.get('/health', (req, res) => {
    res.json({ status: 'ok', time: new Date() });
});

const server = async () => {
    try {
        await connect();
        app.listen(port, () => {
            console.log(` Successfuly port is run ${port}`);
        });
    } catch (error) {
        console.log(error);
    }
};

server();