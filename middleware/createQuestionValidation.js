
function createQuestionValidation(req, res, next) {
    const { title, description, category } = req.body;

    if (!title || !description || !category) {
        return res.status(400).json({
            message: "Title, description, and category are required fields."
        });
    }
    
    next();
};

export default createQuestionValidation;
