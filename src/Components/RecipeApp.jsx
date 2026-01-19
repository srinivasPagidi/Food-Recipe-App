import React, { useState } from "react";
import food_recipes from "./recipes";

const RecipeApp = ({search}) => {

    const filteredRecipes = food_recipes.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase())
    );

    return(
        <>
            <div className="container">
                 <h1> Order our best food options </h1>
            </div>

            <div className="foodRecipe">
                 {
                    filteredRecipes.length > 0 ? (
                        filteredRecipes.map((each) => (
                            <div className="foodRecipe-container" key={each.id}>
                            <img src={each.image} alt={each.title} />
                            <h3>{each.title}</h3>
                            <h4>{each.category}</h4>

                            <div className="price-cart">
                                <h4>{each.price}</h4>
                                <button>Add to Cart</button>
                            </div>
                            </div>
                        ))
                        ) : (
                        <h2>No food found 🍽️</h2>
                        )
                 }
            </div>
        </>
    )
}
export default RecipeApp; 