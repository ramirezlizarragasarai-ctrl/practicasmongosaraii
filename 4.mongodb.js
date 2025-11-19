use("dbsarai");
db.cantantes.updateOne(
  { nombre: "The Weeknd" },
  { $set: { genero: "R&B Pop" } }
);

db.cantantes.updateOne(
  { nombre: "Lana Del Rey" },
  { $set: { albumes: "12" } }
);
db.comida.updateOne(
  { nombre: "Sushi" },
  { $set: { precio: 200 } }
);

db.comida.updateOne(
  { nombre: "Pizza pepperoni" },
  { $set: { precio: 180 } }
);

db.lugares.updateOne(
  { nombre: "Tokio" },
  { $set: { tipo: "Megaciudad" } }
);

db.lugares.updateOne(
  { nombre: "El Cairo" },
  { $set: { tipo: "Ciudad historica" } }
);

db.mascota.updateOne(
  { nombre: "Firulais" },
  { $set: { especie: "perriwuis" } }
);

db.mascota.updateOne(
  { nombre: "Kira" },
  { $set: { especie: "Gato" } }
);

db.peliculas.updateOne(
  { titulo: "Titanic" },
  { $set: { genero: "Drama / Romance" } }
);

db.peliculas.updateOne(
  { titulo: "Joker" },
  { $set: { genero: "Drama y suspenso" } }
);