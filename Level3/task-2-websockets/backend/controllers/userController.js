const User = require('../models/User');

const getUsers = async (req, res) => {
  try {
    const users = await User.find({
      _id: { $ne: req.user.id },
    }).select('name email role');

    return res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    console.error('User retrieval failed:', error.message);

    return res.status(500).json({
      message: 'Failed to retrieve users.',
    });
  }
};

module.exports = { getUsers };