const User = require("../models/user.model");

async function findAll(req, res) {
   const data = await User.findAll(req.query);
   console.log(req);
   res.status(200).json(data);
}

async function findById(req, res) {
   const user = await User.findById(req.params.id); //path params
   return user ? res.status(200).json(user) : res.status(404).json({ message: "Usuario no encontrado" });
}

async function addUser (req, res) {
        const newUser = await User.addUser(req.body);
        // Por seguridad, podrías no mostrar la apiKey, pero aquí la incluimos como se solicita
        res.status(201).json({
            message: "Usuario registrado",
            user: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email,
                age: newUser.age,
                active: newUser.active,
                apiKey: newUser.apiKey,
            }
        });
}

async function updateUser (req, res) {
    const updateUser = 
        await User.updateUser(req.params.id, req.body);
    return updateUser 
        ? res.status(200).json(updateUser) 
        : res.status(404).json({ message: "Usuario no encontrado" });
}

module.exports = {
    findAll,
    findById,
    addUser,
    updateUser
}
