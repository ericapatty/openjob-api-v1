/** @type {import("node-pg-migrate").ColumnDefinitions | undefined} */
export const shorthands = undefined;

/** @param pgm {import("node-pg-migrate").MigrationBuilder} */
export const up = (pgm) => {
  pgm.createTable("companies", {
    id: { type: "VARCHAR(50)", primaryKey: true },
    name: { type: "VARCHAR(150)", notNull: true },
    location: { type: "VARCHAR(150)", notNull: true },
    description: { type: "TEXT" },
    created_at: { type: "TIMESTAMPTZ", notNull: true, default: pgm.func("current_timestamp") },
    updated_at: { type: "TIMESTAMPTZ", notNull: true, default: pgm.func("current_timestamp") },
  });
};

/** @param pgm {import("node-pg-migrate").MigrationBuilder} */
export const down = (pgm) => {
  pgm.dropTable("companies");
};
