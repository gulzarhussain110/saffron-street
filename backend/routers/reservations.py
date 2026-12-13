from datetime import date

from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select

from database import get_session
from models import Reservation, ReservationCreate

router = APIRouter(prefix="/reservations", tags=["Reservations"])


@router.post("", status_code=201)
def create_reservation(reservation: ReservationCreate, session: Session = Depends(get_session)):
    """Save a new table reservation."""
    if reservation.booking_date < date.today():
        raise HTTPException(status_code=400, detail="Reservation date cannot be in the past")

    new_reservation = Reservation.model_validate(reservation)
    session.add(new_reservation)
    session.commit()
    session.refresh(new_reservation)
    return new_reservation


@router.get("")
def get_reservations(session: Session = Depends(get_session)):
    """Return all reservations (later: only for the admin)."""
    return session.exec(select(Reservation)).all()