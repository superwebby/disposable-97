export type Car = {
  id: string;
  name: string;
  year: string;
  price: string;
  line: string;
  temper: string;
  fragility: number;
  image: string;
};

export type Beat = {
  id: string;
  short: string;
  place: string;
  title: string;
  body: string;
  tape: string;
  gain: number;
  hard: string;
  gentle: string;
};

export const cars: Car[] = [
  {
    id: "cavalier",
    name: "Chevy Cavalier",
    year: "1992",
    price: "$400",
    line: "Gold, once. The heater is a theory with a fan behind it.",
    temper: "Asks for a hill and then thinks about dying.",
    fragility: 0.62,
    image: "/art/cavalier.jpg",
  },
  {
    id: "vanagon",
    name: "Volkswagen Vanagon",
    year: "1984",
    price: "$900",
    line: "Rust at the arches, a ski rack, and wet wool from an earlier owner.",
    temper: "Slow. Already survived worse people than you.",
    fragility: 0.34,
    image: "/art/vanagon.jpg",
  },
  {
    id: "tercel",
    name: "Toyota Tercel wagon",
    year: "1987",
    price: "$650",
    line: "The honest ski beater. Oxidized blue, four-wheel drive, rockers with opinions.",
    temper: "Stubborn in a cheap, useful way.",
    fragility: 0.28,
    image: "/art/tercel.jpg",
  },
  {
    id: "metro",
    name: "Geo Metro",
    year: "1993",
    price: "$275",
    line: "Three cylinders and a prayer. The snowbank is taller. The mileage is a brag.",
    temper: "A rumor of a car. Glorious until it isn't.",
    fragility: 0.74,
    image: "/art/metro.jpg",
  },
  {
    id: "aerostar",
    name: "Ford Aerostar",
    year: "1991",
    price: "$500",
    line: "Maroon, boxy, seats a whole friendship. The sliding door has a personality.",
    temper: "Will see Wyoming. Might negotiate the tunnel.",
    fragility: 0.48,
    image: "/art/aerostar.jpg",
  },
];

export const gear = [
  {
    id: "suit",
    name: "Warning-flare one-piece",
    line: "Magenta enough to be seen from the ridge and from the hot tub.",
  },
  {
    id: "straight",
    name: "195s, pre-hourglass",
    line: "Straight skis. They go where you point them. Eventually.",
  },
  {
    id: "shaped",
    name: "A shaped pair, already argued about",
    line: "1997's whole fight, used. Someone loved them and resented them.",
  },
  {
    id: "wool",
    name: "Wool with a fireplace in it",
    line: "Smells like a lodge that has opinions. Will outlast the car.",
  },
  {
    id: "walkman",
    name: "Yellow Sports Walkman",
    line: "Foam headphones. A treaty with wind. The tape is not your problem yet.",
  },
  {
    id: "goggles",
    name: "Goggles, one lens a private sunset",
    line: "Scratched into a color the mountain doesn't officially offer.",
  },
  {
    id: "boots",
    name: "Leather boots, one size off",
    line: "A plastic bag is already installed. That is the technology.",
  },
  {
    id: "pager",
    name: "A pager that knows one word",
    line: "It says SKI. It has said it since you arrived. It will not elaborate.",
  },
];

export const beats: Beat[] = [
  {
    id: "salina",
    short: "Salina",
    place: "Salina, Kansas",
    title: "The register still has a bell",
    body: "A newspaper by the pie case says January 1997, which you already suspected from the jackets. Coffee costs about the same as a decision. Outside, the car is trying to be transportation.",
    tape: "Farm report, then a chorus you didn't order",
    gain: 190,
    gentle: "Heater on low. Let Kansas be long.",
    hard: "Westbound, like the car owes you the mountains.",
  },
  {
    id: "hays",
    short: "Phillips 66",
    place: "a Phillips 66 west of Hays",
    title: "Fuel, and a look you regret",
    body: "The attendant sells you gas and a glance. Something belts. Something else is a rattle that only exists at sixty. You buy coffee from a pot with tenure and a cassette from a bin labeled MIXED, which is honest.",
    tape: "A cassette labeled MIXED",
    gain: 220,
    gentle: "Stay under the rattle. Arrive later. Arrive.",
    hard: "Ignore it. Rattles are just jazz.",
  },
  {
    id: "night",
    short: "The night",
    place: "a stretch Nebraska won't name",
    title: "One cassette, already chewed",
    body: "The ribbon starts to pleat. You fix it with a pencil, because this year still believes in pencils. Trucks go by like weather. Your headlights are a private opinion about the road.",
    tape: "Unplugged, the ribbon starting to fold",
    gain: 210,
    gentle: "Follow a truck. Borrow its courage.",
    hard: "The night is empty. Empty is fast.",
  },
  {
    id: "laramie",
    short: "Laramie",
    place: "Laramie, if the wind allows a name",
    title: "A new noise, with a personality",
    body: "Wyoming puts a hand on the car and leaves it there. The noise is new. You don't say its name out loud in case it answers. Snow starts as a suggestion on the shoulder, then as a fact.",
    tape: "Static, and a station that might be Denver",
    gain: 200,
    gentle: "Both hands. The wind can have the rest.",
    hard: "Down like you rented the weather.",
  },
  {
    id: "line",
    short: "The line",
    place: "the Colorado line",
    title: "The rumor was a mountain",
    body: "They show up all at once. A wall with weather on it. You have been driving toward a picture and the picture has texture. Whatever you're driving looks suddenly ashamed, which you respect.",
    tape: "Nothing. You let the tires talk.",
    gain: 160,
    gentle: "Right lane, with the nervous trucks.",
    hard: "Aim at the wall. The tunnel is a door.",
  },
  {
    id: "tunnel",
    short: "The tunnel",
    place: "the Eisenhower Tunnel",
    title: "Into the mountain on purpose",
    body: "Concrete, lights, a throat. On the far side the light is a different hour of the same day. Arapahoe Basin is up there being unfancy. The car has done the only job it was going to be good for.",
    tape: "The tunnel eats the radio. Fair.",
    gain: 70,
    gentle: "Coast the last miles like you like it. You don't.",
    hard: "Out of the dark and up, while it still runs.",
  },
];

export const resorts = [
  {
    id: "abasin",
    name: "Arapahoe Basin",
    short: "A-Basin",
    region: "Colorado",
    arrive: "The Beach, which is a joke about snow.",
    detail:
      "Above the tunnel the lot is already full of cars that look related to yours. Nobody came for a lobby fireplace. The snow is thin and mean and exactly what January promised. A throwaway car fits in.",
    base: "A parking lot with a higher opinion of itself than the valley. Correct.",
    van: "Dashboard dark. Patrol starts before the plow finishes being polite.",
    view: "The divide, a lift shack, and somebody's straight skis crossing the trees.",
  },
  {
    id: "telluride",
    name: "Telluride",
    short: "Telluride",
    region: "Colorado",
    arrive: "A box canyon that photographs itself.",
    detail:
      "The free gondola is a year old and already acts like it has always been here. The town is the postcard. You park where the postcard ends, with the other cars that leaked a little oil on the way in.",
    base: "Pretty enough to make a disposable car feel like the punchline.",
    van: "The canyon goes dark all at once. Cook before the stove complains.",
    view: "A waterfall frozen into a white thread, and the town a handful of lights you already left.",
  },
  {
    id: "jackson",
    name: "Jackson Hole",
    short: "Jackson",
    region: "Wyoming",
    arrive: "The tram is a dare somebody wrote down.",
    detail:
      "Corbet's is a rumor you are not required to believe. The Tetons do not do subtle. You stand in the tram line with a bad coffee and with skis newer than your entire plan.",
    base: "Big, cold, and uninterested in your odometer.",
    van: "The lot faces a dark that might have antlers. Do not investigate the dark.",
    view: "A couloir you will describe later with more courage than you used.",
  },
  {
    id: "alta",
    name: "Alta",
    short: "Alta",
    region: "Utah",
    arrive: "Skiers only. Snowbird can keep the argument.",
    detail:
      "In 1997 Alta still means skis, not a meeting about it. The snow is the famous kind. You do not explain the rule. You ride up and let the Wasatch talk, which it does, in feet.",
    base: "A canyon that saves its best sentence for two skis.",
    van: "Little Cottonwood at night is a hallway with weather in it.",
    view: "High lines over there, being themselves. You are on a chair, being sensible. For now.",
  },
  {
    id: "taos",
    name: "Taos Ski Valley",
    short: "Taos",
    region: "New Mexico",
    arrive: "The ridge is a hike. The chile is not a rumor.",
    detail:
      "You climb because the mountain asks nicely and then doesn't. At the bottom, green chile does what a hot tub does, with more dignity. The car cools in a lot that smells like piñon and somebody's radiator.",
    base: "Steep, old-school, and fed.",
    van: "The valley ticks as it freezes. Your window grows a fern.",
    view: "Desert light on snow, which should not work, and does.",
  },
  {
    id: "bigsky",
    name: "Big Sky",
    short: "Big Sky",
    region: "Montana",
    arrive: "Lone Peak, and almost no one under it.",
    detail:
      "This Big Sky still has room in the lot. The tram goes to a summit that feels unsupervised. You ski until your legs file a complaint, then once more, because the mountain is empty enough to be personal.",
    base: "Room to be cold in. The good kind.",
    van: "The last lot on the circuit. After this, the honest road is a runway.",
    view: "Montana, doing that thing where the sky is the larger half.",
  },
];

export const dishes = [
  { id: "rib", name: "Prime rib", note: "A slice with a small lake of jus." },
  { id: "mash", name: "Mashed potatoes", note: "The good scoop. The one with a crater." },
  { id: "beans", name: "Green beans", note: "They have been through something. They remain." },
  { id: "rolls", name: "Dinner rolls", note: "Three. The basket was a suggestion." },
  { id: "pudding", name: "Chocolate pudding", note: "In a cup, with a peak of cream." },
  { id: "cocoa", name: "Hot chocolate", note: "Not a plate food. On the plate anyway." },
  { id: "corn", name: "Corn muffins", note: "Sweet, and structurally unsound. Correct." },
  { id: "lemon", name: "The decorative lemon", note: "It was garnish. It is yours now." },
];

export const seats = [
  {
    id: "patrol",
    name: "Patrol, still in the red jacket",
    line: "He has been awake since the groomer came down. He tells you which rope is real and which rope is a suggestion. You will forget by morning. The jets do not care.",
  },
  {
    id: "aussies",
    name: "Two Australians, one beer",
    line: "They flew farther than you drove and they are delighted by the price of everything. One asks what the car is worth. You tell the truth. They look at the steam like it saved them money personally.",
  },
  {
    id: "shaped",
    name: "A couple and their new shaped skis",
    line: "They cannot stop talking about the hourglass. The skis really did change this year, and also this is a hot tub. You sink until the talk turns into weather. The weather is excellent.",
  },
];

export const lifts = [
  {
    id: "quad",
    name: "High-speed quad",
    tease: "Detachable. The decade's favorite trick.",
    lines: [
      "The bar comes down like a decision. Four across. The person on the end is a stranger you will not see again, which is the correct number of times.",
      "A tower thumps. Pines go by faster than a fixed grip ever allowed. Your skis knock once and apologize to nobody.",
      "The ramp arrives bossy. You stand, you slide, you are up. The car, somewhere under all this, is not invited.",
    ],
  },
  {
    id: "double",
    name: "Fixed-grip double",
    tease: "It sways. That is the feature.",
    lines: [
      "This chair has been here longer than your car's best year. It does not hurry for anyone's vacation.",
      "Wind puts a slow swing in it. The bar is cold through your gloves. You can hear a creek the fast lift was too proud to mention.",
      "Unload is a small hill and an act of faith. You make it. The chair goes back empty, still unimpressed.",
    ],
  },
  {
    id: "tbar",
    name: "The T-bar",
    tease: "Humility, sold as uphill transport.",
    lines: [
      "You set the bar behind you and the mountain immediately tests your childhood.",
      "Do not sit. Everyone who sits becomes a story told at the buffet. You lean. You let it pull. You pass a glove someone else learned on.",
      "At the top your legs have filed paperwork. The T-bar clatters away without you. Correct relationship.",
    ],
  },
  {
    id: "gondola",
    name: "The gondola",
    tease: "Fogged glass and someone's ham sandwich.",
    lines: [
      "The door shuts. Wet nylon, lunch, a cabin that holds eight and a smell. The sandwich is the quietest passenger.",
      "Wipe the glass and the pines smear into the right green, then a cliff, then white. Your breath puts the fog back.",
      "You step into wind the cabin had been editing out. The sandwich stays behind. You don't ask whose.",
    ],
  },
];

export const heliSteps = [
  {
    kicker: "The clipboard",
    title: "Sign where the pen skips",
    body: "The ship is a little red AStar with skis of its own. A guide hands you a waiver and a pen that only works if you're sorry. You sign. Your car is not on the manifest, which feels right.",
  },
  {
    kicker: "Rotors",
    title: "The lot gets small",
    body: "Noise, then lightness. Whatever survived the drive — Metro, Vanagon, a cavalier idea of a sedan — turns into a speck with bad paint. The peaks stop being a postcard and become the floor.",
  },
  {
    kicker: "The drop",
    title: "Two minutes means two",
    body: "You are out. Skis on. The snow is a color with no coupon. Somebody points at a line that is not on a trail map, because trail maps are for chairs. The ship leaves. Your tracks are the only sentence up here.",
  },
  {
    kicker: "After",
    title: "Weather, then your edges",
    body: "For a minute there is no engine at all. Wind rearranges the ridge. Then the sound of you, skiing, until the trees start again and the world remembers it owns lodges, buffets, and a car that may or may not start.",
  },
];

export const machines = [
  {
    id: "snocat",
    name: "Tucker Sno-Cat",
    tease: "Four pontoons. A truck that learned to swim.",
    image: "/art/snocat.jpg",
    body: "You ride the jump seat of the one with four separate tracks, faded orange, in no hurry the slope can vote on. It climbs like the mountain is a suggestion. Diesel, heat, a view through glass that has seen worse storms than you. Cat skiing, before the brochure word got expensive.",
  },
  {
    id: "spryte",
    name: "Thiokol Spryte",
    tease: "Patrol's white box. Diesel and wet gloves.",
    image: "/art/spryte.jpg",
    body: "They let you ride as far as a downed tower because you carried the thermos and did not ask a dumb question. You do ask one. The operator answers by pointing at a track, which is an answer. The Spryte is not famous. The mountain does not run without it.",
  },
  {
    id: "groomer",
    name: "Night groomer",
    tease: "You are not supposed to be in the cab.",
    image: "/art/groomer.jpg",
    body: "The operator knows the rule and also knows corduroy is the real product of a ski area. Headlights. A tiller. The hill ironed for people who will never thank it. You watch the night get combed into lines. In the morning someone will call it fresh, and they will be almost right.",
  },
  {
    id: "snowcoach",
    name: "Yellow snowcoach",
    tease: "An oversnow bus. Tracks instead of pride.",
    image: "/art/snowcoach.jpg",
    body: "The kind of machine that still walks closed country when the roads give up — a yellow box on tracks, round-nosed, heated, uninterested in being cool. Pines go by like a slowed film. Less famous than a chairlift. Better at being a room.",
  },
  {
    id: "skibob",
    name: "Skibob",
    tease: "Sit down. Carve anyway. Let them stare.",
    image: "/art/skibob.jpg",
    body: "A frame and two short skis. You sit, which offends a man on regular skis until you hold a turn he doesn't. 1997 has not decided this is cool. 1997 is busy arguing about shaped skis and missing the point, which is that the snow does not care what you call the thing.",
  },
  {
    id: "skidoo",
    name: "The ditch Ski-Doo",
    tease: "Not obscure. The trail is.",
    image: "/art/skidoo.jpg",
    body: "Everyone knows a snowmobile. Almost nobody is supposed to know this packed line in the ditch, the one patrol uses and the one the buffet line does not. The engine is a hornet. Your ears file a complaint. You come back with your eyebrows in a different zip code.",
  },
];

export const flights = [
  {
    id: "chamonix",
    name: "Chamonix",
    via: "Over the Atlantic in a cabin that still has ashtrays",
    body: "The Aiguille du Midi cable car has been terrifying people since before your car was a bad idea. The Vallée Blanche is a glacier with a dress code of don't fall. You are still in the one-piece, if you packed it. France, to its credit, does not send you home.",
  },
  {
    id: "stanton",
    name: "St. Anton",
    via: "The Arlberg, after a connection that ate a Tuesday",
    body: "The town skis through its own streets. You step off a curb and you are on a run, which is the opposite of Kansas and also the point. Someone hands you a small beer at an hour Kansas would have called breakfast.",
  },
  {
    id: "zermatt",
    name: "Zermatt",
    via: "Train from the valley. The town looked at cars and declined.",
    body: "No cars. You finally meet a place that considered the Cavalier situation and said absolutely not. The Matterhorn shows off. You take the train like a person who learned something, then ski until the lesson wears off.",
  },
  {
    id: "niseko",
    name: "Niseko",
    via: "Hokkaido. Two oceans and a very long hum.",
    body: "The snow is a rumor that turns out to be architecture. Trees hold it up like they were hired. January here is still quiet enough that your useless pager feels like company. You eat noodles. You go back out.",
  },
  {
    id: "whistler",
    name: "Whistler",
    via: "North. Barely abroad. Absolutely counts.",
    body: "Peak to Creek is one long white sentence. You do not have to explain the disposable car to customs, because you left it. The village is newer than your jacket. The snow does not care about the village.",
  },
  {
    id: "hemsedal",
    name: "Hemsedal",
    via: "Norway, where January is not a visitor.",
    body: "The light gives up early. The skiing does not. You ride in the blue that comes before real dark, next to people who seem to have been born in a wool layer. You borrow the feeling. The wind files the day smooth.",
  },
];

export type ContactKind = "staff" | "member";

export type Contact = {
  id: string;
  kind: ContactKind;
  name: string;
  bearing: number;
  range: number;
};

export type NightBeat = {
  kicker: string;
  title: string;
  body: string;
};

export const disguises = [
  {
    id: "flare",
    name: "The warning-flare one-piece",
    line: "Magenta from the ridge. You are not sneaking. You are a parade with a zipper.",
  },
  {
    id: "member",
    name: "A member's navy shell",
    line: "A little tight. Tuesday's ticket still on the zipper. You look like you pay for this.",
  },
  {
    id: "staff",
    name: "Thrift red, almost patrol",
    line: "Not the real jacket. Close enough in sodium light if you carry the thermos like a credential.",
  },
  {
    id: "groomer",
    name: "Orange vest, lamp down",
    line: "You look like the person who irons the hill. Nobody asks the vest a question.",
  },
  {
    id: "tourist",
    name: "Lost rental, map inverted",
    line: "Boots one size off, which you already own. You will ask where the bunny hill went. At night.",
  },
];

export const nightRuns = [
  {
    id: "corduroy",
    name: "Floodlit corduroy",
    tease: "The night ticket, or the idea of one. The hill has been ironed and then lit.",
  },
  {
    id: "glade",
    name: "The sodium glade",
    tease: "Orange light in the pines. The fall line ends, eventually, at a maze.",
  },
  {
    id: "last",
    name: "One past last chair",
    tease: "The quad is still turning. The maze is already a rumor.",
  },
];

export const hikes = [
  {
    id: "road",
    name: "The summer road",
    tease: "A trench up the side the brochure never photographs.",
  },
  {
    id: "ridge",
    name: "The ridge bootpack",
    tease: "Skis on the shoulder. The lights stay down in the valley.",
  },
  {
    id: "ditch",
    name: "The patrol ditch",
    tease: "The packed line the Ski-Doo knows. Tonight you take it on foot.",
  },
];

const contactPool: Array<{ id: string; kind: ContactKind; name: string }> = [
  { id: "closer", kind: "staff", name: "A liftie closing the maze" },
  { id: "patrol", kind: "staff", name: "Patrol on a snowmobile, unhurried" },
  { id: "groom", kind: "staff", name: "The groomer, still combing" },
  { id: "rope", kind: "staff", name: "Someone walking the rope line" },
  { id: "window", kind: "staff", name: "The night window, half shut" },
  { id: "laps", kind: "member", name: "Two members, still lapping" },
  { id: "local", kind: "member", name: "A local with a real pass" },
  { id: "bar", kind: "member", name: "A member and a granola bar" },
  { id: "shaped", kind: "member", name: "The shaped-ski couple, again" },
  { id: "wool", kind: "member", name: "A wool hat that belongs to the hill" },
];

function hash(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function nightContacts(seed: string): Contact[] {
  const h = hash(seed);
  const used = new Set<number>();
  const picked: Contact[] = [];
  for (let i = 0; i < 4; i++) {
    let idx = (h + i * 3) % contactPool.length;
    while (used.has(idx)) idx = (idx + 1) % contactPool.length;
    used.add(idx);
    const bearing = (h >>> (i * 3)) % 360;
    const range = Math.min(0.86, 0.28 + ((h >>> (i + 5)) % 55) / 100);
    picked.push({ ...contactPool[idx], bearing, range });
  }
  return picked;
}

function slip(
  disguise: string | null,
  contact: Contact,
  radar: boolean,
  place: "lights" | "hike",
) {
  const who = contact.name;
  const staff = contact.kind === "staff";
  if (radar) {
    if (staff && place === "hike") {
      return `The detector ticks twice, which is its word for staff. ${who} is still a blip, not a conversation. You sit in the snow and let them go by the way weather goes by. Then the scope is empty and the slope is not.`;
    }
    if (staff) {
      return `A chirp, rude and useful. ${who} shows up on the scope before they show up in the lamps. You hold in the dark between towers until the blip slides off. Whatever you are wearing survives another minute.`;
    }
    if (place === "hike") {
      return `Soft tick. ${who} — a member, also up here without an audience. You let them take the first line. Members and staff are both just dots until you decide they aren't.`;
    }
    return `The detector mutters. ${who} is lapping the light, which is their right. You take the lane beside them and nobody has to become a story.`;
  }
  if (staff && (disguise === "staff" || disguise === "groomer")) {
    return place === "hike"
      ? `${who} finds the vest in a headlamp. Tired recognizes tired. They point at nothing and keep going, which is a kind of permission you will not put in the notes.`
      : `${who} clocks the costume and decides you are on shift. You are not. The lamps are bad. You both prefer it that way.`;
  }
  if (staff && disguise === "member") {
    return place === "hike"
      ? `${who} stops you on the bootpack. The jacket says member. The hour says otherwise. They walk you back toward the floodlights like a book returned to the right shelf. You still got the view.`
      : `${who} glances at a ticket from the wrong part of the day. The line behind you is cold, which is a kind of crowd. They wave you onto the lit run and keep their hands in their pockets.`;
  }
  if (staff && disguise === "tourist") {
    return `${who} finds you. You ask, with commitment, where the bunny hill went. They produce a sigh you could ski on and point you downhill. You take the direction. You do not take the hint.`;
  }
  if (staff) {
    return place === "hike"
      ? `${who} sees the one-piece from an unfair distance. You are not sneaking. You are a flare that learned to walk. They send you toward the lamps. The snow is flattered that you tried.`
      : `${who} sees you immediately, because magenta is a policy. They smile the way staff smile at a parade and point at the floodlit fall line. You were already going there. Now it is official.`;
  }
  if (disguise === "member") {
    return `${who} nods the nod of people who pay for the same hill. You nod back. The paperwork is imaginary and, tonight, sufficient.`;
  }
  if (disguise === "staff" || disguise === "groomer") {
    return `${who} gives you the trail without being asked. A red shape still means something after dark, even when the red is from a thrift bin.`;
  }
  return `${who} looks, catalogs you as not their problem, and goes back to their own gravity. Members are busy. You are weather.`;
}

function hikeOpen(id: string | null) {
  if (id === "ridge") {
    return "You leave the lot at the end that faces the ridge, not the lodge. The bootpack is other people's footprints and then, higher, only weather. The floodlights shrink until they are a jewelry problem.";
  }
  if (id === "ditch") {
    return "The ditch is packed by machines and by the people who drive them. You know it from the Ski-Doo, if you took it, and from rumor if you didn't. On foot it is slower, ruder, and just as unofficial.";
  }
  return "The summer road is a trench kicked into the side of the mountain. No map names it after October. You hike because the chair has opinions about tickets and your legs, for the moment, do not.";
}

export function nightScript(opts: {
  path: "lights" | "hike";
  runId: string | null;
  disguise: string | null;
  radar: boolean;
  resort: string;
  contacts: Contact[];
}): NightBeat[] {
  const run = nightRuns.find((item) => item.id === opts.runId);
  const hike = hikes.find((item) => item.id === opts.runId);
  const ear = opts.radar
    ? "The detector is awake. Members and staff are dots before they are people."
    : "The detector stays in a pocket. You will meet whoever the mountain sends.";
  const [first, second, third] = opts.contacts;
  if (opts.path === "hike") {
    return [
      {
        kicker: hike?.name ?? "On foot",
        title: "Skis on the shoulder.",
        body: `${hikeOpen(opts.runId)} ${opts.resort} is a handful of lamps below you. ${ear}`,
      },
      {
        kicker: opts.radar ? "On the scope" : "In the dark",
        title: first?.kind === "staff" ? "Staff, before the slope." : "Someone else had the same idea.",
        body: first
          ? slip(opts.disguise, first, opts.radar, "hike")
          : "The bootpack is empty, which is either luck or a warning.",
      },
      {
        kicker: "Higher",
        title: "The rope was a suggestion.",
        body: second
          ? slip(opts.disguise, second, opts.radar, "hike")
          : "You keep hiking. The snow makes the only sound that agrees with you.",
      },
      {
        kicker: "Eight turns",
        title: "Then you give the lights their hill back.",
        body: `The slope is only a slope: unlit, uncombed, and briefly yours. Eight turns, no witnesses you can name. ${
          opts.radar && third
            ? `${third.name} stays a rumor at the edge of the scope, ${third.kind === "staff" ? "staff" : "a member"}, and you do not introduce yourself.`
            : "Without the detector you never learn who else was out there, which is its own souvenir."
        } You point the skis back at the lamps. A night this cheap should still end near chili.`,
      },
    ];
  }
  return [
    {
      kicker: run?.name ?? "The lights",
      title: "The lamps agree to see you.",
      body: `${opts.resort} keeps a few runs honest after the rope. Floodlights, the color of a parking lot trying to be alpine. ${ear} You point the skis at ${run ? run.name.toLowerCase() : "the lit hill"}.`,
    },
    {
      kicker: opts.radar ? "Chirp" : "The lamps",
      title: first?.kind === "staff" ? "Staff under the lights." : "Members, still paying for this.",
      body: first
        ? slip(opts.disguise, first, opts.radar, "lights")
        : "The corduroy is empty. You distrust it and ski it anyway.",
    },
    {
      kicker: "Mid-hill",
      title: "Another one.",
      body: second
        ? slip(opts.disguise, second, opts.radar, "lights")
        : "A tower thumps. Your edges hold. The night does not keep score.",
    },
    {
      kicker: "Last pitch",
      title: "Gravity has been paid.",
      body: `You finish under the lamps. The night, bought or borrowed or implied, has been honored. ${
        opts.radar && third
          ? `The detector gives you ${third.name} — ${third.kind === "staff" ? "staff" : "a member"} — as a last dot, already leaving, which is the polite kind.`
          : "The detector, being off, has no opinion. You like it that way for the length of a cocoa."
      }`,
    },
  ];
}

export function disguiseById(id: string | null) {
  return disguises.find((item) => item.id === id) ?? null;
}

export function publicUrl(path: string) {
  if (!path.startsWith("/")) return path;
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${path.slice(1)}`;
}

export function carById(id: string | null) {
  return cars.find((car) => car.id === id) ?? null;
}

export function gearById(id: string) {
  return gear.find((item) => item.id === id);
}

export function plateLine(count: number) {
  if (count === 0) return "The tray is a moral vacuum. Fix that.";
  if (count < 3) return "That is a snack. This is a lodge.";
  if (count < 6) return "Now you are speaking 1997.";
  return "They will remember the plate. Not fondly. Correctly.";
}
