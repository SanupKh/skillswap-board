const Post = require('../models/Post');
const Request = require('../models/Request');
const { REQUEST_STATUSES } = require('../utils/constants');

const fail = (res, status, message) =>
  res.status(status).json({ success: false, message });

// ---------- Day 6: send and list ----------

// POST /api/requests
const createRequest = async (req, res, next) => {
  try {
    const { postId, message } = req.body;

    const post = await Post.findById(postId);
    if (!post) return fail(res, 404, 'Post not found');

    if (post.status !== 'open') {
      return fail(res, 400, 'This post is closed');
    }

    // You cannot ask yourself for a swap
    if (post.author.toString() === req.user._id.toString()) {
      return fail(res, 400, 'You cannot send a request to your own post');
    }

    // One active request per person per post
    const active = await Request.findOne({
      post: post._id,
      sender: req.user._id,
      status: { $in: ['pending', 'accepted'] },
    });
    if (active) {
      return fail(res, 409, 'You already have an active request for this post');
    }

    const request = await Request.create({
      post: post._id,
      sender: req.user._id,
      receiver: post.author, // always the post owner, never taken from the body
      message,
    });

    res.status(201).json({ success: true, request });
  } catch (error) {
    next(error);
  }
};

// Shared by the two list endpoints: "mine" is the field that matches the user
const listFor = (mine, other) => async (req, res, next) => {
  try {
    const filter = { [mine]: req.user._id };

    // Optional ?status=pending
    if (req.query.status !== undefined) {
      const status = typeof req.query.status === 'string' ? req.query.status : '';
      if (!REQUEST_STATUSES.includes(status)) {
        return fail(
          res,
          400,
          `Status must be one of: ${REQUEST_STATUSES.join(', ')}`
        );
      }
      filter.status = status;
    }

    const requests = await Request.find(filter)
      .sort({ createdAt: -1 })
      .populate('post', 'offerSkill wantSkill category status')
      .populate(other, 'name location avgRating reviewCount');

    res.json({ success: true, count: requests.length, requests });
  } catch (error) {
    next(error);
  }
};

// GET /api/requests/sent      requests I sent (shows who I asked)
const listSent = listFor('sender', 'receiver');

// GET /api/requests/received  requests sent to me (shows who asked)
const listReceived = listFor('receiver', 'sender');

// ---------- Day 8: status changes ----------
//
//   pending  --accept (receiver)-->  accepted  --complete (either)-->  completed
//   pending  --decline (receiver)--> declined
//   pending  --cancel (sender)-----> cancelled

const whoMessage = {
  receiver: (verb) => `Only the post owner can ${verb} this request`,
  sender: (verb) => `Only the person who sent the request can ${verb} it`,
  either: (verb) => `Only the two people in this swap can ${verb} it`,
};

const changeStatus =
  ({ who, from, to, verb }) =>
  async (req, res, next) => {
    try {
      const request = await Request.findById(req.params.id);
      if (!request) return fail(res, 404, 'Request not found');

      const me = req.user._id.toString();
      const isSender = request.sender.toString() === me;
      const isReceiver = request.receiver.toString() === me;

      const allowed =
        who === 'receiver'
          ? isReceiver
          : who === 'sender'
          ? isSender
          : isSender || isReceiver;

      if (!allowed) return fail(res, 403, whoMessage[who](verb));

      if (!from.includes(request.status)) {
        return fail(res, 400, `Cannot ${verb} a request that is ${request.status}`);
      }

      request.status = to;
      await request.save();

      res.json({ success: true, request });
    } catch (error) {
      next(error);
    }
  };

// PATCH /api/requests/:id/accept
const acceptRequest = changeStatus({
  who: 'receiver',
  from: ['pending'],
  to: 'accepted',
  verb: 'accept',
});

// PATCH /api/requests/:id/decline
const declineRequest = changeStatus({
  who: 'receiver',
  from: ['pending'],
  to: 'declined',
  verb: 'decline',
});

// PATCH /api/requests/:id/cancel
const cancelRequest = changeStatus({
  who: 'sender',
  from: ['pending'],
  to: 'cancelled',
  verb: 'cancel',
});

// PATCH /api/requests/:id/complete
const completeRequest = changeStatus({
  who: 'either',
  from: ['accepted'],
  to: 'completed',
  verb: 'complete',
});

module.exports = {
  createRequest,
  listSent,
  listReceived,
  acceptRequest,
  declineRequest,
  cancelRequest,
  completeRequest,
};
