import {Router} from "express";
import connectionPool from "../utils/db.mjs";
import createAnswerValidation from "../middleware/createAnswerValidation.js";

const answerRouter = Router({ mergeParams: true });

// Read answers by question ID
answerRouter.get("/", async (req, res) => {
  try {

    const {questionId} = req.params;
        
        const result = await connectionPool.query(
            `
            SELECT *
            FROM answers
            WHERE question_id = $1
            `,
            [questionId]
        );

        if(result.rows.length === 0){
            return res.status(404).json({
                message: "No answers found for this question."
            });
        }

        return res.status(200).json({
            data: result.rows
        });
 
  } catch (error) {
        console.error("Database connection failed:", error);
        return res.status(500).json({
            message: "Unable to fetch answers."
        });
  }
});   

// create a new answer for a specific question id
answerRouter.post("/", createAnswerValidation, async (req, res) => {
    try {
        const {questionId} = req.params;
        const {content} = req.body;
        
        // check if questionId exists in the questions table
        const countQuestionId = await connectionPool.query(
            `
            SELECT COUNT(*) AS count
            FROM questions
            WHERE id = $1;
            `,
            [questionId]
        );

        if(Number(countQuestionId.rows[0].count) === 0){
            return res.status(404).json({
                message: "Question not found."
            });
        }
        
        
        const result = await connectionPool.query(
            `
            INSERT INTO answers (content, question_id)
            VALUES ($1, $2)
            RETURNING *;
            `,
            [content, questionId]
        )

        return res.status(201).json({
            message: "Answer created successfully."
        });
    }catch(error) {
        console.error("Database connection failed:", error);
        return res.status(500).json({
            message: "Unable to create answers."
        });

    };
});

// Delete an answer by question ID
answerRouter.delete("/", async (req, res) => {
    try{
        const {questionId} = req.params;
        
        const result = await connectionPool.query(
            `
            DELETE FROM answers
            WHERE question_id = $1
            RETURNING id;
            `,
            [questionId]
        );

        if(result.rowCount === 0){
            return res.status(404).json({
                message: "No answers found for this question."
            });
        }

        return res.status(200).json({
            message:  "All answers for the question have been deleted successfully."
        });

    }catch(error) {
        console.error("Database connection failed:", error);
        return res.status(500).json({
            message: "Unable to delete answer."
        });
    }
});

export default answerRouter;