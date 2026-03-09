import createError from 'http-errors';
import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import loginRouter from './routes/login';
import memberRouter from './routes/member';
import expressLayout from 'express-ejs-layouts';
import dotenv from 'dotenv';

dotenv.config();

const app = express();


app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(expressLayout);
app.set('layout', 'layouts/main');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/login', loginRouter);
app.use('/member', memberRouter);

app.use((_req, _res, next) => {
  next(createError(404));
});

app.use((err: any, req: express.Request, res: express.Response, _next: express.NextFunction) => {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

export default app;
