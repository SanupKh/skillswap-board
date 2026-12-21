const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const skillList = [{ type: String, trim: true, lowercase: true }];

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false, // never returned unless asked for with .select('+password')
    },
    bio: { type: String, trim: true, default: '' },
    location: { type: String, trim: true, default: '' },
    offers: { type: skillList, default: [] }, // skills the user can teach
    wants: { type: skillList, default: [] }, // skills the user wants to learn
    avatar: { type: String, default: '' },
    avgRating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Indexes used by browse and matching (Days 5 and 10)
userSchema.index({ offers: 1 });
userSchema.index({ wants: 1 });

// Hash the password before saving, only when it was changed
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compare a plain password with the stored hash
userSchema.methods.matchPassword = function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
