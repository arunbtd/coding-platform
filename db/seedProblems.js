const Problem = require("../models/problem");

const starterProblems = [
    {
        title: "Add Two Numbers",
        difficulty: "Easy",
        description: "Read two integers from standard input and print their sum.",
        input: "2 3",
        output: "5"
    },
    {
        title: "Double A Number",
        difficulty: "Easy",
        description: "Read one integer from standard input and print twice its value.",
        input: "7",
        output: "14"
    }
];

const seedProblems = async () => {
    const count = await Problem.countDocuments();
    if (count > 0) {
        return;
    }

    for (const problem of starterProblems) {
        await new Problem(problem).save();
    }
    console.log("Starter problems seeded");
};

module.exports = seedProblems;
