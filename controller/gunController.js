
const db= require("../config/Mysql"); // This is your Gun model

// GET all guns with optional search and category filter
const get=async(req,res)=>{
    try{
    const response=await db.Gun.findAll()
    return res.json(response)
    }catch(err){
        throw(err)
    }

}

// POST add new gun
const add = async (req, res) => {
  try {
    const { name, caliber, price, categoryId } = req.body;

    if (!name || !caliber || !price || !categoryId) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const gun = await db.Gun.create({ name, caliber, price, categoryId });
    return res.status(201).json(gun);
  } catch (err) {
     throw(err)
    res.status(500).json({ error: "Failed to create gun" });
  }
};

// PUT update gun
const update = async (req, res) => {
  try {
    const { name, caliber, price, categoryId } = req.body;

    const gun = await db.Gun.findByPk(req.params.id);
    if (!gun) return res.status(404).json({ error: "Gun not found" });

    if (categoryId) {
      const category = await Category.findByPk(categoryId);
      if (!category) return res.status(400).json({ error: "Invalid category ID" });
    }

    gun.name = name ?? gun.name;
    gun.caliber = caliber ?? gun.caliber;
    gun.price = price ?? gun.price;
    gun.categoryId = categoryId ?? gun.categoryId;

    await gun.save();
    res.json(gun);
  } catch (err) {
    console.error("❌ Failed to update gun:", err);
    res.status(500).json({ error: err.message });
  }
};

// DELETE a gun
const deleted = async (req, res) => {
  try {
    const gun = await db.Gun.findByPk(req.params.id);
    if (!gun) return res.status(404).json({ error: "Gun not found" });

    // Correctly delete the specific gun by ID
    await db.Gun.destroy({ where: { id: req.params.id } });

    res.json({ message: "Gun deleted successfully" });
  } catch (err) {
    console.error("❌ Failed to delete gun:", err);
    res.status(500).json({ error: err.message });
  }
};


module.exports = {
  get,
  add,
  update,
  deleted,
};
