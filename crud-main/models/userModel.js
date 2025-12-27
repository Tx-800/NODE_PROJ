const { poolPromise, sql } = require('../config/db');

async function getAllUsers() {
  const pool = await poolPromise;
  const result = await pool.request().query('SELECT * FROM Users');
  return result.recordset;
}

async function getUserById(id) {
  const pool = await poolPromise;
  const result = await pool.request()
    .input('id', sql.Int, id)
    .query('SELECT * FROM Users WHERE id = @id');
  return result.recordset[0];
}

async function createUser(name, email) {
  const pool = await poolPromise;
  const result = await pool.request()
    .input('name', sql.NVarChar, name)
    .input('email', sql.NVarChar, email)
    .query('INSERT INTO Users (name, email, created_at) VALUES (@name, @email, GETDATE()); SELECT SCOPE_IDENTITY() AS id;');
  return result.recordset[0];
}

async function updateUser(id, name, email) {
  const pool = await poolPromise;
  const result = await pool.request()
    .input('id', sql.Int, id)
    .input('name', sql.NVarChar, name)
    .input('email', sql.NVarChar, email)
    .query('UPDATE Users SET name=@name, email=@email WHERE id=@id');
  return result.rowsAffected;
}

async function deleteUser(id) {
  const pool = await poolPromise;
  const result = await pool.request()
    .input('id', sql.Int, id)
    .query('DELETE FROM Users WHERE id=@id');
  return result.rowsAffected;
}

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };
