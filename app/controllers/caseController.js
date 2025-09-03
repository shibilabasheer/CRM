import { asyncHandler } from "../middleware/asyncHandler.js"
import Case from "../models/Case.js";
import User from "../models/User.js";
import Customer from "../models/Customer.js";

export const getCases = asyncHandler(async (req, res) => {
    const cases = await Case.find().populate("customer_id assigned_to");
    res.json(cases);
});

export const getCaseById = async (req, res) => {
    try {
        const singleCase = await Case.findById(req.params.id).populate("customer_id assigned_to");
        if (!singleCase) return res.status(404).json({ error: "Case not found" });
        res.json(singleCase);
    } catch (err) {
        console.error("Get case by ID error:", err);
        res.status(400).json({ error: err.message });
    }
};

export const createCase = asyncHandler(async (req, res) => {
    try {
        const newCase = new Case({
            ...req.body,
            customer_id: req.user.id
        });
        await newCase.save();
        res.status(201).json(newCase);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

export const updateCase = asyncHandler(async (req, res) => {
    try {
        const updatedCase = await Case.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedCase);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

export const deleteCase = asyncHandler(async (req, res) => {
    try {
        await Case.findByIdAndDelete(req.params.id);
        res.json({ message: "Case deleted" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});
