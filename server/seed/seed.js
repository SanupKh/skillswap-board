// Run from the server folder:  node seed/seed.js
// Creates 20 test users and 25 posts. It only touches seed data
// (emails ending in @seed.skillswap.test), so your own accounts are safe.
require('dotenv').config();
const mongoose = require('mongoose');

const User = require('../models/User');
const Post = require('../models/Post');
const {
  users,
  categoryOf,
  modes,
  extraPosts,
  CLOSED_USER_INDEX,
} = require('./data');

const DOMAIN = '@seed.skillswap.test';

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  // Remove old seed data so the script can be run again
  const old = await User.find({ email: new RegExp(`${DOMAIN}$`) }).select('_id');
  const oldIds = old.map((u) => u._id);
  await Post.deleteMany({ author: { $in: oldIds } });
  await User.deleteMany({ _id: { $in: oldIds } });

  // create() runs the password hashing, unlike insertMany()
  const created = [];
  for (const u of users) {
    const first = u.name.split(' ')[0].toLowerCase();
    created.push(
      await User.create({
        ...u,
        email: `${first}${DOMAIN}`,
        password: 'password123',
        bio: `Hi, I'm ${u.name.split(' ')[0]}. Happy to swap skills!`,
      })
    );
  }

  const posts = [];
  created.forEach((user, i) => {
    const offerSkill = user.offers[0];
    const wantSkill = user.wants[0];
    posts.push({
      author: user._id,
      offerSkill,
      wantSkill,
      category: categoryOf[offerSkill] || 'Other',
      description: `I can teach ${offerSkill} and would love to learn ${wantSkill}.`,
      mode: modes[i % modes.length],
      location: user.location,
      status: i === CLOSED_USER_INDEX ? 'closed' : 'open',
    });
  });

  extraPosts.forEach((p) => {
    const user = created[p.user];
    posts.push({
      author: user._id,
      offerSkill: p.offerSkill,
      wantSkill: p.wantSkill,
      category: categoryOf[p.offerSkill] || 'Other',
      description: `Another swap: ${p.offerSkill} for ${p.wantSkill}.`,
      mode: p.mode,
      location: user.location,
    });
  });

  await Post.create(posts);

  console.log(`Seeded ${created.length} users and ${posts.length} posts`);
  console.log('Seed login example: aarav@seed.skillswap.test / password123');
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
