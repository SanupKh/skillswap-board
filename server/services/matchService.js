const User = require('../models/User');

const publicFields = 'name location bio offers wants avgRating reviewCount';

// Skills that appear in both lists
const overlap = (a, b) => a.filter((skill) => b.includes(skill));

// Adds details to each candidate and sorts the best matches first:
// 1. more skills in common   2. same location   3. higher rating
const rankMatches = (me, candidates) =>
  candidates
    .map((c) => {
      const theyTeachYou = overlap(c.offers, me.wants);
      const youTeachThem = overlap(c.wants, me.offers);
      const sameLocation =
        !!me.location &&
        !!c.location &&
        me.location.toLowerCase() === c.location.toLowerCase();

      return {
        user: {
          id: c._id,
          name: c.name,
          location: c.location,
          bio: c.bio,
          offers: c.offers,
          wants: c.wants,
          avgRating: c.avgRating,
          reviewCount: c.reviewCount,
        },
        theyTeachYou,
        youTeachThem,
        score: theyTeachYou.length + youTeachThem.length,
        sameLocation,
      };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        Number(b.sameLocation) - Number(a.sameLocation) ||
        b.user.avgRating - a.user.avgRating
    );

// Finds users who offer what I want AND want what I offer
const findMatches = async (me) => {
  if (!me.offers.length || !me.wants.length) return [];

  const candidates = await User.find({
    _id: { $ne: me._id },
    offers: { $in: me.wants },
    wants: { $in: me.offers },
  })
    .select(publicFields)
    .lean();

  return rankMatches(me, candidates);
};

module.exports = { findMatches, rankMatches };
