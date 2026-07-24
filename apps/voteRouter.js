import {Router} from "express";
import connectionPool from "../utils/db.mjs";
import createVoteValidation from "../middleware/createVoteValidation.js";



const voteRouter = Router({ mergeParams: true });

// create a new vote for a specific question id
voteRouter.post("/questions/:questionId/vote", createVoteValidation,  async (req, res) => {
    try {
        const {questionId} = req.params;
        const {vote} = req.body;
        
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
            INSERT INTO question_votes (vote, question_id)
            VALUES ($1, $2)
            RETURNING *;
            `,
            [vote, questionId]
        )

        return res.status(201).json({
            message: "Vote on the question has been recorded successfully."
        });
    }catch(error) {
        console.error("Database connection failed:", error);
        return res.status(500).json({
            message:  "Unable to vote question."
        });

    };
});

// create a new vote for a specific answer id
voteRouter.post("/answers/:answerId/vote", createVoteValidation,  async (req, res) => {
    try {
        const {answerId} = req.params;
        const {vote} = req.body;
        
        // check if answerId exists in the answers table
        const countAnswerId = await connectionPool.query(
            `
            SELECT COUNT(*) AS count
            FROM answers
            WHERE id = $1;
            `,
            [answerId]
        );

        if(Number(countAnswerId.rows[0].count) === 0){
            return res.status(404).json({
                message: "Answer not found."
            });
        }
        
        
        const result = await connectionPool.query(
            `
            INSERT INTO answer_votes (vote, answer_id)
            VALUES ($1, $2)
            RETURNING *;
            `,
            [vote, answerId]
        )

        return res.status(201).json({
            message: "Vote on the answer has been recorded successfully."
        });
    }catch(error) {
        console.error("Database connection failed:", error);
        return res.status(500).json({
            message:  "Unable to vote answer."
        });

    };
});


export default voteRouter;
