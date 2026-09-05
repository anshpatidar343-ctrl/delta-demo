const express = require("express");
const router = express.Router({mergeParams : true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {reviewSchema} = require("../schema.js");
const Review = require("../models/review.js");
const review = require("../models/review.js");
const {IsLoggedIn,isReviewAuthor} = require("../middleware.js");

const validateReview = (req,res,next) =>{
     let {error} = reviewSchema.validate(req.body);
  
    if(error){
        throw new ExpressError(400,error.message);
    } else{
        next();
    }
  
}

const reviewController = require("../controllers/reviews.js");

router.post("/",validateReview,IsLoggedIn,wrapAsync(reviewController.createReview));

router.delete("/:reviewId",IsLoggedIn,isReviewAuthor,wrapAsync(reviewController.destroyReview));

module.exports = router;


