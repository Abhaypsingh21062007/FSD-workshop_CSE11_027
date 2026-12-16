import dotenv from "dotenv";
import connectDB from "./config/db.js";
//import Employee from "./models/Employee.js";
import express from "express";
import cors from "cors";

dotenv.config();

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

await connectDB();

// Temporary database
let employees = [
    {
        id: 1,
        name: "Rahul",
        email: "rahul@gmail.com",
        department: "IT",
        salary: 30000
    },
    {
        id: 2,
        name: "Priya",
        email: "priya@gmail.com",
        department: "HR",
        salary: 35000
    }
];

let nextId = 3;

// Home API
app.get("/", (req, res) => {
    res.send("Welcome to the HRMS API");
});

// Get all employees
app.get("/api/employees", (req, res) => {
    res.status(200).json(employees);
});

// Get employee by ID
app.get("/api/employees/:id", (req, res) => {

    const id = Number(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    res.status(200).json(employee);
});

app.post("/api/employees", (req, res) => {

    const { name, email, department, salary } = req.body || {};

    if (!name || !email || !department || salary == null) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const newEmployee = {
        id: nextId++,
        name,
        email,
        department,
        salary
    };

    employees.push(newEmployee);

    res.status(201).json({
        message: "Employee added successfully",
        employee: newEmployee
    });
});

app.put("/api/employees/:id", (req, res) => {

    const id = Number(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    const { name, email, department, salary } = req.body || {};

    if (!name || !email || !department || salary == null) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    employee.name = name;
    employee.email = email;
    employee.department = department;
    employee.salary = salary;

    res.status(200).json({
        message: "Employee updated successfully",
        employee: employee
    });
});

app.delete("/api/employees/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = employees.findIndex(emp => emp.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    employees.splice(index, 1);

    res.status(200).json({
        message: "Employee deleted successfully"
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});