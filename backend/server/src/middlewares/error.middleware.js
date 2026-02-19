exports.errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.code === 11000) {
    return res.status(400).json({
      message: "Duplicate product name not allowed"
    });
  }

  res.status(500).json({
    message: "Server Error"
  });
};
