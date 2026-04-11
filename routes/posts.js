const express = require('express');
const mongoose = require('mongoose');

const Post = require('../models/Post');

const router = express.Router();

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// Creating a new post
router.post('/', async (req, res) => {
  // TODO: Create a new Post instance from req.body.
  // TODO: Save it to MongoDB.
  // TODO: Return the created post with status code 201.
  try {
    const newPost = await Post.create(req.body);
        res.status(201).json(newPost);
  } catch (err) {
        res.status(400).json({ message: err.message })
  }
});

// Get all posts
router.get('/', async (req, res) => {
    // TODO: Query all posts from MongoDB.
    // TODO: Return the results as JSON.
    try {
        const allPosts = await Post.find();
            res.status(200).json(allPosts);
    } catch (err) {
        res.status(500).json({ message: "Failed to load posts" });
    }
});

// Find one post by id
router.get('/:id', async (req, res) => {
    // TODO: Validate req.params.id using isValidObjectId().
    // TODO: Find one post by id.
    // TODO: Return 404 if the post is not found.
    if (!isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: 'Invalid post id' });
    }

    //const { id } = req.params

    const post = await Post.findOneById({ _id: req.params.id });
    if (!post) {
        return res.status(404).json({ error: 'Post not found' })
    }
    res.status(200).json(post)
});

// Update a post and return the updated version
router.put('/:id', async (req, res) => {
    // TODO: Validate req.params.id using isValidObjectId().
    // TODO: Update the post with req.body.
    // TODO: Return the updated post as JSON.
    if (!isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: 'Invalid post id' });
    }

    //const { id } = req.params

    try {
        const post = await Post.findByIdAndUpdate({ _id: req.params.id }, req.body, {
            new: true,
            runValidators: true,
        });
        if (!post) {
            return res.status(404).json({ error: 'Post not found' })
        }
        res.status(200).json(post)
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete one post by id
router.delete('/:id', async (req, res) => {
    // TODO: Validate req.params.id using isValidObjectId().
    // TODO: Delete the post by id.
    // TODO: Return a success message as JSON.
    if (!isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: 'Invalid post id' });
    }
    try {
        const post = await Post.findByIdAndDelete({ _id: req.params.id });
        if (!post) {
            return res.status(404).json({ error: 'Post not found' });
        }
        res.status(200).json({ message: 'Post deleted successfully'})
    } catch (err) {
        res.status(500).json({ err: err.message });
    }
});

module.exports = router;