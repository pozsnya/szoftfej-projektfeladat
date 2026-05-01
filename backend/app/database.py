import os
from pymongo import MongoClient
from pymongo.collection import Collection

MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017")
DB_NAME = os.getenv("DB_NAME", "recipe_book")

client = MongoClient(MONGO_URL)
db = client[DB_NAME]
recipes_collection: Collection = db["recipes"]
favorites_collection: Collection = db["favorites"]
