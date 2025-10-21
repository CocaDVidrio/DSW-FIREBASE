const { randomUUID } = require("node:crypto");
const db = require("../../firebase"); // importamos la conexión

const collection = db.collection("Usuarios");

// Obtener todos los usuarios
async function findAll() {
  const snapshot = await collection.get();
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

// Buscar por ID
async function findById(id) {
  const doc = await collection.get();
  const user = doc.docs[1];
  console.log(user.data());
  return user.exists ? { id: user.id, ...user.docs[0].data() } :null ;
}

// Buscar por API Key
async function findByApiKey(apiKey) {
  const snapshot = await collection.where("apiKey", "==", apiKey).get();
  if (snapshot.empty) return null;
  const doc = snapshot.docs[0];
  return { id: doc.id, ...doc.data() };
}

// Agregar usuario
async function addUser(item) {
  const newUser = {
    id: randomUUID(),
    name: item.name,
    email: item.email,
    age: item.age,
    active: true,
    apiKey: randomUUID(),
  };
  await collection.doc(newUser.id).set(newUser);
  return newUser;
}

// Actualizar usuario
async function updateUser(id, data) {
  const docRef = collection.doc(id);
  const doc = await docRef.get();
  if (!doc.exists) return null;

  const updated = {
    ...doc.data(),
    ...data,
  };

  await docRef.update(updated);
  return { id, ...updated };
}

module.exports = {
  findAll,
  findById,
  findByApiKey,
  addUser,
  updateUser,
};
