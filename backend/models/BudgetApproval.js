const mongoose = require('mongoose');

const BudgetRowSchema = new mongoose.Schema({
  no: { type: Number, required: true },
  task: { type: String, default: '', trim: true },
  quantity: { type: String, default: '', trim: true }
}, { _id: false });

const BudgetApprovalSchema = new mongoose.Schema({
  date: { type: String, default: '' },
  vendorName: { type: String, default: '', trim: true },
  taskDeliverables: { type: String, default: '', trim: true },
  rows: { type: [BudgetRowSchema], default: [] },
  amount: { type: String, default: '', trim: true },
  justification: { type: String, default: '', trim: true },
  approver1Name: { type: String, default: 'Pramit Ghosh', trim: true },
  approver1Status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  approver2Name: { type: String, default: 'Aashit Shah', trim: true },
  approver2Status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  approver3Name: { type: String, default: 'Urna Banerji', trim: true },
  approver3Status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  clientServicingName: { type: String, default: '', trim: true },
  clientServicingRole: { type: String, default: 'Client Servicing', trim: true },
  footerNotes: { type: String, default: '', trim: true },
  attachments: { type: [mongoose.Schema.Types.Mixed], default: [] },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  createdByName: { type: String, default: '' },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  updatedByName: { type: String, default: '' },
  isDeleted: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.models.BudgetApproval || mongoose.model('BudgetApproval', BudgetApprovalSchema);
