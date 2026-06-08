require('dotenv').config();

const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { xss } = require('express-xss-sanitizer');
const hpp = require('hpp');

const connectDb = require('./config/db');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(helmet());

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100,
    message: 'Too many requests, please try again later.'
});

app.use(limiter);

app.use(express.json());

app.use(xss());

app.use(hpp());


app.use(cors());
app.use(morgan('dev'));


app.use('/posts', require('./routes/postsRouter'));
app.use('/users', require('./routes/usersRouter'));

//donations
app.use('/donations',require('./routes/donationsRouter'));
app.use(errorHandler);


connectDb();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});