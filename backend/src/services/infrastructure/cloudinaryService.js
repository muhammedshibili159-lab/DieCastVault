
const cloudinary = require("../../config/cloudinary");

// Upload an image to Cloudinary
const uploadImage = async (filePath, folder) => {
  const result = await cloudinary.uploader.upload(filePath, {
    folder,
    resource_type: "image",
  });

  return {
    url: result.secure_url,
    publicId: result.public_id,
  };
};

// Delete an image from Cloudinary
const deleteImage = async (publicId) => {
  const result = await cloudinary.uploader.destroy(publicId);

  return result;
};

module.exports = {
  uploadImage,
  deleteImage,
};
