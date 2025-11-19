use("dbsarai");

db.createCollection("cantantes");

db.cantantes.insertMany([
  { nombre: "Lana del Rey", albumes: "11", genero: "Pop alternativo" },
  { nombre: "The Weeknd", albumes: "6", genero: "R&B" },
  { nombre: "Dua Lipa", albumes: "2", genero: "Pop" },
  { nombre: "Bruno Mars", albumes: "3", genero: "Pop / Funk" },
  { nombre: "Billie Eilish", albumes: "2", genero: "Electropop" },
  { nombre: "Adele", albumes: "4", genero: "Soul / Pop" },
  { nombre: "Bad Bunny", albumes: "5", genero: "Urbano" },
  { nombre: "Shakira", albumes: "11", genero: "Pop latino" },
  { nombre: "Taylor Swift", albumes: "11", genero: "Pop / Country" },
  { nombre: "Rosalía", albumes: "3", genero: "Alt/Flamenco" }
]);

db.createCollection("comida");
db.comida.insertMany([
  { nombre: "Tacos al pastor", tipo: "Mexicana", precio: 45 },
  { nombre: "Sushi", tipo: "Japonesa", precio: 160 },
  { nombre: "Pizza pepperoni", tipo: "Italiana", precio: 130 },
  { nombre: "Hamburguesa", tipo: "Americana", precio: 90 },
  { nombre: "Pozole", tipo: "Mexicana", precio: 85 },
  { nombre: "Ramen", tipo: "Japonesa", precio: 150 },
  { nombre: "Paella", tipo: "Española", precio: 180 },
  { nombre: "Arepa", tipo: "Venezolana", precio: 50 },
  { nombre: "Ceviche", tipo: "Peruana", precio: 120 },
  { nombre: "Croissant", tipo: "Francesa", precio: 35 }
]);
db.createCollection("lugares");
db.lugares.insertMany([
  { nombre: "París", pais: "Francia", tipo: "Ciudad" },
  { nombre: "Tokio", pais: "Japón", tipo: "Ciudad" },
  { nombre: "Roma", pais: "Italia", tipo: "Ciudad histórica" },
  { nombre: "Nueva York", pais: "EE.UU.", tipo: "Ciudad" },
  { nombre: "Machu Picchu", pais: "Perú", tipo: "Arqueológico" },
  { nombre: "Cancún", pais: "México", tipo: "Playa" },
  { nombre: "El Cairo", pais: "Egipto", tipo: "Histórico" },
  { nombre: "Sídney", pais: "Australia", tipo: "Ciudad" },
  { nombre: "Toronto", pais: "Canadá", tipo: "Ciudad" },
  { nombre: "Río de Janeiro", pais: "Brasil", tipo: "Turístico" }
]);
db.createCollection("peliculas");
db.peliculas.insertMany([
  { titulo: "Inception", año: 2010, genero: "Ciencia ficción" },
  { titulo: "Titanic", año: 1997, genero: "Romance" },
  { titulo: "Avatar", año: 2009, genero: "Ciencia ficción" },
  { titulo: "Toy Story", año: 1995, genero: "Animación" },
  { titulo: "Joker", año: 2019, genero: "Drama" },
  { titulo: "Interstellar", año: 2014, genero: "Ciencia ficción" },
  { titulo: "Frozen", año: 2013, genero: "Animación" },
  { titulo: "The Matrix", año: 1999, genero: "Acción" },
  { titulo: "Shrek", año: 2001, genero: "Comedia" },
  { titulo: "Black Panther", año: 2018, genero: "Acción" }
]);
db.createCollection("mascota");
db.mascota.insertMany([
  { nombre: "Firulais", especie: "Perro", edad: 3 },
  { nombre: "Michi", especie: "Gato", edad: 2 },
  { nombre: "Rocky", especie: "Perro", edad: 5 },
  { nombre: "Nieve", especie: "Conejo", edad: 1 },
  { nombre: "Lola", especie: "Gato", edad: 4 },
  { nombre: "Kira", especie: "Perro", edad: 2 },
  { nombre: "Pelusa", especie: "Hámster", edad: 1 },
  { nombre: "Toby", especie: "Perro", edad: 6 },
  { nombre: "Simba", especie: "Gato", edad: 3 },
  { nombre: "Blu", especie: "Pez", edad: 1 }
]);