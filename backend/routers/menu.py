from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select

from database import get_session
from models import MenuItem

# A router is a group of related endpoints. All of these start with /menu
router = APIRouter(prefix="/menu", tags=["Menu"])


@router.get("")
def get_menu(session: Session = Depends(get_session)):
    """Return all menu items."""
    items = session.exec(select(MenuItem)).all()
    return items


@router.get("/{item_id}")
def get_menu_item(item_id: int, session: Session = Depends(get_session)):
    """Return one menu item by its id."""
    item = session.get(MenuItem, item_id)
    if item is None:
        raise HTTPException(status_code=404, detail="Menu item not found")
    return item