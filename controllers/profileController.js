const profileModel = require('../models/profileModel');

function getProfiles(req, res, next) {
  try {
    const profiles = profileModel.getAll();
    res.json(profiles);
  } catch (err) {
    next(err);
  }
}

function getProfileById(req, res, next) {
  try {
    const profile = profileModel.getById(req.params.id);
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    res.json(profile);
  } catch (err) {
    next(err);
  }
}

function createProfile(req, res, next) {
  try {
    const profile = profileModel.create(req.body);
    res.status(201).json(profile);
  } catch (err) {
    next(err);
  }
}

function updateProfile(req, res, next) {
  try {
    const profile = profileModel.update(req.params.id, req.body);
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    res.json(profile);
  } catch (err) {
    next(err);
  }
}

function deleteProfile(req, res, next) {
  try {
    const profile = profileModel.remove(req.params.id);
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    res.json({ message: 'Profile deleted successfully', deleted: profile });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};
