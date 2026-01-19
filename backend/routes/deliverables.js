var express = require("express");
var router = express.Router();

const {
  deliverableController,
  deliverableItemController,
  eventController,
} = require("../controllers");
const { validateFields } = require("../middlewares");

// Obtenir la liste des livrables
router.get("/", deliverableController.getAll);

// Obtenir le contenu d'un livrable
router.get(
  "/:deliverableId",
  validateFields([{ name: "deliverableId", type: "string" }], "params"),
  deliverableController.get
);

router.get(
  "/:deliverableId/thumbnail",
  validateFields([{ name: "deliverableId", type: "string" }], "params"),
  deliverableController.getThumbnail
);

// Créer un livrable
router.post(
  "/",
  validateFields([
    { name: "name", type: "string" },
    { name: "template", type: "string" },
  ]),
  deliverableController.create
);

// Renommer un livrable
router.patch(
  "/:deliverableId/rename",
  validateFields([{ name: "deliverableId", type: "string" }], "params"),
  validateFields([{ name: "name", type: "string" }]),
  deliverableController.rename
);

// Change l'image d'un livrable
router.put(
  "/:deliverableId/thumbnail",
  validateFields([{ name: "deliverableId", type: "string" }], "params"),
  deliverableController.updateThumbnail
);

// Changer l'ordre des items dans un livrable
router.patch(
  "/:deliverableId/updateItems",
  validateFields([{ name: "deliverableId", type: "string" }], "params"),
  validateFields([{ name: "deliverableItems", type: "array" }]),
  deliverableController.updateItems
);

// Supprimer l'image d'un livrable
router.delete(
  "/:deliverableId/thumbnail",
  validateFields([{ name: "deliverableId", type: "string" }], "params"),
  deliverableController.deleteThumbnail
);

// Supprimer un livrable
router.delete(
  "/:deliverableId",
  validateFields([{ name: "deliverableId", type: "string" }], "params"),
  deliverableController.delete
);

// ******************************************************
// **************** DELIVERABLE ITEMS *******************
// ******************************************************

// Obtenir le contenu d'un item
router.get(
  "/:deliverableId/deliverableItems/:deliverableItemId",
  validateFields(
    [
      { name: "deliverableId", type: "string" },
      { name: "deliverableItemId", type: "string" },
    ],
    "params"
  ),
  deliverableItemController.getItem
);

// Ajouter un item dans un livrable
router.post(
  "/:deliverableId/deliverableItems",
  validateFields([{ name: "deliverableId", type: "string" }], "params"),
  validateFields([{ name: "itemType", type: "string" }]),
  deliverableItemController.addItem
);

// Modifier le contenu d'un item
router.patch(
  "/:deliverableId/deliverableItems/:deliverableItemId",
  validateFields(
    [
      { name: "deliverableId", type: "string" },
      { name: "deliverableItemId", type: "string" },
    ],
    "params"
  ),
  deliverableItemController.updateItem
);

// Changer l'affichage du titre d'un item
router.patch(
  "/:deliverableId/deliverableItems/:deliverableItemId/isTitleDisplayed",
  validateFields(
    [
      { name: "deliverableId", type: "string" },
      { name: "deliverableItemId", type: "string" },
    ],
    "params"
  ),
  deliverableItemController.toggleTitleDisplay
);

// Uploader une image dans un item picture
router.patch(
  "/:deliverableId/deliverableItems/:deliverableItemId/picture",
  validateFields(
    [
      { name: "deliverableId", type: "string" },
      { name: "deliverableItemId", type: "string" },
    ],
    "params"
  ),
  deliverableItemController.updatePicture
);

// Rennomer un item
router.patch(
  "/:deliverableId/deliverableItems/:deliverableItemId/rename",
  validateFields(
    [
      { name: "deliverableId", type: "string" },
      { name: "deliverableItemId", type: "string" },
    ],
    "params"
  ),
  validateFields([{ name: "title", type: "string" }]),
  deliverableItemController.renameItem
);

// Supprimer un item
router.delete(
  "/:deliverableId/deliverableItems/:deliverableItemId",
  validateFields(
    [
      { name: "deliverableId", type: "string" },
      { name: "deliverableItemId", type: "string" },
    ],
    "params"
  ),
  deliverableItemController.deleteItem
);

// Supprimer une image dans un item
router.delete(
  "/:deliverableId/deliverableItems/:deliverableItemId/picture",
  validateFields(
    [
      { name: "deliverableId", type: "string" },
      { name: "deliverableItemId", type: "string" },
    ],
    "params"
  ),
  deliverableItemController.deletePicture
);

// ******************************************************
// *********************** EVENTS ***********************
// ******************************************************

// Récupérer tous les événements
router.get(
  "/:deliverableId/events",
  validateFields([{ name: "deliverableId", type: "string" }], "params"),
  eventController.getAll
);

// Récupérer un évènement
router.get(
  "/:deliverableId/events/:eventId",
  validateFields(
    [
      { name: "deliverableId", type: "string" },
      { name: "eventId", type: "string" },
    ],
    "params"
  ),
  eventController.get
);

// Consigner un évènement
router.post(
  "/:deliverableId/events",
  validateFields([{ name: "deliverableId", type: "string" }], "params"),
  validateFields([
    { name: "title", type: "string" },
    { name: "description", type: "string" },
    { name: "interest", type: "string" },
  ]),
  eventController.add
);

router.patch(
  "/:deliverableId/events/:eventId",
  validateFields(
    [
      { name: "deliverableId", type: "string" },
      { name: "eventId", type: "string" },
    ],
    "params"
  ),
  validateFields([
    { name: "title", type: "string" },
    { name: "description", type: "string" },
    { name: "interest", type: "string" },
  ]),
  eventController.update
);

// Supprimer un évènement
router.delete(
  "/:deliverableId/events/:eventId",
  validateFields(
    [
      { name: "deliverableId", type: "string" },
      { name: "eventId", type: "string" },
    ],
    "params"
  ),
  eventController.delete
);

module.exports = router;
