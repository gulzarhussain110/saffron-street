from sqlmodel import SQLModel, Field
from datetime import date, time, datetime,timezone



class MenuItem(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    name: str
    category: str
    price: float
    vegetarian: bool = False
    spicy: bool = False

# What the VISITOR sends us (the form fields)
class ReservationCreate(SQLModel):
    name: str
    phone: str
    booking_date: date
    booking_time: time
    guests: int = Field(ge=1, le=12)


# What we SAVE in the database (form fields + id + creation time)
class Reservation(ReservationCreate, table=True):
    id: int | None = Field(default=None, primary_key=True)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))