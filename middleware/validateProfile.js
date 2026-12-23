const requiredFields = ['name', 'email', 'title', 'bio'];

function validateProfile(req, res, next) {
  const body = req.body || {};
  const missing = requiredFields.filter((field) => {
    return typeof body[field] !== 'string' || body[field].trim() === '';
  });

  if (missing.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Missing or empty required fields',
      fields: missing
    });
  }

  next();
}

module.exports = validateProfile;
