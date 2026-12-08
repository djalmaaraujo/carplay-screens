export const SOURCE = {
  title: "CarPlay Developer Guide, October 2026",
  url: "https://developer.apple.com/download/files/CarPlay-Developer-Guide.pdf",
};

export const PLATFORM = {
  id: "ios",
  name: "iOS · CarPlay",
  version: (since) => `iOS ${since}+`,
  versions: [
    { id: "all", name: "Any iOS" },
    { id: "26.4", name: "iOS 26.4" },
    { id: "27", name: "iOS 27" },
  ],
  limit: (cat) => `max depth ${cat.depth}${cat.depthNote ? ` (${cat.depthNote})` : ""}`,
  blocked: "Apps with this entitlement can't show this template. Trying it throws an exception at runtime.",
  lead: "CarPlay apps can't draw their own screens. They pick one of Apple's templates and fill it with data, and the car draws it. Which templates an app may use depends on its CarPlay entitlement. The demo apps below are made up. The first app of each category shows every template that category allows.",
};

export const TEMPLATES = [
  { id: "list", name: "List", api: "CPListTemplate", about: "Rows with text, detail, images and sections. The workhorse of every category." },
  { id: "grid", name: "Grid", api: "CPGridTemplate", about: "Up to 8 large buttons with an image and a short title." },
  { id: "tabbar", name: "Tab bar", api: "CPTabBarTemplate", about: "Root container that switches between up to 4–5 other templates." },
  { id: "information", name: "Information", api: "CPInformationTemplate", about: "Labels and values, plus up to 3 actions at the bottom." },
  { id: "alert", name: "Alert", api: "CPAlertTemplate", about: "Modal with a short title and one or more buttons." },
  { id: "actionsheet", name: "Action sheet", api: "CPActionSheetTemplate", about: "Modal list of two or more choices about the current context." },
  { id: "voice", name: "Voice control", api: "CPVoiceControlTemplate", about: "Animated states while the app listens or speaks." },
  { id: "nowplaying", name: "Now playing", api: "CPNowPlayingTemplate", about: "Shared player screen with artwork, progress and playback controls." },
  { id: "contact", name: "Contact", api: "CPContactTemplate", about: "A person or place with a picture and actions such as call or message." },
  { id: "poi", name: "Point of interest", api: "CPPointOfInterestTemplate", about: "Up to 12 places on a map next to a picker list." },
  { id: "map", name: "Map", api: "CPMapTemplate", about: "Full-screen app-drawn map with maneuvers, trip previews and map buttons." },
  { id: "search", name: "Search", api: "CPSearchTemplate", about: "Search field with results; typing is limited while driving." },
];

export const CATEGORIES = [
  { id: "audio", name: "Audio & video", depth: 5, depthNote: "video apps: iOS 27+", templates: { actionsheet: "17", alert: 1, grid: 1, list: 1, tabbar: 1, voice: "27", nowplaying: 1, search: "27" } },
  { id: "communication", name: "Communication", depth: 5, templates: { actionsheet: 1, alert: 1, grid: 1, list: 1, tabbar: 1, voice: "27", contact: 1, information: 1, nowplaying: "17" } },
  { id: "driving", name: "Driving task", depth: 3, templates: { actionsheet: 1, alert: 1, grid: 1, list: 1, tabbar: 1, voice: "26.4", information: 1, poi: 1 } },
  { id: "conversational", name: "Voice-based conversational", depth: 3, since: "26.4", templates: { actionsheet: 1, alert: 1, grid: 1, list: 1, tabbar: 1, voice: "26.4", information: 1, poi: 1 } },
  { id: "charging", name: "EV charging, fueling, parking", depth: 5, depthNote: "Fueling: 3", templates: { actionsheet: 1, alert: 1, grid: 1, list: 1, tabbar: 1, voice: "27", information: 1, poi: 1, search: "27" } },
  { id: "food", name: "Quick food ordering", depth: 3, templates: { actionsheet: 1, alert: 1, grid: 1, list: 1, tabbar: 1, voice: "27", information: 1, poi: 1 } },
  { id: "safety", name: "Public safety", depth: 5, templates: { actionsheet: 1, alert: 1, grid: 1, list: 1, tabbar: 1, voice: "27", contact: 1, information: 1, nowplaying: 1, poi: 1, search: "27" } },
  { id: "navigation", name: "Navigation", depth: 5, templates: { actionsheet: 1, alert: 1, grid: 1, list: 1, tabbar: 1, voice: 1, contact: 1, information: 1, map: 1, search: 1 } },
];

export const APPS = [
  {
    id: "tunewave", name: "Tunewave", kind: "Music streaming", category: "audio", color: "#1fbf75",
    content: {
      list: { title: "Library", sections: [["Recently played", [["Late Night Drive", "Playlist · 42 songs"], ["Coastline", "Album · The Harbors"], ["Morning Run", "Playlist · 31 songs"]]]] },
      grid: { title: "Browse", tiles: ["Made for you", "Top hits", "Chill", "Focus", "Workout", "Podcasts", "Radio", "Liked"] },
      tabbar: { title: "Home", rows: [["Daily Mix 1", "Your favorites"], ["New releases", "Updated Friday"]], tabs: ["Home", "Browse", "Library", "Search"], active: 0 },
      alert: { title: "Downloads paused on cellular", buttons: ["Use cellular", "Not now"] },
      actionsheet: { title: "Coastline", buttons: ["Play next", "Add to queue", "Go to artist"] },
      voice: { state: "Listening…", sub: "Say a song, artist or playlist" },
      nowplaying: { title: "Saltwater", sub: "The Harbors · Coastline", progress: 0.38, buttons: ["⇄", "⏮", "⏸", "⏭", "♡"] },
      search: { query: "harbors", results: [["The Harbors", "Artist"], ["Coastline", "Album"], ["Saltwater", "Song"]] },
    },
  },
  {
    id: "castly", name: "Castly", kind: "Podcasts & audiobooks", category: "audio", color: "#a463f2",
    content: {
      list: { title: "Up next", sections: [["Queue", [["Ep. 212 · The night shift", "48 min left"], ["Ep. 88 · Deep sea", "1 h 2 min"], ["Chapter 4", "Audiobook · 22 min"]]]] },
      nowplaying: { title: "Ep. 212 · The night shift", sub: "Slow Stories", progress: 0.62, buttons: ["1×", "↺15", "⏸", "↻30", "☰"] },
      grid: { title: "Shows", tiles: ["Slow Stories", "Daily News", "Tech Talk", "History", "Science", "Comedy", "Kids", "Books"] },
    },
  },
  {
    id: "chatter", name: "Chatter", kind: "Messaging & calls", category: "communication", color: "#2f8cff",
    content: {
      list: { title: "Chats", sections: [["Unread", [["Ana", "Running 10 min late"], ["Family", "Dad: dinner at 8?"], ["Work team", "3 new messages"]]]] },
      grid: { title: "Favorites", tiles: ["Ana", "Mom", "Leo", "Work", "Family", "Gym", "Bia", "New"] },
      tabbar: { title: "Calls", rows: [["Ana", "Missed · 9:41"], ["Leo", "Outgoing · Yesterday"]], tabs: ["Chats", "Calls", "Favorites"], active: 1 },
      information: { title: "Group: Family", kv: [["Members", "5"], ["Muted", "No"], ["Last message", "8:02 PM"]], buttons: ["Read aloud", "Reply", "Call"] },
      alert: { title: "Call Ana back?", buttons: ["Call", "Later"] },
      actionsheet: { title: "Reply to Ana", buttons: ["On my way", "Can't talk now", "Dictate reply"] },
      voice: { state: "Listening…", sub: "Say your message" },
      contact: { name: "Ana Souza", sub: "Mobile", buttons: ["Call", "Message", "Video"] },
      nowplaying: { title: "Voice note from Ana", sub: "0:42", progress: 0.2, buttons: ["⏮", "⏸", "⏭"] },
    },
  },
  {
    id: "roadlog", name: "Roadlog", kind: "Mileage & tolls (driving task)", category: "driving", color: "#f5a524",
    content: {
      list: { title: "Trips", sections: [["Today", [["Home → Office", "18 km · Business"], ["Office → Client", "7 km · Business"]]]] },
      grid: { title: "Log", tiles: ["Start trip", "Business", "Personal", "Toll", "Fuel", "Odometer", "Notes", "Summary"] },
      tabbar: { title: "This week", rows: [["Business", "212 km"], ["Personal", "48 km"]], tabs: ["Trips", "Week", "Settings"], active: 1 },
      information: { title: "Current trip", kv: [["Started", "8:14 AM"], ["Distance", "12.4 km"], ["Type", "Business"]], buttons: ["End trip", "Mark personal"] },
      alert: { title: "Trip ended. Save as business?", buttons: ["Business", "Personal"] },
      actionsheet: { title: "Tag this trip", buttons: ["Client visit", "Commute", "Errand"] },
      voice: { state: "Listening…", sub: "Say a note for this trip" },
      poi: { title: "Toll plazas", places: ["Plaza Norte", "Plaza Sul", "Ponte Leste"] },
    },
  },
  {
    id: "agent", name: "Agent", kind: "AI assistant (voice-based conversational)", category: "conversational", color: "#ff6b4a",
    content: {
      list: { title: "Agent", sections: [["", [["New conversation", "Talk to Agent"]]], ["Recent", [["Tomorrow's schedule", ""], ["Electricity bill", ""], ["Weekend trip ideas", ""]]]] },
      grid: { title: "Ask about", tiles: ["Talk", "Tomorrow", "Bills", "Email", "Alerts", "News", "Tasks", "Settings"] },
      tabbar: { title: "To decide", rows: [["Electricity bill due Friday", "$84.20"], ["Gym renews tomorrow", "$49.00"]], tabs: ["Talk", "My day", "To decide", "Alerts"], active: 2 },
      information: { title: "Electricity bill", kv: [["Amount", "$84.20"], ["Due", "Friday"], ["From", "City Power"]], buttons: ["I paid", "Tomorrow", "Talk about it"] },
      alert: { title: "Archive this email?", buttons: ["Archive", "Cancel"] },
      actionsheet: { title: "Rent due today", buttons: ["I paid", "Remind me tomorrow", "Ignore"] },
      voice: { state: "Listening…", sub: "Ask anything", buttons: ["● Mic", "✕ End"] },
      poi: { title: "Next meeting", places: ["Client office", "Coffee nearby", "Parking garage"] },
    },
  },
  {
    id: "voltspot", name: "Voltspot", kind: "EV charging", category: "charging", color: "#00c2a8",
    content: {
      list: { title: "Chargers", sections: [["Nearby", [["Mall Garage · 150 kW", "4 of 6 free · 1.2 km"], ["Highway Stop · 350 kW", "2 of 8 free · 9 km"]]]] },
      grid: { title: "Filters", tiles: ["Fast", "Free now", "Favorites", "CCS", "Type 2", "Hotel", "Mall", "Route"] },
      tabbar: { title: "Session", rows: [["Charging", "64% · 22 min left"], ["Cost so far", "R$ 38,20"]], tabs: ["Map", "Session", "History"], active: 1 },
      information: { title: "Mall Garage", kv: [["Power", "150 kW"], ["Price", "R$ 2,10/kWh"], ["Free", "4 of 6"]], buttons: ["Navigate", "Start charging"] },
      alert: { title: "Stop charging at 80%?", buttons: ["Stop", "Keep going"] },
      actionsheet: { title: "Connector", buttons: ["CCS2 · 150 kW", "Type 2 · 22 kW"] },
      voice: { state: "Listening…", sub: "Find a charger" },
      poi: { title: "Chargers near you", places: ["Mall Garage", "Highway Stop", "City Hotel"] },
      search: { query: "fast charger", results: [["Highway Stop", "350 kW · 9 km"], ["Mall Garage", "150 kW · 1.2 km"]] },
    },
  },
  {
    id: "parkly", name: "Parkly", kind: "Parking", category: "charging", color: "#6c7cff",
    content: {
      poi: { title: "Parking near destination", places: ["Central Garage", "Street zone B", "Station lot"] },
      information: { title: "Central Garage", kv: [["Open", "24 h"], ["Rate", "R$ 12/h"], ["Spots", "38 free"]], buttons: ["Navigate", "Reserve"] },
      list: { title: "Sessions", sections: [["Active", [["Street zone B", "Ends 6:30 PM"]]]] },
    },
  },
  {
    id: "brewgo", name: "Brew & Go", kind: "Quick food ordering", category: "food", color: "#c9783a",
    content: {
      list: { title: "Order again", sections: [["Favorites", [["Iced latte · large", "R$ 18,90"], ["Cheese bread x3", "R$ 12,00"]]]] },
      grid: { title: "Menu", tiles: ["Coffee", "Cold", "Tea", "Bakery", "Breakfast", "Snacks", "Combos", "Rewards"] },
      tabbar: { title: "Stores", rows: [["Av. Central", "4 min · open"], ["Station", "11 min · open"]], tabs: ["Order", "Stores", "Rewards"], active: 1 },
      information: { title: "Your order", kv: [["Items", "Iced latte, cheese bread"], ["Total", "R$ 30,90"], ["Pickup", "Av. Central · 6 min"]], buttons: ["Place order", "Change store"] },
      alert: { title: "Order ready at the counter", buttons: ["OK"] },
      actionsheet: { title: "Pickup", buttons: ["Drive-thru", "Counter", "Curbside"] },
      voice: { state: "Listening…", sub: "What would you like?" },
      poi: { title: "Stores nearby", places: ["Av. Central", "Station", "Riverside"] },
    },
  },
  {
    id: "safelane", name: "Safelane", kind: "Public safety alerts", category: "safety", color: "#e5484d",
    content: {
      list: { title: "Alerts", sections: [["Near you", [["Road closed · Av. Norte", "Until 10 PM"], ["Flooding risk", "Low areas · next 2 h"]]]] },
      grid: { title: "Report", tiles: ["Accident", "Hazard", "Flood", "Fire", "Police", "Medical", "Closure", "Other"] },
      tabbar: { title: "Contacts", rows: [["Emergency", "190 / 192 / 193"], ["Roadside help", "0800"]], tabs: ["Alerts", "Report", "Contacts"], active: 2 },
      information: { title: "Road closed", kv: [["Where", "Av. Norte"], ["Until", "10:00 PM"], ["Detour", "Rua 7"]], buttons: ["Detour", "Dismiss"] },
      alert: { title: "Severe weather warning", buttons: ["Listen", "Dismiss"] },
      actionsheet: { title: "Report hazard", buttons: ["Object on road", "Pothole", "Stopped vehicle"] },
      voice: { state: "Listening…", sub: "Describe what you see" },
      contact: { name: "Roadside help", sub: "24 h", buttons: ["Call", "Share location"] },
      nowplaying: { title: "Civil defense bulletin", sub: "Live", progress: 0.5, buttons: ["⏮", "⏸", "⏭"] },
      poi: { title: "Shelters", places: ["School A", "Sports hall", "Church B"] },
      search: { query: "hospital", results: [["City Hospital", "ER · 3 km"], ["Clinic 24h", "5 km"]] },
    },
  },
  {
    id: "wayfinder", name: "Wayfinder", kind: "Turn-by-turn navigation", category: "navigation", color: "#3d8bfd",
    content: {
      map: { maneuver: "In 300 m, turn right", road: "onto Av. Atlântica", eta: "12 min · 6.4 km · 8:52 PM" },
      list: { title: "Destinations", sections: [["Recent", [["Home", "18 min"], ["Office", "24 min"], ["Airport", "41 min"]]]] },
      grid: { title: "Categories", tiles: ["Gas", "Food", "Coffee", "Parking", "Hotels", "EV", "Pharmacy", "More"] },
      tabbar: { title: "Saved", rows: [["Home", "Rua das Flores, 10"], ["Work", "Av. Central, 500"]], tabs: ["Map", "Saved", "Recents"], active: 1 },
      information: { title: "Route overview", kv: [["Via", "Av. Atlântica"], ["Tolls", "None"], ["Traffic", "Light"]], buttons: ["Go", "Other routes"] },
      alert: { title: "Faster route found · saves 6 min", buttons: ["Take it", "Keep"] },
      actionsheet: { title: "Add a stop", buttons: ["Gas", "Coffee", "Restroom"] },
      voice: { state: "Listening…", sub: "Where to?" },
      contact: { name: "Ana Souza", sub: "Share ETA", buttons: ["Share ETA", "Call"] },
      search: { query: "coffee", results: [["Brew & Go", "0.4 km"], ["Corner Café", "1.1 km"], ["Bean Bar", "2.0 km"]] },
    },
  },
];
