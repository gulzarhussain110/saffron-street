from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


import models  # so the database knows about our tables
from database import create_db_and_tables
from routers import menu, reservations

# Create the database tables when the app starts
create_db_and_tables()

app = FastAPI(title="Saffron Street API")

# Allow the React frontend to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Connect the routers (departments) to the app
app.include_router(menu.router)
app.include_router(reservations.router)


@app.get("/")
def home():
    return {"message": "Welcome to the Saffron Street API"}