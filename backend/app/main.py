from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from app.database import recipes_collection, favorites_collection
from app.seed_data import RECIPES

app = FastAPI(title="Recipe Book API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200", "http://localhost"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class FavoriteRequest(BaseModel):
    recipe_id: int


def clean_recipe(recipe: dict) -> dict:
    recipe.pop("_id", None)
    return recipe


@app.on_event("startup")
def seed_database() -> None:
    """Betölti vagy frissíti a 10 fix receptet."""
    recipe_ids = [recipe["id"] for recipe in RECIPES]

    for recipe in RECIPES:
        recipes_collection.replace_one({"id": recipe["id"]}, recipe, upsert=True)

    recipes_collection.delete_many({"id": {"$nin": recipe_ids}})


@app.get("/api/recipes")
def get_recipes(ingredient: str | None = None):
    query = {}
    if ingredient:
        query = {"ingredients.name": {"$regex": ingredient, "$options": "i"}}

    recipes = [clean_recipe(recipe) for recipe in recipes_collection.find(query).sort("id", 1)]
    return recipes


@app.get("/api/recipes/{recipe_id}")
def get_recipe(recipe_id: int):
    recipe = recipes_collection.find_one({"id": recipe_id})
    if not recipe:
        raise HTTPException(status_code=404, detail="A recept nem található.")
    return clean_recipe(recipe)


@app.get("/api/favorites")
def get_favorites():
    favorite_ids = [item["recipe_id"] for item in favorites_collection.find({}, {"_id": 0, "recipe_id": 1})]
    recipes = [clean_recipe(recipe) for recipe in recipes_collection.find({"id": {"$in": favorite_ids}}).sort("id", 1)]
    return recipes


@app.post("/api/favorites")
def add_favorite(request: FavoriteRequest):
    recipe = recipes_collection.find_one({"id": request.recipe_id})
    if not recipe:
        raise HTTPException(status_code=404, detail="A recept nem található.")

    favorites_collection.update_one(
        {"recipe_id": request.recipe_id},
        {"$set": {"recipe_id": request.recipe_id}},
        upsert=True,
    )
    return {"message": "Kedvenc elmentve."}


@app.delete("/api/favorites/{recipe_id}")
def remove_favorite(recipe_id: int):
    favorites_collection.delete_one({"recipe_id": recipe_id})
    return {"message": "Kedvenc törölve."}
