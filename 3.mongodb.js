use("dbsarai");

db.cantantes.deleteOne({nombre: "Bad Bunny"})
db.cantantes.deleteOne({nombre: "Rosalía"})

db.comida.deleteOne({nombre: "Arepa"})
db.comida.deleteOne({nombre: "Paella"})

db.lugares.deleteOne({nombre: "Machu Picchu"})
db.lugares.deleteOne({nombre: "Sídney"})

db.mascota.deleteOne({nombre: "Lola"})
db.mascota.deleteOne({nombre: "Kira"})

db.peliculas.deleteOne({titulo: "Black Panther"})
db.peliculas.deleteOne({titulo: "Avatar"})