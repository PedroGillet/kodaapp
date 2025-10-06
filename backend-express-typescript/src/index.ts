// index.js
import express from "express";
import config from "./config/config.js";
import RoutesFiles from "./routes/files.js";
import RoutesUsers from "./routes/users.js";
import RoutesChat from "./routes/chat.js";
import RoutesNotifications from "./routes/notifications.js";
import RoutesAI from "./routes/ai.js";
// import bodyParser from "body-parser";
import cors from 'cors';



// import { config } from "process";
const app = express();
// const port = "3000";

// This is the middleware that parses JSON requests.
// It populates the req.body object.
// Increase the limit for JSON bodies (e.g., if you're sending JSON data
app.use(express.json());
// no mater it is 50mb, the files should be max 15 mb, so maximum uploading per once should be 20 files
///////////////////////////////////////////////////////
// Increase the limit for URL-encoded bodies (e.g., from a form)
// app.use(express.urlencoded({ limit: '50mb', extended: true }));
// app.use(bodyParser.json({limit: '50mb'}));

app.use(cors()); // Allow cross-origin requests from your front end


// remove the cash 
// Custom middleware to disable caching
/*const nocache = (req, res, next) => {
  res.header('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.header('Pragma', 'no-cache');
  res.header('Expires', '0');
  next();
};
app.use(nocache);*/



app.get("/", (req, res) => {
  res.send("Hello World! I am KODA Application :).");
  console.log("Response sent");
});
/*app.get("/aha", (req, res) => {
  res.send("Hello World Aha!");
  console.log("Response sent aha");
});*/



app.use('/api/files', RoutesFiles);
app.use('/api/users', RoutesUsers);
app.use('/api/chats', RoutesChat);
app.use('/api/notifications', RoutesNotifications);
app.use('/api/ai', RoutesAI);



app.listen(config.port, () => {
  console.log(`Example app listening on port ${config.port}`);
});

