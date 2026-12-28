// Membuat klausa SET dinamis untuk query UPDATE dari field yang dikirim client.
// `allowed` adalah daftar kolom yang boleh diubah, sehingga aman dari SQL injection.
export const buildUpdateQuery = (table, id, payload, allowed) => {
  const columns = allowed.filter((column) => payload[column] !== undefined);
  const values = columns.map((column) => payload[column]);
  const setClause = columns.map((column, index) => `${column} = $${index + 1}`);

  setClause.push('updated_at = current_timestamp');

  return {
    text: `UPDATE ${table} SET ${setClause.join(', ')} WHERE id = $${columns.length + 1} RETURNING id`,
    values: [...values, id],
  };
};

// Escape karakter spesial LIKE supaya input pencarian diperlakukan sebagai teks biasa.
export const escapeLike = (value) => value.replace(/[\\%_]/g, '\\$&');
