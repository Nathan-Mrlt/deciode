const cloudinary = require("cloudinary").v2;

class CloudinaryRepository {
  async uploadPicture(picturePath) {
    return await cloudinary.uploader.upload(picturePath);
  }

  async deletePicture(publicId) {
    return await cloudinary.uploader.destroy(publicId);
  }
}

module.exports = new CloudinaryRepository();
