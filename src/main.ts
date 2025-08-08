import "./style.css";

const popRock: string = "🎵 Pop Rock";
const rock: string = "🎸 Rock";
const hardRock: string = "🤘 Hard Rock";
const clasica: string = "🎼 Clásica";

interface grupoMusical {
  nombre: string;
  añoFundacion: number;
  activo: boolean;
  generoMusical: string;
}

const beatles: grupoMusical = {
  nombre: "The Beatles",
  añoFundacion: 1960,
  activo: true,
  generoMusical: popRock,
};

const queen: grupoMusical = {
  nombre: "Queen",
  añoFundacion: 1970,
  activo: false,
  generoMusical: rock,
};

const acdc: grupoMusical = {
  nombre: "AC DC",
  añoFundacion: 1973,
  activo: true,
  generoMusical: hardRock,
};

const beethoven: grupoMusical = {
  nombre: "Ludwig van Beethoven",
  añoFundacion: 1770,
  activo: false,
  generoMusical: clasica,
};

const rollingStones: grupoMusical = {
  nombre: "The Rolling Stones",
  añoFundacion: 1962,
  activo: true,
  generoMusical: rock,
};

const styleNombre =
  "background-color: #7FFFD4; font-weight: bold; font-size: 14px;";

console.log(
  `%c${beatles.nombre}`,
  styleNombre,
  `/ ${beatles.añoFundacion} / Activo: ${beatles.activo} / ${beatles.generoMusical}`
);

console.log(
  `%c${queen.nombre}`,
  styleNombre,
  `/ ${queen.añoFundacion} / Activo: ${queen.activo} / ${queen.generoMusical}`
);

console.log(
  `%c${acdc.nombre}`,
  styleNombre,
  `/ ${acdc.añoFundacion} / Activo: ${acdc.activo} / ${acdc.generoMusical}`
);

console.log(
  `%c${beethoven.nombre}`,
  styleNombre,
  `/ ${beethoven.añoFundacion} / Activo: ${beethoven.activo} / ${beethoven.generoMusical}`
);

console.log(
  `%c${rollingStones.nombre}`,
  styleNombre,
  `/ ${rollingStones.añoFundacion} / Activo: ${rollingStones.activo} / ${rollingStones.generoMusical}`
);
