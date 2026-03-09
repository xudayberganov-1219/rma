// Mock data for Real Madrid Fan Platform

export const players = [
  { id: 1, name: "Thibaut Courtois", number: 1, position: "Goalkeeper", nationality: "Belgium", flag: "🇧🇪", image: "/images/players/courtois.png", goals: 0, assists: 0, appearances: 28, yellowCards: 1, redCards: 0, bio: "World-class goalkeeper known for his commanding presence and exceptional shot-stopping ability." },
  { id: 2, name: "Dani Carvajal", number: 2, position: "Defender", nationality: "Spain", flag: "🇪🇸", image: "/images/players/dani.png", goals: 3, assists: 5, appearances: 32, yellowCards: 7, redCards: 0, bio: "Tireless right-back with exceptional crossing ability and defensive awareness." },
  { id: 3, name: "Éder Militão", number: 3, position: "Defender", nationality: "Brazil", flag: "🇧🇷", image: "/images/players/militao.png", goals: 2, assists: 1, appearances: 30, yellowCards: 5, redCards: 1, bio: "Powerful center-back combining athleticism with technical skill." },
  { id: 4, name: "David Alaba", number: 4, position: "Defender", nationality: "Austria", flag: "🇦🇹", image: "/images/players/david.png", goals: 1, assists: 3, appearances: 20, yellowCards: 3, redCards: 0, bio: "Versatile defender with exceptional passing range and leadership qualities." },
  { id: 5, name: "Jude Bellingham", number: 5, position: "Midfielder", nationality: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", image: "/images/players/jude.png", goals: 19, assists: 6, appearances: 35, yellowCards: 4, redCards: 0, bio: "Dynamic midfielder with incredible goal-scoring instincts and box-to-box energy." },
  { id: 6, name: "Nacho Fernández", number: 6, position: "Defender", nationality: "Spain", flag: "🇪🇸", image: "/images/players/nacho.png", goals: 1, assists: 0, appearances: 22, yellowCards: 4, redCards: 0, bio: "Club legend and reliable center-back who can play across the backline." },
  { id: 7, name: "Vinícius Júnior", number: 7, position: "Forward", nationality: "Brazil", flag: "🇧🇷", image: "/images/players/vini.png", goals: 15, assists: 9, appearances: 34, yellowCards: 6, redCards: 0, bio: "Electrifying winger with blistering pace and mesmerizing dribbling skills." },
  { id: 8, name: "Toni Kroos", number: 8, position: "Midfielder", nationality: "Germany", flag: "🇩🇪", image: "/images/players/toni.png", goals: 3, assists: 8, appearances: 30, yellowCards: 2, redCards: 0, bio: "Midfield maestro with unparalleled passing accuracy and vision." },
  { id: 9, name: "Kylian Mbappé", number: 9, position: "Forward", nationality: "France", flag: "🇫🇷", image: "/images/players/mbappe.png", goals: 22, assists: 7, appearances: 33, yellowCards: 2, redCards: 0, bio: "Phenomenal striker with explosive pace and clinical finishing." },
  { id: 10, name: "Luka Modrić", number: 10, position: "Midfielder", nationality: "Croatia", flag: "🇭🇷", image: "/images/players/modric.png", goals: 4, assists: 7, appearances: 28, yellowCards: 3, redCards: 0, bio: "Ballon d'Or winner and midfield genius with extraordinary close control." },
  { id: 11, name: "Rodrygo", number: 11, position: "Forward", nationality: "Brazil", flag: "🇧🇷", image: "/images/players/rodrygo.png", goals: 10, assists: 5, appearances: 33, yellowCards: 2, redCards: 0, bio: "Versatile forward with superb technique and composure in front of goal." },
  { id: 12, name: "Eduardo Camavinga", number: 12, position: "Midfielder", nationality: "France", flag: "🇫🇷", image: "/images/players/camavinga.png", goals: 1, assists: 4, appearances: 30, yellowCards: 5, redCards: 0, bio: "Young powerhouse midfielder with incredible tackling and driving runs." },
];

export const upcomingMatches = [
  { id: 1, opponent: "FC Barcelona", opponentLogo: "https://upload.wikimedia.org/wikipedia/en/thumb/4/47/FC_Barcelona_%28crest%29.svg/1200px-FC_Barcelona_%28crest%29.svg.png", date: "2026-03-01T21:00:00", competition: "La Liga", stadium: "Santiago Bernabéu", isLive: false },
  { id: 2, opponent: "Bayern Munich", opponentLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg/1200px-FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg.png", date: "2026-03-08T21:00:00", competition: "Champions League", stadium: "Allianz Arena", isLive: false },
  { id: 3, opponent: "Atlético Madrid", opponentLogo: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f4/Atletico_Madrid_2017_logo.svg/1200px-Atletico_Madrid_2017_logo.svg.png", date: "2026-03-15T16:00:00", competition: "La Liga", stadium: "Civitas Metropolitano", isLive: false },
  { id: 4, opponent: "Manchester City", opponentLogo: "https://upload.wikimedia.org/wikipedia/en/thumb/e/eb/Manchester_City_FC_badge.svg/1200px-Manchester_City_FC_badge.svg.png", date: "2026-03-22T21:00:00", competition: "Champions League", stadium: "Santiago Bernabéu", isLive: false },
];

export const pastMatches = [
  { id: 5, opponent: "Real Sociedad", opponentLogo: "/placeholder.svg", date: "2026-02-10T21:00:00", competition: "La Liga", stadium: "Santiago Bernabéu", scoreHome: 3, scoreAway: 1, isLive: false },
  { id: 6, opponent: "RB Leipzig", opponentLogo: "/placeholder.svg", date: "2026-02-05T21:00:00", competition: "Champions League", stadium: "Red Bull Arena", scoreHome: 1, scoreAway: 2, isLive: false },
  { id: 7, opponent: "Sevilla FC", opponentLogo: "/placeholder.svg", date: "2026-01-28T21:00:00", competition: "La Liga", stadium: "Ramón Sánchez-Pizjuán", scoreHome: 0, scoreAway: 4, isLive: false },
  { id: 8, opponent: "Napoli", opponentLogo: "/placeholder.svg", date: "2026-01-21T21:00:00", competition: "Champions League", stadium: "Santiago Bernabéu", scoreHome: 2, scoreAway: 0, isLive: false },
];

export const standings = [
  { position: 1, team: "Real Madrid", played: 24, won: 18, drawn: 4, lost: 2, gd: 38, points: 58, isHighlighted: true },
  { position: 2, team: "FC Barcelona", played: 24, won: 17, drawn: 3, lost: 4, gd: 32, points: 54, isHighlighted: false },
  { position: 3, team: "Atlético Madrid", played: 24, won: 15, drawn: 5, lost: 4, gd: 22, points: 50, isHighlighted: false },
  { position: 4, team: "Girona FC", played: 24, won: 14, drawn: 5, lost: 5, gd: 18, points: 47, isHighlighted: false },
  { position: 5, team: "Athletic Bilbao", played: 24, won: 12, drawn: 7, lost: 5, gd: 14, points: 43, isHighlighted: false },
  { position: 6, team: "Real Sociedad", played: 24, won: 11, drawn: 6, lost: 7, gd: 8, points: 39, isHighlighted: false },
  { position: 7, team: "Real Betis", played: 24, won: 10, drawn: 7, lost: 7, gd: 5, points: 37, isHighlighted: false },
  { position: 8, team: "Valencia CF", played: 24, won: 9, drawn: 6, lost: 9, gd: -2, points: 33, isHighlighted: false },
  { position: 9, team: "Villarreal CF", played: 24, won: 9, drawn: 5, lost: 10, gd: -1, points: 32, isHighlighted: false },
  { position: 10, team: "Getafe CF", played: 24, won: 8, drawn: 7, lost: 9, gd: -5, points: 31, isHighlighted: false },
];

export const news = [
  { id: 1, title: "Mbappé Scores Hat-Trick in Dominant Victory", excerpt: "Kylian Mbappé was unstoppable as Real Madrid cruised to a commanding 4-0 win at the Santiago Bernabéu.", image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&h=400&fit=crop", date: "2026-02-13", category: "Match Report" },
  { id: 2, title: "Bellingham Named Player of the Month", excerpt: "Jude Bellingham continues his sensational form, earning La Liga's Player of the Month award for January.", image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600&h=400&fit=crop", date: "2026-02-12", category: "Awards" },
  { id: 3, title: "Santiago Bernabéu: The Future of Football", excerpt: "The iconic stadium renovation enters its final phase, promising an unmatched matchday experience.", image: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=600&h=400&fit=crop", date: "2026-02-10", category: "Stadium" },
  { id: 4, title: "Youth Academy Stars Promoted to First Team", excerpt: "Three promising talents from La Fábrica have been called up to train with the senior squad.", image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop", date: "2026-02-08", category: "Academy" },
  { id: 5, title: "Champions League Draw: Road to the Final", excerpt: "Real Madrid learn their opponents for the knockout stages of this season's Champions League campaign.", image: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=600&h=400&fit=crop", date: "2026-02-06", category: "Champions League" },
];

export const trophies = [
  { name: "Champions League / European Cup", count: 15, years: "1956, 1957, 1958, 1959, 1960, 1966, 1998, 2000, 2002, 2014, 2016, 2017, 2018, 2022, 2024", icon: "🏆" },
  { name: "La Liga", count: 36, years: "Most recent: 2023-24", icon: "🥇" },
  { name: "Copa del Rey", count: 20, years: "Most recent: 2023", icon: "🏅" },
  { name: "Supercopa de España", count: 13, years: "Most recent: 2024", icon: "🏆" },
  { name: "UEFA Super Cup", count: 5, years: "Most recent: 2022", icon: "⭐" },
  { name: "FIFA Club World Cup", count: 5, years: "Most recent: 2022", icon: "🌍" },
];

export const socialPosts = [
  { id: 1, platform: "instagram", author: "Real Madrid C.F.", handle: "@realmadrid", content: "¡Hala Madrid! What a night at the Bernabéu! 🤍⚽", image: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=500&h=500&fit=crop", likes: 2400000, date: "2h ago" },
  { id: 2, platform: "x", author: "Real Madrid C.F.", handle: "@realmadrid", content: "3 points. 3 goals. Another masterclass from the boys. 💪🏆 #HalaMadrid #RealMadrid", image: "", likes: 890000, date: "5h ago" },
  { id: 3, platform: "instagram", author: "Real Madrid C.F.", handle: "@realmadrid", content: "Training day ☀️ Ready for the next challenge. #RMCity", image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=500&h=500&fit=crop", likes: 1800000, date: "1d ago" },
];

export const polls = [
  { id: 1, question: "Man of the Match vs Real Sociedad?", options: [{ text: "Mbappé", votes: 4521 }, { text: "Bellingham", votes: 3890 }, { text: "Vinícius Jr.", votes: 2456 }, { text: "Modrić", votes: 1230 }], totalVotes: 12097 },
  { id: 2, question: "Score prediction: El Clásico?", options: [{ text: "Madrid Win", votes: 8920 }, { text: "Draw", votes: 2100 }, { text: "Barcelona Win", votes: 1580 }], totalVotes: 12600 },
];

export const mediaGallery = [
  { id: 1, type: "photo" as const, url: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=800&h=600&fit=crop", title: "Bernabéu Matchday", season: "2025-26", competition: "La Liga" },
  { id: 2, type: "photo" as const, url: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&h=600&fit=crop", title: "Goal Celebration", season: "2025-26", competition: "Champions League" },
  { id: 3, type: "photo" as const, url: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=600&fit=crop", title: "Training Session", season: "2025-26", competition: "La Liga" },
  { id: 4, type: "video" as const, url: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&h=600&fit=crop", title: "Match Highlights", season: "2025-26", competition: "La Liga" },
  { id: 5, type: "photo" as const, url: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&h=600&fit=crop", title: "Trophy Parade", season: "2024-25", competition: "Champions League" },
  { id: 6, type: "photo" as const, url: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800&h=600&fit=crop", title: "Team Photo", season: "2025-26", competition: "La Liga" },
];

export const timelineEvents = [
  { year: 1902, title: "Club Founded", description: "Madrid Football Club was founded on March 6, 1902." },
  { year: 1920, title: "Royal Title", description: "King Alfonso XIII granted the club the title 'Real' (Royal)." },
  { year: 1956, title: "First European Cup", description: "Real Madrid won the inaugural European Cup, beginning a dynasty." },
  { year: 1960, title: "5th Consecutive European Cup", description: "An unprecedented five consecutive European Cup victories." },
  { year: 2002, title: "The Galácticos Era", description: "Zinedine Zidane's iconic volley sealed the 9th Champions League." },
  { year: 2014, title: "La Décima", description: "The long-awaited 10th Champions League title, won in Lisbon." },
  { year: 2022, title: "Champions League #14", description: "An incredible comeback journey culminating in Paris." },
  { year: 2024, title: "Champions League #15", description: "Record-extending 15th European Cup won at Wembley." },
];
