const publicUser = require('../utils/publicUser');

// Remove blanks and duplicates from a skill list
const cleanSkills = (list) => [
  ...new Set(list.map((s) => s.trim().toLowerCase()).filter(Boolean)),
];

// GET /api/users/me
const getMe = (req, res) => {
  res.json({ success: true, user: publicUser(req.user) });
};

// PUT /api/users/me
const updateMe = async (req, res, next) => {
  try {
    const user = req.user;
    const { name, bio, location, avatar, offers, wants } = req.body;

    // Only these fields can be changed here. Email and password are ignored.
    if (name !== undefined) user.name = name;
    if (bio !== undefined) user.bio = bio;
    if (location !== undefined) user.location = location;
    if (avatar !== undefined) user.avatar = avatar;
    if (offers !== undefined) user.offers = cleanSkills(offers);
    if (wants !== undefined) user.wants = cleanSkills(wants);

    await user.save();

    res.json({ success: true, user: publicUser(user) });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMe, updateMe };
