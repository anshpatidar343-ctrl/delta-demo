const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const { listingSchema } = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const {IsLoggedIn,isOwner} = require("../middleware.js");

const listingController = require("../controllers/listing.js");

const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});
// ================= VALIDATION MIDDLEWARE =================

const validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);

    if (error) {
        throw new ExpressError(400, error.message);
    }
 
    next();
};

router
.route("/")
.get( wrapAsync(listingController.index))
.post(IsLoggedIn,upload.single('listing[image]'),validateListing, wrapAsync(listingController.createListing));


router.get("/new",IsLoggedIn ,listingController.rendernewform); 

 
router.route("/:id")
.get( wrapAsync(listingController.showListing))
.put(IsLoggedIn,isOwner,upload.single('listing[image]'), validateListing, wrapAsync(listingController.updateListing))
.delete(IsLoggedIn,isOwner,wrapAsync(listingController.destroyListing));


router.get("/:id/edit",IsLoggedIn,isOwner, wrapAsync(listingController.renderEditform));

module.exports = router;

// ================= INDEX ROUTE =================

// ================= NEW ROUTE =================

// ================= SHOW ROUTE =================

// ================= CREATE ROUTE =================

// ================= EDIT ROUTE =================

// ================= UPDATE ROUTE =================

// ================= DELETE ROUTE =================


