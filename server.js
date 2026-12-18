const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log("MongoDB Error:", err));

const expenseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    category: { type: String, required: true }
});

const Expense = mongoose.model("Expense", expenseSchema);

// 1. View all expenses
app.get("/expenses", async (req, res) => {
    const items = await Expense.find();
    res.json(items);
});

// 2. Insert new expense
app.post("/expenses", async (req, res) => {
    const item = new Expense(req.body);
    await item.save();
    res.json(item);
});

// 3. Update expense
app.put("/expenses/:id", async (req, res) => {
    const updated = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
});

// 4. Delete expense
app.delete("/expenses/:id", async (req, res) => {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: "Expense deleted" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
