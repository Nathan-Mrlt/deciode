const { DeliverableItemService } = require("../services");

// Note pour plus tard : inclure vérification que l'outil est bien dans le livrable de l'utilisateur
exports.getItem = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, deliverableItemId } = req.params;

    const deliverableItem = await DeliverableItemService.findItem(
      deliverableItemId,
      deliverableId,
      userId
    );

    res.json({ success: true, data: deliverableItem });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
  }
};

exports.addItem = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;
    const { itemType } = req.body;

    const deliverableItem = await DeliverableItemService.addItem(
      itemType,
      deliverableId,
      userId
    );

    res.status(201).json({
      success: true,
      data: deliverableItem,
    });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
  }
};

exports.updateItem = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, deliverableItemId } = req.params;
    const { data } = req.body;

    await DeliverableItemService.updateItem(
      deliverableItemId,
      deliverableId,
      userId,
      data
    );

    res.json({ success: true });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
  }
};

exports.updatePicture = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, deliverableItemId } = req.params;
    const picture = req.files.picture;

    const pictureUploaded = await DeliverableItemService.updatePicture(
      deliverableItemId,
      deliverableId,
      userId,
      picture
    );

    res.json({ success: true, data: pictureUploaded });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
  }
};

exports.toggleTitleDisplay = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, deliverableItemId } = req.params;

    await DeliverableItemService.toggleTitleDisplay(
      deliverableItemId,
      deliverableId,
      userId
    );

    res.json({ success: true });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
  }
};

exports.renameItem = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, deliverableItemId } = req.params;
    const { title } = req.body;

    await DeliverableItemService.renameItem(
      deliverableItemId,
      deliverableId,
      userId,
      title
    );

    res.json({ success: true });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
  }
};

exports.deleteItem = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, deliverableItemId } = req.params;

    await DeliverableItemService.deleteItem(
      deliverableItemId,
      deliverableId,
      userId
    );

    res.json({ success: true });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
  }
};

exports.deletePicture = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, deliverableItemId } = req.params;

    await DeliverableItemService.deletePicture(
      deliverableItemId,
      deliverableId,
      userId
    );

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};
