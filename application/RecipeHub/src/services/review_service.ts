import { AppDataSource } from "../config/data_source";
import { Review } from "../entities/review_entity";
import { Recipe } from "../entities/recipe_entity";

interface DynamicObject {
    [index: string]: Function;
}

export const ReviewModel: DynamicObject = {};

ReviewModel.addReview = async (rid : number, starRating0 : number) => {
    //insert into the review table a new review
    //with a sample comment, comment date, given star rating, and fk_rid

    //make sure rid is valid
    const recipe = await AppDataSource.getRepository(Recipe).findOne({
        where : {recipeID : rid}
    })

    if (!recipe){
        console.log(`[addReview()] RECIPE WITH ID: ${rid} CANNOT BE FOUND`);
        return false;
    }


    //prep the insert folks
    const reviewRepository = await AppDataSource.getRepository(Review);
    
    const newReview : Review = new Review();

    newReview.comment = "hi mom";
    newReview.commentDate = new Date();
    newReview.starRating = starRating0;
    newReview.recipe = recipe;

    console.log(newReview);

    await reviewRepository.save(newReview);
    
    console.log(`[addReview()] Review has been saved`);

    return true;
}