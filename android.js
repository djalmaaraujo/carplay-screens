export const PLATFORM = {
  id: "android",
  name: "Android Auto",
  version: (since) => `Car API ${since}+`,
  versions: [
    { id: "all", name: "Any Car API" },
    { id: "6", name: "Car API 6" },
    { id: "7", name: "Car API 7" },
    { id: "8", name: "Car API 8" },
  ],
  limit: (cat) => cat.limit,
  blocked: "Apps in this category can't use this template on Android Auto.",
  lead: "Android Auto apps mostly can't draw their own screens either. Navigation, points of interest, IoT, weather and the labs categories fill Car App Library templates. Media and messaging apps hand data to the system, and Android Auto draws the screens. Only parked apps (video, games, browsers) draw freely. The demo apps below are made up. The first app of each category shows every screen that category can use.",
};

export const SOURCE = {
  title: "Android for Cars docs (Car App Library, template and category guides)",
  url: "https://developer.android.com/training/cars",
};

export const TEMPLATES = [
  { id: "list", name: "List", api: "ListTemplate", about: "Rows with text, an image and a toggle or action. How many rows fit depends on the car (ConstraintManager)." },
  { id: "grid", name: "Grid", api: "GridTemplate", about: "Large items with an image and a short title." },
  { id: "sectioned", name: "Sectioned item", api: "SectionedItemTemplate", about: "Sections that mix rows, grid items and chips. Added in Car App Library 1.7." },
  { id: "pane", name: "Pane", api: "PaneTemplate", about: "Detail rows, an optional image and up to two actions. Can end a five-step task." },
  { id: "message", name: "Message", api: "MessageTemplate", about: "A short message, an icon and actions. Can end a five-step task." },
  { id: "longmessage", name: "Long message", api: "LongMessageTemplate", about: "Several paragraphs of text with actions, such as terms (Car API 2+)." },
  { id: "search", name: "Search", api: "SearchTemplate", about: "Search bar with results in a list. Typing is limited while driving." },
  { id: "signin", name: "Sign-in", api: "SignInTemplate", about: "Sign in with a PIN, QR code, the phone or a form (Car API 2+). Shows its content only when parked." },
  { id: "tab", name: "Tab", api: "TabTemplate", about: "Tabs at the top that switch between list, grid, pane or message content." },
  { id: "placelist", name: "Place list (map)", api: "PlaceListMapTemplate", about: "List of places next to a map that the library draws, with numbered markers." },
  { id: "mapcontent", name: "Map + content", api: "MapWithContentTemplate", about: "App-drawn map with a list, pane or message card. Replaces MapTemplate, PlaceListNavigationTemplate and RoutePreviewNavigationTemplate, deprecated in Car API 7." },
  { id: "navigation", name: "Navigation", api: "NavigationTemplate", about: "Full-screen app-drawn map with a routing card, travel estimate and map actions." },
  { id: "mediaplayback", name: "Media playback", api: "MediaPlaybackTemplate", about: "Templated now-playing screen fed by the app's MediaSession (Car API 8+)." },
  { id: "mediabrowse", name: "Media browse", api: "MediaBrowserService", about: "System-drawn. The app exposes a tree of browsable and playable items; Android Auto draws tabs, lists and grids." },
  { id: "mediaplayer", name: "Media player", api: "MediaSession", about: "System-drawn now-playing screen with artwork, progress, controls and custom actions." },
  { id: "notification", name: "Message notification", api: "MessagingStyle", about: "System-drawn. The car shows the notification, reads it aloud and sends a voice reply through the app's reply action." },
  { id: "parked", name: "Parked app", api: "Activity (Views or Compose)", about: "The app draws its own full screen. Only while parked." },
];

const GENERAL = { list: 1, grid: 1, sectioned: "8", pane: 1, message: 1, longmessage: 1, search: 1, signin: 1, tab: "6" };
const STEPS = "max 5 templates per task";

export const CATEGORIES = [
  { id: "media", name: "Media", limit: "drawn by Android Auto", templates: { mediabrowse: 1, mediaplayer: 1 } },
  { id: "mediatemplated", name: "Media, templated (labs)", since: "8", limit: STEPS, templates: { ...GENERAL, mediaplayback: 1 } },
  { id: "messaging", name: "Messaging", limit: "drawn by Android Auto; Android Auto only", templates: { notification: 1 } },
  { id: "messagingtemplated", name: "Messaging, templated (labs)", limit: `${STEPS}; Android Auto only`, templates: { ...GENERAL } },
  { id: "calling", name: "Calling (labs)", limit: `${STEPS}; Android Auto only`, templates: { ...GENERAL } },
  { id: "navigation", name: "Navigation", limit: STEPS, templates: { ...GENERAL, navigation: 1, mapcontent: "7" } },
  { id: "poi", name: "Points of interest", limit: `${STEPS}; parking, charging, fuel`, templates: { ...GENERAL, placelist: 1, mapcontent: "7" } },
  { id: "iot", name: "Internet of Things", limit: STEPS, templates: { ...GENERAL } },
  { id: "weather", name: "Weather", limit: STEPS, templates: { ...GENERAL, mapcontent: "7" } },
  { id: "parked", name: "Video, games, browsers", limit: "parked only; video and browsers on Android Automotive only", templates: { parked: 1 } },
];

export const APPS = [
  {
    id: "tunewave", name: "Tunewave", kind: "Music streaming", category: "media", color: "#1fbf75",
    content: {
      mediabrowse: { tabs: ["For you", "Library", "Radio", "Search"], active: 0, tiles: ["Late Night Drive", "Coastline", "Morning Run", "Daily Mix 1", "Top hits", "Chill"] },
      mediaplayer: { title: "Saltwater", sub: "The Harbors · Coastline", progress: 0.38, buttons: ["♡", "⏮", "⏸", "⏭", "☰"] },
    },
  },
  {
    id: "castly", name: "Castly", kind: "Podcasts & audiobooks (templated media)", category: "mediatemplated", color: "#a463f2",
    content: {
      list: { title: "Up next", sections: [["Queue", [["Ep. 212 · The night shift", "48 min left"], ["Ep. 88 · Deep sea", "1 h 2 min"], ["Chapter 4", "Audiobook · 22 min"]]]] },
      grid: { title: "Shows", tiles: ["Slow Stories", "Daily News", "Tech Talk", "History", "Science", "Comedy"] },
      sectioned: { title: "Home", sections: [{ header: "Continue", kind: "rows", items: [["Ep. 212 · The night shift", "48 min left"]] }, { header: "Topics", kind: "chips", items: ["News", "Stories", "Tech", "Kids"] }, { header: "New shows", kind: "tiles", items: ["Deep Sea", "Night Owl", "Calm", "Roadtrip"] }] },
      pane: { title: "Slow Stories", rows: [["Episodes", "212"], ["Updated", "Every Monday"], ["Length", "About 45 min"]], buttons: ["Play latest", "Follow"] },
      message: { title: "Downloads", text: "No downloaded episodes. Stream them or download on your phone.", buttons: ["Browse shows"] },
      longmessage: { title: "Terms", text: "By using Castly in the car you agree that playback stops when the car loses signal and resumes when it returns. Downloaded episodes play offline. Ads may play between episodes on the free plan.", buttons: ["Agree", "Decline"] },
      search: { query: "deep sea", results: [["Ep. 88 · Deep sea", "Slow Stories"], ["Deep Sea Radio", "Show"]] },
      signin: { title: "Sign in to Castly", text: "Go to castly.example/car and enter this code", method: "pin", code: "K7Q-29X", buttons: ["Sign in on phone"] },
      tab: { tabs: ["Home", "Library", "Downloads"], active: 1, rows: [["Slow Stories", "3 new"], ["Daily News", "1 new"]] },
      mediaplayback: { title: "Ep. 212 · The night shift", sub: "Slow Stories", progress: 0.62, buttons: ["1×", "↺15", "⏸", "↻30", "☰"] },
    },
  },
  {
    id: "pigeon", name: "Pigeon", kind: "Messaging", category: "messaging", color: "#2f8cff",
    content: {
      notification: { from: "Ana", text: "Running 10 min late, save me a seat", buttons: ["Play", "Reply", "Mark as read"] },
    },
  },
  {
    id: "chatter", name: "Chatter", kind: "Messaging (templated)", category: "messagingtemplated", color: "#2f8cff",
    content: {
      list: { title: "Chats", sections: [["Unread", [["Ana", "Running 10 min late"], ["Family", "Dad: dinner at 8?"], ["Work team", "3 new messages"]]]] },
      grid: { title: "Favorites", tiles: ["Ana", "Mom", "Leo", "Work", "Family", "Bia"] },
      sectioned: { title: "Chats", sections: [{ header: "Pinned", kind: "tiles", items: ["Ana", "Mom", "Leo", "Work"] }, { header: "Recent", kind: "rows", items: [["Family", "Dad: dinner at 8?"], ["Gym", "Class moved to 7"]] }] },
      pane: { title: "Family", rows: [["Members", "5"], ["Unread", "2"], ["Last", "8:02 PM"]], buttons: ["Read aloud", "Reply"] },
      message: { title: "Sent", text: "Message sent to Ana.", buttons: ["Done"] },
      longmessage: { title: "Privacy", text: "Chatter reads new messages aloud only when you ask. Messages stay encrypted on your phone. The car never stores your conversations.", buttons: ["OK"] },
      search: { query: "ana", results: [["Ana Souza", "Chat"], ["Ana & Leo", "Group"]] },
      signin: { title: "Link Chatter", text: "Scan with your phone to link this car", method: "qr", buttons: ["Use phone instead"] },
      tab: { tabs: ["Chats", "Unread", "Groups"], active: 1, rows: [["Ana", "Running 10 min late"], ["Work team", "3 new messages"]] },
    },
  },
  {
    id: "ringo", name: "Ringo", kind: "Calling (templated)", category: "calling", color: "#13b26b",
    content: {
      list: { title: "Recents", sections: [["Today", [["Ana Souza", "Missed · 9:41"], ["Leo", "Outgoing · 8:10"], ["Office", "Incoming · 7:55"]]]] },
      grid: { title: "Favorites", tiles: ["Ana", "Mom", "Leo", "Office", "Bia", "Keypad"] },
      sectioned: { title: "Calls", sections: [{ header: "Favorites", kind: "tiles", items: ["Ana", "Mom", "Leo", "Office"] }, { header: "Missed", kind: "rows", items: [["Ana Souza", "9:41"]] }] },
      pane: { title: "Ana Souza", rows: [["Mobile", "Last call 9:41"], ["Work", "Weekdays"]], buttons: ["Call mobile", "Call work"] },
      message: { title: "Call ended", text: "Ana Souza · 4 min 12 s", buttons: ["Call back", "Done"] },
      longmessage: { title: "Emergency calls", text: "Ringo can't place emergency calls. Use your phone's dialer or the car's built-in emergency button for emergency numbers.", buttons: ["OK"] },
      search: { query: "leo", results: [["Leo Martins", "Mobile"], ["Leonardo (Office)", "Work"]] },
      signin: { title: "Sign in to Ringo", text: "Continue on your phone to sign in", method: "phone", buttons: ["Sign in on phone"] },
      tab: { tabs: ["Recents", "Favorites", "Contacts"], active: 0, rows: [["Ana Souza", "Missed · 9:41"], ["Leo", "Outgoing · 8:10"]] },
    },
  },
  {
    id: "wayfinder", name: "Wayfinder", kind: "Turn-by-turn navigation", category: "navigation", color: "#3d8bfd",
    content: {
      navigation: { maneuver: "300 m · Turn right", road: "Av. Atlântica", eta: "8:52 PM · 12 min · 6.4 km" },
      mapcontent: { title: "Routes to Office", rows: [["Fastest · 24 min", "Via Av. Central"], ["No tolls · 29 min", "Via Rua 7"]], button: "Start" },
      list: { title: "Destinations", sections: [["Recent", [["Home", "18 min"], ["Office", "24 min"], ["Airport", "41 min"]]]] },
      grid: { title: "Categories", tiles: ["Gas", "Food", "Coffee", "Parking", "EV", "Pharmacy"] },
      sectioned: { title: "Where to?", sections: [{ header: "Saved", kind: "chips", items: ["Home", "Work", "Gym"] }, { header: "Recent", kind: "rows", items: [["Airport", "41 min"], ["Mall", "15 min"]] }] },
      pane: { title: "Office", rows: [["Arrive", "9:16 AM"], ["Traffic", "Light"], ["Tolls", "None"]], buttons: ["Go", "Routes"] },
      message: { title: "You have arrived", text: "Office · Av. Central, 500", buttons: ["Find parking", "Done"] },
      longmessage: { title: "Safety", text: "Pay attention to the road. Wayfinder's directions may not match real conditions. Follow traffic signs and local laws.", buttons: ["OK"] },
      search: { query: "coffee", results: [["Brew & Go", "0.4 km"], ["Corner Café", "1.1 km"], ["Bean Bar", "2.0 km"]] },
      signin: { title: "Sign in to Wayfinder", text: "Sign in to see your saved places", method: "phone", buttons: ["Sign in on phone"] },
      tab: { tabs: ["Saved", "Recent", "Trips"], active: 0, rows: [["Home", "Rua das Flores, 10"], ["Work", "Av. Central, 500"]] },
    },
  },
  {
    id: "voltspot", name: "Voltspot", kind: "EV charging (point of interest)", category: "poi", color: "#00c2a8",
    content: {
      placelist: { title: "Chargers near you", places: [["Mall Garage", "150 kW · 1.2 km"], ["Highway Stop", "350 kW · 9 km"], ["City Hotel", "22 kW · 3 km"]] },
      mapcontent: { title: "Mall Garage", rows: [["4 of 6 free", "150 kW · R$ 2,10/kWh"]], button: "Navigate" },
      list: { title: "Chargers", sections: [["Nearby", [["Mall Garage · 150 kW", "4 of 6 free · 1.2 km"], ["Highway Stop · 350 kW", "2 of 8 free · 9 km"]]]] },
      grid: { title: "Filters", tiles: ["Fast", "Free now", "Favorites", "CCS", "Type 2", "Route"] },
      sectioned: { title: "Charge", sections: [{ header: "Connector", kind: "chips", items: ["CCS2", "Type 2", "Any"] }, { header: "Favorites", kind: "rows", items: [["Mall Garage", "4 of 6 free"], ["Office lot", "1 of 2 free"]] }] },
      pane: { title: "Mall Garage", rows: [["Power", "150 kW"], ["Price", "R$ 2,10/kWh"], ["Free", "4 of 6"]], buttons: ["Navigate", "Start charging"] },
      message: { title: "Charging", text: "64% · 22 min left · R$ 38,20 so far", buttons: ["Stop", "OK"] },
      longmessage: { title: "Pricing", text: "Prices are set by each station owner and may change. An idle fee applies 10 minutes after charging ends. Receipts arrive in the app.", buttons: ["OK"] },
      search: { query: "fast charger", results: [["Highway Stop", "350 kW · 9 km"], ["Mall Garage", "150 kW · 1.2 km"]] },
      signin: { title: "Sign in to Voltspot", text: "Enter the email of your Voltspot account", method: "input", buttons: ["Continue"] },
      tab: { tabs: ["Nearby", "Favorites", "History"], active: 2, rows: [["Mall Garage", "Yesterday · 32 kWh"], ["Highway Stop", "Mon · 51 kWh"]] },
    },
  },
  {
    id: "parkly", name: "Parkly", kind: "Parking (point of interest)", category: "poi", color: "#6c7cff",
    content: {
      placelist: { title: "Parking near destination", places: [["Central Garage", "R$ 12/h · 38 free"], ["Street zone B", "R$ 4/h"], ["Station lot", "R$ 20/day"]] },
      pane: { title: "Central Garage", rows: [["Open", "24 h"], ["Rate", "R$ 12/h"], ["Spots", "38 free"]], buttons: ["Navigate", "Reserve"] },
      message: { title: "Parking ends in 10 min", text: "Street zone B · ends 6:30 PM", buttons: ["Extend 1 h", "OK"] },
    },
  },
  {
    id: "homely", name: "Homely", kind: "Smart home (IoT)", category: "iot", color: "#f5a524",
    content: {
      list: { title: "Devices", sections: [["Home", [["Garage door", "Closed"], ["Front lights", "Off"], ["Thermostat", "22 °C"]]]] },
      grid: { title: "Scenes", tiles: ["Arrive home", "Leave home", "Garage", "Lights", "Gate", "Alarm"] },
      sectioned: { title: "Home", sections: [{ header: "Quick", kind: "chips", items: ["Open garage", "Lights on", "Arm alarm"] }, { header: "Devices", kind: "rows", items: [["Garage door", "Closed"], ["Front gate", "Closed"]] }] },
      pane: { title: "Garage door", rows: [["State", "Closed"], ["Last opened", "8:02 AM"]], buttons: ["Open", "Close"] },
      message: { title: "Garage door is opening", text: "It will close by itself in 5 minutes.", buttons: ["Close now", "OK"] },
      longmessage: { title: "Before you use Homely", text: "Make sure nobody is near a door or gate before you open or close it from the car. Homely can't see what's in the way.", buttons: ["I understand"] },
      search: { query: "light", results: [["Front lights", "Off"], ["Garden lights", "On"]] },
      signin: { title: "Sign in to Homely", text: "Enter the code on homely.example/car", method: "pin", code: "H4M-7LP", buttons: ["Sign in on phone"] },
      tab: { tabs: ["Devices", "Scenes", "Alerts"], active: 2, rows: [["Back door opened", "7:41 PM"], ["Motion · Garden", "7:12 PM"]] },
    },
  },
  {
    id: "skycast", name: "Skycast", kind: "Weather", category: "weather", color: "#4fb3ff",
    content: {
      mapcontent: { title: "Rain radar", rows: [["Heavy rain ahead", "In 15 min on your route"]], button: "Details" },
      list: { title: "Forecast", sections: [["Next hours", [["Now · 24 °C", "Cloudy"], ["9 PM · 22 °C", "Rain 70%"], ["10 PM · 21 °C", "Rain 40%"]]]] },
      grid: { title: "Places", tiles: ["Here", "Home", "Office", "Beach", "Airport", "Add"] },
      sectioned: { title: "Today", sections: [{ header: "Now", kind: "rows", items: [["24 °C · Cloudy", "Feels like 26 °C"]] }, { header: "Next hours", kind: "tiles", items: ["9 PM 22°", "10 PM 21°", "11 PM 21°", "12 AM 20°"] }] },
      pane: { title: "Recife", rows: [["Now", "24 °C · Cloudy"], ["High / low", "29° / 22°"], ["Rain", "70% at 9 PM"]], buttons: ["Radar", "Hourly"] },
      message: { title: "Storm warning", text: "Thunderstorms expected from 9 PM to midnight.", buttons: ["Show radar", "OK"] },
      longmessage: { title: "Storm warning", text: "Thunderstorms with strong winds are expected from 9 PM to midnight. Avoid flooded streets and low areas near the river. Drive slowly and keep your lights on.", buttons: ["OK"] },
      search: { query: "beach", results: [["Boa Viagem", "27 °C · Sunny"], ["Porto de Galinhas", "28 °C · Sunny"]] },
      signin: { title: "Sign in to Skycast", text: "Sign in to sync your saved places", method: "phone", buttons: ["Sign in on phone"] },
      tab: { tabs: ["Now", "Hourly", "Week"], active: 1, rows: [["9 PM · 22 °C", "Rain 70%"], ["10 PM · 21 °C", "Rain 40%"]] },
    },
  },
  {
    id: "pitstop", name: "Pitstop Arcade", kind: "Games (parked)", category: "parked", color: "#e5484d",
    content: { parked: { title: "Lap 2/3", kind: "game" } },
  },
  {
    id: "reelbox", name: "Reelbox", kind: "Video (parked, Android Automotive)", category: "parked", color: "#c9783a",
    content: { parked: { title: "Ocean Life · S1 E3", kind: "video" } },
  },
];
