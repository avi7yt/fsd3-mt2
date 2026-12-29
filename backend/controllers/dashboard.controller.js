const { Item, CATEGORIES } = require('../models/Item');

// GET /api/dashboard
async function getDashboardStats(req, res, next) {
  try {
    const [
      totalReports,
      totalLost,
      totalFound,
      totalOpen,
      totalClaimed,
      totalReturned,
      categoryCounts,
      recentItems,
    ] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ reportType: 'Lost' }),
      Item.countDocuments({ reportType: 'Found' }),
      Item.countDocuments({ status: 'Open' }),
      Item.countDocuments({ status: 'Claimed' }),
      Item.countDocuments({ status: 'Returned' }),
      Item.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Item.find().sort({ createdAt: -1 }).limit(6),
    ]);

    const categoryMap = new Map(categoryCounts.map((c) => [c._id, c.count]));
    const categoryBreakdown = CATEGORIES.map((category) => ({
      category,
      count: categoryMap.get(category) || 0,
    }));

    return res.status(200).json({
      success: true,
      data: {
        totalReports,
        totalLost,
        totalFound,
        totalOpen,
        totalClaimed,
        totalReturned,
        categoryBreakdown,
        recentItems,
      },
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getDashboardStats,
};
