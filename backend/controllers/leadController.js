const Lead = require('../models/Lead');
const Customer = require('../models/Customer');

// Get all leads
exports.getLeads = async (req, res) => {
  try {
    const { stage, assignedTo } = req.query;
    let filter = {};

    if (stage) filter.stage = stage;
    if (assignedTo) filter.assignedTo = assignedTo;

    const leads = await Lead.find(filter)
      .populate('customerId')
      .populate('assignedTo', 'name email');

    res.status(200).json({
      success: true,
      count: leads.length,
      leads
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single lead
exports.getLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id)
      .populate('customerId')
      .populate('assignedTo', 'name email');

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    res.status(200).json({
      success: true,
      lead
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create lead
exports.createLead = async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    const populatedLead = await lead.populate('customerId').populate('assignedTo', 'name email');

    res.status(201).json({
      success: true,
      lead: populatedLead
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update lead
exports.updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('customerId').populate('assignedTo', 'name email');

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    res.status(200).json({
      success: true,
      lead
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete lead
exports.deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Lead deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add note to lead
exports.addNote = async (req, res) => {
  try {
    const { text } = req.body;
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    lead.notes.push({ text });
    await lead.save();

    res.status(200).json({
      success: true,
      lead
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
