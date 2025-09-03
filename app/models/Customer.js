import mongoose from "../../config/database.js";

const customerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    contact_info: { type: String },
    status: { type: String, default: "active" }
}, { timestamps: true });

const Customer = mongoose.models.Customer || mongoose.model("Customer", customerSchema);
export default Customer;