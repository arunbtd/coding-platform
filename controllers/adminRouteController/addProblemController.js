const Problem = require("../../models/problem");

const addProblemController = async (req, res) => {
    try {
        let problem = new Problem(req.body);
        await problem.save();
        res.status(201).json({message: "Problem added successfully", problem});
    }
    catch (err) {
        res.status(500).json({message: "Error adding problem", error: err.message});
    }
}

module.exports = addProblemController;