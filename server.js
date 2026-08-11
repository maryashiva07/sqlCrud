const express = require("express");
const mysql = require("mysql2");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());


// MySQL connection pool
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});


// Test database connection
db.getConnection((err, connection) => {

    if (err) {
        console.log("Database connection failed:", err);
        return;
    }

    console.log("MySQL database connected!");

    connection.release();
});

//insert
app.post("/users", (req, res) => {

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    const query = `
        INSERT INTO Users (name, email)
        VALUES (?, ?)
    `;

    db.query(query, [name, email], (err, result) => {

        if (err) {
            console.log("Insertion failed:", err);

            return res.status(500).json({
                message: "Failed to insert user"
            });
        }

        console.log(
            `User inserted successfully. ID: ${result.insertId}`
        );

        res.status(201).json({
            message: "User created successfully",
            userId: result.insertId
        });
    });
});


//update
app.put("/users/:id", (req, res) => {

    const userId = req.params.id;
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    const query = `
        UPDATE Users
        SET name = ?, email = ?
        WHERE id = ?
    `;

    db.query(query, [name, email, userId], (err, result) => {

        if (err) {
            console.log("Update failed:", err);

            return res.status(500).json({
                message: "Failed to update user"
            });
        }

        if (result.affectedRows === 0) {
            console.log(`Update failed. User ${userId} not found.`);

            return res.status(404).json({
                message: "User not found"
            });
        }

        console.log(`User ${userId} updated successfully.`);

        res.json({
            message: "User updated successfully"
        });
    });
});


//delete
app.delete("/users/:id", (req, res) => {

    const userId = req.params.id;

    const query = `
        DELETE FROM Users
        WHERE id = ?
    `;

    db.query(query, [userId], (err, result) => {

        if (err) {
            console.log("Deletion failed:", err);

            return res.status(500).json({
                message: "Failed to delete user"
            });
        }

        if (result.affectedRows === 0) {
            console.log(`Deletion failed. User ${userId} not found.`);

            return res.status(404).json({
                message: "User not found"
            });
        }

        console.log(`User ${userId} deleted successfully.`);

        res.json({
            message: "User deleted successfully"
        });
    });
});


// Home route
app.get("/", (req, res) => {
    res.send("Bus Booking Server is running!");
});


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});