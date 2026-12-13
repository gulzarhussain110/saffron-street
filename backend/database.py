from sqlmodel import SQLModel, create_engine, Session

# The database is a file called saffron.db in the backend folder
DATABASE_URL = "sqlite:///./saffron.db"

# The engine is the connection to the database
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})


def create_db_and_tables():
    """Create the database file and all tables (if they don't exist yet)."""
    SQLModel.metadata.create_all(engine)


def get_session():
    """Open a session (a 'conversation' with the database) for one request."""
    with Session(engine) as session:
        yield session