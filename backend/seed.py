from sqlmodel import Session, select

from database import engine, create_db_and_tables
from models import MenuItem

menu_items = [
    MenuItem(name="Chicken Biryani", category="Mains", price=12.50, vegetarian=False, spicy=True),
    MenuItem(name="Chicken Karahi", category="Mains", price=13.90, vegetarian=False, spicy=True),
    MenuItem(name="Daal Tadka", category="Mains", price=9.50, vegetarian=True, spicy=False),
    MenuItem(name="Vegetable Samosa (2 pcs)", category="Starters", price=4.50, vegetarian=True, spicy=False),
    MenuItem(name="Chicken Tikka", category="Starters", price=7.90, vegetarian=False, spicy=True),
    MenuItem(name="Garlic Naan", category="Sides", price=2.90, vegetarian=True, spicy=False),
    MenuItem(name="Mango Lassi", category="Drinks", price=3.90, vegetarian=True, spicy=False),
    MenuItem(name="Karak Chai", category="Drinks", price=2.50, vegetarian=True, spicy=False),
    MenuItem(name="Gulab Jamun", category="Desserts", price=4.90, vegetarian=True, spicy=False),
]


def seed():
    create_db_and_tables()
    with Session(engine) as session:
        # Don't add the menu twice if we run this file again
        already_there = session.exec(select(MenuItem)).first()
        if already_there:
            print("Menu already exists. Nothing added.")
            return

        session.add_all(menu_items)
        session.commit()
        print(f"Added {len(menu_items)} menu items to the database.")


if __name__ == "__main__":
    seed()