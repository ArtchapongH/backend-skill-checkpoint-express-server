import express from "express";
import connectionPool from "./utils/db.mjs";
import questionRouter from "./apps/questionRouter.js";
import answerRouter from "./apps/answerRouter.js";
import voteRouter from "./apps/voteRouter.js";

const app = express();
const port = 4002;

app.use(express.json());


app.get("/test", (req, res) => {
  return res.json("Server API is working 🚀");
});

// Questions API
 app.use("/questions", questionRouter);

// Answers API
app.use("/questions/:questionId/answers", answerRouter);

// Votes API
app.use("/", voteRouter);


app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
