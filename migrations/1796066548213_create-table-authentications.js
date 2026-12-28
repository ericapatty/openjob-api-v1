/** @type {import("node-pg-migrate").ColumnDefinitions | undefined} */
export const shorthands = undefined;

/** @param pgm {import("node-pg-migrate").MigrationBuilder} */
export const up = (pgm) => {
  pgm.createTable("authentications", {
    token: { type: "TEXT", primaryKey: true },
  });
};

/** @param pgm {import("node-pg-migrate").MigrationBuilder} */
export const down = (pgm) => {
  pgm.dropTable("authentications");
};
