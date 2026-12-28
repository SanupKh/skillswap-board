// Fake data for testing. Every seed user has the password: password123
// Pairs such as Aarav (guitar/excel) and Sita (excel/guitar) are two-way matches,
// which you will need on Day 10 for the match feature.

const categoryOf = {
  guitar: 'Music',
  excel: 'Tech',
  python: 'Tech',
  'web development': 'Tech',
  'graphic design': 'Tech',
  'video editing': 'Tech',
  cooking: 'Cooking',
  'english speaking': 'Language',
  spanish: 'Language',
  yoga: 'Fitness',
  'fitness training': 'Fitness',
  photography: 'Other',
  chess: 'Other',
  'public speaking': 'Other',
};

const users = [
  { name: 'Aarav Sharma', location: 'Kathmandu', offers: ['guitar'], wants: ['excel'] },
  { name: 'Sita Rai', location: 'Lalitpur', offers: ['excel'], wants: ['guitar'] },
  { name: 'Bikash Thapa', location: 'Pokhara', offers: ['cooking'], wants: ['english speaking'] },
  { name: 'Maya Gurung', location: 'Kathmandu', offers: ['english speaking'], wants: ['cooking'] },
  { name: 'Rohan Karki', location: 'Bhaktapur', offers: ['web development'], wants: ['photography'] },
  { name: 'Anita Shrestha', location: 'Kathmandu', offers: ['photography'], wants: ['web development'] },
  { name: 'Suman Adhikari', location: 'Biratnagar', offers: ['yoga'], wants: ['python'] },
  { name: 'Pooja Basnet', location: 'Lalitpur', offers: ['python'], wants: ['yoga'] },
  { name: 'Nabin Tamang', location: 'Pokhara', offers: ['guitar'], wants: ['cooking'] },
  { name: 'Rita Magar', location: 'Kathmandu', offers: ['spanish'], wants: ['guitar'] },
  { name: 'Kiran Joshi', location: 'Bhaktapur', offers: ['cooking'], wants: ['spanish'] },
  { name: 'Dipesh Koirala', location: 'Kathmandu', offers: ['graphic design'], wants: ['video editing'] },
  { name: 'Sunita Poudel', location: 'Lalitpur', offers: ['video editing'], wants: ['graphic design'] },
  { name: 'Prakash Bhandari', location: 'Pokhara', offers: ['chess'], wants: ['public speaking'] },
  { name: 'Laxmi Oli', location: 'Kathmandu', offers: ['public speaking'], wants: ['chess'] },
  { name: 'Sagar Dahal', location: 'Biratnagar', offers: ['excel'], wants: ['python'] },
  { name: 'Nisha Khadka', location: 'Bhaktapur', offers: ['guitar'], wants: ['yoga'] },
  { name: 'Ramesh Giri', location: 'Kathmandu', offers: ['fitness training'], wants: ['english speaking'] },
  { name: 'Sabina Lama', location: 'Lalitpur', offers: ['english speaking'], wants: ['fitness training'] },
  { name: 'Tej Bista', location: 'Pokhara', offers: ['photography'], wants: ['guitar'] },
];

const modes = ['online', 'offline', 'both'];

// One main post per user, plus a few extra posts
const extraPosts = [
  { user: 0, offerSkill: 'guitar', wantSkill: 'cooking', mode: 'online' },
  { user: 2, offerSkill: 'cooking', wantSkill: 'photography', mode: 'offline' },
  { user: 4, offerSkill: 'web development', wantSkill: 'guitar', mode: 'online' },
  { user: 6, offerSkill: 'yoga', wantSkill: 'excel', mode: 'both' },
  { user: 11, offerSkill: 'graphic design', wantSkill: 'chess', mode: 'online' },
];

const CLOSED_USER_INDEX = 19; // this user's main post is created as closed

module.exports = { users, categoryOf, modes, extraPosts, CLOSED_USER_INDEX };
