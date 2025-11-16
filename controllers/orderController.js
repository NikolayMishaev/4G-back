const pool = require('../config/db.js');

exports.getOrder = async (req, res) => {
  try {
    const result = await pool.query("select * from orders");
    // console.log(result.rows)
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createOrder = async (req, res) => {
  const { name, adress } = req.body;
  const id = 6
  res.status(200).json(req.body);
  // try {
  //   const result = await pool.query('INSERT INTO orders (id, name, adress) VALUES ($1, $2, $3) RETURNING *', [id, name, adress]);
  //   res.status(201).json(result.rows[0]);
  // } catch (err) {
  //   res.status(500).json({ error: err.message });
  // }
};

exports.updateOrder = async (req, res) => {
  const { id } = req.params;
  const { pallets } = req.body;
    // const arrjs = JSON.stringify(pallets)
  // res.status(200).json(req.body);
  try {
    // const result = await pool.query(`UPDATE orders SET pallets = jsonb_set(pallets, '{0}', '{"mix":"34"}') WHERE id = $1 RETURNING *`, [id]);
    const result = await pool.query(`update orders set pallets = $1 where id = $2 returning *`,[JSON.stringify(pallets), id])
    res.status(200).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteOrder = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM orders WHERE id = $1', [id]);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};