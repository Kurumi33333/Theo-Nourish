import sqlalchemy as sa
from alembic import op

revision = "0001"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "schema_baseline", sa.Column("version", sa.Integer(), primary_key=True)
    )
    op.execute("INSERT INTO schema_baseline(version) VALUES (1)")


def downgrade() -> None:
    op.drop_table("schema_baseline")
