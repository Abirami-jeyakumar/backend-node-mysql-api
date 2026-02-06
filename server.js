const express = require('express');
const app = express();

// ✅ Correct import (match file name exactly)
const studentRoutes = require('./routes/studentroutes');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/student", studentRoutes);

app.listen(5000, () => {
    console.log("Server running on port http://localhost:5000");
});
