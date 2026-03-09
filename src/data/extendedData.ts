// Extended Real Madrid data for the immersive platform

export interface PlayerExtended {
  id: number;
  name: string;
  fullName: string;
  number: number;
  position: string;
  positionShort: string;
  nationality: string;
  flag: string;
  image: string;
  age: number;
  height: string;
  weight: string;
  goals: number;
  assists: number;
  appearances: number;
  yellowCards: number;
  redCards: number;
  minutesPlayed: number;
  passAccuracy: number;
  xG: number;
  bio: string;
  careerHistory: { period: string; club: string; fee?: string; trophies?: string[] }[];
  seasonStats: { season: string; goals: number; assists: number; appearances: number }[];
  radarStats: { label: string; value: number }[];
  formationPos?: { x: number; y: number }; // percentage positions on pitch
}

export const playersExtended: PlayerExtended[] = [
  {
    id: 1, name: "Thibaut Courtois", fullName: "Thibaut Nicolas Marc Courtois", number: 1,
    position: "Goalkeeper", positionShort: "GK", nationality: "Belgium", flag: "🇧🇪",
    image: "/images/players/courtois.png",
    age: 32, height: "199cm", weight: "96kg",
    goals: 0, assists: 0, appearances: 28, yellowCards: 1, redCards: 0,
    minutesPlayed: 2520, passAccuracy: 87, xG: 0,
    bio: "World-class goalkeeper known for his commanding presence and exceptional shot-stopping ability. Named UCL Final MVP in 2022.",
    careerHistory: [
      { period: "2009–2014", club: "Chelsea FC", fee: "€9M" },
      { period: "2011–2014", club: "Atlético Madrid (loan)" },
      { period: "2014–2018", club: "Chelsea FC" },
      { period: "2018–Present", club: "Real Madrid", fee: "€35M", trophies: ["La Liga 2020", "UCL 2022", "La Liga 2022", "La Liga 2024", "UCL 2024"] },
    ],
    seasonStats: [
      { season: "20/21", goals: 0, assists: 0, appearances: 34 },
      { season: "21/22", goals: 0, assists: 0, appearances: 45 },
      { season: "22/23", goals: 0, assists: 0, appearances: 10 },
      { season: "23/24", goals: 0, assists: 0, appearances: 32 },
      { season: "24/25", goals: 0, assists: 0, appearances: 28 },
    ],
    radarStats: [
      { label: "Shot Stopping", value: 95 }, { label: "Reflexes", value: 93 },
      { label: "Positioning", value: 90 }, { label: "Distribution", value: 85 },
      { label: "Command", value: 92 }, { label: "Aerial", value: 88 },
    ],
    formationPos: { x: 50, y: 90 },
  },
  {
    id: 2, name: "Dani Carvajal", fullName: "Daniel Carvajal Ramos", number: 2,
    position: "Defender", positionShort: "RB", nationality: "Spain", flag: "🇪🇸",
    image: "/images/players/dani.png",
    age: 32, height: "173cm", weight: "73kg",
    goals: 3, assists: 5, appearances: 32, yellowCards: 7, redCards: 0,
    minutesPlayed: 2650, passAccuracy: 89, xG: 1.8,
    bio: "Tireless right-back with exceptional crossing ability and defensive awareness. A product of La Fábrica.",
    careerHistory: [
      { period: "2010–2012", club: "Real Madrid Castilla" },
      { period: "2012–2013", club: "Bayer Leverkusen", fee: "€5M" },
      { period: "2013–Present", club: "Real Madrid", fee: "€6.5M", trophies: ["UCL 2014", "UCL 2016", "UCL 2017", "UCL 2018", "La Liga 2020", "UCL 2022", "UCL 2024"] },
    ],
    seasonStats: [
      { season: "20/21", goals: 2, assists: 4, appearances: 30 },
      { season: "21/22", goals: 1, assists: 5, appearances: 42 },
      { season: "22/23", goals: 3, assists: 3, appearances: 35 },
      { season: "23/24", goals: 2, assists: 6, appearances: 38 },
      { season: "24/25", goals: 3, assists: 5, appearances: 32 },
    ],
    radarStats: [
      { label: "Pace", value: 82 }, { label: "Defending", value: 88 },
      { label: "Crossing", value: 85 }, { label: "Stamina", value: 90 },
      { label: "Tackling", value: 86 }, { label: "Passing", value: 83 },
    ],
    formationPos: { x: 85, y: 70 },
  },
  {
    id: 3, name: "Éder Militão", fullName: "Éder Gabriel Militão", number: 3,
    position: "Defender", positionShort: "CB", nationality: "Brazil", flag: "🇧🇷",
    image: "/images/players/militao.png",
    age: 26, height: "186cm", weight: "78kg",
    goals: 2, assists: 1, appearances: 30, yellowCards: 5, redCards: 1,
    minutesPlayed: 2480, passAccuracy: 91, xG: 1.2,
    bio: "Powerful center-back combining athleticism with technical skill. One of the best young defenders in world football.",
    careerHistory: [
      { period: "2017–2019", club: "FC Porto", fee: "€7M" },
      { period: "2019–Present", club: "Real Madrid", fee: "€50M", trophies: ["La Liga 2020", "UCL 2022", "La Liga 2022", "La Liga 2024"] },
    ],
    seasonStats: [
      { season: "20/21", goals: 1, assists: 0, appearances: 25 },
      { season: "21/22", goals: 3, assists: 1, appearances: 40 },
      { season: "22/23", goals: 2, assists: 2, appearances: 38 },
      { season: "23/24", goals: 1, assists: 1, appearances: 20 },
      { season: "24/25", goals: 2, assists: 1, appearances: 30 },
    ],
    radarStats: [
      { label: "Pace", value: 85 }, { label: "Defending", value: 87 },
      { label: "Strength", value: 88 }, { label: "Aerial", value: 86 },
      { label: "Tackling", value: 85 }, { label: "Passing", value: 80 },
    ],
    formationPos: { x: 60, y: 72 },
  },
  {
    id: 4, name: "David Alaba", fullName: "David Olatukunbo Alaba", number: 4,
    position: "Defender", positionShort: "CB", nationality: "Austria", flag: "🇦🇹",
    image: "/images/players/david.png",
    age: 32, height: "180cm", weight: "78kg",
    goals: 1, assists: 3, appearances: 20, yellowCards: 3, redCards: 0,
    minutesPlayed: 1650, passAccuracy: 92, xG: 0.8,
    bio: "Versatile defender with exceptional passing range and leadership qualities. Former Bayern Munich stalwart.",
    careerHistory: [
      { period: "2008–2021", club: "Bayern Munich", trophies: ["Bundesliga x10", "UCL 2013", "UCL 2020"] },
      { period: "2021–Present", club: "Real Madrid", fee: "Free", trophies: ["UCL 2022", "La Liga 2022", "La Liga 2024", "UCL 2024"] },
    ],
    seasonStats: [
      { season: "20/21", goals: 2, assists: 4, appearances: 32 },
      { season: "21/22", goals: 3, assists: 2, appearances: 40 },
      { season: "22/23", goals: 2, assists: 3, appearances: 35 },
      { season: "23/24", goals: 0, assists: 0, appearances: 5 },
      { season: "24/25", goals: 1, assists: 3, appearances: 20 },
    ],
    radarStats: [
      { label: "Pace", value: 78 }, { label: "Defending", value: 85 },
      { label: "Passing", value: 90 }, { label: "Leadership", value: 92 },
      { label: "Versatility", value: 88 }, { label: "Vision", value: 87 },
    ],
    formationPos: { x: 38, y: 72 },
  },
  {
    id: 5, name: "Jude Bellingham", fullName: "Jude Victor William Bellingham", number: 5,
    position: "Midfielder", positionShort: "CM", nationality: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    image: "/images/players/jude.png",
    age: 21, height: "186cm", weight: "75kg",
    goals: 19, assists: 6, appearances: 35, yellowCards: 4, redCards: 0,
    minutesPlayed: 3050, passAccuracy: 88, xG: 16.5,
    bio: "Dynamic midfielder with incredible goal-scoring instincts and box-to-box energy. Took La Liga by storm in his debut season.",
    careerHistory: [
      { period: "2019–2020", club: "Birmingham City" },
      { period: "2020–2023", club: "Borussia Dortmund", fee: "€25M", trophies: ["DFB-Pokal 2021"] },
      { period: "2023–Present", club: "Real Madrid", fee: "€103M", trophies: ["La Liga 2024", "UCL 2024"] },
    ],
    seasonStats: [
      { season: "20/21", goals: 4, assists: 4, appearances: 46 },
      { season: "21/22", goals: 6, assists: 14, appearances: 44 },
      { season: "22/23", goals: 14, assists: 7, appearances: 42 },
      { season: "23/24", goals: 23, assists: 12, appearances: 42 },
      { season: "24/25", goals: 19, assists: 6, appearances: 35 },
    ],
    radarStats: [
      { label: "Shooting", value: 88 }, { label: "Passing", value: 85 },
      { label: "Dribbling", value: 86 }, { label: "Physical", value: 87 },
      { label: "Defending", value: 72 }, { label: "Vision", value: 84 },
    ],
    formationPos: { x: 50, y: 48 },
  },
  {
    id: 7, name: "Vinícius Júnior", fullName: "Vinícius José Paixão de Oliveira Júnior", number: 7,
    position: "Forward", positionShort: "LW", nationality: "Brazil", flag: "🇧🇷",
    image: "/images/players/vini.png",
    age: 24, height: "176cm", weight: "73kg",
    goals: 15, assists: 9, appearances: 34, yellowCards: 6, redCards: 0,
    minutesPlayed: 2900, passAccuracy: 82, xG: 13.2,
    bio: "Electrifying winger with blistering pace and mesmerizing dribbling skills. The most feared attacker in world football.",
    careerHistory: [
      { period: "2017–2018", club: "Flamengo" },
      { period: "2018–Present", club: "Real Madrid", fee: "€45M", trophies: ["La Liga 2020", "UCL 2022", "La Liga 2022", "La Liga 2024", "UCL 2024"] },
    ],
    seasonStats: [
      { season: "20/21", goals: 6, assists: 7, appearances: 35 },
      { season: "21/22", goals: 22, assists: 16, appearances: 52 },
      { season: "22/23", goals: 23, assists: 11, appearances: 50 },
      { season: "23/24", goals: 24, assists: 11, appearances: 39 },
      { season: "24/25", goals: 15, assists: 9, appearances: 34 },
    ],
    radarStats: [
      { label: "Pace", value: 97 }, { label: "Dribbling", value: 95 },
      { label: "Shooting", value: 84 }, { label: "Crossing", value: 80 },
      { label: "Physical", value: 70 }, { label: "Vision", value: 82 },
    ],
    formationPos: { x: 15, y: 25 },
  },
  {
    id: 8, name: "Toni Kroos", fullName: "Toni Kroos", number: 8,
    position: "Midfielder", positionShort: "CM", nationality: "Germany", flag: "🇩🇪",
    image: "/images/players/toni.png",
    age: 34, height: "183cm", weight: "76kg",
    goals: 3, assists: 8, appearances: 30, yellowCards: 2, redCards: 0,
    minutesPlayed: 2550, passAccuracy: 95, xG: 1.5,
    bio: "Midfield maestro with unparalleled passing accuracy and vision. One of the greatest midfielders of his generation.",
    careerHistory: [
      { period: "2007–2014", club: "Bayern Munich", trophies: ["Bundesliga x3", "UCL 2013"] },
      { period: "2014–2024", club: "Real Madrid", fee: "€25M", trophies: ["UCL 2016", "UCL 2017", "UCL 2018", "La Liga 2020", "UCL 2022", "La Liga 2024", "UCL 2024"] },
    ],
    seasonStats: [
      { season: "20/21", goals: 3, assists: 10, appearances: 35 },
      { season: "21/22", goals: 4, assists: 8, appearances: 42 },
      { season: "22/23", goals: 2, assists: 6, appearances: 38 },
      { season: "23/24", goals: 4, assists: 10, appearances: 40 },
      { season: "24/25", goals: 3, assists: 8, appearances: 30 },
    ],
    radarStats: [
      { label: "Passing", value: 98 }, { label: "Vision", value: 96 },
      { label: "Shooting", value: 82 }, { label: "Composure", value: 95 },
      { label: "Positioning", value: 90 }, { label: "Technique", value: 93 },
    ],
    formationPos: { x: 60, y: 55 },
  },
  {
    id: 9, name: "Kylian Mbappé", fullName: "Kylian Mbappé Lottin", number: 9,
    position: "Forward", positionShort: "ST", nationality: "France", flag: "🇫🇷",
    image: "/images/players/mbappe.png",
    age: 26, height: "178cm", weight: "73kg",
    goals: 22, assists: 7, appearances: 33, yellowCards: 2, redCards: 0,
    minutesPlayed: 2850, passAccuracy: 84, xG: 20.1,
    bio: "Phenomenal striker with explosive pace and clinical finishing. World Cup winner at age 19. The future of football.",
    careerHistory: [
      { period: "2015–2017", club: "AS Monaco", trophies: ["Ligue 1 2017"] },
      { period: "2017–2024", club: "Paris Saint-Germain", fee: "€180M", trophies: ["Ligue 1 x6", "World Cup 2018"] },
      { period: "2024–Present", club: "Real Madrid", fee: "Free" },
    ],
    seasonStats: [
      { season: "20/21", goals: 42, assists: 11, appearances: 47 },
      { season: "21/22", goals: 39, assists: 17, appearances: 46 },
      { season: "22/23", goals: 41, assists: 10, appearances: 43 },
      { season: "23/24", goals: 44, assists: 10, appearances: 48 },
      { season: "24/25", goals: 22, assists: 7, appearances: 33 },
    ],
    radarStats: [
      { label: "Pace", value: 97 }, { label: "Shooting", value: 93 },
      { label: "Dribbling", value: 92 }, { label: "Physical", value: 78 },
      { label: "Passing", value: 80 }, { label: "Finishing", value: 95 },
    ],
    formationPos: { x: 50, y: 18 },
  },
  {
    id: 10, name: "Luka Modrić", fullName: "Luka Modrić", number: 10,
    position: "Midfielder", positionShort: "CM", nationality: "Croatia", flag: "🇭🇷",
    image: "/images/players/modric.png",
    age: 39, height: "172cm", weight: "66kg",
    goals: 4, assists: 7, appearances: 28, yellowCards: 3, redCards: 0,
    minutesPlayed: 2100, passAccuracy: 92, xG: 2.1,
    bio: "Ballon d'Or winner and midfield genius with extraordinary close control. The heartbeat of Real Madrid for over a decade.",
    careerHistory: [
      { period: "2003–2008", club: "Dinamo Zagreb" },
      { period: "2008–2012", club: "Tottenham Hotspur", fee: "€21M" },
      { period: "2012–Present", club: "Real Madrid", fee: "€35M", trophies: ["UCL 2014", "UCL 2016", "UCL 2017", "UCL 2018", "Ballon d'Or 2018", "UCL 2022", "UCL 2024"] },
    ],
    seasonStats: [
      { season: "20/21", goals: 3, assists: 6, appearances: 35 },
      { season: "21/22", goals: 3, assists: 12, appearances: 45 },
      { season: "22/23", goals: 4, assists: 8, appearances: 42 },
      { season: "23/24", goals: 5, assists: 6, appearances: 33 },
      { season: "24/25", goals: 4, assists: 7, appearances: 28 },
    ],
    radarStats: [
      { label: "Passing", value: 95 }, { label: "Vision", value: 96 },
      { label: "Dribbling", value: 90 }, { label: "Technique", value: 94 },
      { label: "Composure", value: 93 }, { label: "Work Rate", value: 88 },
    ],
    formationPos: { x: 38, y: 55 },
  },
  {
    id: 11, name: "Rodrygo", fullName: "Rodrygo Silva de Goes", number: 11,
    position: "Forward", positionShort: "RW", nationality: "Brazil", flag: "🇧🇷",
    image: "/images/players/rodrygo.png",
    age: 23, height: "174cm", weight: "64kg",
    goals: 10, assists: 5, appearances: 33, yellowCards: 2, redCards: 0,
    minutesPlayed: 2400, passAccuracy: 85, xG: 8.5,
    bio: "Versatile forward with superb technique and composure in front of goal. Known for decisive moments in big matches.",
    careerHistory: [
      { period: "2017–2019", club: "Santos FC" },
      { period: "2019–Present", club: "Real Madrid", fee: "€45M", trophies: ["La Liga 2020", "UCL 2022", "La Liga 2022", "La Liga 2024", "UCL 2024"] },
    ],
    seasonStats: [
      { season: "20/21", goals: 2, assists: 3, appearances: 25 },
      { season: "21/22", goals: 9, assists: 7, appearances: 49 },
      { season: "22/23", goals: 9, assists: 8, appearances: 48 },
      { season: "23/24", goals: 17, assists: 9, appearances: 45 },
      { season: "24/25", goals: 10, assists: 5, appearances: 33 },
    ],
    radarStats: [
      { label: "Pace", value: 88 }, { label: "Dribbling", value: 86 },
      { label: "Shooting", value: 82 }, { label: "Passing", value: 80 },
      { label: "Technique", value: 87 }, { label: "Composure", value: 85 },
    ],
    formationPos: { x: 85, y: 25 },
  },
  {
    id: 12, name: "Eduardo Camavinga", fullName: "Eduardo Celmi Camavinga", number: 12,
    position: "Midfielder", positionShort: "CM", nationality: "France", flag: "🇫🇷",
    image: "/images/players/camavinga.png",
    age: 22, height: "182cm", weight: "68kg",
    goals: 1, assists: 4, appearances: 30, yellowCards: 5, redCards: 0,
    minutesPlayed: 2200, passAccuracy: 88, xG: 0.8,
    bio: "Young powerhouse midfielder with incredible tackling and driving runs. Already a Champions League winner at 19.",
    careerHistory: [
      { period: "2019–2021", club: "Stade Rennais" },
      { period: "2021–Present", club: "Real Madrid", fee: "€31M", trophies: ["UCL 2022", "La Liga 2022", "La Liga 2024", "UCL 2024"] },
    ],
    seasonStats: [
      { season: "20/21", goals: 1, assists: 2, appearances: 28 },
      { season: "21/22", goals: 1, assists: 3, appearances: 38 },
      { season: "22/23", goals: 0, assists: 5, appearances: 42 },
      { season: "23/24", goals: 2, assists: 4, appearances: 40 },
      { season: "24/25", goals: 1, assists: 4, appearances: 30 },
    ],
    radarStats: [
      { label: "Tackling", value: 88 }, { label: "Pace", value: 85 },
      { label: "Dribbling", value: 82 }, { label: "Physical", value: 86 },
      { label: "Passing", value: 80 }, { label: "Energy", value: 92 },
    ],
    formationPos: { x: 50, y: 60 },
  },
];

// Formation configurations
export const formations = {
  "4-3-3": {
    name: "4-3-3",
    positions: [
      { id: 1, x: 50, y: 90, role: "GK" },
      { id: 2, x: 85, y: 70, role: "RB" },
      { id: 3, x: 60, y: 72, role: "CB" },
      { id: 4, x: 38, y: 72, role: "CB" },
      { id: 6, x: 15, y: 70, role: "LB" },
      { id: 8, x: 65, y: 50, role: "CM" },
      { id: 10, x: 35, y: 50, role: "CM" },
      { id: 5, x: 50, y: 42, role: "AM" },
      { id: 11, x: 82, y: 22, role: "RW" },
      { id: 9, x: 50, y: 15, role: "ST" },
      { id: 7, x: 18, y: 22, role: "LW" },
    ],
  },
  "4-4-2": {
    name: "4-4-2",
    positions: [
      { id: 1, x: 50, y: 90, role: "GK" },
      { id: 2, x: 85, y: 70, role: "RB" },
      { id: 3, x: 60, y: 72, role: "CB" },
      { id: 4, x: 38, y: 72, role: "CB" },
      { id: 6, x: 15, y: 70, role: "LB" },
      { id: 11, x: 85, y: 48, role: "RM" },
      { id: 8, x: 60, y: 50, role: "CM" },
      { id: 10, x: 38, y: 50, role: "CM" },
      { id: 7, x: 15, y: 48, role: "LM" },
      { id: 9, x: 60, y: 22, role: "ST" },
      { id: 5, x: 38, y: 22, role: "ST" },
    ],
  },
};

// Nacho as extra player for LB fallback
export const nachoData: PlayerExtended = {
  id: 6, name: "Nacho Fernández", fullName: "José Ignacio Fernández Iglesias", number: 6,
  position: "Defender", positionShort: "LB", nationality: "Spain", flag: "🇪🇸",
  image: "/images/players/nacho.png",
  age: 34, height: "180cm", weight: "76kg",
  goals: 1, assists: 0, appearances: 22, yellowCards: 4, redCards: 0,
  minutesPlayed: 1600, passAccuracy: 88, xG: 0.4,
  bio: "Club legend and reliable center-back who can play across the backline. A Real Madrid academy graduate and captain material.",
  careerHistory: [
    { period: "2001–2012", club: "Real Madrid Youth" },
    { period: "2012–2024", club: "Real Madrid", trophies: ["UCL 2014", "UCL 2016", "UCL 2017", "UCL 2018", "UCL 2022", "UCL 2024"] },
  ],
  seasonStats: [
    { season: "20/21", goals: 1, assists: 0, appearances: 20 },
    { season: "21/22", goals: 2, assists: 1, appearances: 28 },
    { season: "22/23", goals: 1, assists: 0, appearances: 25 },
    { season: "23/24", goals: 2, assists: 1, appearances: 30 },
    { season: "24/25", goals: 1, assists: 0, appearances: 22 },
  ],
  radarStats: [
    { label: "Defending", value: 85 }, { label: "Tackling", value: 84 },
    { label: "Positioning", value: 87 }, { label: "Passing", value: 78 },
    { label: "Versatility", value: 90 }, { label: "Experience", value: 92 },
  ],
  formationPos: { x: 15, y: 70 },
};

// Coaches data
export interface Coach {
  id: string;
  name: string;
  fullName: string;
  image: string;
  nationality: string;
  flag: string;
  period: string;
  trophies: { name: string; count: number }[];
  philosophy: string;
  preferredFormation: string;
  attackingStyle: string;
  defensiveStyle: string;
  buildUpStyle: string;
  bio: string;
  careerClubs: { club: string; period: string; trophies?: string[] }[];
}

export const coaches: Coach[] = [
  {
    id: "ancelotti",
    name: "Carlo Ancelotti",
    fullName: "Carlo Ancelotti",
    image: "/carlo.png",
    nationality: "Italy", flag: "🇮🇹",
    period: "2021–Present",
    trophies: [
      { name: "Champions League", count: 2 },
      { name: "La Liga", count: 2 },
      { name: "Copa del Rey", count: 1 },
      { name: "Supercopa", count: 2 },
      { name: "Club World Cup", count: 1 },
    ],
    philosophy: "Pragmatic, adaptable football that balances attacking flair with defensive solidity. Ancelotti values man-management and creates an environment where superstars thrive together.",
    preferredFormation: "4-3-3 / 4-4-2",
    attackingStyle: "Wide attacking play utilizing the pace of wingers, combined with midfield creativity and late runs into the box. Emphasis on transitions and counter-attacks.",
    defensiveStyle: "Compact mid-block with disciplined positional play. Full-backs tuck inside to create a narrow defensive shape when out of possession.",
    buildUpStyle: "Patient build-up from the back through the midfield. Uses Kroos/Modrić axis to control tempo. Quick transitions from defense to attack.",
    bio: "One of only three managers to have won the Champions League three times. Known for his calm demeanor and tactical flexibility.",
    careerClubs: [
      { club: "Reggiana", period: "1995–1996" },
      { club: "Parma", period: "1996–1998" },
      { club: "Juventus", period: "1999–2001" },
      { club: "AC Milan", period: "2001–2009", trophies: ["UCL 2003", "UCL 2007", "Serie A 2004"] },
      { club: "Chelsea", period: "2009–2011", trophies: ["Premier League 2010"] },
      { club: "PSG", period: "2011–2013", trophies: ["Ligue 1 2013"] },
      { club: "Real Madrid", period: "2013–2015", trophies: ["UCL 2014", "Copa del Rey 2014"] },
      { club: "Bayern Munich", period: "2016–2017" },
      { club: "Napoli", period: "2018–2019" },
      { club: "Everton", period: "2019–2021" },
      { club: "Real Madrid", period: "2021–Present", trophies: ["UCL 2022", "La Liga 2022", "La Liga 2024", "UCL 2024"] },
    ],
  },
  {
    id: "zidane",
    name: "Zinedine Zidane",
    fullName: "Zinedine Yazid Zidane",
    image: "/zidane.png",
    nationality: "France", flag: "🇫🇷",
    period: "2016–2021",
    trophies: [
      { name: "Champions League", count: 3 },
      { name: "La Liga", count: 2 },
      { name: "Supercopa", count: 2 },
      { name: "Club World Cup", count: 2 },
    ],
    philosophy: "Instinctive, player-focused management. Zidane trusts his stars to make decisions on the pitch and creates a family atmosphere in the dressing room.",
    preferredFormation: "4-3-3 / 4-3-1-2",
    attackingStyle: "Fluid attacking play with interchangeable positions. BBC (Bale-Benzema-Cristiano) front three with midfield dominance through Kroos-Modric-Casemiro.",
    defensiveStyle: "High pressing in important matches, organized defensive block. Relies on Casemiro as defensive anchor.",
    buildUpStyle: "Possession-based with quick vertical passes. Uses full-backs to provide width while midfield controls the game.",
    bio: "The only manager to win three consecutive Champions League titles. A Real Madrid legend as both player and coach.",
    careerClubs: [
      { club: "Real Madrid Castilla", period: "2014–2016" },
      { club: "Real Madrid", period: "2016–2018", trophies: ["UCL 2016", "UCL 2017", "UCL 2018", "La Liga 2017"] },
      { club: "Real Madrid", period: "2019–2021", trophies: ["La Liga 2020"] },
    ],
  },
  {
    id: "del-bosque",
    name: "Vicente del Bosque",
    fullName: "Vicente del Bosque González",
    image: "/vicante.png",
    nationality: "Spain", flag: "🇪🇸",
    period: "1999–2003",
    trophies: [
      { name: "Champions League", count: 2 },
      { name: "La Liga", count: 2 },
      { name: "Intercontinental Cup", count: 1 },
      { name: "Super Cup", count: 1 },
    ],
    philosophy: "Quiet leadership with emphasis on team harmony. Del Bosque managed the original Galácticos era with grace, letting talent flourish within a structured system.",
    preferredFormation: "4-2-3-1",
    attackingStyle: "Star-studded attacking play featuring Zidane, Figo, Raúl, and Ronaldo. Combination play through the center with wide options.",
    defensiveStyle: "Solid defensive organization led by Hierro and Roberto Carlos. Balanced approach between defending and attacking.",
    buildUpStyle: "Technical build-up through midfield, utilizing the individual brilliance of world-class players in the final third.",
    bio: "Managed the greatest collection of Galácticos and later led Spain to World Cup 2010 and Euro 2012 glory.",
    careerClubs: [
      { club: "Real Madrid", period: "1999–2003", trophies: ["UCL 2000", "UCL 2002", "La Liga 2001", "La Liga 2003"] },
      { club: "Spain National Team", period: "2008–2016", trophies: ["World Cup 2010", "Euro 2012"] },
    ],
  },
];

// Trophy museum data
export interface TrophyData {
  id: string;
  name: string;
  shortName: string;
  count: number;
  color: string;
  glowColor: string;
  image: string;
  history: {
    year: number;
    opponent?: string;
    score?: string;
    venue?: string;
    description: string;
  }[];
}

export const trophyMuseum: TrophyData[] = [
  {
    id: "ucl",
    name: "UEFA Champions League",
    shortName: "UCL",
    count: 15,
    color: "#C0C0C0",
    glowColor: "#E8E8E8",
    image: "/championslegaue.png",
    history: [
      { year: 1956, opponent: "Stade de Reims", score: "4-3", venue: "Paris", description: "The first-ever European Cup final. Real Madrid came from behind to win a thrilling contest." },
      { year: 1957, opponent: "Fiorentina", score: "2-0", venue: "Madrid", description: "Dominant display at the Santiago Bernabéu." },
      { year: 1958, opponent: "AC Milan", score: "3-2 (aet)", venue: "Brussels", description: "Another epic final settled in extra time." },
      { year: 1959, opponent: "Stade de Reims", score: "2-0", venue: "Stuttgart", description: "Fourth consecutive title." },
      { year: 1960, opponent: "Eintracht Frankfurt", score: "7-3", venue: "Glasgow", description: "The greatest final ever played. Di Stéfano and Puskás were unstoppable." },
      { year: 1966, opponent: "Partizan", score: "2-1", venue: "Brussels", description: "The sixth European Cup after a 6-year wait." },
      { year: 1998, opponent: "Juventus", score: "1-0", venue: "Amsterdam", description: "La Séptima. Predrag Mijatović scored the only goal to end a 32-year wait." },
      { year: 2000, opponent: "Valencia", score: "3-0", venue: "Paris", description: "Complete domination in an all-Spanish final." },
      { year: 2002, opponent: "Bayer Leverkusen", score: "2-1", venue: "Glasgow", description: "Zidane's stunning volley is considered the greatest Champions League goal ever." },
      { year: 2014, opponent: "Atlético Madrid", score: "4-1 (aet)", venue: "Lisbon", description: "La Décima. Sergio Ramos headed in a 93rd-minute equalizer before Real ran away with it in extra time." },
      { year: 2016, opponent: "Atlético Madrid", score: "1-1 (5-3 pen)", venue: "Milan", description: "Cristiano Ronaldo scored the decisive penalty." },
      { year: 2017, opponent: "Juventus", score: "4-1", venue: "Cardiff", description: "Cristiano Ronaldo scored twice in a dominant performance." },
      { year: 2018, opponent: "Liverpool", score: "3-1", venue: "Kyiv", description: "Gareth Bale's stunning bicycle kick stole the show. Three-peat completed." },
      { year: 2022, opponent: "Liverpool", score: "1-0", venue: "Paris", description: "Vinícius Júnior scored the winner. Courtois produced one of the greatest goalkeeping displays in final history." },
      { year: 2024, opponent: "Borussia Dortmund", score: "2-0", venue: "London", description: "Carvajal and Vinícius Jr. scored at Wembley to claim a record-extending 15th title." },
    ],
  },
  {
    id: "laliga",
    name: "La Liga",
    shortName: "La Liga",
    count: 36,
    color: "#FFD700",
    glowColor: "#FFE44D",
    image: "/laliga.png",
    history: [
      { year: 2020, description: "Zinedine Zidane's second stint brought another league title during the COVID-19 pandemic restart." },
      { year: 2022, description: "Carlo Ancelotti led Real Madrid to a dominant title win, finishing 13 points clear." },
      { year: 2024, description: "A record-extending 36th La Liga title under Ancelotti." },
    ],
  },
  {
    id: "copa",
    name: "Copa del Rey",
    shortName: "Copa",
    count: 20,
    color: "#CD7F32",
    glowColor: "#D4944A",
    image: "/copadelrey.png",
    history: [
      { year: 2023, opponent: "Osasuna", score: "2-1", venue: "Seville", description: "A Copa del Rey triumph adding to the silverware collection." },
    ],
  },
  {
    id: "cwc",
    name: "FIFA Club World Cup",
    shortName: "CWC",
    count: 5,
    color: "#4169E1",
    glowColor: "#6B8BF5",
    image: "/fifa.png",
    history: [
      { year: 2014, description: "Club World Cup champions in Morocco." },
      { year: 2016, description: "Back-to-back Club World Cup victories." },
      { year: 2017, description: "Three in a row at the Club World Cup." },
      { year: 2018, description: "Fourth Club World Cup title." },
      { year: 2022, description: "Fifth Club World Cup, held in Morocco." },
    ],
  },
  {
    id: "supercup",
    name: "UEFA Super Cup",
    shortName: "Super Cup",
    count: 5,
    color: "#9370DB",
    glowColor: "#B08DEF",
    image: "/uefasupercup.png",
    history: [
      { year: 2002, description: "UEFA Super Cup winners." },
      { year: 2014, description: "Super Cup triumph after La Décima." },
      { year: 2016, description: "Another Super Cup added to the collection." },
      { year: 2017, description: "Super Cup won in Skopje." },
      { year: 2022, description: "Super Cup victory in Helsinki." },
    ],
  },
];

// 4D Journey timeline data
export interface JourneyMoment {
  year: number;
  title: string;
  subtitle: string;
  description: string;
  backgroundGradient: string;
  icon: string;
  stats?: string;
}

export const journeyMoments: JourneyMoment[] = [
  {
    year: 1902,
    title: "The Birth",
    subtitle: "Madrid Football Club Founded",
    description: "On March 6, 1902, a group of football enthusiasts founded Madrid Football Club. The beginning of the greatest story in football history.",
    backgroundGradient: "from-amber-900/40 via-primary to-primary",
    icon: "⚽",
    stats: "Founded by Juan Padrós",
  },
  {
    year: 1956,
    title: "European Domination Begins",
    subtitle: "First European Cup",
    description: "Di Stéfano and Puskás led Real Madrid to the first-ever European Cup, defeating Stade de Reims 4-3 in Paris. A dynasty was born.",
    backgroundGradient: "from-secondary/30 via-primary to-primary",
    icon: "🏆",
    stats: "4-3 vs Stade de Reims",
  },
  {
    year: 1960,
    title: "The Greatest Final",
    subtitle: "Five Consecutive European Cups",
    description: "Real Madrid completed an unprecedented five consecutive European Cup victories with a legendary 7-3 demolition of Eintracht Frankfurt at Hampden Park.",
    backgroundGradient: "from-secondary/40 via-primary to-primary",
    icon: "👑",
    stats: "7-3 vs Eintracht Frankfurt",
  },
  {
    year: 1998,
    title: "La Séptima",
    subtitle: "The Long Wait Ends",
    description: "After 32 years, Mijatović's goal against Juventus in Amsterdam brought the seventh European Cup home. The passion exploded across Madrid.",
    backgroundGradient: "from-blue-900/40 via-primary to-primary",
    icon: "⭐",
    stats: "1-0 vs Juventus",
  },
  {
    year: 2002,
    title: "Zidane's Volley",
    subtitle: "La Novena",
    description: "Zinedine Zidane scored one of the greatest goals ever seen — a stunning left-foot volley against Bayer Leverkusen at Hampden Park.",
    backgroundGradient: "from-purple-900/40 via-primary to-primary",
    icon: "🎯",
    stats: "2-1 vs Bayer Leverkusen",
  },
  {
    year: 2014,
    title: "La Décima",
    subtitle: "The 10th European Cup",
    description: "Sergio Ramos' 93rd-minute header against Atlético Madrid in Lisbon. Real Madrid went on to win 4-1 in extra time. The most emotional moment in modern Madrid history.",
    backgroundGradient: "from-green-900/40 via-primary to-primary",
    icon: "🔟",
    stats: "4-1 vs Atlético Madrid (aet)",
  },
  {
    year: 2018,
    title: "Three-Peat",
    subtitle: "Three Consecutive Champions Leagues",
    description: "Under Zinedine Zidane, Real Madrid became the first club to win three consecutive Champions League titles in the modern era. Bale's bicycle kick in Kyiv sealed the trilogy.",
    backgroundGradient: "from-red-900/40 via-primary to-primary",
    icon: "🎩",
    stats: "3-1 vs Liverpool",
  },
  {
    year: 2022,
    title: "The Comeback Kings",
    subtitle: "14th Champions League",
    description: "The most dramatic Champions League run ever. Comebacks against PSG, Chelsea, and Manchester City before Vinícius Jr. scored the winner against Liverpool in Paris.",
    backgroundGradient: "from-cyan-900/40 via-primary to-primary",
    icon: "💫",
    stats: "1-0 vs Liverpool",
  },
  {
    year: 2024,
    title: "Record 15",
    subtitle: "The Legend Continues",
    description: "At Wembley Stadium, Carvajal and Vinícius Jr. scored to beat Borussia Dortmund 2-0. A record-extending 15th European Cup. The dynasty continues.",
    backgroundGradient: "from-secondary/50 via-primary to-primary",
    icon: "🏆",
    stats: "2-0 vs Borussia Dortmund",
  },
];
