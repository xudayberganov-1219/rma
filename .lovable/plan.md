

# Real Madrid Official Fan Platform

## Design System
- **Colors**: White (#FFFFFF), Black (#1a1a2e), Real Madrid Gold (#FEBE10), Deep Navy (#00205B)
- **Typography**: Serif headings for elegance, clean sans-serif body text
- **Components**: Branded cards, buttons, badges, navigation — all consistent with Real Madrid's premium identity
- **Animations**: Smooth fade-ins, hover scales, countdown timers, carousel transitions

---

## Pages

### 1. Home Page
- Sticky transparent header with Real Madrid crest and navigation links
- Hero carousel slider featuring next match countdown timer and featured competition banners (La Liga / UCL)
- Latest news section with horizontally scrollable article cards (thumbnail, title, date)
- Featured videos section with embedded video cards
- Social media feed section (Instagram/X styled cards with mock posts)
- Club facts banner — trophy count, founding year, stadium capacity with animated counters
- Full branded footer with links, social icons, legal info

### 2. Matches & Results
- Toggle between "Upcoming" and "Results" tabs
- Match cards showing: opponent crest, date/time, competition badge, stadium name
- Live match indicator (pulsing red dot) for ongoing matches
- Filterable by competition (La Liga, UCL, Copa del Rey)

### 3. Standings
- La Liga table with columns: Position, Club, P, W, D, L, GD, Pts
- Real Madrid row highlighted in gold
- Clean sortable table with smooth animations
- Mobile-responsive horizontal scroll

### 4. Squad & Players
- Player grid with photo cards showing name, number, position
- Filter by position (Goalkeepers, Defenders, Midfielders, Forwards)
- Click a player to open a detailed profile modal/page with stats (goals, assists, appearances, cards), bio, nationality flag, and social links

### 5. Media & Gallery
- Photo and video gallery with masonry/grid layout
- Filter by season and competition
- Lightbox viewer for photos, embedded player for videos
- Smooth slider for featured media

### 6. Club History / Trophies
- Visual timeline of major achievements (Champions League wins, La Liga titles, etc.)
- Animated trophy counter section with icons
- Historic season highlights with descriptions

### 7. Fan Zone
- Fan polls (Man of the Match, match predictions) with voting UI
- Comments section with like/share buttons
- Real-time social ticker showing latest fan activity
- Requires user authentication to participate

### 8. Admin / CMS Dashboard
- Protected admin area (role-based access)
- News manager: create, edit, delete articles
- Match scheduler: add upcoming matches, enter results
- Player database: manage player profiles and stats
- Media uploader: upload photos/videos to storage

---

## Backend (Lovable Cloud / Supabase)

### Database Tables
- **news** — articles with title, content, image, category, published date
- **matches** — opponent, date, competition, stadium, score, status (upcoming/live/completed)
- **players** — name, number, position, nationality, bio, stats, photo URL
- **standings** — team, points, wins, draws, losses, goal difference
- **media** — photos/videos with URLs, tags, season, competition
- **trophies** — trophy name, year, competition
- **polls** — question, options, votes
- **comments** — user comments with likes
- **profiles** — user display name, avatar
- **user_roles** — admin/user roles for CMS access control

### Authentication
- Email/password signup and login for fans
- Admin role for CMS access
- RLS policies to protect data

### Storage
- Buckets for player photos, news images, media gallery uploads

---

## Responsive Design
- Mobile-first approach with breakpoints for tablet and desktop
- Hamburger menu on mobile, full nav on desktop
- Touch-friendly carousels and swipe interactions
- Optimized card layouts that stack on small screens

