from sqlmodel import SQLModel, Field


class MenuItem(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    name: str
    category: str
    price: float
    vegetarian: bool = False
    spicy: bool = False