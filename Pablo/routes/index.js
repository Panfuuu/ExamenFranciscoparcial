var express = require("express");
var router = express.Router();
const {
  findAllPokemons,
  findAllPokemonTypes,
  findAllPokemonsByType,
  findPokemonById
} = require('../public/javascripts/dataService');
// pagina de inicio: lista de todos los pokemon
router.get("/", function (req, res, next) {
  const items = findAllPokemons();
  console.log(items[0]); // para ver en consola como viene un pokemon
  res.render("index", { pokemons: items });
});

// pagina de pokemon concreto
router.get("/pokemon/:pid", function (req, res, next) {
  const pokemon = findPokemonById(req.params.pid);
  if (!pokemon) {
    return res
      .status(404)
      .render("error", { message: "Pokemon no encontrado" });
  }
  res.render("pokemon", { pokemon });
});

// pagina por tipo, ejemplo: /tipo/hielo
router.get('/tipo/:tipo', (req, res) => {
  const tipo = req.params.tipo;
  const pokemons = findAllPokemonsByType(tipo);
  console.log(req.params);
  console.log("Ejemplo de pokemon filtrado:", pokemons[0]);

  const tipos = Array.from(findAllPokemonTypes());

  res.render('tipo', {
    pokemons,
    tipos,
    tipoActual: tipo
  });
});


module.exports = router;
