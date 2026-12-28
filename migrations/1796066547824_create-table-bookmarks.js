/** @type {import("node-pg-migrate").ColumnDefinitions | undefined} */
export const shorthands = undefined;

/** @param pgm {import("node-pg-migrate").MigrationBuilder} */
export const up = (pgm) => {
  pgm.createTable("bookmarks", {
    id: { type: "VARCHAR(50)", primaryKey: true },
    user_id: {
      type: "VARCHAR(50)",
      notNull: true,
      references: "users",
      onDelete: "CASCADE",
    },
    job_id: {
      type: "VARCHAR(50)",
      notNull: true,
      references: "jobs",
      onDelete: "CASCADE",
    },
    created_at: { type: "TIMESTAMPTZ", notNull: true, default: pgm.func("current_timestamp") },
  });

  pgm.addConstraint("bookmarks", "unique_user_id_and_job_id", {
    unique: ["user_id", "job_id"],
  });
};

/** @param pgm {import("node-pg-migrate").MigrationBuilder} */
export const down = (pgm) => {
  pgm.dropTable("bookmarks");
};
