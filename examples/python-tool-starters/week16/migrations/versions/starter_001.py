import sqlalchemy as sa
from alembic import op

revision = "starter_001"
down_revision = None


def upgrade():
    op.create_table(
        "starter_projects",
        sa.Column("id", sa.Integer(), primary_key=True),
    )


def downgrade():
    op.drop_table("starter_projects")
