// Load environment variables from .env file
require('dotenv').config();

// Import required modules
const express = require("express");
const app = express();
const Port = process.env.PORT || 8000; // Set port to the value of the environment variable PORT or 8000 if not set
const cors = require('cors');

// Import user routes
const getAllProblemsRoute = require("./routes/userRoutes/getAllProblemsRoute");
const getUserRoute = require("./routes/userRoutes/getUserRoute");
const signupRoute = require("./routes/userRoutes/signupRoute");
const loginRoute = require("./routes/userRoutes/loginRoute");
const getProblemRoute = require("./routes/userRoutes/getProblemRoute");
const runCodeRoute = require("./routes/userRoutes/runCodeRoute");
const checkProblemRoute = require("./routes/userRoutes/checkProblemRoute");
const leaderBoardRoute = require("./routes/userRoutes/leaderBoardRoute");

// Import admin routes
const addProblemRoute  = require("./routes/adminRoutes/addProblemRoute");
const editProblemRoute = require("./routes/adminRoutes/editProblemRoute");

const allowedOrigins = [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    ...(process.env.FRONTEND_ORIGINS ? process.env.FRONTEND_ORIGINS.split(',').map((origin) => origin.trim()) : [])
];

const isPrivateDevOrigin = (origin) => {
    try {
        const { hostname, port, protocol } = new URL(origin);
        const isDevPort = ['3000', '5173'].includes(port);
        const isLocalHostname = hostname === 'localhost' || hostname === '127.0.0.1';
        const isPrivateIpv4 =
            hostname.startsWith('192.168.') ||
            hostname.startsWith('10.') ||
            /^172\.(1[6-9]|2\d|3[0-1])\./.test(hostname);

        return protocol === 'http:' && isDevPort && (isLocalHostname || isPrivateIpv4);
    } catch {
        return false;
    }
};

app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin) || isPrivateDevOrigin(origin)) {
            return callback(null, true);
        }
        return callback(new Error(`CORS blocked origin: ${origin}`));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Connect to database
require('./db/conn');

// Parse request bodies as JSON
app.use(express.json());
// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: false }));

// Use user routes - More specific routes first to avoid conflicts
app.use("/", loginRoute);
app.use("/api/", signupRoute);
app.use("/api/", runCodeRoute);
app.use("/api/", checkProblemRoute);
app.use("/api/", leaderBoardRoute);
app.use("/api/", getProblemRoute);
app.use("/api/", getAllProblemsRoute);
app.use("/api/", getUserRoute);

// Use admin routes
app.use("/admin/", addProblemRoute);
app.use("/admin/", editProblemRoute);

// Root route for testing
app.get("/", (req, res) => {
  res.status(200).json({ message: "Code Geass backend is running" });
});


if (require.main === module) {
  app.listen(Port, "0.0.0.0", () => console.log(`http://localhost:${Port}`));
}

module.exports = app;
