import { asyncHandler } from "../middleware/asyncHandler.js"
import Customer from "../models/Customer.js";

export const getCustomers = asyncHandler(async (req, res) => {
    const customers = await Customer.find();
    res.json(customers);
});

export const createCustomer = asyncHandler(async (req, res) => {
    try {
        const customer = new Customer(req.body);
        await customer.save();
        res.status(201).json(customer);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

export const updateCustomer = asyncHandler(async (req, res) => {
    try {
        const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(customer);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

export const deleteCustomer = asyncHandler(async (req, res) => {
    try {
        await Customer.findByIdAndDelete(req.params.id);
        res.json({ message: "Customer deleted" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});
