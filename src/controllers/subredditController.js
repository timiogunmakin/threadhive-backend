import {
  fetchAllSubreddits,
  createNewSubreddit,
  fetchSubredditWithThreads,
} from "../services/subredditService.js";

export const getAllSubreddits = async (req, res) => {
  try {
  const subreddits = await fetchAllSubreddits()
  if (!subreddits || subreddits.length === 0) {
    const output = { success: false, message: 'no subreddits found' }
    res.status(404).json(output)
    return
  }
    const output = { success: true, data: subreddits, message: 'subreddits found' }
    res.json(output)
  } catch (error) {
    const output = { success: false, message: error.message }
    res.status(500).json(output)
  }
};

export const createSubreddit = async (req, res) => {
  const { name, description, author } = req.body;
  try {
    const subreddit = await createNewSubreddit(name, description, author);
    const output = { success: true, data: subreddit, message: 'subreddit created' };
    res.json(output);
  } catch (error) {
    const output = { success: false, message: error.message };
    res.status(400).json(output);
  }
};

export const getSubredditWithThreads = async (req, res) => {
  const { id } = req.params;
  const subreddit = await fetchSubredditWithThreads(id);
  if (!subreddit) {
    const output = { success: false, message: 'subreddit not found' };
    res.status(404).json(output);
    return;
  }
  const output = { success: true, data: subreddit, message: 'subreddit found' };
  res.json(output);
};
