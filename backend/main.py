from fastapi import FastAPI, HTTPException

app = FastAPI(title="Saffron Street API")

# Temporary menu data (later this will come from a database)
menu = [
    {"id": 1, "name": "Chicken Biryani", "category": "Mains", "price": 12.50, "vegetarian": False, "spicy": True},
    {"id": 2, "name": "Chicken Karahi", "category": "Mains", "price": 13.90, "vegetarian": False, "spicy": True},
    {"id": 3, "name": "Daal Tadka", "category": "Mains", "price": 9.50, "vegetarian": True, "spicy": False},
    {"id": 4, "name": "Vegetable Samosa (2 pcs)", "category": "Starters", "price": 4.50, "vegetarian": True, "spicy": False},
    {"id": 5, "name": "Chicken Tikka", "category": "Starters", "price": 7.90, "vegetarian": False, "spicy": True},
    {"id": 6, "name": "Garlic Naan", "category": "Sides", "price": 2.90, "vegetarian": True, "spicy": False},
    {"id": 7, "name": "Mango Lassi", "category": "Drinks", "price": 3.90, "vegetarian": True, "spicy": False},
    {"id": 8, "name": "Karak Chai", "category": "Drinks", "price": 2.50, "vegetarian": True, "spicy": False},
    {"id": 9, "name": "Gulab Jamun", "category": "Desserts", "price": 4.90, "vegetarian": True, "spicy": False},
]


@app.get("/")
def home():
    return {"message": "Welcome to the Saffron Street API"}


@app.get("/menu")
def get_menu():
    return menu


@app.get("/menu/{item_id}")
def get_menu_item(item_id: int):
    for item in menu:
        if item["id"] == item_id:
            return item
    raise HTTPException(status_code=404, detail="Menu item not found")