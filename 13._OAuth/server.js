
import express from "express";
import dotenv from "dotenv";
import session from "express-session";

import connectDB from "./config/db.js";
import httpError from "./middleware/httpError.js";
import authRoutes from "./routes/userRouter.js";
import passport from "./config/passport.js";


dotenv.config({ path: "./.env" });

const app = express();

// View Engine
app.set("view engine", "ejs");
// Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Express Session
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000,
        },
    })
);

// Passport Middleware
app.use(passport.initialize());
app.use(passport.session());

// Home Route
app.get("/", (req, res) => {
    res.render("home");
});

// Auth Routes
app.use("/auth", authRoutes);

// 404 Error Handler
app.use((req, res, next) => {
    next(new httpError("requested route not found", 404));
});

// Global Error Handler
app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    res.status(error.statusCode || 500).json({
        message: error.message || "internal server error",
    });
});

// Server Start
const port = process.env.PORT || 5000;

async function startServer() {
    try {
        const connect = await connectDB();

        if (!connect) {
            throw new Error("failed to connect db");
        }

        app.listen(port, () => {
            console.log(`Server running on port ${port}`);
        });

    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
}

startServer();
