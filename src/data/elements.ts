export interface Element {
  atomicNumber: number;
  symbol: string;
  name: string;
  group: number;
  period: number;
  atomicRadius: string;
  electronegativity: string;
  meltingPoint: string;
  boilingPoint: string;
  applications: string;
}

export const elements: Element[] = [
  // Group 1 - Alkali Metals
  {
    atomicNumber: 1,
    symbol: "H",
    name: "Hydrogen",
    group: 1,
    period: 1,
    atomicRadius: "53 pm",
    electronegativity: "2.20",
    meltingPoint: "-259°C",
    boilingPoint: "-253°C",
    applications: "Used in fuel cells, rocket fuel, and making ammonia for fertilizers. Also used in weather balloons!"
  },
  {
    atomicNumber: 3,
    symbol: "Li",
    name: "Lithium",
    group: 1,
    period: 2,
    atomicRadius: "167 pm",
    electronegativity: "0.98",
    meltingPoint: "180°C",
    boilingPoint: "1342°C",
    applications: "Powers your phone and laptop batteries! Also used in mental health medications and lightweight alloys."
  },
  {
    atomicNumber: 11,
    symbol: "Na",
    name: "Sodium",
    group: 1,
    period: 3,
    atomicRadius: "190 pm",
    electronegativity: "0.93",
    meltingPoint: "98°C",
    boilingPoint: "883°C",
    applications: "Table salt (NaCl), streetlights that glow yellow, and essential for nerve function in your body."
  },
  {
    atomicNumber: 19,
    symbol: "K",
    name: "Potassium",
    group: 1,
    period: 4,
    atomicRadius: "243 pm",
    electronegativity: "0.82",
    meltingPoint: "64°C",
    boilingPoint: "759°C",
    applications: "Found in bananas! Essential for heart function, used in fertilizers and fireworks (purple color)."
  },
  {
    atomicNumber: 37,
    symbol: "Rb",
    name: "Rubidium",
    group: 1,
    period: 5,
    atomicRadius: "265 pm",
    electronegativity: "0.82",
    meltingPoint: "39°C",
    boilingPoint: "688°C",
    applications: "Used in atomic clocks, GPS satellites, and special glass for fiber optics."
  },
  {
    atomicNumber: 55,
    symbol: "Cs",
    name: "Cesium",
    group: 1,
    period: 6,
    atomicRadius: "298 pm",
    electronegativity: "0.79",
    meltingPoint: "28°C",
    boilingPoint: "671°C",
    applications: "Defines the second in atomic clocks! Also used in oil drilling and cancer treatment."
  },
  
  // Group 2 - Alkaline Earth Metals
  {
    atomicNumber: 4,
    symbol: "Be",
    name: "Beryllium",
    group: 2,
    period: 2,
    atomicRadius: "112 pm",
    electronegativity: "1.57",
    meltingPoint: "1287°C",
    boilingPoint: "2471°C",
    applications: "Used in X-ray windows, aerospace materials, and springs. Very stiff but lightweight!"
  },
  {
    atomicNumber: 12,
    symbol: "Mg",
    name: "Magnesium",
    group: 2,
    period: 3,
    atomicRadius: "145 pm",
    electronegativity: "1.31",
    meltingPoint: "650°C",
    boilingPoint: "1090°C",
    applications: "In your vitamins! Also makes cars lighter, fireworks brighter, and camping fire starters."
  },
  {
    atomicNumber: 20,
    symbol: "Ca",
    name: "Calcium",
    group: 2,
    period: 4,
    atomicRadius: "194 pm",
    electronegativity: "1.00",
    meltingPoint: "842°C",
    boilingPoint: "1484°C",
    applications: "Builds your bones and teeth! Found in milk, chalk, cement, and antacid tablets."
  },
  {
    atomicNumber: 38,
    symbol: "Sr",
    name: "Strontium",
    group: 2,
    period: 5,
    atomicRadius: "219 pm",
    electronegativity: "0.95",
    meltingPoint: "777°C",
    boilingPoint: "1382°C",
    applications: "Makes fireworks red! Used in toothpaste for sensitive teeth and glow-in-the-dark paints."
  },
  {
    atomicNumber: 56,
    symbol: "Ba",
    name: "Barium",
    group: 2,
    period: 6,
    atomicRadius: "253 pm",
    electronegativity: "0.89",
    meltingPoint: "727°C",
    boilingPoint: "1897°C",
    applications: "Used in medical X-rays (barium meal), fireworks (green color), and removing gases from vacuum tubes."
  },

  // Group 13 - Boron Group
  {
    atomicNumber: 5,
    symbol: "B",
    name: "Boron",
    group: 13,
    period: 2,
    atomicRadius: "87 pm",
    electronegativity: "2.04",
    meltingPoint: "2076°C",
    boilingPoint: "3927°C",
    applications: "Found in laundry detergent! Makes glass heat-resistant (Pyrex) and is used in rocket fuel."
  },
  {
    atomicNumber: 13,
    symbol: "Al",
    name: "Aluminum",
    group: 13,
    period: 3,
    atomicRadius: "118 pm",
    electronegativity: "1.61",
    meltingPoint: "660°C",
    boilingPoint: "2519°C",
    applications: "Soda cans, foil, airplanes, and window frames. Super lightweight and recyclable!"
  },
  {
    atomicNumber: 31,
    symbol: "Ga",
    name: "Gallium",
    group: 13,
    period: 4,
    atomicRadius: "136 pm",
    electronegativity: "1.81",
    meltingPoint: "30°C",
    boilingPoint: "2204°C",
    applications: "Melts in your hand! Used in LEDs, smartphones, and medical thermometers."
  },
  {
    atomicNumber: 49,
    symbol: "In",
    name: "Indium",
    group: 13,
    period: 5,
    atomicRadius: "156 pm",
    electronegativity: "1.78",
    meltingPoint: "157°C",
    boilingPoint: "2072°C",
    applications: "Makes touchscreens work! Used in LCD displays, solar panels, and low-melting alloys."
  },
  {
    atomicNumber: 81,
    symbol: "Tl",
    name: "Thallium",
    group: 13,
    period: 6,
    atomicRadius: "156 pm",
    electronegativity: "1.62",
    meltingPoint: "304°C",
    boilingPoint: "1473°C",
    applications: "Used in specialized glass, electronics, and medical imaging. Handle with care - it's toxic!"
  },

  // Group 14 - Carbon Group
  {
    atomicNumber: 6,
    symbol: "C",
    name: "Carbon",
    group: 14,
    period: 2,
    atomicRadius: "67 pm",
    electronegativity: "2.55",
    meltingPoint: "3550°C",
    boilingPoint: "4027°C",
    applications: "The element of life! Found in diamonds, pencils (graphite), plastics, and all living things."
  },
  {
    atomicNumber: 14,
    symbol: "Si",
    name: "Silicon",
    group: 14,
    period: 3,
    atomicRadius: "111 pm",
    electronegativity: "1.90",
    meltingPoint: "1414°C",
    boilingPoint: "3265°C",
    applications: "Powers all computers and phones! Also in glass, solar panels, and silicone rubber."
  },
  {
    atomicNumber: 32,
    symbol: "Ge",
    name: "Germanium",
    group: 14,
    period: 4,
    atomicRadius: "125 pm",
    electronegativity: "2.01",
    meltingPoint: "938°C",
    boilingPoint: "2833°C",
    applications: "Used in fiber optics, infrared cameras, and early transistors. A semiconductor pioneer!"
  },
  {
    atomicNumber: 50,
    symbol: "Sn",
    name: "Tin",
    group: 14,
    period: 5,
    atomicRadius: "145 pm",
    electronegativity: "1.96",
    meltingPoint: "232°C",
    boilingPoint: "2602°C",
    applications: "Tin cans (actually steel coated with tin), solder for electronics, and bronze alloys."
  },
  {
    atomicNumber: 82,
    symbol: "Pb",
    name: "Lead",
    group: 14,
    period: 6,
    atomicRadius: "154 pm",
    electronegativity: "2.33",
    meltingPoint: "327°C",
    boilingPoint: "1749°C",
    applications: "Car batteries, radiation shields in hospitals, and historically in pipes and paint."
  },

  // Group 15 - Nitrogen Group
  {
    atomicNumber: 7,
    symbol: "N",
    name: "Nitrogen",
    group: 15,
    period: 2,
    atomicRadius: "56 pm",
    electronegativity: "3.04",
    meltingPoint: "-210°C",
    boilingPoint: "-196°C",
    applications: "78% of air you breathe! Used in fertilizers, explosives, and keeping food fresh in packages."
  },
  {
    atomicNumber: 15,
    symbol: "P",
    name: "Phosphorus",
    group: 15,
    period: 3,
    atomicRadius: "98 pm",
    electronegativity: "2.19",
    meltingPoint: "44°C",
    boilingPoint: "280°C",
    applications: "In your DNA and bones! Also in matches, fireworks, fertilizers, and detergents."
  },
  {
    atomicNumber: 33,
    symbol: "As",
    name: "Arsenic",
    group: 15,
    period: 4,
    atomicRadius: "114 pm",
    electronegativity: "2.18",
    meltingPoint: "817°C",
    boilingPoint: "614°C",
    applications: "Used in semiconductors, wood preservatives, and historically as a poison. Now in LED technology!"
  },
  {
    atomicNumber: 51,
    symbol: "Sb",
    name: "Antimony",
    group: 15,
    period: 5,
    atomicRadius: "133 pm",
    electronegativity: "2.05",
    meltingPoint: "631°C",
    boilingPoint: "1587°C",
    applications: "Makes materials flame-resistant! Used in batteries, electronics, and ancient eye makeup."
  },
  {
    atomicNumber: 83,
    symbol: "Bi",
    name: "Bismuth",
    group: 15,
    period: 6,
    atomicRadius: "143 pm",
    electronegativity: "2.02",
    meltingPoint: "271°C",
    boilingPoint: "1564°C",
    applications: "In Pepto-Bismol for upset stomachs! Creates beautiful rainbow crystals and low-melt alloys."
  },

  // Group 16 - Oxygen Group
  {
    atomicNumber: 8,
    symbol: "O",
    name: "Oxygen",
    group: 16,
    period: 2,
    atomicRadius: "48 pm",
    electronegativity: "3.44",
    meltingPoint: "-219°C",
    boilingPoint: "-183°C",
    applications: "You need it to breathe! Also for welding, hospitals, rocket fuel, and water (H₂O)."
  },
  {
    atomicNumber: 16,
    symbol: "S",
    name: "Sulfur",
    group: 16,
    period: 3,
    atomicRadius: "88 pm",
    electronegativity: "2.58",
    meltingPoint: "115°C",
    boilingPoint: "445°C",
    applications: "The smell of rotten eggs! Used in matches, gunpowder, rubber vulcanization, and medicines."
  },
  {
    atomicNumber: 34,
    symbol: "Se",
    name: "Selenium",
    group: 16,
    period: 4,
    atomicRadius: "103 pm",
    electronegativity: "2.55",
    meltingPoint: "221°C",
    boilingPoint: "685°C",
    applications: "In dandruff shampoo! Also used in solar cells, photocopiers, and glass coloring."
  },
  {
    atomicNumber: 52,
    symbol: "Te",
    name: "Tellurium",
    group: 16,
    period: 5,
    atomicRadius: "123 pm",
    electronegativity: "2.10",
    meltingPoint: "450°C",
    boilingPoint: "988°C",
    applications: "Used in solar panels, DVDs and Blu-rays, and makes steel easier to cut."
  },
  {
    atomicNumber: 84,
    symbol: "Po",
    name: "Polonium",
    group: 16,
    period: 6,
    atomicRadius: "135 pm",
    electronegativity: "2.00",
    meltingPoint: "254°C",
    boilingPoint: "962°C",
    applications: "Discovered by Marie Curie! Highly radioactive, used in anti-static devices and space heaters."
  },

  // Group 17 - Halogens
  {
    atomicNumber: 9,
    symbol: "F",
    name: "Fluorine",
    group: 17,
    period: 2,
    atomicRadius: "42 pm",
    electronegativity: "3.98",
    meltingPoint: "-220°C",
    boilingPoint: "-188°C",
    applications: "In your toothpaste! Also in Teflon (non-stick pans), refrigerants, and uranium enrichment."
  },
  {
    atomicNumber: 17,
    symbol: "Cl",
    name: "Chlorine",
    group: 17,
    period: 3,
    atomicRadius: "79 pm",
    electronegativity: "3.16",
    meltingPoint: "-102°C",
    boilingPoint: "-34°C",
    applications: "Keeps pools clean! Also in table salt, PVC plastic, bleach, and drinking water treatment."
  },
  {
    atomicNumber: 35,
    symbol: "Br",
    name: "Bromine",
    group: 17,
    period: 4,
    atomicRadius: "94 pm",
    electronegativity: "2.96",
    meltingPoint: "-7°C",
    boilingPoint: "59°C",
    applications: "Only non-metal that's liquid at room temperature! Used in flame retardants and photography."
  },
  {
    atomicNumber: 53,
    symbol: "I",
    name: "Iodine",
    group: 17,
    period: 5,
    atomicRadius: "115 pm",
    electronegativity: "2.66",
    meltingPoint: "114°C",
    boilingPoint: "184°C",
    applications: "In iodized salt for thyroid health! Also used as antiseptic, in photography, and LCD screens."
  },
  {
    atomicNumber: 85,
    symbol: "At",
    name: "Astatine",
    group: 17,
    period: 6,
    atomicRadius: "127 pm",
    electronegativity: "2.20",
    meltingPoint: "302°C",
    boilingPoint: "337°C",
    applications: "Rarest natural element on Earth! Being researched for targeted cancer treatment."
  },

  // Group 18 - Noble Gases
  {
    atomicNumber: 2,
    symbol: "He",
    name: "Helium",
    group: 18,
    period: 1,
    atomicRadius: "31 pm",
    electronegativity: "N/A",
    meltingPoint: "-272°C",
    boilingPoint: "-269°C",
    applications: "Makes your voice squeaky! Used in balloons, MRI machines, diving tanks, and rocket fuel."
  },
  {
    atomicNumber: 10,
    symbol: "Ne",
    name: "Neon",
    group: 18,
    period: 2,
    atomicRadius: "38 pm",
    electronegativity: "N/A",
    meltingPoint: "-249°C",
    boilingPoint: "-246°C",
    applications: "The classic neon signs! Also used in lasers, TV tubes, and cryogenic refrigeration."
  },
  {
    atomicNumber: 18,
    symbol: "Ar",
    name: "Argon",
    group: 18,
    period: 3,
    atomicRadius: "71 pm",
    electronegativity: "N/A",
    meltingPoint: "-189°C",
    boilingPoint: "-186°C",
    applications: "1% of air! Fills light bulbs, protects welding, and preserves old documents and wine."
  },
  {
    atomicNumber: 36,
    symbol: "Kr",
    name: "Krypton",
    group: 18,
    period: 4,
    atomicRadius: "88 pm",
    electronegativity: "3.00",
    meltingPoint: "-157°C",
    boilingPoint: "-153°C",
    applications: "Not Superman's weakness! Used in high-performance light bulbs, lasers, and window insulation."
  },
  {
    atomicNumber: 54,
    symbol: "Xe",
    name: "Xenon",
    group: 18,
    period: 5,
    atomicRadius: "108 pm",
    electronegativity: "2.60",
    meltingPoint: "-112°C",
    boilingPoint: "-108°C",
    applications: "In car headlights (xenon lights), anesthesia, space propulsion, and medical imaging."
  },
  {
    atomicNumber: 86,
    symbol: "Rn",
    name: "Radon",
    group: 18,
    period: 6,
    atomicRadius: "120 pm",
    electronegativity: "N/A",
    meltingPoint: "-71°C",
    boilingPoint: "-62°C",
    applications: "Radioactive gas found in basements! Homes should be tested. Used in earthquake prediction research."
  },
];

export const getGroupColor = (group: number): string => {
  const colors: Record<number, string> = {
    1: "bg-element-group1",
    2: "bg-element-group2",
    13: "bg-element-group13",
    14: "bg-element-group14",
    15: "bg-element-group15",
    16: "bg-element-group16",
    17: "bg-element-group17",
    18: "bg-element-group18",
  };
  return colors[group] || "bg-muted";
};

export const getGroupName = (group: number): string => {
  const names: Record<number, string> = {
    1: "Alkali Metals",
    2: "Alkaline Earth Metals",
    13: "Boron Group",
    14: "Carbon Group",
    15: "Nitrogen Group",
    16: "Chalcogens",
    17: "Halogens",
    18: "Noble Gases",
  };
  return names[group] || "Unknown";
};
