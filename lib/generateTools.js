const uid2 = require("uid2");

exports.swot = () => {
  return {
    strenghts: [],
    weaknesses: [],
    opportunities: [],
    threats: [],
  };
};

exports.benchmark = () => {
  const actors = [
    { id: uid2(32), position: 1, name: "Acteur 1" },
    { id: uid2(32), position: 2, name: "Acteur 2" },
  ];

  const criteria = [
    { id: uid2(32), position: 1, name: "Critère 1" },
    { id: uid2(32), position: 2, name: "Critère 2" },
  ];

  // Génération automatique de toutes les combinaisons
  const cells = actors.flatMap((actor) =>
    criteria.map((criterion) => ({
      id: uid2(32),
      coordinates: {
        actor: actor.id,
        criterion: criterion.id,
      },
      items: [],
    }))
  );

  return { actors, criteria, cells };
};

exports.bcg2 = () => {
  return {
    specialisations: [],
    fragmentations: [],
    volumes: [],
    stalemates: [],
  };
};

exports.intentionsCapabilities = () => {
  const row = { 1: [], 2: [], 3: [] };
  return {
    a: row,
    b: row,
    c: row,
  };
};
