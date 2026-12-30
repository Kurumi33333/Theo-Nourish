from sqlalchemy import Integer
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class Base(DeclarativeBase):
    pass


class SchemaBaseline(Base):
    __tablename__ = "schema_baseline"
    version: Mapped[int] = mapped_column(Integer, primary_key=True)
