import {Router} from "express";
import connectionPool from "../utils/db.mjs";
import createQuestionValidation from "../middleware/createQuestionValidation.js";
import updateQuestionValidation from "../middleware/updateQuestionValidation.js";
import searchQuestionValidation from "../middleware/searchQuestionValidation.js";

const questionRouter = Router();

function buildQuestionSearchQuery(title, category) {
    let query = `SELECT * FROM questions`;
    const values = [];

    if(title && category){
        query += ` WHERE`;
        values.push(`%${title}%`);
        values.push(`%${category}%`);
        query += ` title ILIKE $1 AND category ILIKE $2`;
    }else if(title){
        query += ` WHERE`;
        values.push(`%${title}%`);
        query += ` title ILIKE $1`;
    }else if(category){
        query += ` WHERE`;
        values.push(`%${category}%`);
        query += ` category ILIKE $1`;
    }

    return { query, values };
}


// Read all questions
questionRouter.get("/", async (req, res) => {
  try {
    const {title, category} = req.query;
    const hasTitleKey = Object.prototype.hasOwnProperty.call(req.query, "title");
    const hasCategoryKey = Object.prototype.hasOwnProperty.call(req.query, "category");

    if ((hasTitleKey || hasCategoryKey) && !title && !category) {
        return res.status(400).json({
            message: "Invalid search parameters."
        });
    }

    const { query, values } = buildQuestionSearchQuery(title, category);
    const result = await connectionPool.query(query, values);
    return res.status(200).json({
        data: result.rows
    });
  } catch (error) {
        console.error("Database connection failed:", error);
        return res.status(500).json({
            message: "Unable to fetch questions."
        });
  }
});   

// Read questions by ID
questionRouter.get("/:questionId", async (req, res) => {
  try {
    const {questionId} = req.params;
    const result = await connectionPool.query(`
        SELECT * FROM questions
        WHERE id = $1
    `, [questionId]);

    if(result.rows.length === 0) {
        return res.status(404).json({
            message: "Question not found."
        });
    }
    return res.status(200).json({
        data: result.rows[0]
    });
  } catch (error) {
        console.error("Database connection failed:", error);
        return res.status(500).json({
            message: "Unable to fetch questions."
        });
  }
});


// Create a new question
questionRouter.post("/", createQuestionValidation , async (req, res) => {
    try{
        const {title, description, category} = req.body;
        const result = await connectionPool.query(
            `INSERT INTO questions (title, description, category)
            VALUES ($1, $2, $3) RETURNING *`,
            [title, description, category]
        );
        return res.status(201).json({
            message: "Question created successfully.",
            data: result.rows[0]
    });
  }catch (error) {
        console.error("Database connection failed:", error);
        return res.status(500).json({
            message: "Unable to fetch questions."
        });
  }
});

// Update a question by ID
questionRouter.put("/:questionId", updateQuestionValidation , async (req, res) => {
    try{
        const {questionId} = req.params;
        const {title, description, category} = req.body;

        let query = `UPDATE questions SET`;
        const values = [];

        if (title) {
            values.push(title);
            query += ` title = $${values.length},`;
        }

        if (description) {
            values.push(description);
            query += ` description = $${values.length},`;
        }

        if (category) {
            values.push(category);
            query += ` category = $${values.length},`;
        }

        query = query.slice(0, -1); // Remove the trailing comma
        query += ` WHERE id = $${values.length + 1} RETURNING *`;
        values.push(questionId);

        const result = await connectionPool.query(
            query,
            values
        );

        if(result.rows.length === 0) {
            return res.status(404).json({
                message: "Question not found."
            });
        }

        return res.status(200).json({
            message: "Question updated successfully.",
            data: result.rows[0]
        });

    }catch(error){
        console.error("Database connection failed:", error);
        return res.status(500).json({
            message: "Unable to fetch questions."
        });
    }
});


// Delete a question by ID
questionRouter.delete("/:questionId", async (req, res) => {
    try{
        const {questionId} = req.params;
        const result = await connectionPool.query(`
            DELETE FROM questions
            WHERE id = $1
            RETURNING *
        `, [questionId]);

        if(result.rows.length === 0) {
            return res.status(404).json({
                message: "Question not found."
            });
        }

        return res.status(200).json({
            message: "Question post has been deleted successfully.",
            data: result.rows[0]
        });
    }catch(error){
        console.error("Database connection failed:", error);
        return res.status(500).json({
            message: "Unable to fetch questions."
        });
    };
});

// Search questions by title or category
questionRouter.get("/search", searchQuestionValidation, async (req, res) => {
    try{
        const {title, category} = req.query;
        const { query, values } = buildQuestionSearchQuery(title, category);

        const result = await connectionPool.query(query, values);
        return res.status(200).json({
            data: result.rows
        });
    }catch(error){
        console.error("Database connection failed:", error);
        return res.status(500).json({
            message: "Unable to fetch questions."
        });
    }
});


export default questionRouter;