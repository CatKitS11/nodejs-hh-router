import express from "express";
import bodyParser from "body-parser";
import { assignments as assignmentsFromFile } from "./data/assignments.js";
import { comments as commentsFromFile } from "./data/comments.js";

import accountsRouter from "./routes/accounts.mjs";
import assignmentsRouter from "./routes/assignments.mjs";

let assignments = [...assignmentsFromFile];
let comments = [...commentsFromFile];

const app = express();
const port = 4000;

app.use(bodyParser.json());

// Middleware เพื่อแชร์ข้อมูล
app.use((req, res, next) => {
  req.assignments = assignments;
  req.comments = comments;
  next();
});

app.use("/accounts", accountsRouter);
app.use("/assignments", assignmentsRouter);

app.get("/", (req, res) => {
  return res.send("Hello Teacher!!");
});




app.listen(port, () => {
  console.log(`Server is running at the port ${port}`);
});
