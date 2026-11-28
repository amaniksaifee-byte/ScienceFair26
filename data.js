// ============================================================
//  EXPERIMENT DATA — edit this file to update the whole site.
// ============================================================
//
//  Oat scale: every 0.1 g of oatmeal = 1,000 people.
//  So grams of oats = population / 10,000.
//
//  Populations are approximate 2020 U.S. Census figures for
//  cities in Los Angeles County. Double-check before the fair.
//
//  Each experiment size uses the most-populated cities:
//    small  = top 10 cities
//    medium = top 20 cities
//    large  = top 30 cities
// ============================================================

window.SCIENCE_FAIR = {
  peoplePerTenthGram: 1000,

  cities: [
    // name,              population, lat,      lng,       first size it appears in
    { name: "Los Angeles",    pop: 3898747, lat: 34.0522, lng: -118.2437, size: "small" },
    { name: "Long Beach",     pop: 466742,  lat: 33.7701, lng: -118.1937, size: "small" },
    { name: "Santa Clarita",  pop: 228673,  lat: 34.3917, lng: -118.5426, size: "small" },
    { name: "Glendale",       pop: 196543,  lat: 34.1425, lng: -118.2551, size: "small" },
    { name: "Lancaster",      pop: 173516,  lat: 34.6868, lng: -118.1542, size: "small" },
    { name: "Palmdale",       pop: 169450,  lat: 34.5794, lng: -118.1165, size: "small" },
    { name: "Pomona",         pop: 151713,  lat: 34.0551, lng: -117.7500, size: "small" },
    { name: "Torrance",       pop: 147067,  lat: 33.8358, lng: -118.3406, size: "small" },
    { name: "Pasadena",       pop: 138699,  lat: 34.1478, lng: -118.1445, size: "small" },
    { name: "Downey",         pop: 114355,  lat: 33.9401, lng: -118.1332, size: "small" },

    { name: "West Covina",    pop: 109501,  lat: 34.0686, lng: -117.9390, size: "medium" },
    { name: "El Monte",       pop: 109450,  lat: 34.0686, lng: -118.0276, size: "medium" },
    { name: "Inglewood",      pop: 107762,  lat: 33.9617, lng: -118.3531, size: "medium" },
    { name: "Burbank",        pop: 107337,  lat: 34.1808, lng: -118.3090, size: "medium" },
    { name: "Norwalk",        pop: 102773,  lat: 33.9022, lng: -118.0817, size: "medium" },
    { name: "Compton",        pop: 95740,   lat: 33.8958, lng: -118.2201, size: "medium" },
    { name: "Carson",         pop: 95558,   lat: 33.8317, lng: -118.2820, size: "medium" },
    { name: "Santa Monica",   pop: 93076,   lat: 34.0195, lng: -118.4912, size: "medium" },
    { name: "Hawthorne",      pop: 88083,   lat: 33.9164, lng: -118.3526, size: "medium" },
    { name: "Whittier",       pop: 87306,   lat: 33.9792, lng: -118.0328, size: "medium" },

    { name: "Alhambra",       pop: 82868,   lat: 34.0953, lng: -118.1270, size: "large" },
    { name: "Lakewood",       pop: 82496,   lat: 33.8536, lng: -118.1340, size: "large" },
    { name: "Bellflower",     pop: 79190,   lat: 33.8817, lng: -118.1170, size: "large" },
    { name: "Baldwin Park",   pop: 72176,   lat: 34.0853, lng: -117.9609, size: "large" },
    { name: "Redondo Beach",  pop: 71576,   lat: 33.8492, lng: -118.3884, size: "large" },
    { name: "Lynwood",        pop: 67265,   lat: 33.9303, lng: -118.2115, size: "large" },
    { name: "Montebello",     pop: 62640,   lat: 34.0165, lng: -118.1138, size: "large" },
    { name: "Pico Rivera",    pop: 62088,   lat: 33.9831, lng: -118.0967, size: "large" },
    { name: "Monterey Park",  pop: 61096,   lat: 34.0625, lng: -118.1228, size: "large" },
    { name: "Gardena",        pop: 61027,   lat: 33.8883, lng: -118.3090, size: "large" },
  ],

  // ----------------------------------------------------------
  //  MOLD RESULTS — fill these in after each trial.
  //  Each route is a pair of city names the mold connected
  //  with a tube. Leave a list empty until you have results;
  //  the map will show a computer "preview" network instead.
  //
  //  Example:  small: [["Los Angeles", "Glendale"], ["Los Angeles", "Long Beach"]],
  // ----------------------------------------------------------
  moldRoutes: {
    small: [],
    medium: [],
    large: [],
  },

  // Which size worked best? Set to "small", "medium" or "large"
  // once you've decided. Leave as null until then.
  mostEffective: null,

  // Notes for each trial (shown in the Results section).
  trialNotes: {
    small:  "Add your observations here: how long the mold took, which cities it connected first, anything surprising.",
    medium: "Add your observations here.",
    large:  "Add your observations here.",
  },
};
