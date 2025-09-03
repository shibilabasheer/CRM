import mongoose from "../../config/database.js";

const caseSchema = new mongoose.Schema({
    customer_id: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
    assigned_to: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    priority: { type: String, enum: ["low", "medium", "high"], default: "low" },
    status: { type: String, default: "open" },
    created_at: { type: Date, default: Date.now }
});

const Case = mongoose.models.Case || mongoose.model("Case", caseSchema);

export default Case;