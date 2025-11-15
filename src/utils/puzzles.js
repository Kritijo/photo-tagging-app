const puzzles = [
  {
    id: 1,
    title: "Psyduck Plaza",
    imageUrl: "/assets/illus_market.jpg",
    characters: ["Pikachu", "Staryu", "Gyarados"],
    positions:{
      Pikachu:{ x: 0.446, y: 0.365 },
      Staryu:{ x: 0.292, y: 0.648 },
      Gyarados:{ x: 0.834, y: 0.347 }
    },
    difficulty: "⭐️",
  },
  {
    id:2,
    title: "Undersea Expedition",
    imageUrl: "/assets/illus_underwater.jpg",
    characters: ["Lanturn", "Mantyke", "Ducklett"],
    positions:{
      Lanturn:{x:0.356, y:0.788},
      Mantyke:{x:0.414, y:0.715},
      Ducklett:{x:0.097, y: 0.293}
    },
    difficulty: "⭐️⭐️",
  },
  {
    id:3,
    title: "Say Psy!",
    imageUrl: "/assets/illus_snap.jpg",
    characters: ["Whismur", "Weepinbell", "Altaria"],
    positions:{
      Whismur:{ x: 0.415, y: 0.796 },
      Weepinbell:{ x: 0.768, y: 0.781 },
      Altaria:{ x: 0.726, y: 0.230 }
    },
    difficulty: "⭐️⭐️⭐️",
  },
];

export default puzzles;
