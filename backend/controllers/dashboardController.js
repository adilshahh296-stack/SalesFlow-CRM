const Lead = require('../models/Lead');
const Task = require('../models/Task');

// Get dashboard statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();
    const leadsByStage = await Lead.aggregate([
      { $group: { _id: '$stage', count: { $sum: 1 } } }
    ]);

    const closedWon = await Lead.countDocuments({ stage: 'Closed Won' });
    const closedLost = await Lead.countDocuments({ stage: 'Closed Lost' });
    const conversionRate = totalLeads > 0 ? ((closedWon / totalLeads) * 100).toFixed(2) : 0;

    const pendingTasks = await Task.countDocuments({ status: 'Pending' });
    const completedTasks = await Task.countDocuments({ status: 'Done' });

    // Sales performance per agent
    const agentPerformance = await Lead.aggregate([
      { $match: { assignedTo: { $ne: null } } },
      {
        $group: {
          _id: '$assignedTo',
          totalLeads: { $sum: 1 },
          closedWon: {
            $sum: { $cond: [{ $eq: ['$stage', 'Closed Won'] }, 1, 0] }
          }
        }
      },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'agent' } },
      { $unwind: '$agent' },
      {
        $project: {
          agentName: '$agent.name',
          totalLeads: 1,
          closedWon: 1,
          conversionRate: {
            $cond: [
              { $eq: ['$totalLeads', 0] },
              0,
              { $round: [{ $multiply: [{ $divide: ['$closedWon', '$totalLeads'] }, 100] }, 2] }
            ]
          }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalLeads,
        conversionRate,
        closedWon,
        closedLost,
        pendingTasks,
        completedTasks,
        leadsByStage,
        agentPerformance
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
