const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

app.use('/posts',require('./routes/postsRouter'));
app.use('/users',require('./routes/usersRouter'));

app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({
        message: err.message || "something went wrong"
    });
});
app.listen(3000,() =>{
  console.log("server is running on port 3000");
});