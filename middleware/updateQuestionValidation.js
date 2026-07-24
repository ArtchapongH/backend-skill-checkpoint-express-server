function updateQuestionValidation(req, res, next) {
    const { title, description, category } = req.body;

    if (!title && !description && !category) {
        return res.status(400).json({
            message: "At least 1 field is required to update data."
        });
    }

    next();
}

export default updateQuestionValidation;
