// Shape of the user object sent to the client (never includes the password)
const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  bio: user.bio,
  location: user.location,
  offers: user.offers,
  wants: user.wants,
  avatar: user.avatar,
  avgRating: user.avgRating,
  reviewCount: user.reviewCount,
});

module.exports = publicUser;
