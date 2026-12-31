// KonoSuba Companion 3.2.0 for Lumiverse. Made by tools/build.mjs; change the source files, not this one.
// ---- data.js
const $data_js = (() => {
// Made by tools/make_data.py from the world's tables. Don't edit this file: change the table and run the tool again.
const WORLD = {
 "name": "KonoSuba",
 "cardWords": [
  "six years older"
 ],
 "arcToken": "KS-ARC-0*(\\d+)\\b",
 "dueToken": "KS-DUE",
 "arcs": [
  {
   "id": "KS-ARC-01",
   "n": 1,
   "name": "The Goddess He Picked",
   "days": [
    1,
    43
   ]
  },
  {
   "id": "KS-ARC-02",
   "n": 2,
   "name": "The Winter Debt",
   "days": [
    44,
    86
   ]
  },
  {
   "id": "KS-ARC-03",
   "n": 3,
   "name": "The Trial and the Mask",
   "days": [
    87,
    140
   ]
  },
  {
   "id": "KS-ARC-04",
   "n": 4,
   "name": "The City of Water",
   "days": [
    141,
    172
   ]
  },
  {
   "id": "KS-ARC-05",
   "n": 5,
   "name": "The Crimson Village",
   "days": [
    173,
    184
   ]
  },
  {
   "id": "KS-ARC-06",
   "n": 6,
   "name": "The Princess and the Thief",
   "days": [
    185,
    211
   ]
  },
  {
   "id": "KS-ARC-07",
   "n": 7,
   "name": "The Runaway Bride",
   "days": [
    212,
    262
   ]
  },
  {
   "id": "KS-ARC-08",
   "n": 8,
   "name": "Two Churches, One Festival",
   "days": [
    263,
    316
   ]
  },
  {
   "id": "KS-ARC-09",
   "n": 9,
   "name": "The Red-Haired Wanderer",
   "days": [
    317,
    341
   ]
  },
  {
   "id": "KS-ARC-10",
   "n": 10,
   "name": "The Kingdom of Casinos",
   "days": [
    342,
    364
   ]
  },
  {
   "id": "KS-ARC-11",
   "n": 11,
   "name": "Little Sisters",
   "days": [
    365,
    391
   ]
  },
  {
   "id": "KS-ARC-12",
   "n": 12,
   "name": "The Knight's Lullaby",
   "days": [
    392,
    410
   ]
  },
  {
   "id": "KS-ARC-13",
   "n": 13,
   "name": "The Lich's Proposal",
   "days": [
    411,
    432
   ]
  },
  {
   "id": "KS-ARC-14",
   "n": 14,
   "name": "The Crimson Trials",
   "days": [
    433,
    458
   ]
  },
  {
   "id": "KS-ARC-15",
   "n": 15,
   "name": "The Dark Priest",
   "days": [
    459,
    486
   ]
  },
  {
   "id": "KS-ARC-16",
   "n": 16,
   "name": "Runaway Goddess",
   "days": [
    487,
    503
   ]
  },
  {
   "id": "KS-ARC-17",
   "n": 17,
   "name": "These Wonderful Adventurers",
   "days": [
    504,
    540
   ]
  },
  {
   "id": "KS-ARC-18",
   "n": 18,
   "name": "Nobody Needs Adventurers",
   "days": [
    541,
    600
   ]
  },
  {
   "id": "KS-ARC-19",
   "n": 19,
   "name": "The Empty Throne",
   "days": [
    601,
    665
   ]
  },
  {
   "id": "KS-ARC-20",
   "n": 20,
   "name": "The Goddess Audit",
   "days": [
    666,
    730
   ]
  }
 ]
};
const PEOPLE = {
 "Kazuma Satou": {
  "words": [
   "Kazuma",
   "Satou",
   "Cad-zuma",
   "Lowly Assistant"
  ],
  "looks": [
   {
    "from": 1,
    "to": 1,
    "wears": "the green tracksuit he died in; from Day 16 a plain shirt and leather bits over it"
   },
   {
    "from": 2,
    "to": 2,
    "wears": "tracksuit under a second-hand green cloak, light breastplate, gloves with holes"
   },
   {
    "from": 3,
    "to": 3,
    "wears": "green cloak, white shirt, leather gloves, short boots; from Day 106 or so new kit from the royal house"
   },
   {
    "from": 4,
    "to": 4,
    "wears": "a fur-trimmed dressing gown till Day 159; then cloak and new breastplate"
   },
   {
    "from": 5,
    "to": 5,
    "wears": "travelling cloak, breastplate, muddy to the knee"
   },
   {
    "from": 6,
    "to": 6,
    "wears": "court clothes somebody else chose, worn like a stolen hat"
   },
   {
    "from": 7,
    "to": 7,
    "wears": "the old green cloak again, breastplate"
   },
   {
    "from": 8,
    "to": 8,
    "wears": "summer shirt, sleeves up, adviser's sash"
   },
   {
    "from": 9,
    "to": 10,
    "wears": "cloak, breastplate, charm of the Crimson clan under the shirt"
   },
   {
    "from": 11,
    "to": 11,
    "wears": "whatever the castle put on him, then the clothes he was thrown out in"
   },
   {
    "from": 12,
    "to": 13,
    "wears": "cloak over a good shirt; autumn boots"
   },
   {
    "from": 14,
    "to": 14,
    "wears": "travelling clothes, then none he'd like to talk about (a night in the lock-up)"
   },
   {
    "from": 15,
    "to": 15,
    "wears": "tracksuit under the winter cloak; as Serena's follower a clean shirt buttoned to the top"
   },
   {
    "from": 16,
    "to": 17,
    "wears": "winter cloak, new breastplate, a sword on loan, pockets full of stones; in the castle for an hour the armour of a dead knight"
   },
   {
    "from": 18,
    "to": 20,
    "wears": "a green cloak that's been washed, good boots, a shirt he's been told suits him; pockets with receipts"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 1,
    "carries": "a short sword of the cheapest kind, a purse with coppery things in it, his card"
   },
   {
    "from": 2,
    "to": 2,
    "carries": "short sword, from Day 67 a bow and arrows, lamp, rope"
   },
   {
    "from": 3,
    "to": 3,
    "carries": "bow, short sword, flint of his own invention"
   },
   {
    "from": 4,
    "to": 4,
    "carries": "Chunchunmaru, a katana of a sort, shortened, named by Megumin; bow"
   },
   {
    "from": 5,
    "to": 5,
    "carries": "Chunchunmaru, bow, food for others"
   },
   {
    "from": 6,
    "to": 6,
    "carries": "a fork, till Day 208; then a mask, Bind wire, the bow"
   },
   {
    "from": 7,
    "to": 7,
    "carries": "bow, sword, patent papers"
   },
   {
    "from": 8,
    "to": 8,
    "carries": "a clipboard; mask and wire at night"
   },
   {
    "from": 9,
    "to": 10,
    "carries": "bow, Chunchunmaru, a Crimson charm; in Elroad a coin"
   },
   {
    "from": 11,
    "to": 12,
    "carries": "keys he isn't given; bow, rope, mask for the Count"
   },
   {
    "from": 13,
    "to": 14,
    "carries": "bow, sword, somebody else's plan"
   },
   {
    "from": 15,
    "to": 15,
    "carries": "ice, wire, a pot of glue; after Day 474 a card that says Level 1"
   },
   {
    "from": 16,
    "to": 17,
    "carries": "a sword Dust lent him, bow with wire, traps, a bag of manatite, a Crimson charm"
   },
   {
    "from": 18,
    "to": 20,
    "carries": "short sword from habit, wire, a purse he doesn't look into, somebody else's charm (till Day 633)"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 1,
    "where": "a stall in the stables of an inn, in straw, next to Aqua, next to a horse"
   },
   {
    "from": 2,
    "to": 2,
    "where": "the stables; from Day 76 a mansion on the edge of town, first floor, the room with the door that shuts"
   },
   {
    "from": 3,
    "to": 5,
    "where": "the mansion; Days 86 to 89 a cell"
   },
   {
    "from": 6,
    "to": 6,
    "where": "the royal castle, a guest room with a bell for the butler, till Day 200; then Alderp's town house; from Day 211 the mansion"
   },
   {
    "from": 7,
    "to": 10,
    "where": "the mansion; inns on the road"
   },
   {
    "from": 11,
    "to": 11,
    "where": "the castle till Day 378; a wagon, a stable; his own mansion again, by burglary"
   },
   {
    "from": 12,
    "to": 14,
    "where": "the mansion; a guest bed in Hyoizaburou's living room"
   },
   {
    "from": 15,
    "to": 15,
    "where": "the mansion; two cells; from Day 468 the inn where Serena lives"
   },
   {
    "from": 16,
    "to": 17,
    "where": "the mansion, a dungeon, a coach; on Day 504 the mansion"
   },
   {
    "from": 18,
    "to": 20,
    "where": "the mansion, first floor, the room with the door that shuts; then the sofa"
   }
  ],
  "pictures": []
 },
 "Aqua": {
  "words": [
   "Aqua",
   "blue-haired goddess",
   "blue-haired priest"
  ],
  "looks": [
   {
    "from": 1,
    "to": 1,
    "wears": "blue sleeveless dress, white thigh boots, detached sleeves, the feather shawl floating by itself; plaster on it from the wall works"
   },
   {
    "from": 2,
    "to": 3,
    "wears": "the blue dress, a scarf she won at cards"
   },
   {
    "from": 4,
    "to": 4,
    "wears": "the blue dress; in Arcanletia a disguise that disguises nothing"
   },
   {
    "from": 5,
    "to": 7,
    "wears": "the blue dress and a sling with an egg in it"
   },
   {
    "from": 8,
    "to": 10,
    "wears": "the blue dress, a chick on her head or in a pocket"
   },
   {
    "from": 11,
    "to": 12,
    "wears": "a warmer blue dress with sleeves, in autumn"
   },
   {
    "from": 13,
    "to": 14,
    "wears": "blue dress, a mud-spattered hem from her field"
   },
   {
    "from": 15,
    "to": 15,
    "wears": "blue dress and a scarf over half her face, since people stare"
   },
   {
    "from": 16,
    "to": 17,
    "wears": "the blue dress, a rucksack too full of snacks, the shawl"
   },
   {
    "from": 18,
    "to": 20,
    "wears": "blue dress, a fire brigade badge, plaster on one elbow"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 2,
    "carries": "a staff with a flower she uses for drying socks, a purse with a hole, folding fans"
   },
   {
    "from": 3,
    "to": 4,
    "carries": "fans, a bottle, forms for joining"
   },
   {
    "from": 5,
    "to": 7,
    "carries": "an egg in a sling, a bottle"
   },
   {
    "from": 8,
    "to": 10,
    "carries": "Zel, fans, a box to stand on"
   },
   {
    "from": 11,
    "to": 14,
    "carries": "Zel, a small spade, seeds"
   },
   {
    "from": 15,
    "to": 15,
    "carries": "a bottle labelled in Wiz's hand, from Day 468"
   },
   {
    "from": 16,
    "to": 17,
    "carries": "a rucksack with snacks, a map upside down, a letter she's written and not left"
   },
   {
    "from": 18,
    "to": 20,
    "carries": "a plasterer's trowel, a bucket"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 1,
    "where": "the stables, the best heap"
   },
   {
    "from": 2,
    "to": 10,
    "where": "from Day 76 the mansion: the sofa by the fire is hers; upstairs she's got a room with things in it"
   },
   {
    "from": 11,
    "to": 14,
    "where": "the mansion, sofa; the field behind the house"
   },
   {
    "from": 15,
    "to": 15,
    "where": "the mansion. She doesn't go out much"
   },
   {
    "from": 16,
    "to": 17,
    "where": "coaches, a church attic, camp fires, a corner of a castle; then the sofa"
   },
   {
    "from": 18,
    "to": 20,
    "where": "the sofa. It's hers. There's a hollow in it"
   }
  ],
  "pictures": []
 },
 "Megumin": {
  "words": [
   "Megumin",
   "the explosion girl"
  ],
  "looks": [
   {
    "from": 1,
    "to": 1,
    "wears": "black cloak, dark red dress with gold edges, a pointed hat with a face, fingerless gloves, one bandaged leg, an eyepatch without cause; everything mended by herself"
   },
   {
    "from": 2,
    "to": 3,
    "wears": "black cloak, dark red dress with gold edges, a pointed hat with a face, fingerless gloves, one bandaged leg, an eyepatch without cause, a scarf knitted by nobody's mother, long black stockings"
   },
   {
    "from": 4,
    "to": 5,
    "wears": "black cloak, dark red dress with gold edges, a pointed hat with a face, fingerless gloves, one bandaged leg, an eyepatch without cause, without the scarf; hair just to the shoulders"
   },
   {
    "from": 6,
    "to": 7,
    "wears": "the hat, the cloak, new boots from her share"
   },
   {
    "from": 8,
    "to": 8,
    "wears": "a lighter summer dress in red, hat pushed back"
   },
   {
    "from": 9,
    "to": 11,
    "wears": "cloak, red dress, Chomusuke on the shoulder"
   },
   {
    "from": 12,
    "to": 13,
    "wears": "autumn cloak, hair a hand below the shoulders now, no bandage"
   },
   {
    "from": 14,
    "to": 14,
    "wears": "the good cloak, for home"
   },
   {
    "from": 15,
    "to": 17,
    "wears": "winter cloak, hat, warm gloves with the fingers cut off; sleeves singed at the end"
   },
   {
    "from": 18,
    "to": 20,
    "wears": "the red dress and the hat, mended by somebody else"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 3,
    "carries": "a cheap staff, a cat, no lunch"
   },
   {
    "from": 4,
    "to": 6,
    "carries": "a staff of good black wood with a red stone, cat"
   },
   {
    "from": 7,
    "to": 9,
    "carries": "staff, cat, a threatening letter in her best hand"
   },
   {
    "from": 10,
    "to": 12,
    "carries": "staff, cat, a gang's cash box"
   },
   {
    "from": 13,
    "to": 15,
    "carries": "staff, cat, letters from home"
   },
   {
    "from": 16,
    "to": 17,
    "carries": "staff, a hat, and on Day 504 a sack of the finest manatite in the kingdom"
   },
   {
    "from": 18,
    "to": 20,
    "carries": "staff, a permit form in triplicate, cards that say DEMON KING"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 1,
    "where": "a cheap inn, half a room; then the stables with the others"
   },
   {
    "from": 2,
    "to": 13,
    "where": "from Day 76 the mansion, a corner room, cat on the sill"
   },
   {
    "from": 14,
    "to": 14,
    "where": "her parents' house, her old room, mended"
   },
   {
    "from": 15,
    "to": 17,
    "where": "the mansion; the road; the mansion"
   },
   {
    "from": 18,
    "to": 20,
    "where": "the mansion, next to the stairs; the garden shed, as a throne room, by day"
   }
  ],
  "pictures": []
 },
 "Darkness": {
  "words": [
   "Lalatina",
   "Lady Dustiness",
   "the blonde Crusader",
   "Darkness"
  ],
  "looks": [
   {
    "from": 1,
    "to": 1,
    "wears": "white and yellow plate over a black skirt, blonde hair tied high; a new dent every day"
   },
   {
    "from": 2,
    "to": 2,
    "wears": "white and yellow plate over a black skirt, blonde hair tied high, without armour while it's mended: black skirt, shirt, a sword she's fond of, till Day 56"
   },
   {
    "from": 3,
    "to": 3,
    "wears": "armour, and in it for one day somebody else's mask; at home against her will silks"
   },
   {
    "from": 4,
    "to": 5,
    "wears": "new armour from the royal house, less yellow"
   },
   {
    "from": 6,
    "to": 6,
    "wears": "court gowns, white, and shoes she can't run in; armour on Day 210"
   },
   {
    "from": 7,
    "to": 7,
    "wears": "armour at the lake; then behind shutters a house dress; then white"
   },
   {
    "from": 8,
    "to": 8,
    "wears": "an acting lord's dark blue dress, inkstained cuffs"
   },
   {
    "from": 9,
    "to": 10,
    "wears": "armour, travelling cloak"
   },
   {
    "from": 11,
    "to": 12,
    "wears": "armour or a brown autumn dress, \"for errands\""
   },
   {
    "from": 13,
    "to": 14,
    "wears": "armour with a new shoulder piece"
   },
   {
    "from": 15,
    "to": 15,
    "wears": "a high-necked grey dress; she's trying to look respectable"
   },
   {
    "from": 16,
    "to": 17,
    "wears": "black full plate out of the deepest dungeon, evil to look at, and she adores it"
   },
   {
    "from": 18,
    "to": 20,
    "wears": "a white shirt with rolled sleeves, sword belt, ink; armour again from Day 588"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 1,
    "carries": "a great sword, a shield she doesn't raise"
   },
   {
    "from": 2,
    "to": 2,
    "carries": "the great sword till Day 56, then a borrowed one, then her family's"
   },
   {
    "from": 3,
    "to": 5,
    "carries": "a heavy sword from home, smelling salts for others"
   },
   {
    "from": 6,
    "to": 8,
    "carries": "sword; by day a pen"
   },
   {
    "from": 9,
    "to": 12,
    "carries": "sword, a list of defaulters on one day"
   },
   {
    "from": 13,
    "to": 15,
    "carries": "sword, tea things"
   },
   {
    "from": 16,
    "to": 17,
    "carries": "a black sword to match, a black shield"
   },
   {
    "from": 18,
    "to": 20,
    "carries": "sword, seal of the house, somebody's child on her shoulders"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 1,
    "where": "at home, and says it's an inn"
   },
   {
    "from": 2,
    "to": 2,
    "where": "from Day 76 the mansion, the plainest room"
   },
   {
    "from": 3,
    "to": 6,
    "where": "the mansion; for days at a time her father's house"
   },
   {
    "from": 7,
    "to": 7,
    "where": "from Day 245 the Dustiness house, behind shutters; from Day 259 the mansion again"
   },
   {
    "from": 8,
    "to": 8,
    "where": "the mansion, at three in the morning; the lord's office by day"
   },
   {
    "from": 9,
    "to": 17,
    "where": "the mansion; her father's on Sundays"
   },
   {
    "from": 18,
    "to": 20,
    "where": "the mansion; on council days her father's house"
   }
  ],
  "pictures": []
 },
 "Wiz": {
  "words": [
   "Wiz",
   "the shopkeeper of the magic shop"
  ],
  "looks": [
   {
    "from": 1,
    "to": 3,
    "wears": "long black robe with a hood, the shop's apron with burnt corners"
   },
   {
    "from": 4,
    "to": 7,
    "wears": "the robe, sleeves turned up; on journeys a cloak and a scorched hem"
   },
   {
    "from": 8,
    "to": 8,
    "wears": "summer blouse and long skirt under the apron"
   },
   {
    "from": 9,
    "to": 12,
    "wears": "robe, apron, warm slippers in the shop"
   },
   {
    "from": 13,
    "to": 13,
    "wears": "robe; for eight days new shoes; on Day 430 a dress somebody lent her, deep violet"
   },
   {
    "from": 14,
    "to": 15,
    "wears": "robe and apron"
   },
   {
    "from": 16,
    "to": 17,
    "wears": "a robe from before: white and blue, a wizard's, twenty years out of fashion; it still fits"
   },
   {
    "from": 18,
    "to": 20,
    "wears": "purple robe, a new apron from the profits. There were profits, for a day"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 6,
    "carries": "potions with the wrong labels, a ledger, a pen that was a bargain"
   },
   {
    "from": 7,
    "to": 12,
    "carries": "potions with the wrong labels, a ledger, a pen that was a bargain, plus this month's idea"
   },
   {
    "from": 13,
    "to": 13,
    "carries": "a letter, read till it's soft at the folds"
   },
   {
    "from": 14,
    "to": 17,
    "carries": "potions that work, for a change; in the dungeon a lantern and a teapot"
   },
   {
    "from": 18,
    "to": 20,
    "carries": "a jar she's been told not to sell, tea"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 15,
    "where": "above her shop: one room, very tidy, a photograph-sized painting of five people"
   },
   {
    "from": 16,
    "to": 17,
    "where": "above her shop: one room, very tidy, a photograph-sized painting of five people, two nights in the deepest dungeon in the world"
   },
   {
    "from": 18,
    "to": 20,
    "where": "over the shop"
   }
  ],
  "pictures": []
 },
 "Yunyun": {
  "words": [
   "Yunyun"
  ],
  "looks": [
   {
    "from": 1,
    "to": 3,
    "wears": "black cloak, pink sash, short dagger, hair in two tails with ribbons"
   },
   {
    "from": 4,
    "to": 6,
    "wears": "black cloak, pink sash, short dagger, hair in two tails with ribbons, dusty from the road, a cloak pin of the clan"
   },
   {
    "from": 7,
    "to": 9,
    "wears": "a lighter dress in pink and black, ribbons red"
   },
   {
    "from": 10,
    "to": 12,
    "wears": "cloak, a scarf over the nose as a member of a gang"
   },
   {
    "from": 13,
    "to": 14,
    "wears": "the trial robe of the clan, black with red"
   },
   {
    "from": 15,
    "to": 17,
    "wears": "winter cloak, travelling boots, dagger, ribbons tight"
   },
   {
    "from": 18,
    "to": 20,
    "wears": "the chief's sash, short cloak, a satchel full of letters that have all been answered"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 2,
    "carries": "a silver dagger, a wand, travel games"
   },
   {
    "from": 3,
    "to": 8,
    "carries": "a silver dagger, a wand, travel games, cards for four players"
   },
   {
    "from": 9,
    "to": 14,
    "carries": "dagger, wand, sweets in case somebody comes"
   },
   {
    "from": 15,
    "to": 17,
    "carries": "dagger, wand, a chief's sash"
   },
   {
    "from": 18,
    "to": 20,
    "carries": "dagger, wand, a diary with appointments in it"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 2,
    "where": "on the road, training, inns"
   },
   {
    "from": 3,
    "to": 13,
    "where": "a small inn in Axel"
   },
   {
    "from": 14,
    "to": 14,
    "where": "the chief's house in the Crimson village; then the inn"
   },
   {
    "from": 15,
    "to": 17,
    "where": "the inn; the road north with Mitsurugi's party; the inn"
   },
   {
    "from": 18,
    "to": 20,
    "where": "the chief's house in the Crimson Village; at weekends the mansion's guest room, which has her name on the door"
   }
  ],
  "pictures": []
 },
 "Vanir": {
  "words": [
   "Vanir",
   "the masked demon",
   "the masked knight"
  ],
  "looks": [
   {
    "from": 1,
    "to": 2,
    "wears": "not in town: a tailcoat on a throne, elsewhere"
   },
   {
    "from": 3,
    "to": 5,
    "wears": "tailcoat, white gloves, half mask with a II on it, an apron with a chick; before Day 99 the mask without a number"
   },
   {
    "from": 6,
    "to": 9,
    "wears": "tailcoat, white gloves, half mask with a II on it, an apron with a chick, in summer several of him, of different builds"
   },
   {
    "from": 10,
    "to": 13,
    "wears": "tailcoat, apron, a cleaner's armband"
   },
   {
    "from": 14,
    "to": 17,
    "wears": "tailcoat; a salesman's tray round the neck; for the war no apron"
   },
   {
    "from": 18,
    "to": 20,
    "wears": "tailcoat, mask, and a sandwich board: ODDS"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 3,
    "carries": "a mask, clay"
   },
   {
    "from": 4,
    "to": 17,
    "carries": "a duster, a ledger, a tray of samples"
   },
   {
    "from": 18,
    "to": 20,
    "carries": "a betting book, a telescope"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 2,
    "where": "the Demon King's castle, or below it"
   },
   {
    "from": 3,
    "to": 17,
    "where": "Wiz's shop: he says the stockroom; from Day 99 on"
   },
   {
    "from": 18,
    "to": 20,
    "where": "the stockroom, he says"
   }
  ],
  "pictures": []
 },
 "Chris": {
  "words": [
   "Chris",
   "Lady Eris",
   "goddess Eris",
   "the silver-haired thief",
   "Eris"
  ],
  "looks": [
   {
    "from": 1,
    "to": 3,
    "wears": "short leather trousers, green vest, scarf, a dagger behind; a scar and a grin"
   },
   {
    "from": 4,
    "to": 6,
    "wears": "short leather trousers, green vest, scarf, a dagger behind, in dark blue; at night a black mask over the mouth"
   },
   {
    "from": 7,
    "to": 8,
    "wears": "summer vest, bare arms, scarf round the wrist"
   },
   {
    "from": 9,
    "to": 12,
    "wears": "the vest, a short jacket; for the Count black and a mask"
   },
   {
    "from": 13,
    "to": 15,
    "wears": "winter jacket with patches; seldom seen"
   },
   {
    "from": 16,
    "to": 17,
    "wears": "the robe and veil, for days; no time for the other"
   },
   {
    "from": 18,
    "to": 20,
    "wears": "trousers, vest, scarf, dagger; from Day 666 mostly robe and veil, under house arrest"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 8,
    "carries": "daggers, wire, lock picks, a magnifying glass for treasures"
   },
   {
    "from": 9,
    "to": 14,
    "carries": "daggers, wire, lock picks, a magnifying glass for treasures, a list with names crossed out"
   },
   {
    "from": 15,
    "to": 17,
    "carries": "a stamp, a chair, blessings"
   },
   {
    "from": 18,
    "to": 20,
    "carries": "dagger, rope, a rule book, heavily underlined"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 17,
    "where": "\"Oh, here and there.\" In truth a white room without a calendar"
   },
   {
    "from": 18,
    "to": 20,
    "where": "a white room; from Day 731 on the first of each month a camp bed behind the Eris Church's kitchen"
   }
  ],
  "pictures": []
 },
 "Iris": {
  "words": [
   "Princess Iris",
   "Lady Iris",
   "Illis",
   "the first princess",
   "Iris"
  ],
  "looks": [
   {
    "from": 1,
    "to": 5,
    "wears": "in the capital, white and gold, a face on a coin"
   },
   {
    "from": 6,
    "to": 7,
    "wears": "white dress with gold, blue ribbon; a necklace on Day 210"
   },
   {
    "from": 8,
    "to": 10,
    "wears": "white; for Elroad a travelling dress with trousers under it and a holy sword"
   },
   {
    "from": 11,
    "to": 14,
    "wears": "\"Illis\": straw hat, a cloth merchant's granddaughter's pinafore dress, white shoes"
   },
   {
    "from": 15,
    "to": 17,
    "wears": "training clothes; then Aigis, a suit of holy armour that hums"
   },
   {
    "from": 18,
    "to": 20,
    "wears": "riding clothes, the holy sword, ink on her fingers"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 7,
    "carries": "a fan, a toy board, by the bed a holy sword"
   },
   {
    "from": 8,
    "to": 14,
    "carries": "holy sword wrapped in cloth, a cheap ring, pocket money in enormous coins"
   },
   {
    "from": 15,
    "to": 17,
    "carries": "the holy sword, a letter"
   },
   {
    "from": 18,
    "to": 20,
    "carries": "the holy sword, a pen"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 10,
    "where": "the royal castle in the capital, a wing to herself"
   },
   {
    "from": 11,
    "to": 14,
    "where": "the castle; by day a rented villa in Axel with a rope from the window"
   },
   {
    "from": 15,
    "to": 17,
    "where": "the castle, next to the armoury"
   },
   {
    "from": 18,
    "to": 20,
    "where": "the Royal Castle"
   }
  ],
  "pictures": []
 },
 "Dust": {
  "words": [
   "-",
   "Dust",
   "Dust's"
  ],
  "looks": [
   {
    "from": 1,
    "to": 3,
    "wears": "open jacket in rust red, shirt that's been slept in, sword"
   },
   {
    "from": 4,
    "to": 7,
    "wears": "open jacket in rust red, shirt that's been slept in, sword, in Arcanletia a bath towel and a grievance"
   },
   {
    "from": 8,
    "to": 11,
    "wears": "shirt open, sunburn, a festival fan"
   },
   {
    "from": 12,
    "to": 14,
    "wears": "jacket, scarf from Rin that he says he found"
   },
   {
    "from": 15,
    "to": 17,
    "wears": "jacket, scarf; on Day 504 light mail, and in his hand after years a spear"
   },
   {
    "from": 18,
    "to": 20,
    "wears": "the jacket, darned with thread that doesn't match; an apron that says TASTER"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 7,
    "carries": "a sword that's been pawned twice, a slate"
   },
   {
    "from": 8,
    "to": 14,
    "carries": "a sword that's been pawned twice, a slate, somebody else's purse"
   },
   {
    "from": 15,
    "to": 17,
    "carries": "a sword of great worth till Day 492; then a spear"
   },
   {
    "from": 18,
    "to": 20,
    "carries": "nothing. The spear's hanging over the bar"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 14,
    "where": "the stables, a cell, a chair in the Guild; when he's flush a room over it"
   },
   {
    "from": 15,
    "to": 17,
    "where": "the Guild; from Day 487 the gatehouse"
   },
   {
    "from": 18,
    "to": 20,
    "where": "a room. With a door. Rin pays half"
   }
  ],
  "pictures": []
 },
 "Rin": {
  "words": [
   "-",
   "Rin",
   "Lynn"
  ],
  "looks": [
   {
    "from": 1,
    "to": 9,
    "wears": "short cape, tunic, boots"
   },
   {
    "from": 10,
    "to": 20,
    "wears": "short cape, tunic, boots, in winter wool"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 9,
    "carries": "a wand, Dust's bail in a separate purse"
   },
   {
    "from": 10,
    "to": 20,
    "carries": "wand, purse, a scarf she's given away and says she's lost"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 9,
    "where": "an inn, the room with the lock"
   },
   {
    "from": 10,
    "to": 20,
    "where": "an inn, the room with the lock"
   }
  ],
  "pictures": []
 },
 "Taylor": {
  "words": [
   "Taylor"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "plate, a grey cloak"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "shield, straps, a letter begun"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the same inn, upright"
   }
  ],
  "pictures": []
 },
 "Keith": {
  "words": [
   "Keith"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "leather, a loud scarf"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "bow, dice"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "where he drops"
   }
  ],
  "pictures": []
 },
 "Luna": {
  "words": [
   "Luna",
   "the receptionist"
  ],
  "looks": [
   {
    "from": 1,
    "to": 7,
    "wears": "Guild uniform, ribbon straight"
   },
   {
    "from": 8,
    "to": 12,
    "wears": "Guild uniform, ribbon straight, with a festival pin, sleeves rolled up"
   },
   {
    "from": 13,
    "to": 20,
    "wears": "the winter uniform, a shawl over it"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 7,
    "carries": "a ledger, keys, a whistle"
   },
   {
    "from": 8,
    "to": 12,
    "carries": "a ledger, keys, a whistle, a fan"
   },
   {
    "from": 13,
    "to": 20,
    "carries": "a ledger, keys, a whistle, a list of who's on the wall"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 7,
    "where": "a room two streets from the Guild"
   },
   {
    "from": 8,
    "to": 12,
    "where": "a room two streets from the Guild"
   },
   {
    "from": 13,
    "to": 20,
    "where": "the Guild, when it's bad"
   }
  ],
  "pictures": []
 },
 "Mitsurugi Kyouya": {
  "words": [
   "Mitsurugi",
   "Kyouya",
   "the man with the magic sword"
  ],
  "looks": [
   {
    "from": 1,
    "to": 5,
    "wears": "blue armour, a dark blue cloak"
   },
   {
    "from": 6,
    "to": 13,
    "wears": "blue armour, a dark blue cloak, a decoration from the crown he hides"
   },
   {
    "from": 14,
    "to": 15,
    "wears": "blue armour, a dark blue cloak, muddy"
   },
   {
    "from": 16,
    "to": 20,
    "wears": "blue armour, a dark blue cloak, dented"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 5,
    "carries": "Gram (missing for some days after the duel, then dearly bought back)"
   },
   {
    "from": 6,
    "to": 13,
    "carries": "Gram, a letter to nobody"
   },
   {
    "from": 14,
    "to": 15,
    "carries": "Gram, a riddle set by a suit of armour"
   },
   {
    "from": 16,
    "to": 20,
    "carries": "Gram; for an hour on Day 504 nothing at all"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 5,
    "where": "the best inn in any town"
   },
   {
    "from": 6,
    "to": 13,
    "where": "barracks in the capital; at the fortress a camp bed"
   },
   {
    "from": 14,
    "to": 15,
    "where": "on the road"
   },
   {
    "from": 16,
    "to": 20,
    "where": "by a camp fire, first watch"
   }
  ],
  "pictures": []
 },
 "Clemea": {
  "words": [
   "Clemea"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "light plate over green, spear on her back"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "spear, purse on a chain"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the room next to Fio's"
   }
  ],
  "pictures": []
 },
 "Fio": {
  "words": [
   "Fio"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "soft leather, a hood"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "picks, two daggers, dried fruit"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the room next to Clemea's"
   }
  ],
  "pictures": []
 },
 "Sena": {
  "words": [
   "Sena",
   "the prosecutor"
  ],
  "looks": [
   {
    "from": 1,
    "to": 3,
    "wears": "black uniform, high collar; glasses in court"
   },
   {
    "from": 4,
    "to": 20,
    "wears": "black uniform, high collar, one button open"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 3,
    "carries": "the bell, a file"
   },
   {
    "from": 4,
    "to": 20,
    "carries": "a file, a corkscrew"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 3,
    "where": "the court lodgings"
   },
   {
    "from": 4,
    "to": 20,
    "where": "the court lodgings, late"
   }
  ],
  "pictures": []
 },
 "Alderp Barnes Alexei": {
  "words": [
   "Alderp",
   "the lord of Axel"
  ],
  "looks": [
   {
    "from": 1,
    "to": 3,
    "wears": "brown coat with gold on it, rings"
   },
   {
    "from": 4,
    "to": 7,
    "wears": "brown coat with gold on it, rings, a cane"
   },
   {
    "from": 8,
    "to": 20,
    "wears": "-"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 3,
    "carries": "a purse he shows"
   },
   {
    "from": 4,
    "to": 7,
    "carries": "a contract"
   },
   {
    "from": 8,
    "to": 20,
    "carries": "-"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 3,
    "where": "his mansion; from Day 82 there's a hole there and he lives in the capital"
   },
   {
    "from": 4,
    "to": 7,
    "where": "his house in the capital, from arc 7 the new manor in Axel"
   },
   {
    "from": 8,
    "to": 20,
    "where": "nowhere one could write to. He vanished on Day 260, and people have trouble remembering when they saw him last"
   }
  ],
  "pictures": []
 },
 "Balter": {
  "words": [
   "Balter"
  ],
  "looks": [
   {
    "from": 1,
    "to": 7,
    "wears": "a plain dark coat, well brushed"
   },
   {
    "from": 8,
    "to": 20,
    "wears": "a plain dark coat, well brushed, darned"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 7,
    "carries": "a sword, a list of servants' birthdays"
   },
   {
    "from": 8,
    "to": 20,
    "carries": "the family's debts, paid off line by line"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 7,
    "where": "his father's house"
   },
   {
    "from": 8,
    "to": 20,
    "where": "a small house in the town"
   }
  ],
  "pictures": []
 },
 "Ignis": {
  "words": [
   "Ignis",
   "Lord Dustiness",
   "Darkness's father"
  ],
  "looks": [
   {
    "from": 1,
    "to": 6,
    "wears": "house coat, a medal used as a paperweight"
   },
   {
    "from": 7,
    "to": 7,
    "wears": "a nightshirt, a rug"
   },
   {
    "from": 8,
    "to": 20,
    "wears": "coat, stick"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 6,
    "carries": "spectacles, reports"
   },
   {
    "from": 7,
    "to": 7,
    "carries": "medicine that doesn't help"
   },
   {
    "from": 8,
    "to": 20,
    "carries": "a seal"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 6,
    "where": "the Dustiness house"
   },
   {
    "from": 7,
    "to": 7,
    "where": "his bed, till Day 259"
   },
   {
    "from": 8,
    "to": 20,
    "where": "the Dustiness house; often in the capital"
   }
  ],
  "pictures": []
 },
 "Hagen": {
  "words": [
   "Hagen"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "black, white gloves"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "keys, a watch, a clean handkerchief for others"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the room by the back stairs"
   }
  ],
  "pictures": []
 },
 "Claire": {
  "words": [
   "Claire",
   "White Suit"
  ],
  "looks": [
   {
    "from": 1,
    "to": 10,
    "wears": "white suit, blue tie"
   },
   {
    "from": 11,
    "to": 20,
    "wears": "white suit, blue tie, creased"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 10,
    "carries": "sword, a pocket book of rules"
   },
   {
    "from": 11,
    "to": 20,
    "carries": "sword, a search warrant for a princess"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 10,
    "where": "next door to Her Highness, with one eye"
   },
   {
    "from": 11,
    "to": 20,
    "where": "hardly"
   }
  ],
  "pictures": []
 },
 "Rain": {
  "words": [
   "Lain",
   "Rain"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "dark robe with a mended cuff"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a staff, sweets for the princess, unpaid slips"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "a small room in the castle"
   }
  ],
  "pictures": []
 },
 "Komekko": {
  "words": [
   "Komekko",
   "Megumin's little sister"
  ],
  "looks": [
   {
    "from": 1,
    "to": 10,
    "wears": "her sister's old robe, bare feet"
   },
   {
    "from": 11,
    "to": 11,
    "wears": "her sister's old robe, bare feet, washed, with a bag bigger than she is"
   },
   {
    "from": 12,
    "to": 20,
    "wears": "her sister's old robe, bare feet, a patch"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 10,
    "carries": "a stick, somebody's sandwich"
   },
   {
    "from": 11,
    "to": 11,
    "carries": "an autograph book, a drumstick"
   },
   {
    "from": 12,
    "to": 20,
    "carries": "a stick, a list of what the heroes eat"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 10,
    "where": "the smallest house in the Crimson village"
   },
   {
    "from": 11,
    "to": 11,
    "where": "the mansion, next to her sister"
   },
   {
    "from": 12,
    "to": 20,
    "where": "at home"
   }
  ],
  "pictures": []
 },
 "Hyoizaburou": {
  "words": [
   "Hyoizaburou",
   "Megumin's father"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "robe, burn marks"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a prototype"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the workshop floor"
   }
  ],
  "pictures": []
 },
 "Yuiyui": {
  "words": [
   "Yuiyui",
   "Megumin's mother"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "dark dress, an apron"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a ladle; sleep on her fingertips"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "lightly"
   }
  ],
  "pictures": []
 },
 "Arue": {
  "words": [
   "Arue"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "long robe, eyepatch, inky cuffs"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a manuscript, four pencils"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "at her desk"
   }
  ],
  "pictures": []
 },
 "Funifura": {
  "words": [
   "Funifura"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "the clan's robe, a new ribbon"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a mirror, a potion for her brother"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "at home"
   }
  ],
  "pictures": []
 },
 "Dodonko": {
  "words": [
   "Dodonko"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "the clan's robe, a satchel"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a wand, somebody else's homework"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "at home"
   }
  ],
  "pictures": []
 },
 "Bukkororii": {
  "words": [
   "Bukkororii"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a black coat, collar up"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "nothing. He'd have to carry it"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "till noon, over the cobbler's"
   }
  ],
  "pictures": []
 },
 "Soketto": {
  "words": [
   "Soketto"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a plain kimono-like robe, sleeves tied back"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a wooden sword, a crystal ball in a net"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "at the back of her shop"
   }
  ],
  "pictures": []
 },
 "Zesta": {
  "words": [
   "Zesta"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "white and blue robe, cleaner than his conscience"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "forms, soap"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the cathedral in Arcanletia; from Day 495 on a cart going north"
   }
  ],
  "pictures": []
 },
 "Cecily": {
  "words": [
   "Cecily"
  ],
  "looks": [
   {
    "from": 1,
    "to": 7,
    "wears": "blue habit, crumbs"
   },
   {
    "from": 8,
    "to": 15,
    "wears": "blue habit, crumbs, patched by herself"
   },
   {
    "from": 16,
    "to": 20,
    "wears": "blue habit, crumbs, with travelling boots"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 7,
    "carries": "forms, a spoon"
   },
   {
    "from": 8,
    "to": 15,
    "carries": "forms, a spoon, a collecting box"
   },
   {
    "from": 16,
    "to": 20,
    "carries": "a horse's reins"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 7,
    "where": "the cathedral in Arcanletia"
   },
   {
    "from": 8,
    "to": 15,
    "where": "the Axis branch church in Axel, two rooms"
   },
   {
    "from": 16,
    "to": 20,
    "where": "a cart"
   }
  ],
  "pictures": []
 },
 "Beldia": {
  "words": [
   "Beldia",
   "the Dullahan"
  ],
  "looks": [
   {
    "from": 1,
    "to": 1,
    "wears": "black plate, purple cloak"
   },
   {
    "from": 2,
    "to": 20,
    "wears": "-"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 1,
    "carries": "a great sword, his head"
   },
   {
    "from": 2,
    "to": 20,
    "carries": "-"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 1,
    "where": "the ruined castle on the hill"
   },
   {
    "from": 2,
    "to": 20,
    "where": "gone since Day 42"
   }
  ],
  "pictures": []
 },
 "Hans": {
  "words": [
   "-",
   "Hans"
  ],
  "looks": [
   {
    "from": 1,
    "to": 3,
    "wears": "a workman's jacket, somebody's face"
   },
   {
    "from": 4,
    "to": 4,
    "wears": "a bathhouse keeper's coat, then nothing one could call clothes"
   },
   {
    "from": 5,
    "to": 20,
    "wears": "-"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 3,
    "carries": "a towel"
   },
   {
    "from": 4,
    "to": 4,
    "carries": "poison: himself"
   },
   {
    "from": 5,
    "to": 20,
    "carries": "-"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 3,
    "where": "Arcanletia, a back room"
   },
   {
    "from": 4,
    "to": 4,
    "where": "near the source"
   },
   {
    "from": 5,
    "to": 20,
    "where": "gone since Day 165"
   }
  ],
  "pictures": []
 },
 "Sylvia": {
  "words": [
   "Sylvia"
  ],
  "looks": [
   {
    "from": 1,
    "to": 4,
    "wears": "a long dress cut low, one blue earring in the right ear"
   },
   {
    "from": 5,
    "to": 5,
    "wears": "a long dress cut low, one blue earring in the right ear, torn at the hem"
   },
   {
    "from": 6,
    "to": 20,
    "wears": "-"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 4,
    "carries": "what she's taken from others"
   },
   {
    "from": 5,
    "to": 5,
    "carries": "what she's taken from others, from Day 178 worse"
   },
   {
    "from": 6,
    "to": 20,
    "carries": "-"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 4,
    "where": "a camp near the front"
   },
   {
    "from": 5,
    "to": 5,
    "where": "a camp within sight of the village"
   },
   {
    "from": 6,
    "to": 20,
    "where": "gone since Day 178"
   }
  ],
  "pictures": []
 },
 "Wolbach": {
  "words": [
   "Wolbach",
   "the red-haired wanderer"
  ],
  "looks": [
   {
    "from": 1,
    "to": 3,
    "wears": "hood, black dress, sandals"
   },
   {
    "from": 4,
    "to": 8,
    "wears": "hood, black dress, sandals"
   },
   {
    "from": 9,
    "to": 9,
    "wears": "hood, black dress, sandals, dust on it"
   },
   {
    "from": 10,
    "to": 20,
    "wears": "-"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 3,
    "carries": "bath things"
   },
   {
    "from": 4,
    "to": 8,
    "carries": "bath things, a map of the front"
   },
   {
    "from": 9,
    "to": 9,
    "carries": "bath things, one spell"
   },
   {
    "from": 10,
    "to": 20,
    "carries": "-"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 3,
    "where": "inns near hot springs"
   },
   {
    "from": 4,
    "to": 8,
    "where": "inns near hot springs, from arc 6 a tent at the front"
   },
   {
    "from": 9,
    "to": 9,
    "where": "a tent within a walk of the fortress and the hot spring"
   },
   {
    "from": 10,
    "to": 20,
    "where": "gone since Day 338; there's a cat"
   }
  ],
  "pictures": []
 },
 "Maxwell": {
  "words": [
   "Maxwell",
   "Max"
  ],
  "looks": [
   {
    "from": 1,
    "to": 7,
    "wears": "a black tie, dust"
   },
   {
    "from": 8,
    "to": 20,
    "wears": "a black tie, dust"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 7,
    "carries": "nothing"
   },
   {
    "from": 8,
    "to": 20,
    "carries": "a debtor"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 7,
    "where": "a cellar under the lord's house"
   },
   {
    "from": 8,
    "to": 20,
    "where": "Hell, at home"
   }
  ],
  "pictures": []
 },
 "Levy": {
  "words": [
   "Prince Levy",
   "Levy"
  ],
  "looks": [
   {
    "from": 1,
    "to": 10,
    "wears": "red silk, gold circlet"
   },
   {
    "from": 11,
    "to": 20,
    "wears": "red silk, gold circlet, sleeves rolled up"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 10,
    "carries": "a coin with two different sides, he swears"
   },
   {
    "from": 11,
    "to": 20,
    "carries": "a coin he throws less, a budget"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 10,
    "where": "the palace of Elroad"
   },
   {
    "from": 11,
    "to": 20,
    "where": "the palace of Elroad"
   }
  ],
  "pictures": []
 },
 "Lugkraft": {
  "words": [
   "Lugkraft",
   "the prime minister of Elroad"
  ],
  "looks": [
   {
    "from": 1,
    "to": 10,
    "wears": "black, grey gloves"
   },
   {
    "from": 11,
    "to": 20,
    "wears": "-"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 10,
    "carries": "a ledger, a seal"
   },
   {
    "from": 11,
    "to": 20,
    "carries": "-"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 10,
    "where": "an office with no bed in it"
   },
   {
    "from": 11,
    "to": 20,
    "where": "unmasked and gone since arc 10"
   }
  ],
  "pictures": []
 },
 "Duke": {
  "words": [
   "-",
   "Duke"
  ],
  "looks": [
   {
    "from": 1,
    "to": 12,
    "wears": "black robe, the hood always up, travelling boots"
   },
   {
    "from": 13,
    "to": 13,
    "wears": "black robe, the hood always up, travelling boots, brushed on advice; flowers"
   },
   {
    "from": 14,
    "to": 20,
    "wears": "-"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 12,
    "carries": "a sword he doesn't draw"
   },
   {
    "from": 13,
    "to": 13,
    "carries": "a sword, a list titled \"Compliments\""
   },
   {
    "from": 14,
    "to": 20,
    "carries": "-"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 12,
    "where": "ruins, empty churches"
   },
   {
    "from": 13,
    "to": 13,
    "where": "he doesn't"
   },
   {
    "from": 14,
    "to": 20,
    "where": "gone since Day 430"
   }
  ],
  "pictures": []
 },
 "Serena": {
  "words": [
   "Serena",
   "Seresdina"
  ],
  "looks": [
   {
    "from": 1,
    "to": 13,
    "wears": "a dark robe, far away; to the world she doesn't exist"
   },
   {
    "from": 14,
    "to": 15,
    "wears": "a white habit, a priest's ring"
   },
   {
    "from": 16,
    "to": 16,
    "wears": "a prison shift, then wet"
   },
   {
    "from": 17,
    "to": 20,
    "wears": "something with a blue ribbon on it, against her will"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 13,
    "carries": "a general's seal"
   },
   {
    "from": 14,
    "to": 15,
    "carries": "a healing hand, a bargain"
   },
   {
    "from": 16,
    "to": 16,
    "carries": "nothing; level one"
   },
   {
    "from": 17,
    "to": 20,
    "carries": "a leaflet"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 13,
    "where": "the Demon King's castle"
   },
   {
    "from": 14,
    "to": 15,
    "where": "an inn in Axel; from Day 474 a cell"
   },
   {
    "from": 16,
    "to": 16,
    "where": "wherever the Axis people put her"
   },
   {
    "from": 17,
    "to": 20,
    "where": "Arcanletia"
   }
  ],
  "pictures": []
 },
 "Count Zeeleschilt": {
  "words": [
   "Zeeleschilt",
   "the count in the costume",
   "the penguin"
  ],
  "looks": [
   {
    "from": 1,
    "to": 11,
    "wears": "felt, black and white, a crown"
   },
   {
    "from": 12,
    "to": 20,
    "wears": "felt, black and white, a crown, with a bandage on one fin"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 11,
    "carries": "a cane, tea tin"
   },
   {
    "from": 12,
    "to": 20,
    "carries": "a cane, sweets for children"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 11,
    "where": "his castle by the lake"
   },
   {
    "from": 12,
    "to": 20,
    "where": "till Day 407 his castle, then a rented room in Axel, well locked"
   }
  ],
  "pictures": []
 },
 "Sylphina": {
  "words": [
   "Sylphina"
  ],
  "looks": [
   {
    "from": 1,
    "to": 11,
    "wears": "best dress, white shoes"
   },
   {
    "from": 12,
    "to": 20,
    "wears": "best dress, white shoes, one shoe scuffed. She's proud of it"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 11,
    "carries": "a doll"
   },
   {
    "from": 12,
    "to": 20,
    "carries": "a doll, a stone from Komekko"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 11,
    "where": "her family's house in the country"
   },
   {
    "from": 12,
    "to": 20,
    "where": "the Dustiness house"
   }
  ],
  "pictures": []
 },
 "Aigis": {
  "words": [
   "Aigis",
   "the talking armor",
   "the talking armour"
  ],
  "looks": [
   {
    "from": 1,
    "to": 7,
    "wears": "himself, on a stand"
   },
   {
    "from": 8,
    "to": 8,
    "wears": "himself, on the run"
   },
   {
    "from": 9,
    "to": 14,
    "wears": "himself, moss on one shoulder"
   },
   {
    "from": 15,
    "to": 20,
    "wears": "himself, polished"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 7,
    "carries": "songs"
   },
   {
    "from": 8,
    "to": 8,
    "carries": "songs"
   },
   {
    "from": 9,
    "to": 14,
    "carries": "a grievance"
   },
   {
    "from": 15,
    "to": 20,
    "carries": "the princess of Belzerg inside, and he minds his manners"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 7,
    "where": "a collector's strongroom"
   },
   {
    "from": 8,
    "to": 8,
    "where": "roofs, by day a church"
   },
   {
    "from": 9,
    "to": 14,
    "where": "by a stream near the Crimson village"
   },
   {
    "from": 15,
    "to": 20,
    "where": "the royal castle"
   }
  ],
  "pictures": []
 },
 "Kyoichi Yasaka": {
  "words": [
   "Yasaka",
   "Kyoichi"
  ],
  "looks": [
   {
    "from": 1,
    "to": 14,
    "wears": "black armour, reading glasses"
   },
   {
    "from": 15,
    "to": 17,
    "wears": "black armour, reading glasses, loose at the shoulders. After Day 504 there's only the chair"
   },
   {
    "from": 18,
    "to": 20,
    "wears": "dead since Day 504. What people have of him: a charm at a daughter's wrist, or in Kazuma's drawer; a school uniform behind the last door of the Cellar of Kings"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 14,
    "carries": "a staff, a charm"
   },
   {
    "from": 15,
    "to": 17,
    "carries": "a staff, a charm"
   },
   {
    "from": 18,
    "to": 20,
    "carries": "the letter to Mum"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 14,
    "where": "a throne that's bad for the back"
   },
   {
    "from": 15,
    "to": 17,
    "where": "a throne that's bad for the back"
   },
   {
    "from": 18,
    "to": 20,
    "where": "nothing owed any more"
   }
  ],
  "pictures": []
 },
 "Yumiko Satou": {
  "words": [
   "Yumiko",
   "Kazuma's mother",
   "Kazuma's mom"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Masato Satou": {
  "words": [
   "Masato",
   "Kazuma's father",
   "Kazuma's dad"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Takuya Satou": {
  "words": [
   "Takuya",
   "Kazuma's brother",
   "Kazuma's little brother"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Grandmother Satou": {
  "words": [
   "Grandmother Satou",
   "Kazuma's grandmother",
   "Kazuma's grandma"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Saki Minase": {
  "words": [
   "Saki",
   "Minase",
   "the childhood friend"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Ryouji Kurokawa": {
  "words": [
   "Ryouji",
   "Kurokawa",
   "the guy with the motorbike"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Nao Fujimori": {
  "words": [
   "Nao",
   "Fujimori",
   "the girl from the crossing"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Mr Oosawa": {
  "words": [
   "Oosawa",
   "the tractor driver",
   "the farmer with the tractor"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Tofu Knight": {
  "words": [
   "Tofu Knight",
   "TofuKnight",
   "the guild leader online"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Nurse Kanda": {
  "words": [
   "Kanda",
   "the night nurse"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "The shop owner, Mr Hino": {
  "words": [
   "Hino",
   "the game shop owner"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Mrs Mitsurugi": {
  "words": [
   "Mrs Mitsurugi",
   "Mitsurugi's mother"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "The Angel at the Desk": {
  "words": [
   "the angel at the desk",
   "the angel who took over",
   "Aqua's stand-in"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Augusta Dustiness": {
  "words": [
   "Augusta",
   "Darkness's mother",
   "Lady Dustiness's mother"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "The King of Belzerg": {
  "words": [
   "the king of Belzerg",
   "His Majesty",
   "Iris's father"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "The Queen Mother Elfriede": {
  "words": [
   "Elfriede",
   "the queen mother"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Prince Jatice, up close": {
  "words": [
   "Prince Jatice",
   "Lord Jatice"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "The Demon King's Daughter": {
  "words": [
   "the demon king's daughter",
   "the king's daughter with the army",
   "Shizu"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "The chief of the Crimson clan": {
  "words": [
   "the chief of the Crimson clan",
   "the clan chief",
   "the chief of the clan",
   "Yunyun's father"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Yunyun's mother": {
  "words": [
   "Yunyun's mother",
   "the chief's wife"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Funifura's little brother": {
  "words": [
   "Funifura's brother",
   "Funifura's little brother"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Rosalind Alexei": {
  "words": [
   "Rosalind",
   "Alderp's wife",
   "Balter's mother"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Wiz's old party": {
  "words": [
   "Wiz's old party",
   "Wiz's old friends",
   "the party of the Ice Witch"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Elena, Khiel's lady": {
  "words": [
   "Khiel's wife",
   "Khiel's lady",
   "the king's concubine"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Aigis's last master": {
  "words": [
   "Aigis's last master",
   "the one who wore Aigis"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "The branch master": {
  "words": [
   "the branch master",
   "the guild master of Axel"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Luna's mother": {
  "words": [
   "Luna's mother",
   "Luna's mum"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Rin's father": {
  "words": [
   "Rin's father",
   "Rin's dad"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "The lady with the white dragon": {
  "words": [
   "the lady with the white dragon",
   "Dust's princess"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Baroness Sinfonia": {
  "words": [
   "Baroness Sinfonia",
   "Claire's mother"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Rain's family": {
  "words": [
   "Rain's family",
   "Rain's parents"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Sena's superior": {
  "words": [
   "Sena's superior",
   "the chief prosecutor"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Zesta's mother": {
  "words": [
   "Zesta's mother"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Cecily's parents": {
  "words": [
   "Cecily's parents",
   "Cecily's family"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Old Benno": {
  "words": [
   "Benno",
   "Old Benno"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Marthe Quill": {
  "words": [
   "Marthe",
   "Marthe Quill"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Pip Harrow": {
  "words": [
   "Pip",
   "Pip Harrow"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Doctor Ambrose Vell": {
  "words": [
   "Ambrose",
   "Doctor Vell"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Gerda Stonehand": {
  "words": [
   "Gerda",
   "Gerda Stonehand"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Silas Crane": {
  "words": [
   "Silas",
   "Silas Crane"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Lieselotte": {
  "words": [
   "Lieselotte",
   "the café's older sister"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Oskar and Ingrid Fell": {
  "words": [
   "Oskar Fell",
   "Ingrid Fell",
   "the Fells"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Tamsin Reed": {
  "words": [
   "Tamsin",
   "Tamsin Reed"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Bram Oldcastle": {
  "words": [
   "Bram",
   "Bram Oldcastle"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Vesper": {
  "words": [
   "Vesper"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Corvin Ash": {
  "words": [
   "Corvin",
   "Corvin Ash"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Hildegard Prym": {
  "words": [
   "Prym",
   "the inspector of the savings office"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Cornelius Vatch": {
  "words": [
   "Vatch",
   "the ringmaster",
   "Cornelius"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Old Gulp": {
  "words": [
   "Old Gulp",
   "Gulp the king toad"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Marshal Osric Bellamont": {
  "words": [
   "Marshal Bellamont",
   "Bellamont",
   "the Marshal"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Chancellor Toft": {
  "words": [
   "Toft",
   "Chancellor Toft",
   "the old imp"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Perrier": {
  "words": [
   "Perrier",
   "the red lady"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Grumm": {
  "words": [
   "Grumm",
   "the demons' cook"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Tabulariel": {
  "words": [
   "Tabulariel",
   "the auditing angel",
   "Tabby"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Regina": {
  "words": [
   "Regina",
   "goddess of puppets",
   "the goddess of revenge"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Princess Leonor": {
  "words": [
   "Princess Leonor",
   "Leonor"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Faitfore": {
  "words": [
   "Faitfore",
   "the white dragon"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Burton": {
  "words": [
   "Burton",
   "Professor Burton"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Karen Donnelly": {
  "words": [
   "Karen Donnelly",
   "Lady Donnelly",
   "Miss Donnelly"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Lolierina": {
  "words": [
   "Lolierina",
   "the deputy chief of police"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Zatou Ozuma": {
  "words": [
   "Zatou Ozuma",
   "Ozuma"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Carmilla": {
  "words": [
   "Carmilla",
   "the shy vampire"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Host": {
  "words": [
   "the forest demon",
   "Lady Wolbach's servant",
   "Host"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Arnes": {
  "words": [
   "Arnes",
   "the demon in the hood"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Rex": {
  "words": [
   "Rex",
   "Rex and his party",
   "Sophie and Terry"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Clarice": {
  "words": [
   "Clarice",
   "the beginner in chain mail"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Agnes Weatherby": {
  "words": [
   "Agnes Weatherby",
   "the widow with the map"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Fitch": {
  "words": [
   "Fitch",
   "the boy with the ledger"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Sister Perpetua": {
  "words": [
   "Sister Perpetua",
   "the nun who bets"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Hobb Tinderley": {
  "words": [
   "Hobb Tinderley",
   "the lamplighter"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Isolde Farrow": {
  "words": [
   "Isolde Farrow",
   "the retired hero"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Dunstan Vole": {
  "words": [
   "Dunstan Vole",
   "the tax collector's assistant"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Nettle": {
  "words": [
   "the slime keeper",
   "Nettle"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Father Gladwin": {
  "words": [
   "Father Gladwin",
   "the priest who lost his faith"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Captain Rook Marsden": {
  "words": [
   "Captain Rook Marsden",
   "Rook Marsden",
   "Captain Marsden",
   "the river captain"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Sepp and Vroni": {
  "words": [
   "Sepp and Vroni",
   "the two rival innkeepers"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Ulla of the Low Bell": {
  "words": [
   "Ulla of the Low Bell",
   "Ulla",
   "the bell diver"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Ser Tobias Lark": {
  "words": [
   "Tobias Lark",
   "the knight without an order"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Madame Orsolya": {
  "words": [
   "Madame Orsolya",
   "the matchmaker of Elroad"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Ishmael Dray": {
  "words": [
   "Ishmael Dray",
   "the smuggler with a conscience"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Wilhelmina Stock": {
  "words": [
   "Wilhelmina Stock",
   "the war widow of the front"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Corporal Ember": {
  "words": [
   "Corporal Ember",
   "the deserter from the other side"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Miyo of the Long Road": {
  "words": [
   "Miyo of the Long Road",
   "Miyo"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Quillon Ferreday": {
  "words": [
   "Quillon Ferreday",
   "the map-maker who's never been anywhere"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Berengar and the Goat": {
  "words": [
   "Berengar",
   "the goatherd above Arcanletia"
  ],
  "looks": [],
  "hand": [],
  "homes": [],
  "pictures": []
 },
 "Headmaster": {
  "words": [
   "Headmaster",
   "the principal of the academy",
   "old principal"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "the hat, the robe, orange glasses"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a rod, a bookmark, a bulb"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "above the assembly hall"
   }
  ],
  "pictures": []
 },
 "Pucchin": {
  "words": [
   "Pucchin",
   "Megumin's old teacher"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "tunic, boots, a cape on the hook"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "chalk, a rod, red ink"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "behind the school"
   }
  ],
  "pictures": []
 },
 "Kaikai": {
  "words": [
   "Kaikai"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a robe over a nightshirt"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a pillow, a wand"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the dark room"
   }
  ],
  "pictures": []
 },
 "Sakiberii": {
  "words": [
   "Sakiberii"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "the short cape, sleeves inked"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a tin of change, a bell"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "above the stall"
   }
  ],
  "pictures": []
 },
 "Sansara": {
  "words": [
   "Sansara"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a long robe, the ears"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a brush, bread, bandages"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the house by the bear wood"
   }
  ],
  "pictures": []
 },
 "Poritan": {
  "words": [
   "Poritan"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a pinned-up robe, good boots"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a satchel of letters"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "by the window"
   }
  ],
  "pictures": []
 },
 "Makaromi": {
  "words": [
   "Makaromi"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a buttoned robe, sleeve guards"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "ink, glasses, a ledger"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the archive"
   }
  ],
  "pictures": []
 },
 "Chakamiya": {
  "words": [
   "Chakamiya",
   "the baker of the Crimson village"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "baker's whites, a cape for the round"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a peel, a jar, flour"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "behind the oven"
   }
  ],
  "pictures": []
 },
 "Shikobei": {
  "words": [
   "Shikobei",
   "the fisherman of the Crimson village"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "fisherman's dress, goggles"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "rod, net, a tin of worms"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the hut on stilts"
   }
  ],
  "pictures": []
 },
 "Torosuke": {
  "words": [
   "Torosuke",
   "the owner of the Deadly Poison"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "waistcoat, long apron"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a cloth, a notebook of curses"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "above the café"
   }
  ],
  "pictures": []
 },
 "Pekonyan": {
  "words": [
   "Pekonyan",
   "the ghost of the Crimson village"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a dusty travelling robe"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "nothing he can hold"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "beside the rock"
   }
  ],
  "pictures": []
 },
 "Hyanhyan": {
  "words": [
   "Hyanhyan",
   "Lady Mead Sumer",
   "Lady Sumer"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "dark silk, long gloves, a fan"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a fan, a key on a chain"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the manor"
   }
  ],
  "pictures": []
 },
 "Ruffian": {
  "words": [
   "Ruffian",
   "the Ruffian",
   "the man with the mohawk",
   "the mohawk man"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "braces, spiked shoulders, no shirt"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a mug, a needle case he denies"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "behind the loom"
   }
  ],
  "pictures": []
 },
 "Galil": {
  "words": [
   "Galil"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "mask, shoulder plate"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a warhammer"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the inn, ground floor"
   }
  ],
  "pictures": []
 },
 "Heinz": {
  "words": [
   "Heinz"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "long black coat"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a katana, a comb"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "an attic"
   }
  ],
  "pictures": []
 },
 "Sedol": {
  "words": [
   "Sedol"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "brown vest, grey boots"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "an axe, chalk for his grip"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "above the barber's"
   }
  ],
  "pictures": []
 },
 "Morgan": {
  "words": [
   "Morgan"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "hat, chaps, spurs"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "beans, a knife, a ball"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the stable loft"
   }
  ],
  "pictures": []
 },
 "Sakamaki": {
  "words": [
   "Sakamaki"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "poncho, bandana"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a mouth organ, a straw"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the loft, far end"
   }
  ],
  "pictures": []
 },
 "Ran": {
  "words": [
   "-",
   "Ran"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "overalls, scarf"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "an autograph book, a purse from the Guild"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "a shared room"
   }
  ],
  "pictures": []
 },
 "Seris": {
  "words": [
   "Seris"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "light armour, blue tunic"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "sword, charm, a rag for polishing"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "behind the church"
   }
  ],
  "pictures": []
 },
 "Angie": {
  "words": [
   "Angie"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "mended armour, a big coat"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "an unlit cigar, runes in chalk"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "a packed room"
   }
  ],
  "pictures": []
 },
 "Darkstalker": {
  "words": [
   "Darkstalker"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "black wrappings, a mask"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "knives, a notebook, a spare purse for Aqua"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "a roof"
   }
  ],
  "pictures": []
 },
 "Assassin": {
  "words": [
   "-",
   "Assassin"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "black, collar open"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "one knife, dried fish"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the sunny flat"
   }
  ],
  "pictures": []
 },
 "Ein": {
  "words": [
   "Ein"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "leather, mail, a sash"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "an axe, bandages, a folded notice"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the shared house"
   }
  ],
  "pictures": []
 },
 "Jack": {
  "words": [
   "Jack the elf",
   "Jack"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a moss cloak"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a bow, a small knife"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "by the open window"
   }
  ],
  "pictures": []
 },
 "Lott": {
  "words": [
   "Lott"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "padded jacket, that scarf"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a spear, a pencil"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the smallest room"
   }
  ],
  "pictures": []
 },
 "Thomas": {
  "words": [
   "Thomas",
   "the nervous priest"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "robes, singed hem"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "bandages, counted"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "beside the kitchen"
   }
  ],
  "pictures": []
 },
 "Megumi": {
  "words": [
   "Megumi"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "an ironed robe and hat"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a wand, a handkerchief, a page"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the inn, by the lamp"
   }
  ],
  "pictures": []
 },
 "Acure": {
  "words": [
   "Acure",
   "Acua"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a white and blue robe"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a wooden charm, a gold coin"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the inn"
   }
  ],
  "pictures": []
 },
 "Rakless": {
  "words": [
   "Rakless",
   "Luckless"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "Crusader's plate"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "sword, shield, a key"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the inn, by the door"
   }
  ],
  "pictures": []
 },
 "Brad": {
  "words": [
   "Brad",
   "Wiz's old swordsman"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "apron, rolled sleeves"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a wooden sword, a shopping list"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "at home"
   }
  ],
  "pictures": []
 },
 "Rosary": {
  "words": [
   "Rosary",
   "Wiz's old priestess"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "dress, robe, apron"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a talisman, a dented amulet"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "at home"
   }
  ],
  "pictures": []
 },
 "Yukinori": {
  "words": [
   "Yukinori"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a travel coat, in the pictures"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a small book"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "under the stone"
   }
  ],
  "pictures": []
 },
 "Karen of the old party": {
  "words": [
   "Karen of the old party",
   "Karen and Yukinori",
   "Yukinori and Karen",
   "Wiz's friend Karen"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "mail and a green cloak, in the pictures"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a pair of small gloves"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "under the stone"
   }
  ],
  "pictures": []
 },
 "Maris": {
  "words": [
   "Maris",
   "Sister Maris"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "robe, veil"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "keys, a ladle"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "behind the vestry"
   }
  ],
  "pictures": []
 },
 "Michael": {
  "words": [
   "Michael the wine merchant",
   "Michael's wine shop",
   "Michael"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "leather apron"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a tasting cup, a slate of debts"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "over the shop"
   }
  ],
  "pictures": []
 },
 "Joseph": {
  "words": [
   "Joseph the farmer",
   "farmer Joseph",
   "Joseph"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "straw hat, braces"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a hoe, a cushion"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the cottage"
   }
  ],
  "pictures": []
 },
 "Norris": {
  "words": [
   "Norris the guard",
   "Norris"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "red coat, helmet"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a halberd, a lantern, the book"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the guardroom"
   }
  ],
  "pictures": []
 },
 "Abram Tranzam": {
  "words": [
   "Abram",
   "Lord Tranzam",
   "Lord Abram"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a plum coat, a black band"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a handkerchief, a tuning key"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the Tranzam house"
   }
  ],
  "pictures": []
 },
 "Pickles Tranzam": {
  "words": [
   "Pickles",
   "old Lord Tranzam",
   "the Tranzam ghost"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a ribbon"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "nothing; he's a bear"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the Tranzam house, till Day 84"
   }
  ],
  "pictures": []
 },
 "Akudo": {
  "words": [
   "Akudo",
   "Lord Akudo"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "brocade, curls"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a cane with a fur grip"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "an inn's best room"
   }
  ],
  "pictures": []
 },
 "Auleep": {
  "words": [
   "Auleep",
   "Lord Auleep",
   "Baron Auleep"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "gold stripes, white gloves"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a small key, a packed bag"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the town house; later a cell"
   }
  ],
  "pictures": []
 },
 "Potemkin": {
  "words": [
   "Potemkin",
   "Punchin' Potemkin"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "top hat, tailcoat, in bronze"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "his fists"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "a plinth"
   }
  ],
  "pictures": []
 },
 "Klein Gilbert": {
  "words": [
   "Klein-sensei",
   "Klein Gilbert",
   "Gilbert Klein",
   "the painter Klein"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a paint-stiff coat, a scarf"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a sketchbook, red"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "an inn with north light"
   }
  ],
  "pictures": []
 },
 "Helmet Guy": {
  "words": [
   "Helmet Guy",
   "the Helmet Guy",
   "the man in the helmet"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "brocade, the helmet"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a spear, a folding stool"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the cold house"
   }
  ],
  "pictures": []
 },
 "White Robe": {
  "words": [
   "White Robe",
   "the White Robe",
   "the gatekeeper in white",
   "the strongest wizard in the world"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "white mask, robe, wings"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a white staff, a speech"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "over the gate"
   }
  ],
  "pictures": []
 },
 "Nos": {
  "words": [
   "Nos the dark knight",
   "Nos"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "black plate; in Axel a shirt"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a longsword, a string for the cats"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the dormitory; later a cell"
   }
  ],
  "pictures": []
 },
 "Shuten": {
  "words": [
   "Shuten",
   "the ogre chief"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "tiger skin, beads"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a gourd, an iron club"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the camp"
   }
  ],
  "pictures": []
 },
 "Swatinaze": {
  "words": [
   "Swatinaze",
   "Swatti"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a festival dress"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a flower, a net"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the round hut"
   }
  ],
  "pictures": []
 },
 "Amaryllis": {
  "words": [
   "Amaryllis"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a borrowed face, a ribbon"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a leash"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "floor thirteen"
   }
  ],
  "pictures": []
 },
 "Vampire Ancestor": {
  "words": [
   "Vampire Ancestor",
   "the Vampire Ancestor",
   "the first vampire",
   "the Ancestor of vampires"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "cape, red lining; later a straw hat"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a watering can"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the bottom floor; later a cottage"
   }
  ],
  "pictures": []
 },
 "Dungeon Master": {
  "words": [
   "the Dungeon Master of the tower",
   "the snake-haired woman",
   "the tower's mistress",
   "Dungeon Master"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a builder's apron, smoked glasses"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "plans, a pot of paste"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the top floor"
   }
  ],
  "pictures": []
 },
 "Wolfgang Crow": {
  "words": [
   "Wolfgang Crow",
   "Lord Crow",
   "Lord Wolfgang"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "evening dress"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a dead candelabrum"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the cave, till Day 79"
   }
  ],
  "pictures": []
 },
 "The Destroyer's engineer": {
  "words": [
   "the Doctor from Noise",
   "the Destroyer's engineer",
   "the Destroyer's builder",
   "the mad scientist of Noise"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a lab coat, sandals, in the drawings"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a pencil, instant noodles"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the chair, till Day 82"
   }
  ],
  "pictures": []
 },
 "Shack the Ripper": {
  "words": [
   "Shack the Ripper",
   "Shack's sword"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "top hat, overcoat, in the picture"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a cursed sword"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the grave"
   }
  ],
  "pictures": []
 },
 "Succubus receptionist": {
  "words": [
   "succubus receptionist",
   "the succubus receptionist",
   "the café's receptionist",
   "the succubus at the desk",
   "the pink-haired succubus"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "silk and a jacket; by day a plain dress, a hat"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "forms, pens, a crystal ball for emergencies"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "over the café"
   }
  ],
  "pictures": []
 },
 "Jarippa": {
  "words": [
   "Jarippa"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a silk collar"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a bone"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the best inn's hearth"
   }
  ],
  "pictures": []
 },
 "Melvillei": {
  "words": [
   "Melvillei"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a bow"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "nothing"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the pond by the mansion; later the river"
   }
  ],
  "pictures": []
 },
 "Minomonzaburoo": {
  "words": [
   "Minomonzaburoo",
   "the baby minotaur"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a collar"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "a ball"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the hut; later home"
   }
  ],
  "pictures": []
 },
 "Wolfgang Siegwald": {
  "words": [
   "Wolfgang Siegwald",
   "Siegwald",
   "the tiger cub",
   "Jake"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "a sash"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "the end of a sash"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "the mansion till Day 133; then the wood"
   }
  ],
  "pictures": []
 },
 "Deadscream Bloody Mary": {
  "words": [
   "Deadscream",
   "Dead Scream",
   "Bloody Mary"
  ],
  "looks": [
   {
    "from": 1,
    "to": 20,
    "wears": "leaves, a pot"
   }
  ],
  "hand": [
   {
    "from": 1,
    "to": 20,
    "carries": "roots"
   }
  ],
  "homes": [
   {
    "from": 1,
    "to": 20,
    "where": "behind the mansion; later at Megumin's parents'"
   }
  ],
  "pictures": []
 }
};
const PLACES = [
 {
  "name": "Adventurers Guild",
  "sign": "Adventurers Guild",
  "also": [
   "Guild Hall"
  ],
  "x": 67.0,
  "y": 116.0,
  "down": true,
  "now": [
   {
    "from": 1,
    "to": 1,
    "text": "Beginners by the dozen, cabbage season, cheap beer. After Day 25 the board has only red slips and people play cards for pebbles."
   },
   {
    "from": 2,
    "to": 2,
    "text": "Half empty: whoever's got money hibernates. Whoever hasn't sits near the stove. On Day 82 the siren, and everybody's on their feet."
   },
   {
    "from": 3,
    "to": 3,
    "text": "Whispering when four people come in. By Day 106 cheering, and the same people explain they'd always known."
   },
   {
    "from": 4,
    "to": 5,
    "text": "Spring slips, spring colds. One hears that a mask is selling good things in a bad shop."
   },
   {
    "from": 6,
    "to": 7,
    "text": "Posters of a masked thief. In arc 7 there's a table nobody sits at. On Day 243 the whole hall goes hydra hunting; on Day 259 they've all been paid to stand in a church and look the other way."
   },
   {
    "from": 8,
    "to": 8,
    "text": "Fans, straw hats, cicada nets. A festival office in the corner with a very pleased adviser in it."
   },
   {
    "from": 9,
    "to": 10,
    "text": "Pilgrims queue at the counter for a goddess and are sent to a church. Harvest drinks."
   },
   {
    "from": 11,
    "to": 11,
    "text": "Not one slip on the board by the end: forty grown adventurers have worked for a girl of twelve who clapped."
   },
   {
    "from": 12,
    "to": 13,
    "text": "On Day 396 suddenly empty, all doors open: tax. In arc 13 gem dust on the floor and everybody knows about Wiz."
   },
   {
    "from": 14,
    "to": 14,
    "text": "Uneasy. Beasts that belong elsewhere are seen near the town."
   },
   {
    "from": 15,
    "to": 15,
    "text": "Everybody's kind to a priest in white, in the same words. Nobody drinks with Kazuma. It gets loud again after Day 474."
   },
   {
    "from": 16,
    "to": 17,
    "text": "Lessons at every table: they're teaching him what they can do. Then a war office; on Day 505 the longest night it's had."
   },
   {
    "from": 18,
    "to": 18,
    "text": "One slip on the board. Chairs on tables. An inspector at window two with a lamp of her own. After Day 588 it smells of cabbage."
   },
   {
    "from": 19,
    "to": 20,
    "text": "Two boards: one for monsters, one for SMALL THINGS, and the second's always full. A framed leaf. In arc 20 a notice looking for people whom Aqua's helped."
   }
  ],
  "pictures": []
 },
 {
  "name": "Main Gate",
  "sign": "Main Gate",
  "also": [
   "the Gate"
  ],
  "x": 50.0,
  "y": 138.0,
  "down": true,
  "now": [
   {
    "from": 1,
    "to": 1,
    "text": "Two guards; from Day 34 four. Dead leaves, a black horse's hoofprints that the rain won't take."
   },
   {
    "from": 2,
    "to": 3,
    "text": "Snow against the leaves. Rebuilt after Day 82, all in one week."
   },
   {
    "from": 4,
    "to": 14,
    "text": "Open from six to ten. Carts, dust, pilgrims from arc 9 on."
   },
   {
    "from": 15,
    "to": 17,
    "text": "Double guard. In arc 17 sandbags, a spear in the hand of somebody one hadn't expected; and a penguin in front of the gate who's the town's ambassador."
   },
   {
    "from": 18,
    "to": 18,
    "text": "Striped tents on the meadow. Black and gold hunters where the guards used to yawn. On Day 588 nets, all along the wall."
   },
   {
    "from": 19,
    "to": 20,
    "text": "A sign in two scripts. The guards have learnt \"good morning\" in the northern tongue and use it on everybody."
   }
  ],
  "pictures": []
 },
 {
  "name": "Main Square",
  "sign": "Main Square",
  "also": [
   "Market",
   "Shopping Street"
  ],
  "x": 50.0,
  "y": 116.0,
  "down": false,
  "now": [
   {
    "from": 1,
    "to": 1,
    "text": "Cabbages in cages; prices drop on Day 22."
   },
   {
    "from": 2,
    "to": 3,
    "text": "Braziers, thin stalls, hot chestnuts."
   },
   {
    "from": 4,
    "to": 7,
    "text": "Stalls out again. In arc 7 rain for weeks, awnings like bellies."
   },
   {
    "from": 8,
    "to": 8,
    "text": "Lanterns. Two stages, two goddesses, one adviser."
   },
   {
    "from": 9,
    "to": 14,
    "text": "A new statue under a cloth, since nobody's agreed whose face it'll have."
   },
   {
    "from": 15,
    "to": 17,
    "text": "Ice where there wasn't any yesterday, always outside one priest's inn. Later, bandages by the crate; then confetti."
   },
   {
    "from": 18,
    "to": 18,
    "text": "Brass plaques on half the doors: PEACE OF MIND. The other half has bolts."
   },
   {
    "from": 19,
    "to": 20,
    "text": "Holes where the plaques were. A pastry stall run by somebody with horns; the queue goes round the fountain."
   }
  ],
  "pictures": []
 },
 {
  "name": "Kazuma's Mansion",
  "sign": "Kazuma's Mansion",
  "also": [
   "Mansion"
  ],
  "x": 26.0,
  "y": 103.0,
  "down": false,
  "now": [
   {
    "from": 1,
    "to": 1,
    "text": "Empty, shuttered. Neighbours hear a child cry."
   },
   {
    "from": 2,
    "to": 2,
    "text": "Theirs from Day 76. Dust sheets, dolls that move, the first fire."
   },
   {
    "from": 3,
    "to": 5,
    "text": "Bailiffs have been in it, then a thank-you letter on the wall. A heated table."
   },
   {
    "from": 6,
    "to": 7,
    "text": "Closed for weeks; then rain on the windows and one chair too many. From Day 259 none."
   },
   {
    "from": 8,
    "to": 10,
    "text": "Windows open, an egg that's a chick, a cat on top of the cupboard for safety."
   },
   {
    "from": 11,
    "to": 14,
    "text": "Annexed by Aqua, reconquered. A vegetable plot. Guests: a girl of twelve who eats, a girl who says Mama."
   },
   {
    "from": 15,
    "to": 15,
    "text": "Too quiet. From Day 485 one room's tidy, and there's a note."
   },
   {
    "from": 16,
    "to": 17,
    "text": "A house with four plates and no singing. From Day 506 noise again, and a queue of people who want to touch the door."
   },
   {
    "from": 18,
    "to": 18,
    "text": "Empty by day, for the first time: they've all got jobs but one. Four aprons on four hooks."
   },
   {
    "from": 19,
    "to": 19,
    "text": "Two delegations, one bathroom. Boots in the hall in order of rank. From Day 632 boards for windows. The shed's a throne room."
   },
   {
    "from": 20,
    "to": 20,
    "text": "An angel in the best room. A red envelope that won't burn. A list on the pantry door, twelve lines. On Day 716 the back door sticks."
   }
  ],
  "pictures": []
 },
 {
  "name": "Wiz's Magical Item Shop",
  "sign": "Magical Item Shop",
  "also": [
   "Wiz's Shop",
   "Magic Shop"
  ],
  "x": 27.0,
  "y": 113.0,
  "down": true,
  "now": [
   {
    "from": 1,
    "to": 2,
    "text": "No customers, no dust. Tea."
   },
   {
    "from": 3,
    "to": 7,
    "text": "From Day 107 a masked man in an apron. Queues, for the first time, on days when she's not allowed to order."
   },
   {
    "from": 8,
    "to": 12,
    "text": "Swimwear, lighters, laughing masks: they sell. Behind them her own shelf, which doesn't."
   },
   {
    "from": 13,
    "to": 13,
    "text": "Hearts of icing in the window, somebody's idea. From Day 431 CLOSED, and bowls of soup on the step."
   },
   {
    "from": 14,
    "to": 17,
    "text": "Antidotes at five times the price. From Day 489 a note: \"Back soon. We've gone to a dungeon.\""
   },
   {
    "from": 18,
    "to": 20,
    "text": "Exploding goods at half price since peace broke out. On the third shelf in the cellar a jar: DO NOT BUY."
   }
  ],
  "pictures": []
 },
 {
  "name": "Eris Church",
  "sign": "Eris Church",
  "also": [
   "Church of Eris"
  ],
  "x": 48.0,
  "y": 106.0,
  "down": false,
  "now": [
   {
    "from": 1,
    "to": 6,
    "text": "Soup at noon. A blonde Crusader in the third pew on Sundays."
   },
   {
    "from": 7,
    "to": 7,
    "text": "White flowers for Day 259. By noon of that day: water, a crater, banknotes."
   },
   {
    "from": 8,
    "to": 20,
    "text": "From arc 9 on pilgrims: a goddess was seen in this town."
   }
  ],
  "pictures": []
 },
 {
  "name": "Axis Branch Church",
  "sign": "Axis Branch",
  "also": [
   "Axis Church in Axel"
  ],
  "x": 28.0,
  "y": 123.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Cemetery",
  "sign": "Cemetery",
  "also": [
   "Graveyard"
  ],
  "x": 12.0,
  "y": 141.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Police Station",
  "sign": "Police Station",
  "also": [
   "the Cells",
   "Jail"
  ],
  "x": 75.0,
  "y": 125.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Dustiness House",
  "sign": "Dustiness House",
  "also": [
   "Dustiness Manor"
  ],
  "x": 79.0,
  "y": 104.0,
  "down": true,
  "now": [
   {
    "from": 1,
    "to": 6,
    "text": "A quiet house whose daughter's \"away\"."
   },
   {
    "from": 7,
    "to": 7,
    "text": "Shutters closed, a sick man, carriages with a crest that isn't theirs."
   },
   {
    "from": 8,
    "to": 20,
    "text": "Clerks on the stairs, a queue in the garden; the town is run from here and it shows on the carpet."
   }
  ],
  "pictures": []
 },
 {
  "name": "Lord's Manor",
  "sign": "Lord's Manor",
  "also": [
   "Alderp's Mansion"
  ],
  "x": 60.0,
  "y": 98.0,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Orphanage",
  "sign": "Orphanage",
  "also": [],
  "x": 50.0,
  "y": 126.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Stables",
  "sign": "Stables",
  "also": [
   "Stable"
  ],
  "x": 58.5,
  "y": 132.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Back Alley",
  "sign": "Back Alley",
  "also": [
   "the Shop Without a Sign"
  ],
  "x": 36.0,
  "y": 131.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Coach Station",
  "sign": "Coach Station",
  "also": [
   "the Coaches"
  ],
  "x": 74.0,
  "y": 141.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "the Plains",
  "sign": "Plains",
  "also": [
   "Forest",
   "the Road",
   "Fields"
  ],
  "x": 50.0,
  "y": 150.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Khiel's Dungeon",
  "sign": "Khiel's Dungeon",
  "also": [
   "Keele's Dungeon"
  ],
  "x": 18.0,
  "y": 88.0,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Lake",
  "sign": "the Lake",
  "also": [
   "Lake"
  ],
  "x": 86.0,
  "y": 147.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Ruined Castle",
  "sign": "Ruined Castle",
  "also": [
   "the Hill"
  ],
  "x": 80.0,
  "y": 88.0,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Arcanletia",
  "sign": "Arcanletia",
  "also": [],
  "x": 30.0,
  "y": 55.0,
  "down": true,
  "now": [
   {
    "from": 1,
    "to": 3,
    "text": "Full of steam and guests."
   },
   {
    "from": 4,
    "to": 4,
    "text": "People leave the baths with rashes. Prayers, louder. After Day 165 clear water, cold faces, a bill."
   },
   {
    "from": 5,
    "to": 15,
    "text": "Bathhouses sell plain hot water and say it's holy. It is."
   },
   {
    "from": 16,
    "to": 17,
    "text": "The church is on the march, in carts, singing. A dark-haired prisoner's found by a lake, and cared for."
   },
   {
    "from": 18,
    "to": 20,
    "text": "The faithful are back and louder. In arc 20 all the bells, and forty choirs practising one witness statement. From Day 730 there's a shelf in the cathedral with a name on it nobody can place."
   }
  ],
  "pictures": []
 },
 {
  "name": "Crimson Magic Village",
  "sign": "Crimson Magic Village",
  "also": [
   "Crimson Village"
  ],
  "x": 36.0,
  "y": 27.0,
  "down": false,
  "now": [
   {
    "from": 1,
    "to": 4,
    "text": "Peace. That is: smoke, thunder, applause."
   },
   {
    "from": 5,
    "to": 5,
    "text": "An army camps outside and is beaten daily before tea. On Day 178 it's ruins, on Day 181 it's a village again."
   },
   {
    "from": 6,
    "to": 13,
    "text": "New roofs. In arc 11 an attack by the Demon King's daughter, of which they speak as of a good concert."
   },
   {
    "from": 14,
    "to": 14,
    "text": "Snow on request. Trials, bangs in the wood every night, a light in the one cell."
   },
   {
    "from": 15,
    "to": 17,
    "text": "Half of them have gone to the capital's wall in their best cloaks."
   },
   {
    "from": 18,
    "to": 20,
    "text": "A chief who answers letters. A poster on every wall: OUR OWN DEMON KING. School's still school."
   }
  ],
  "pictures": []
 },
 {
  "name": "Capital",
  "sign": "the Capital",
  "also": [
   "Capital"
  ],
  "x": 48.0,
  "y": 42.0,
  "down": true,
  "now": [
   {
    "from": 1,
    "to": 5,
    "text": "Known in Axel from newspapers."
   },
   {
    "from": 6,
    "to": 6,
    "text": "Posters of a masked thief. On Day 196 a dawn attack, beaten by breakfast."
   },
   {
    "from": 7,
    "to": 14,
    "text": "Siren drill on Wednesdays. The front's nearer than the papers say."
   },
   {
    "from": 15,
    "to": 17,
    "text": "Closed shutters, full armouries. On Day 504 the wall holds till sunset."
   },
   {
    "from": 18,
    "to": 20,
    "text": "Flags in, scaffolding out. Soldiers with nothing to do plant onions along the wall."
   }
  ],
  "pictures": []
 },
 {
  "name": "Royal Castle",
  "sign": "Royal Castle",
  "also": [
   "the Castle in the Capital"
  ],
  "x": 58.0,
  "y": 36.0,
  "down": false,
  "now": [
   {
    "from": 1,
    "to": 5,
    "text": "Nobody from Axel gets past the gate."
   },
   {
    "from": 6,
    "to": 6,
    "text": "A guest who won't leave. Laughter behind the third door on the right."
   },
   {
    "from": 7,
    "to": 10,
    "text": "Quiet again. Somebody's been practising a board game by herself."
   },
   {
    "from": 11,
    "to": 11,
    "text": "The guest's back, in silk, till Day 378."
   },
   {
    "from": 12,
    "to": 17,
    "text": "A rope is missing from the stores. From arc 15 on armour in the corridors, one of them talking."
   },
   {
    "from": 18,
    "to": 20,
    "text": "Fewer guards, more clerks. A princess's desk with two cups. A savings office with a very bright lamp."
   }
  ],
  "pictures": []
 },
 {
  "name": "Fortress",
  "sign": "the Fortress",
  "also": [
   "Fortress"
  ],
  "x": 70.0,
  "y": 24.0,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Count's Castle",
  "sign": "Count's Castle",
  "also": [
   "Zeeleschilt Castle"
  ],
  "x": 14.0,
  "y": 45.0,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Casino District",
  "sign": "Casino District",
  "also": [
   "Casino"
  ],
  "x": 82.0,
  "y": 53.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Elroad Palace",
  "sign": "Elroad Palace",
  "also": [
   "Palace of Elroad"
  ],
  "x": 88.0,
  "y": 49.0,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Demon King's Castle",
  "sign": "Demon King's Castle",
  "also": [],
  "x": 50.0,
  "y": 8.0,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "World's Deepest Dungeon",
  "sign": "Deepest Dungeon",
  "also": [],
  "x": 88.0,
  "y": 19.0,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "White Room",
  "sign": "White Room",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Satou House",
  "sign": "Satou House",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Station Street",
  "sign": "Station Street",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Hinode Crossing",
  "sign": "Crossing",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Hinode University",
  "sign": "Hinode University",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Hinode Hospital",
  "sign": "Hinode Hospital",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Riverside Path",
  "sign": "Riverside Path",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Hinode Shrine",
  "sign": "Hinode Shrine",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Public Bathhouse",
  "sign": "Public Bathhouse",
  "also": [
   "Bathhouse"
  ],
  "x": 40.0,
  "y": 121.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Third Stair",
  "sign": "Third Stair",
  "also": [],
  "x": 58.0,
  "y": 132.5,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Training Ground",
  "sign": "Training Ground",
  "also": [],
  "x": 80.0,
  "y": 116.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Axel Gazette",
  "sign": "Gazette",
  "also": [],
  "x": 60.0,
  "y": 107.5,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Vell's Practice",
  "sign": "Vell's Practice",
  "also": [],
  "x": 37.0,
  "y": 98.0,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Noble Quarter",
  "sign": "Noble Quarter",
  "also": [
   "Upper Town"
  ],
  "x": 62.0,
  "y": 92.5,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Little Theatre",
  "sign": "Little Theatre",
  "also": [],
  "x": 60.0,
  "y": 122.5,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Waterworks",
  "sign": "Waterworks",
  "also": [],
  "x": 20.0,
  "y": 116.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Café with No Sign",
  "sign": "Café with No Sign",
  "also": [],
  "x": 45.0,
  "y": 135.5,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Kingsbridge",
  "sign": "Kingsbridge",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Royal Library",
  "sign": "Royal Library",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Knights' Barracks",
  "sign": "Knights' Barracks",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Axis Headquarters",
  "sign": "Axis Headquarters",
  "also": [
   "Grand Axis Church"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Lakeside Promenade",
  "sign": "Lakeside Promenade",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Crimson Academy",
  "sign": "Crimson Academy",
  "also": [
   "Red Prison"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Hyoizaburou's Workshop",
  "sign": "Hyoizaburou's Workshop",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Clan Sights",
  "sign": "Sword in the Stone",
  "also": [
   "Wishing Spring",
   "Clan Sights"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Bar Succubus Lingerie",
  "sign": "Succubus Lingerie",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Mint Street",
  "sign": "Mint Street",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Halfway Inn",
  "sign": "Halfway Inn",
  "also": [],
  "x": 40.0,
  "y": 62.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Crabwater",
  "sign": "Crabwater",
  "also": [],
  "x": 12.0,
  "y": 62.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Lastlight",
  "sign": "Lastlight",
  "also": [],
  "x": 62.0,
  "y": 12.0,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Greymoor Farm",
  "sign": "Greymoor Farm",
  "also": [],
  "x": 28.0,
  "y": 149.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Unlit Chapel",
  "sign": "Unlit Chapel",
  "also": [],
  "x": 66.0,
  "y": 66.0,
  "down": true,
  "now": [],
  "pictures": []
 },
 {
  "name": "Monster Nursery",
  "sign": "Monster Nursery",
  "also": [
   "Old Silver Mine"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Parade Meadow",
  "sign": "Parade Meadow",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Emperor's Field",
  "sign": "Emperor's Field",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Conference Room",
  "sign": "Conference Room",
  "also": [
   "the living room with the long table"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Cellar of Kings",
  "sign": "Cellar of Kings",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Archive of Unanswered Prayers",
  "sign": "Archive of Unanswered Prayers",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Heaven's Lower Court",
  "sign": "Heaven's Lower Court",
  "also": [
   "Lower Court"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Eyrie of Brydle",
  "sign": "Eyrie of Brydle",
  "also": [
   "Eyrie"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Saltmere",
  "sign": "Saltmere",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Ferry of the March",
  "sign": "Ferry of the March",
  "also": [
   "(?:Drowned March",
   "Beyond) → Ferry"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Highway to the City of Water",
  "sign": "Highway to the City of Water",
  "also": [
   "Highway"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Main Spring",
  "sign": "Main Spring",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Arcanletia Inn",
  "sign": "Arcanletia Inn",
  "also": [
   "Hot Spring Inn"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Guild of Arcanletia",
  "sign": "Guild of Arcanletia",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Little Eris Chapel",
  "sign": "Little Eris Chapel",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Woodland Trail",
  "sign": "Woodland Trail",
  "also": [
   "Forest Trail"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Mysterious Facility",
  "sign": "Mysterious Facility",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Tomb of the Dark God",
  "sign": "Tomb of the Dark God",
  "also": [
   "Dark God's Tomb"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Chief's House",
  "sign": "Chief's House",
  "also": [
   "Yunyun's (?:Home",
   "House)"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Snowfield Woods",
  "sign": "Snowfield Woods",
  "also": [
   "Snowfield Forest"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Donnelly Manor",
  "sign": "Donnelly Manor",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Treasure Island",
  "sign": "Treasure Island",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Guild of the Capital",
  "sign": "Guild of the Capital",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Alexei Town House",
  "sign": "Alexei Town House",
  "also": [
   "Alexei Manor"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Capital Inn",
  "sign": "Capital Inn",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Gemstone Shop",
  "sign": "Gemstone Shop",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Duxion Farm",
  "sign": "Duxion Farm",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Brydle City",
  "sign": "Brydle City",
  "also": [
   "Capital of Brydle"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Ruins of Noise",
  "sign": "Ruins of Noise",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Nightless City",
  "sign": "Nightless City",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Labyrinth of Desire",
  "sign": "Labyrinth of Desire",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Underground Research Facility",
  "sign": "Underground Research Facility",
  "also": [
   "Ancient Ruins"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Secret Research Facility",
  "sign": "Secret Research Facility",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Old Road",
  "sign": "Old Road",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Neighbourhood Ruins",
  "sign": "Neighbourhood Ruins",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Underground Sewers",
  "sign": "Underground Sewers",
  "also": [
   "Sewers"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Goblin Cave",
  "sign": "Goblin Cave",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Mystery Tower",
  "sign": "Mystery Tower",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Shangri-La",
  "sign": "Shangri-?La",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Island in the Sky",
  "sign": "Island in the Sky",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Great Tree Labyrinth",
  "sign": "Great Tree Labyrinth",
  "also": [
   "Great Tree"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Magic-Sealer Cave",
  "sign": "Magic-Sealer Cave",
  "also": [
   "Magic Sealer Cave"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Bottomless Labyrinth",
  "sign": "Bottomless Labyrinth",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Mysterious Big Pit",
  "sign": "Mysterious Big Pit",
  "also": [
   "Big Pit"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Decayed Fort",
  "sign": "Decayed Fort",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Fort Underground Ruins",
  "sign": "Fort Underground Ruins",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Temple of Everlasting Summer",
  "sign": "Temple of Everlasting Summer",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Oasis of Everlasting Summer",
  "sign": "Oasis of Everlasting Summer",
  "also": [
   "Oasis"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Underwater Temple",
  "sign": "Underwater Temple",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Ice Mountain",
  "sign": "Ice Mountain",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Northern Land",
  "sign": "Northern Land",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Samuidoh",
  "sign": "Samuidoh?",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Mount Worm",
  "sign": "Mount Worm",
  "also": [],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 },
 {
  "name": "Squall's Home",
  "sign": "Squall's Home",
  "also": [
   "Snow Hermit's Cave"
  ],
  "x": null,
  "y": null,
  "down": false,
  "now": [],
  "pictures": []
 }
];
const CALENDAR = [
 {
  "arc": 1,
  "at": 2040,
  "what": "two strangers stand in the square, one in foreign clothes, one crying on his collar",
  "reach": "F",
  "who": "a baker",
  "say": "A blue-haired girl offered to forgive my sins if I'd lend her a thousand eris."
 },
 {
  "arc": 1,
  "at": 2220,
  "what": "Aqua's stats make the whole Guild Hall stand up; Kazuma's make nobody",
  "reach": "R",
  "who": "Luna",
  "say": "An Arch-priest registered today. With him."
 },
 {
  "arc": 1,
  "at": 6120,
  "what": "work on the wall, plank and bucket",
  "reach": "R",
  "who": "the foreman",
  "say": "The girl plasters like a master. The boy asks when lunch is."
 },
 {
  "arc": 1,
  "at": 22440,
  "what": "five Giant Toads in three days, the first try; one toad, one swallowed priest",
  "reach": "R",
  "who": "the bathhouse keeper",
  "say": "Slime on my tiles again. Two of them this time."
 },
 {
  "arc": 1,
  "at": 23700,
  "what": "a notice asks for members, advanced classes only; one person answers",
  "reach": "R",
  "who": "a waitress",
  "say": "She hadn't eaten for three days and introduced herself for five minutes."
 },
 {
  "arc": 1,
  "at": 24000,
  "what": "an explosion over the plains, and then two people being swallowed",
  "reach": "W",
  "who": "the gate guard",
  "say": "That was no thunder."
 },
 {
  "arc": 1,
  "at": 25620,
  "what": "a Crusader asks to join; every warning makes her blush harder and grip his hand tighter",
  "reach": "F",
  "who": "a drinker",
  "say": "He said she'd be a punching bag. She said 'Yes! That's perfect!' I bought the next round."
 },
 {
  "arc": 1,
  "at": 28080,
  "what": "a thief teaches Steal behind the Guild and loses both boots to a beginner",
  "reach": "R",
  "who": "Dust",
  "say": "She wept, on one leg. He held them for ransom. Paid to get both back."
 },
 {
  "arc": 1,
  "at": 31140,
  "what": "the cabbages come over the hill, all adventurers to the gate",
  "reach": "W",
  "who": "the Guild's loudspeaker",
  "say": "Ten thousand eris a head! Leave no green one flying!"
 },
 {
  "arc": 1,
  "at": 35940,
  "what": "lights in the old cemetery, a circle, a woman in a hood",
  "reach": "F",
  "who": "the gravedigger",
  "say": "Somebody's been sending them home for months. Now it's stopped being her."
 },
 {
  "arc": 1,
  "at": 37980,
  "what": "the board has nothing on it for beginners",
  "reach": "R",
  "who": "Luna",
  "say": "Something strong has moved in on the hill. The small ones are hiding."
 },
 {
  "arc": 1,
  "at": 39540,
  "what": "a bang from the north, then one every day",
  "reach": "W",
  "who": "a washerwoman",
  "say": "You could set the clock by it, if it weren't at a different time each day."
 },
 {
  "arc": 1,
  "at": 48120,
  "what": "a knight carrying his own head complains at the main gate and curses the Crusader",
  "reach": "W",
  "who": "the gate guard",
  "say": "He asked who's been at his castle. He was nearly polite."
 },
 {
  "arc": 1,
  "at": 58380,
  "what": "the lake outside town is purified by a priest in a cage",
  "reach": "R",
  "who": "a carter",
  "say": "Alligators all round it, and singing from inside, and then no singing."
 },
 {
  "arc": 1,
  "at": 58620,
  "what": "a famous swordsman is laid out in the street by a beginner with a stolen sword",
  "reach": "W",
  "who": "a fruit seller",
  "say": "Used the flat of it. Then he sold it."
 },
 {
  "arc": 1,
  "at": 61080,
  "what": "Beldia returns with an army of the dead",
  "reach": "W",
  "who": "the Guild's loudspeaker",
  "say": "All adventurers to the main gate. Miss Aqua's party in particular."
 },
 {
  "arc": 1,
  "at": 62640,
  "what": "the reward and the bill are read out one after the other",
  "reach": "W",
  "who": "anybody at the bar",
  "say": "Three hundred million! And minus three hundred and forty."
 },
 {
  "arc": 2,
  "at": 81240,
  "what": "four people hunt Snow Sprites on the white plain and come back late with one of them pale",
  "reach": "R",
  "who": "a hunter",
  "say": "He walked home. I'd have sworn they were carrying him an hour before."
 },
 {
  "arc": 2,
  "at": 86940,
  "what": "Dust shouts in the hall that some people have it easy, and swaps places with Kazuma for a day",
  "reach": "R",
  "who": "Keith",
  "say": "He came back crying. Dust, I mean. He apologised. To a person."
 },
 {
  "arc": 2,
  "at": 97320,
  "what": "lamps at Khiel's Dungeon; a song nobody knows, from very deep",
  "reach": "F",
  "who": "a tinker",
  "say": "I was only sheltering. It sounded like a farewell."
 },
 {
  "arc": 2,
  "at": 104340,
  "what": "Kazuma visits Wiz's shop and learns what she is besides a Lich",
  "reach": "S",
  "who": "-",
  "say": "-"
 },
 {
  "arc": 2,
  "at": 107760,
  "what": "the mansion on the edge of town is lit from top to bottom",
  "reach": "R",
  "who": "the estate agent",
  "say": "Hauntings everywhere this winter. I don't understand it. That house was the worst."
 },
 {
  "arc": 2,
  "at": 110160,
  "what": "the four get the mansion for as long as they keep it peaceful",
  "reach": "R",
  "who": "the estate agent",
  "say": "No rent. Two odd conditions. They're to tell stories at supper."
 },
 {
  "arc": 2,
  "at": 113100,
  "what": "crab and good wine are delivered to the mansion, from a noble house, as a housewarming",
  "reach": "F",
  "who": "the carter",
  "say": "The tall one went red and signed very quickly."
 },
 {
  "arc": 2,
  "at": 116580,
  "what": "shouting in the mansion's garden; something with wings leaves in a hurry",
  "reach": "F",
  "who": "a neighbour",
  "say": "The boy fought all three of his own friends to let it go. Don't ask me."
 },
 {
  "arc": 2,
  "at": 118500,
  "what": "the siren: Mobile Fortress Destroyer is coming from the northwest",
  "reach": "W",
  "who": "the Guild's loudspeaker",
  "say": "Destroyer alert! Adventurers to the Guild, everybody else out of town!"
 },
 {
  "arc": 2,
  "at": 118860,
  "what": "two Explosions at once; the fortress slides to a stop a hand's breadth from a Crusader",
  "reach": "W",
  "who": "the foreman of the wall crew",
  "say": "She never took a step back. I was behind her. I took several."
 },
 {
  "arc": 2,
  "at": 120120,
  "what": "the lord's mansion is said to have blown up at the very same hour",
  "reach": "R",
  "who": "a groom",
  "say": "Nobody dead. He was out, or they all were. He's living at the inn and he's hoarse."
 },
 {
  "arc": 2,
  "at": 124920,
  "what": "a royal prosecutor arrests Kazuma Satou in the Guild Hall",
  "reach": "W",
  "who": "anybody who was there",
  "say": "Sedition! We always said so. Well, we say so now."
 },
 {
  "arc": 3,
  "at": 126600,
  "what": "an Explosion outside town that nobody needed; a priest at a cell window with a bent wire",
  "reach": "F",
  "who": "a jailer",
  "say": "Eight numbers, the lock has. She'd brought a hairpin."
 },
 {
  "arc": 3,
  "at": 128760,
  "what": "the trial of Kazuma Satou, open to the public",
  "reach": "W",
  "who": "anyone with a seat",
  "say": "The bell rang for him, for her, for the lord. It didn't ring when it should have, either."
 },
 {
  "arc": 3,
  "at": 128940,
  "what": "a Crusader holds up a crest, and the sentence is put off",
  "reach": "W",
  "who": "a court usher",
  "say": "Dustiness! That one! She's been drinking with us for months!"
 },
 {
  "arc": 3,
  "at": 130140,
  "what": "Darkness goes to the lord to keep her word",
  "reach": "F",
  "who": "Megumin",
  "say": "She said it would be one evening."
 },
 {
  "arc": 3,
  "at": 137460,
  "what": "Giant Toads wake in the snow, frightened by explosions",
  "reach": "R",
  "who": "Sena",
  "say": "They ought to be asleep till spring. I know why they aren't, and so do you."
 },
 {
  "arc": 3,
  "at": 137580,
  "what": "a young woman of the Crimson Magic Clan kills three of them and challenges her rival",
  "reach": "F",
  "who": "a carter",
  "say": "She said she'd be back. Then she stood there, in case somebody asked her to stay."
 },
 {
  "arc": 3,
  "at": 141960,
  "what": "Lord Alderp's son calls at the Dustiness house",
  "reach": "F",
  "who": "a maid",
  "say": "There was a duel. There was water. I'm not to say more."
 },
 {
  "arc": 3,
  "at": 143040,
  "what": "small walking dolls come out of Khiel's Dungeon and burst when hugged",
  "reach": "W",
  "who": "Sena",
  "say": "They cling to people. Then they explode. Mr Satou, was this you?"
 },
 {
  "arc": 3,
  "at": 143520,
  "what": "the masked general dies in an Explosion, in somebody else's armour",
  "reach": "W",
  "who": "the adventurers who were there",
  "say": "She told them to fire. With herself in it. Lalatina did!"
 },
 {
  "arc": 3,
  "at": 153360,
  "what": "Kazuma Satou is thanked in public and is out of debt",
  "reach": "W",
  "who": "Luna",
  "say": "And the whole hall calls her by her first name now. She's under the table."
 },
 {
  "arc": 3,
  "at": 154680,
  "what": "a tall man in a mask is selling things in Wiz's shop",
  "reach": "R",
  "who": "a housewife",
  "say": "He told me what my husband hid, and where. I bought two."
 },
 {
  "arc": 3,
  "at": 180540,
  "what": "Kazuma's inventions begin to sell",
  "reach": "R",
  "who": "Vanir",
  "say": "Rejoice! A small flame at the press of a thumb, and no wizard to feed."
 },
 {
  "arc": 4,
  "at": 203640,
  "what": "the four don't leave their heated table",
  "reach": "F",
  "who": "Sena",
  "say": "I went to ask for help. They asked me to close the door."
 },
 {
  "arc": 4,
  "at": 219540,
  "what": "Kazuma dies of a broken neck during the lizards' mating season and is scolded back to life",
  "reach": "R",
  "who": "a hunter",
  "say": "Shot the king of them from a tree. Then the tree was full of lizards."
 },
 {
  "arc": 4,
  "at": 221160,
  "what": "Vanir offers Kazuma 300 million for all his designs",
  "reach": "F",
  "who": "Vanir",
  "say": "Do take your time! Your face while you calculate is a feast."
 },
 {
  "arc": 4,
  "at": 230760,
  "what": "the first carriage to Arcanletia leaves with five unusual passengers",
  "reach": "F",
  "who": "the coachman",
  "say": "They'd lent their seat to a baby dragon. One of them sat with the luggage and sulked."
 },
 {
  "arc": 4,
  "at": 231180,
  "what": "hawk-like runners attack the caravan and are buried in a cave",
  "reach": "R",
  "who": "the caravan leader",
  "say": "They chased the Crusader! She's a magnet! What a noble soul!"
 },
 {
  "arc": 4,
  "at": 232560,
  "what": "Arcanletia welcomes its visitors",
  "reach": "W",
  "who": "a girl with a leaflet",
  "say": "Sightseeing? Conversion? Baptism? It's all the same door!"
 },
 {
  "arc": 4,
  "at": 232980,
  "what": "the church's own bath has turned into plain hot water",
  "reach": "R",
  "who": "a bath attendant",
  "say": "She said she was sorry, and that it was natural, for a goddess. Pfft."
 },
 {
  "arc": 4,
  "at": 234180,
  "what": "a blue-haired priest preaches in the square against bathing, and stones fly",
  "reach": "W",
  "who": "an old man with a cart",
  "say": "It's a hot-spring town, miss."
 },
 {
  "arc": 4,
  "at": 235800,
  "what": "every spring in the town runs with poison for an hour",
  "reach": "W",
  "who": "the Guild clerk",
  "say": "All of them at once! As if somebody was trying it out."
 },
 {
  "arc": 4,
  "at": 236940,
  "what": "something as big as a house swallows trees on the mountain behind the church",
  "reach": "R",
  "who": "a mountain guard",
  "say": "I let them up. They said they were nobility."
 },
 {
  "arc": 4,
  "at": 238140,
  "what": "the water is clean, and it's only water",
  "reach": "W",
  "who": "a bath owner",
  "say": "Saved! We're saved! We're ruined!"
 },
 {
  "arc": 4,
  "at": 242580,
  "what": "the high priest reads a report twice and has to sit down",
  "reach": "S",
  "who": "-",
  "say": "-"
 },
 {
  "arc": 4,
  "at": 248700,
  "what": "the travellers are back in Axel, and Yunyun is waiting",
  "reach": "F",
  "who": "a neighbour",
  "say": "She'd been walking up and down the lane for an hour, talking to herself."
 },
 {
  "arc": 5,
  "at": 250140,
  "what": "Yunyun brings a letter from her father and a prophecy that turns out to be chapter one",
  "reach": "F",
  "who": "Aqua",
  "say": "She said she needed his child to save the world. Nobody could move."
 },
 {
  "arc": 5,
  "at": 251160,
  "what": "Wiz teleports the four to Arcanletia; they don't stay",
  "reach": "F",
  "who": "a missionary",
  "say": "They ran. From us! Straight towards the monsters!"
 },
 {
  "arc": 5,
  "at": 252780,
  "what": "a man is pursued across the orc plain by all of its inhabitants",
  "reach": "F",
  "who": "Megumin",
  "say": "I had never seen him run like that. I shall never see it again."
 },
 {
  "arc": 5,
  "at": 254340,
  "what": "a thousand attackers are beaten back near the griffin statue in a quarter of an hour",
  "reach": "W",
  "who": "the village's loudspeaker",
  "say": "All who are able, please assemble. All who are watching, please stand behind the rope."
 },
 {
  "arc": 5,
  "at": 255720,
  "what": "Sylvia comes through the fence and finds a Crusader who asks to be overpowered",
  "reach": "W",
  "who": "Bukkororii",
  "say": "A swordsman called Mitsurugi let her go, for the sake of a fair fight later."
 },
 {
  "arc": 5,
  "at": 256290,
  "what": "alarm in the dark: enemies in the village, and a guest has been taken",
  "reach": "W",
  "who": "the village's loudspeaker",
  "say": "They may already be among us. How exciting."
 },
 {
  "arc": 5,
  "at": 256860,
  "what": "Sylvia comes out of the old store as something with a metal tail, and magic does nothing to her",
  "reach": "W",
  "who": "everybody, running",
  "say": "The Mage-killer! It was only for show!"
 },
 {
  "arc": 5,
  "at": 257040,
  "what": "the village burns; Yunyun stands on a rock alone and calls down lightning",
  "reach": "W",
  "who": "the chief",
  "say": "My daughter! MY daughter!"
 },
 {
  "arc": 5,
  "at": 257100,
  "what": "a light goes through Sylvia and takes the top off a mountain behind her",
  "reach": "W",
  "who": "Komekko",
  "say": "I was there. I pulled the thing. A bit."
 },
 {
  "arc": 5,
  "at": 261720,
  "what": "the last roof is on",
  "reach": "W",
  "who": "the clothier",
  "say": "Three days. We'd have done it in two, but there were speeches."
 },
 {
  "arc": 5,
  "at": 263040,
  "what": "an Explosion over the wasteland that somebody gives a hundred and twenty points",
  "reach": "F",
  "who": "Yunyun",
  "say": "It's the first time I ever thought it was beautiful. Don't tell her."
 },
 {
  "arc": 5,
  "at": 265920,
  "what": "a butler of the Dustiness family brings a letter with a royal seal to the mansion",
  "reach": "F",
  "who": "the butler",
  "say": "They tried to throw me out before I'd said good day."
 },
 {
  "arc": 6,
  "at": 268380,
  "what": "Wiz's shop opens with the goods from Kazuma's designs, and there's a queue round the corner",
  "reach": "W",
  "who": "a neighbour",
  "say": "I bought a thing that lights a fire and a doll that laughs at night. I need only one of them."
 },
 {
  "arc": 6,
  "at": 279060,
  "what": "the princess dines at the Dustiness house in Axel, incognito, with forty guards",
  "reach": "R",
  "who": "a maid",
  "say": "There was shouting, a sword, and a slap. Then they got on famously."
 },
 {
  "arc": 6,
  "at": 279300,
  "what": "the princess goes home by Teleport and has taken somebody along",
  "reach": "F",
  "who": "Rain",
  "say": "It was an accident. Of a sort. Her Highness was holding his sleeve."
 },
 {
  "arc": 6,
  "at": 282360,
  "what": "a night raid on the capital, beaten off within the hour, as usual",
  "reach": "W",
  "who": "a watchman",
  "say": "Third one this month. Go back to bed."
 },
 {
  "arc": 6,
  "at": 285600,
  "what": "another nobleman's vault is empty; an orphanage has found a purse",
  "reach": "W",
  "who": "a newsboy",
  "say": "The righteous thief again! Silver hair, some say! Handsome, all say!"
 },
 {
  "arc": 6,
  "at": 289200,
  "what": "a ball in the castle; an adventurer promises to catch the thief",
  "reach": "R",
  "who": "a footman",
  "say": "He wanted to stay on. They took him at his word. He looked ill."
 },
 {
  "arc": 6,
  "at": 299580,
  "what": "somebody was in Lord Alderp's town house and got away",
  "reach": "F",
  "who": "a kitchen maid",
  "say": "The guest was tied up. He seemed cheerful about it."
 },
 {
  "arc": 6,
  "at": 302580,
  "what": "two masked thieves break into the castle past every knight in it",
  "reach": "W",
  "who": "the captain of the guard",
  "say": "One of them laughed the whole time. He burned with magic like a furnace."
 },
 {
  "arc": 6,
  "at": 302700,
  "what": "the siren: a great army before the capital",
  "reach": "W",
  "who": "the castle's loudspeaker",
  "say": "Knights and all adventurers to the gate."
 },
 {
  "arc": 6,
  "at": 303060,
  "what": "the retreating army is wiped out by one Explosion",
  "reach": "W",
  "who": "everyone in the streets",
  "say": "Megumin! Megumin! Hold her up, she can't stand!"
 },
 {
  "arc": 6,
  "at": 304260,
  "what": "nobody's hurt; one necklace and one ring are missing",
  "reach": "F",
  "who": "a chambermaid",
  "say": "They could have had the vault. They took her trinket. It's a love affair, I say."
 },
 {
  "arc": 6,
  "at": 304560,
  "what": "the heroes from Axel are sent home",
  "reach": "R",
  "who": "Claire",
  "say": "At last. And she smiled. I don't like it."
 },
 {
  "arc": 7,
  "at": 307380,
  "what": "the reward for Sylvia is paid out: three hundred million eris",
  "reach": "W",
  "who": "the Guild's cashier",
  "say": "I've had to count it twice. My hands were shaking."
 },
 {
  "arc": 7,
  "at": 311940,
  "what": "an egg seller has left town in a hurry and a very good coat",
  "reach": "F",
  "who": "a cabbage seller",
  "say": "He sold the blue one a dragon's egg. It clucked, I tell you. From inside."
 },
 {
  "arc": 7,
  "at": 323160,
  "what": "a black carriage before the mansion; a butler who wouldn't sit down",
  "reach": "R",
  "who": "a neighbour",
  "say": "He gave the tall lady a paper. She smiled the whole time. Badly."
 },
 {
  "arc": 7,
  "at": 331680,
  "what": "a new notice: Kowloon Hydra, by the lake below the mountain, half a day south",
  "reach": "W",
  "who": "Luna",
  "say": "The knights usually wake it on purpose every ten years. They're not coming this time."
 },
 {
  "arc": 7,
  "at": 335100,
  "what": "a party came back from the lake carrying one of their own",
  "reach": "R",
  "who": "a gate guard",
  "say": "Dead when they left the water. Eating soup when they got here."
 },
 {
  "arc": 7,
  "at": 343260,
  "what": "the rainy season begins",
  "reach": "W",
  "who": "anybody",
  "say": "Three weeks of this. Oil your hinges."
 },
 {
  "arc": 7,
  "at": 350760,
  "what": "every adventurer in Axel goes to the lake together and the hydra dies",
  "reach": "W",
  "who": "Dust",
  "say": "I had it! I had it by the neck! From the inside!"
 },
 {
  "arc": 7,
  "at": 353280,
  "what": "the young lady of House Dustiness has left her party by letter",
  "reach": "R",
  "who": "Hagen",
  "say": "I'm not at liberty to say, sir. I wish I were."
 },
 {
  "arc": 7,
  "at": 363000,
  "what": "a burglar in the Dustiness house; nothing taken",
  "reach": "R",
  "who": "a maid",
  "say": "The young lady said it was the wind. The wind left boot marks."
 },
 {
  "arc": 7,
  "at": 366480,
  "what": "the lord will marry Lady Lalatina in the Eris Church on Day 259",
  "reach": "W",
  "who": "the town crier",
  "say": "All are invited to stand outside."
 },
 {
  "arc": 7,
  "at": 373620,
  "what": "the wedding is broken up: money, smoke, a wizard at the door",
  "reach": "W",
  "who": "everybody who was there",
  "say": "He threw it at him! All of it! And then the priest ran off with the bride as well!"
 },
 {
  "arc": 7,
  "at": 374820,
  "what": "the lord has vanished; his papers lay open on the desk",
  "reach": "W",
  "who": "a constable",
  "say": "It was as if we'd all woken up. Why did nobody ever ask him anything?"
 },
 {
  "arc": 8,
  "at": 380760,
  "what": "House Dustiness governs Axel until the capital sends somebody",
  "reach": "W",
  "who": "a clerk",
  "say": "She's paid back every fine from the last ten years. I cried over the ledgers."
 },
 {
  "arc": 8,
  "at": 392160,
  "what": "something has hatched in the big house: yellow, furious, and named after an emperor",
  "reach": "R",
  "who": "a milkman",
  "say": "It sat on the masked fellow's knee and wouldn't be moved."
 },
 {
  "arc": 8,
  "at": 411240,
  "what": "the merchants' council will hold two festivals in one",
  "reach": "W",
  "who": "a baker",
  "say": "Eris's folk on this side, Axis on that. God help the middle."
 },
 {
  "arc": 8,
  "at": 417720,
  "what": "screams from Lord Undyne's strong-room; nobody hurt",
  "reach": "R",
  "who": "a night watchman",
  "say": "It was a man's voice. It was shouting that it only wanted ladies."
 },
 {
  "arc": 8,
  "at": 425160,
  "what": "the Large-Scale Hunt: all adventurers into the woods",
  "reach": "W",
  "who": "the Guild's loudspeaker",
  "say": "Bring salt. Don't bring syrup!"
 },
 {
  "arc": 8,
  "at": 436860,
  "what": "the festival opens",
  "reach": "W",
  "who": "a boy with a paper wing",
  "say": "Everybody's Eris today!"
 },
 {
  "arc": 8,
  "at": 441300,
  "what": "the Axis quarter has gone over to bathing dress and takes twice the money",
  "reach": "W",
  "who": "a jealous sausage seller",
  "say": "It's not fair. We've only got faith."
 },
 {
  "arc": 8,
  "at": 445140,
  "what": "the armour has left Lord Undyne's house on its own legs; an explosion outside the walls",
  "reach": "W",
  "who": "everybody awake",
  "say": "That's today's, then. No, wait: that's today's second."
 },
 {
  "arc": 8,
  "at": 446160,
  "what": "fireworks above the river; an Arch-wizard is arrested before she can join in",
  "reach": "W",
  "who": "a policeman",
  "say": "She said she only wanted to help. She'd started chanting."
 },
 {
  "arc": 8,
  "at": 450180,
  "what": "the Miss Eris contest ends in a riot",
  "reach": "W",
  "who": "a woman without her hat",
  "say": "I saw her. I don't care what you say. I saw her."
 },
 {
  "arc": 8,
  "at": 451440,
  "what": "Axel has been declared a holy place of the Eris Church",
  "reach": "W",
  "who": "a priest",
  "say": "We'll need more beds."
 },
 {
  "arc": 8,
  "at": 454200,
  "what": "everybody who bought soap from the goddess of water gets their money back",
  "reach": "R",
  "who": "a widow",
  "say": "He came himself, the brown-haired one, with a list. He was very polite. He was green."
 },
 {
  "arc": 9,
  "at": 460140,
  "what": "a Beginner's Bane is blown up along with the copse and the party that was hunting it",
  "reach": "W",
  "who": "a wood cutter",
  "say": "They were shouting about which one of them's strongest. I'd say the small one."
 },
 {
  "arc": 9,
  "at": 462720,
  "what": "the newspaper: the fortress is failing under a general called Wolbach",
  "reach": "W",
  "who": "the newsboy",
  "say": "Dark god at the front! Comics on the back page!"
 },
 {
  "arc": 9,
  "at": 467160,
  "what": "a famous party goes to the front by way of the capital",
  "reach": "F",
  "who": "a gate soldier",
  "say": "They had a chicken cage and a picnic. I saluted anyhow."
 },
 {
  "arc": 9,
  "at": 468180,
  "what": "a dead dragon has crossed the road to the front and been laid to rest by a priest",
  "reach": "R",
  "who": "an innkeeper",
  "say": "I heard it was the snoring one that did it."
 },
 {
  "arc": 9,
  "at": 472920,
  "what": "the general who comes every day has been driven off by water",
  "reach": "F",
  "who": "a sentry",
  "say": "Two women screamed at each other about which was a goddess. Then we were wet."
 },
 {
  "arc": 9,
  "at": 477600,
  "what": "the wall at the fortress is higher than before the war, with a frieze",
  "reach": "R",
  "who": "a mason",
  "say": "She did dolphins. On a bastion. I've been thirty years in the trade and I cried."
 },
 {
  "arc": 9,
  "at": 483120,
  "what": "half the enemy camp is gone, a crater at a time",
  "reach": "F",
  "who": "a scout",
  "say": "They come at breakfast. Now they come at three in the morning as well."
 },
 {
  "arc": 9,
  "at": 487620,
  "what": "the general Wolbach is defeated before the walls",
  "reach": "W",
  "who": "everybody at the front",
  "say": "Two flashes. One came sooner."
 },
 {
  "arc": 9,
  "at": 491580,
  "what": "the kingdom hears who did it",
  "reach": "W",
  "who": "the newspaper",
  "say": "Kazuma Satou's party does it again. Portrait inside. It isn't like him."
 },
 {
  "arc": 10,
  "at": 493020,
  "what": "Kazuma Satou has asked at the Guild where Dullahans live",
  "reach": "R",
  "who": "Luna",
  "say": "He wouldn't say what for. He said it was for the family."
 },
 {
  "arc": 10,
  "at": 495960,
  "what": "a plain wagon with lizards leaves the capital by the back gate",
  "reach": "S",
  "who": "a stable boy",
  "say": "The lady in white ran after it for a mile."
 },
 {
  "arc": 10,
  "at": 509160,
  "what": "an unknown wins eleven tables in a row in Elroad's casinos",
  "reach": "W",
  "who": "a dealer",
  "say": "He made Iron Wall Marineth cry. Then he bought a ring for four hundred."
 },
 {
  "arc": 10,
  "at": 510420,
  "what": "the princess of Belzerg has been laughed at in the audience chamber",
  "reach": "W",
  "who": "a footman",
  "say": "Then they noticed the red eyes behind her. It went very quiet."
 },
 {
  "arc": 10,
  "at": 513300,
  "what": "the prince's griffin has been cut in two by the visitor, for a bet",
  "reach": "F",
  "who": "a groom",
  "say": "She said sorry to it first."
 },
 {
  "arc": 10,
  "at": 515460,
  "what": "an explosion outside Elroad's wall; four foreigners arrested",
  "reach": "W",
  "who": "a watchman",
  "say": "One said she'd saved the city, one that she's a goddess, and the bell didn't ring. I'm asking for a transfer."
 },
 {
  "arc": 10,
  "at": 516540,
  "what": "the Golden Dragon in the mine is dead by one stroke",
  "reach": "W",
  "who": "the Guild of Elroad",
  "say": "Princess Dragonslayer. And she can't be much over eighteen."
 },
 {
  "arc": 10,
  "at": 519900,
  "what": "the prime minister is dead; he was never a man",
  "reach": "R",
  "who": "a chambermaid",
  "say": "He'd been here longer than the curtains. He knew all our birthdays."
 },
 {
  "arc": 10,
  "at": 520740,
  "what": "the prince has bet on Belzerg, against his minister's advice",
  "reach": "W",
  "who": "everybody in the palace",
  "say": "He decided something! Him! By himself!"
 },
 {
  "arc": 10,
  "at": 524700,
  "what": "the visitors from Belzerg go home",
  "reach": "F",
  "who": "an innkeeper",
  "say": "They left a bill for a piano and nine Duxions."
 },
 {
  "arc": 11,
  "at": 526680,
  "what": "feast in the castle for the Dragonslayer",
  "reach": "W",
  "who": "a cook",
  "say": "Three wagons of wine. One was just for the blue one."
 },
 {
  "arc": 11,
  "at": 534840,
  "what": "the heroes of Elroad go home, all but one",
  "reach": "R",
  "who": "a gate guard",
  "say": "He was waving. From the inside."
 },
 {
  "arc": 11,
  "at": 539040,
  "what": "a new weekly column in the capital's paper about Explosion",
  "reach": "R",
  "who": "the newsboy",
  "say": "It's by a reader. It goes on a bit."
 },
 {
  "arc": 11,
  "at": 545280,
  "what": "a guest has been chased through the castle for three hours by the whole guard",
  "reach": "W",
  "who": "a sergeant",
  "say": "One man! He froze the stairs again! We hadn't fixed them from the last time!"
 },
 {
  "arc": 11,
  "at": 547140,
  "what": "a masked demon stood before a mansion in Axel and roared with laughter",
  "reach": "R",
  "who": "a neighbour",
  "say": "At this hour. And him with the shop to open."
 },
 {
  "arc": 11,
  "at": 549300,
  "what": "the Demon King's daughter has attacked the Crimson Village",
  "reach": "W",
  "who": "Dodonko",
  "say": "It's fine. We enjoyed it. But we've sent the small ones away."
 },
 {
  "arc": 11,
  "at": 552300,
  "what": "the Guild is full of people telling a child how brave they are",
  "reach": "R",
  "who": "Luna",
  "say": "I've never seen the board look so thin."
 },
 {
  "arc": 11,
  "at": 553980,
  "what": "the ghost in the church below the mountain is gone",
  "reach": "R",
  "who": "a shepherd",
  "say": "She used to say good evening. I'll miss her."
 },
 {
  "arc": 11,
  "at": 555420,
  "what": "the Leisure Queen has been killed, after forty years",
  "reach": "F",
  "who": "a woodman",
  "say": "I heard her. The things she called him! I'm not going back for my axe."
 },
 {
  "arc": 11,
  "at": 558360,
  "what": "griffin, manticores and half a mountain chain",
  "reach": "W",
  "who": "all Axel",
  "say": "The board's empty! There isn't even a frog left!"
 },
 {
  "arc": 11,
  "at": 563520,
  "what": "a black-haired woman fetched a child from the mansion and got a list of her son-in-law's virtues",
  "reach": "R",
  "who": "a neighbour",
  "say": "She wrote it all down. He looked hunted."
 },
 {
  "arc": 12,
  "at": 565080,
  "what": "Lady Dustiness has a daughter, it's said",
  "reach": "W",
  "who": "Aqua",
  "say": "It's true! I saw her! She said Mama!"
 },
 {
  "arc": 12,
  "at": 569520,
  "what": "a rainbow stood over the lake for a quarter of an hour",
  "reach": "R",
  "who": "a fisherman",
  "say": "She blew it up and there were fish all over the road."
 },
 {
  "arc": 12,
  "at": 570240,
  "what": "the tax year's over",
  "reach": "W",
  "who": "the church clock",
  "say": "Anybody who's got away, has."
 },
 {
  "arc": 12,
  "at": 570780,
  "what": "emergency call to the Guild; it's the tax office",
  "reach": "W",
  "who": "the loudspeaker",
  "say": "Please bring your card and your accounts."
 },
 {
  "arc": 12,
  "at": 571140,
  "what": "half of Axel's adventurers are running through the streets",
  "reach": "W",
  "who": "a fruit seller",
  "say": "I haven't had so much fun since the cabbages. They took Dust in a net."
 },
 {
  "arc": 12,
  "at": 574020,
  "what": "adventurers bring sweets to the orphanage, embarrassed",
  "reach": "F",
  "who": "a teacher",
  "say": "They stood there with their caps in their hands. Great hulking fellows."
 },
 {
  "arc": 12,
  "at": 579840,
  "what": "the children at the orphanage have collapsed, all within an hour",
  "reach": "W",
  "who": "a neighbour",
  "say": "The masked one was carrying two at a time. He wasn't laughing."
 },
 {
  "arc": 12,
  "at": 582600,
  "what": "shouting beneath the count's castle; the servants are used to it",
  "reach": "S",
  "who": "a groom",
  "say": "It's the noble's game. The lady seemed disappointed when it was over."
 },
 {
  "arc": 12,
  "at": 584760,
  "what": "somebody has robbed Count Zeeleschilt of a fingernail",
  "reach": "S",
  "who": "his porter",
  "say": "He's in bed. He says it was a silver-haired fury and she's not to be let in again."
 },
 {
  "arc": 12,
  "at": 588180,
  "what": "the children are up",
  "reach": "W",
  "who": "a baker",
  "say": "I've been cleaned out of buns, and I'm glad of it."
 },
 {
  "arc": 13,
  "at": 592980,
  "what": "a child thanks the Guild for its help and it cries",
  "reach": "R",
  "who": "Luna",
  "say": "They toasted her till the beer ran out. Someone called Lady Dustiness Mama. He's recovering."
 },
 {
  "arc": 13,
  "at": 593880,
  "what": "a gentleman in a fur suit has taken lodgings above the magic shop",
  "reach": "R",
  "who": "a neighbour",
  "say": "He tipped his hat. He hasn't got a hat."
 },
 {
  "arc": 13,
  "at": 595380,
  "what": "a Treasure Island has surfaced at the gate",
  "reach": "W",
  "who": "the loudspeaker",
  "say": "All adventurers! Please! All! Bring something sharp!"
 },
 {
  "arc": 13,
  "at": 600000,
  "what": "twenty toads and a loud bang outside town",
  "reach": "R",
  "who": "a gate guard",
  "say": "They walked back in a line. The blue one said she's done with outdoors."
 },
 {
  "arc": 13,
  "at": 600960,
  "what": "the capital's paper has printed four columns on Kazuma Satou's party",
  "reach": "W",
  "who": "the newsboy",
  "say": "It says they're balanced."
 },
 {
  "arc": 13,
  "at": 604560,
  "what": "a robed stranger sits in the tavern and asks about the magic shop",
  "reach": "R",
  "who": "Dust",
  "say": "He looked at me and I remembered I'd left something on the stove. I haven't got a stove."
 },
 {
  "arc": 13,
  "at": 607140,
  "what": "the shopkeeper has disappeared",
  "reach": "F",
  "who": "Vanir",
  "say": "The profits this week are remarkable."
 },
 {
  "arc": 13,
  "at": 615060,
  "what": "somebody fell in with that stranger and drank with him till sunrise",
  "reach": "R",
  "who": "a barmaid",
  "say": "They were going on about seashells. She cried when he left."
 },
 {
  "arc": 13,
  "at": 620580,
  "what": "ice and fire over the cemetery, then an Explosion that wasn't Megumin's",
  "reach": "W",
  "who": "the night watch",
  "say": "I counted. She'd had hers at noon."
 },
 {
  "arc": 13,
  "at": 621180,
  "what": "Wiz's shop is shut",
  "reach": "W",
  "who": "everybody",
  "say": "Leave the soup by the door. Don't knock. She'll thank you, and then she'll start again."
 },
 {
  "arc": 14,
  "at": 625380,
  "what": "a chief's candidate and four outsiders arrive in the Crimson Village",
  "reach": "F",
  "who": "Bukkororii",
  "say": "She's brought a tank! And a pot plant!"
 },
 {
  "arc": 14,
  "at": 627360,
  "what": "an Explosion in the woods by the village",
  "reach": "W",
  "who": "anybody",
  "say": "Megumin's home, then."
 },
 {
  "arc": 14,
  "at": 628920,
  "what": "the first trial has been passed; one Crusader would like to be alone",
  "reach": "F",
  "who": "Funifura",
  "say": "Forty-one poses. The last was quite good."
 },
 {
  "arc": 14,
  "at": 631740,
  "what": "the second trial has been passed, by brute stubbornness",
  "reach": "F",
  "who": "Dodonko",
  "say": "It's meant to test luck. They took the wrong door two hundred times."
 },
 {
  "arc": 14,
  "at": 633840,
  "what": "magic over the woods the whole night",
  "reach": "W",
  "who": "the entire village, on the roofs",
  "say": "There! That's her Light of Saber! No, don't help. Oh, I can't look."
 },
 {
  "arc": 14,
  "at": 635100,
  "what": "the Mad Bomber's been destroyed",
  "reach": "W",
  "who": "Bukkororii",
  "say": "I've had to arrest her again. I said congratulations as well."
 },
 {
  "arc": 14,
  "at": 635640,
  "what": "Yunyun's the new chief",
  "reach": "W",
  "who": "everybody",
  "say": "We always said so! Didn't we always say so?"
 },
 {
  "arc": 14,
  "at": 642900,
  "what": "a wandering priest is healing people at the Guild for nothing",
  "reach": "W",
  "who": "Luna",
  "say": "She even remembered my name. Such lovely manners."
 },
 {
  "arc": 14,
  "at": 650220,
  "what": "two hundred undead in the cemetery at noon, cleared away by one priest in blue",
  "reach": "W",
  "who": "an adventurer",
  "say": "She did it all by herself. Then we carried the other one home on our shoulders."
 },
 {
  "arc": 14,
  "at": 659340,
  "what": "the wine at the Guild has turned into water",
  "reach": "W",
  "who": "Dust",
  "say": "Every barrel! I've stared at mine for an hour and it hasn't turned back."
 },
 {
  "arc": 15,
  "at": 663000,
  "what": "Serena has asked for nothing again; people are bringing her presents",
  "reach": "W",
  "who": "a grateful miner",
  "say": "I'd carry her on my back. I don't know why. I just would."
 },
 {
  "arc": 15,
  "at": 668880,
  "what": "Kazuma Satou has kicked a holy woman in the face",
  "reach": "W",
  "who": "everybody",
  "say": "On purpose! With a run-up!"
 },
 {
  "arc": 15,
  "at": 671580,
  "what": "the door of the saint's lodgings was frozen shut again",
  "reach": "R",
  "who": "the landlord",
  "say": "Third time. And that song under her window. All night!"
 },
 {
  "arc": 15,
  "at": 673380,
  "what": "a court wizard burst into the police station in tears with a letter and fled",
  "reach": "F",
  "who": "a constable",
  "say": "It said to let him out. It was underlined."
 },
 {
  "arc": 15,
  "at": 677580,
  "what": "the saint has been seen washing dishes",
  "reach": "R",
  "who": "a cook",
  "say": "She's very quick. She kept looking over her shoulder at that fellow in the corner."
 },
 {
  "arc": 15,
  "at": 679860,
  "what": "a golden-haired Axis priest was chased off for throwing stones",
  "reach": "R",
  "who": "a neighbour",
  "say": "She was shouting about unfair competition."
 },
 {
  "arc": 15,
  "at": 683640,
  "what": "Serena's a general of the Demon King! They've arrested her in the cemetery",
  "reach": "W",
  "who": "the chief of police",
  "say": "The first one we ever got to keep."
 },
 {
  "arc": 15,
  "at": 683700,
  "what": "all over town people sit down and hold their heads",
  "reach": "W",
  "who": "Luna",
  "say": "I've signed something. I don't know what I've signed."
 },
 {
  "arc": 15,
  "at": 687360,
  "what": "the prisoner's been taken to the capital",
  "reach": "F",
  "who": "a guard",
  "say": "She asked for tea. She said please."
 },
 {
  "arc": 15,
  "at": 694920,
  "what": "the enemy's marching on the capital; the Crimson clan's called up",
  "reach": "W",
  "who": "the newspaper",
  "say": "ALL. ADVENTURERS. It's in letters like that."
 },
 {
  "arc": 15,
  "at": 700200,
  "what": "the priest of the big mansion took the last coach",
  "reach": "F",
  "who": "a stable lad",
  "say": "Towards Arcanletia. She asked how far it is to the Demon King. She'd packed snacks."
 },
 {
  "arc": 16,
  "at": 701760,
  "what": "the Guild: the Demon King's army is coming to Axel",
  "reach": "W",
  "who": "Luna",
  "say": "I asked for anybody over level twenty. The whole back row stood up. All men. All of them blushing."
 },
 {
  "arc": 16,
  "at": 703620,
  "what": "the hero of nine battles was eaten by a frog",
  "reach": "F",
  "who": "a farmer",
  "say": "He came out shouting that he's got it."
 },
 {
  "arc": 16,
  "at": 706980,
  "what": "three people came back from somewhere at midnight, two with sacks",
  "reach": "R",
  "who": "a lamplighter",
  "say": "The masked one was singing."
 },
 {
  "arc": 16,
  "at": 709020,
  "what": "a queue at the coach station: every adventurer in Axel has something to teach Kazuma Satou",
  "reach": "W",
  "who": "a baker",
  "say": "It looked like a brawl. It was lessons."
 },
 {
  "arc": 16,
  "at": 710640,
  "what": "the general Serena has escaped from the capital",
  "reach": "W",
  "who": "the newspaper",
  "say": "The guard says she's an exhibitionist. He can't explain why he says so."
 },
 {
  "arc": 16,
  "at": 713400,
  "what": "Arcanletia's empty of its faithful; all the shops are quiet",
  "reach": "R",
  "who": "an innkeeper",
  "say": "It's lovely. I hope they never win."
 },
 {
  "arc": 16,
  "at": 720540,
  "what": "the siege of the capital has begun",
  "reach": "W",
  "who": "everyone with a crystal",
  "say": "The king's on the wall himself. And the princess has got her armour on, if you can call it hers. It talks."
 },
 {
  "arc": 16,
  "at": 725100,
  "what": "five people walked up to the castle and through its barrier like a curtain",
  "reach": "S",
  "who": "a sentry, later",
  "say": "One of them was picking her nose. We thought it was the milk."
 },
 {
  "arc": 17,
  "at": 726300,
  "what": "an earthquake in the north that doesn't stop",
  "reach": "W",
  "who": "everybody, everywhere",
  "say": "I've counted thirty-one. That can't be her. It can only be her."
 },
 {
  "arc": 17,
  "at": 726420,
  "what": "the detachment is before Axel's walls",
  "reach": "W",
  "who": "the gate",
  "say": "The penguin's gone out first. He says he's a nobleman and this is his town."
 },
 {
  "arc": 17,
  "at": 726540,
  "what": "the Demon King's daughter storms the wall of the capital",
  "reach": "W",
  "who": "the siren",
  "say": "The princess went to meet her. On her own two feet. That armour was singing!"
 },
 {
  "arc": 17,
  "at": 726900,
  "what": "all at once every monster's knees give way",
  "reach": "W",
  "who": "everybody",
  "say": "Something's happened. Somebody's DONE it."
 },
 {
  "arc": 17,
  "at": 727800,
  "what": "the Demon King is dead",
  "reach": "W",
  "who": "bells",
  "say": "It was him? HIM?"
 },
 {
  "arc": 17,
  "at": 728040,
  "what": "the party's home and the town won't go to bed",
  "reach": "W",
  "who": "Dust",
  "say": "He still owes me a sword. I still owe somebody a sword."
 },
 {
  "arc": 17,
  "at": 737820,
  "what": "the first of the pilgrims to the house of the hero; Aqua's charging admission",
  "reach": "R",
  "who": "a neighbour",
  "say": "Fifty eris, and you get to see the chicken."
 },
 {
  "arc": 17,
  "at": 758100,
  "what": "in the capital the king thanks four adventurers from Axel",
  "reach": "W",
  "who": "the herald",
  "say": "She'd got something in her hand, the princess. He didn't notice. He never does."
 },
 {
  "arc": 17,
  "at": 768720,
  "what": "the hero has been put out of his own house",
  "reach": "R",
  "who": "a lamplighter",
  "say": "He'd said something about a harem. For a joke, he says. There were three voices. I went on lighting lamps."
 },
 {
  "arc": 17,
  "at": 778320,
  "what": "nothing has happened today in Axel",
  "reach": "W",
  "who": "nobody",
  "say": "It's lovely, isn't it?"
 },
 {
  "arc": 18,
  "at": 779580,
  "what": "one single slip on the Guild's board, for a cat",
  "reach": "W",
  "who": "Luna",
  "say": "It's a very high tree, they say. Eleven parties have applied. I'm drawing lots."
 },
 {
  "arc": 18,
  "at": 786840,
  "what": "an inspector of the crown has taken a room and asked for a lamp and a year's receipts",
  "reach": "R",
  "who": "the baker",
  "say": "She counted the rolls. Then she paid for the one I'd given her as a present."
 },
 {
  "arc": 18,
  "at": 795780,
  "what": "the Grand Parade of Terrors has pitched its tents before the gate",
  "reach": "W",
  "who": "a brass band",
  "say": "Real monsters! Tame as lambs! Children half price, heroes full!"
 },
 {
  "arc": 18,
  "at": 801060,
  "what": "the northern coach has been torn open; nobody dead, the horses gone",
  "reach": "R",
  "who": "the coachman",
  "say": "It wasn't a weak one. I know what weak ones look like now. This was like before. It was WORSE than before."
 },
 {
  "arc": 18,
  "at": 811440,
  "what": "half of Axel's front doors have a brass plaque: PEACE OF MIND",
  "reach": "W",
  "who": "the plaque",
  "say": "It's only five thousand. And they do say the Hendersons didn't pay."
 },
 {
  "arc": 18,
  "at": 827940,
  "what": "lights in the old silver mine, and a sound like a very large stomach",
  "reach": "F",
  "who": "a shepherd",
  "say": "I've got forty sheep. Had. Had forty sheep."
 },
 {
  "arc": 18,
  "at": 835440,
  "what": "the sheds at the silver mine have burnt down; the Parade's leaving",
  "reach": "W",
  "who": "smoke",
  "say": "Black stuff ran out of it, down the hill, into the ditches. Smelled like liquorice."
 },
 {
  "arc": 18,
  "at": 847080,
  "what": "the siren: the cabbages are coming, in spring, and they're coming in ranks",
  "reach": "W",
  "who": "the siren",
  "say": "All adventurers! All former adventurers! ALL PERSONS IN POSSESSION OF A NET!"
 },
 {
  "arc": 18,
  "at": 850320,
  "what": "the inspector has read out her finding at the Guild",
  "reach": "W",
  "who": "Prym",
  "say": "Item one: cost. Item two: benefit. Item three: I should like some more stew."
 },
 {
  "arc": 19,
  "at": 866700,
  "what": "a stranger in a grey hood has taken a room with the heroes",
  "reach": "F",
  "who": "a lamplighter",
  "say": "She thanked me. For the light. Nobody does that."
 },
 {
  "arc": 19,
  "at": 876120,
  "what": "there's to be talk of peace, in Axel, of all places",
  "reach": "W",
  "who": "a herald",
  "say": "In a private house. The parties couldn't agree on anything else. Both of them thought it was a joke, and by then it was signed."
 },
 {
  "arc": 19,
  "at": 881940,
  "what": "the demons' delegation has come through the main gate, on foot, with luggage",
  "reach": "W",
  "who": "everybody",
  "say": "The little one with the folder said good morning. I said good morning back. And that was that."
 },
 {
  "arc": 19,
  "at": 889440,
  "what": "the Crimson clan announces its own Demon King",
  "reach": "W",
  "who": "a poster",
  "say": "DEMON KING MEGUMIN. Throne room: garden shed. Audiences: after tea."
 },
 {
  "arc": 19,
  "at": 911400,
  "what": "masked demons have attacked the talks",
  "reach": "W",
  "who": "the bell",
  "say": "They'd horns. My cousin found one. It's papier mache."
 },
 {
  "arc": 19,
  "at": 913500,
  "what": "the hooded lodger was the Demon King's daughter all along",
  "reach": "W",
  "who": "shouting",
  "say": "She's had her bread from me for a month. She always wanted yesterday's."
 },
 {
  "arc": 19,
  "at": 939960,
  "what": "a party has come up out of the ruins with armfuls of old things nobody can read",
  "reach": "F",
  "who": "a carter",
  "say": "One of them carried a school satchel. As if it were a baby."
 },
 {
  "arc": 19,
  "at": 951120,
  "what": "the throne of the Demon King has been put out with the rubbish",
  "reach": "W",
  "who": "Chancellor Toft",
  "say": "Three hundred and eleven years. I've got the receipt."
 },
 {
  "arc": 19,
  "at": 958740,
  "what": "peace is signed",
  "reach": "W",
  "who": "bells, from both sides",
  "say": "There's a stain on it. They say that's where the soup was."
 },
 {
  "arc": 20,
  "at": 959520,
  "what": "a red envelope glows on the heroes' breakfast table",
  "reach": "F",
  "who": "Aqua's scream",
  "say": "She's put it down the well. It was back before the bucket was."
 },
 {
  "arc": 20,
  "at": 968220,
  "what": "an angel's measuring the main square",
  "reach": "W",
  "who": "Luna",
  "say": "She asked me for our satisfaction figures. I gave her the complaints book. She's borrowed a wheelbarrow."
 },
 {
  "arc": 20,
  "at": 981480,
  "what": "notice at the Guild: wanted, people whom Aqua's helped; no payment",
  "reach": "W",
  "who": "the board",
  "say": "No payment? Then it's serious."
 },
 {
  "arc": 20,
  "at": 994680,
  "what": "a quiet woman's sitting in the last pew at the Eris Church and people tell her things",
  "reach": "R",
  "who": "a nun",
  "say": "I told her about my brother-in-law. Now he's fallen down the stairs. I'm sure that's nothing to do with it."
 },
 {
  "arc": 20,
  "at": 1012740,
  "what": "every bell in Arcanletia has rung by itself for a minute",
  "reach": "W",
  "who": "a missionary",
  "say": "Somebody's read the post up there."
 },
 {
  "arc": 20,
  "at": 1025040,
  "what": "eleven people in Axel have paid back old scores in a single night, and none of them knows why",
  "reach": "R",
  "who": "Sena",
  "say": "Strings. I've seen that before. Fetch me the priest. No, the OTHER one. ... No. Fetch me Aqua."
 },
 {
  "arc": 20,
  "at": 1031370,
  "what": "the mansion's back door has been open since dawn onto a street that isn't in this world",
  "reach": "S",
  "who": "nobody",
  "say": "It smelled of the sea and of petrol, I think, said the cat, if cats could."
 },
 {
  "arc": 20,
  "at": 1048320,
  "what": "the prosecutor's been called away, upwards",
  "reach": "F",
  "who": "the jailer",
  "say": "In the middle of a sentence. There's a feather on her chair."
 },
 {
  "arc": 20,
  "at": 1052639,
  "what": "every glass of water in Axel has begun to shine, and then it was only water",
  "reach": "W",
  "who": "everybody who's still up",
  "say": "I drank mine. I feel great. What was it?"
 }
];
const REGULARS = [
 {
  "place": "Adventurers Guild",
  "who": "Luna",
  "from": 1,
  "to": 20,
  "open": 7,
  "close": 22,
  "doing": "behind the counter, ribbon straight",
  "always": true
 },
 {
  "place": "Adventurers Guild",
  "who": "Dust",
  "from": 1,
  "to": 20,
  "open": 11,
  "close": 25,
  "doing": "feet on the table, on somebody else's bill",
  "always": false
 },
 {
  "place": "Adventurers Guild",
  "who": "Rin",
  "from": 1,
  "to": 20,
  "open": 12,
  "close": 21,
  "doing": "doing sums and kicking somebody's shin",
  "always": false
 },
 {
  "place": "Adventurers Guild",
  "who": "Taylor",
  "from": 1,
  "to": 20,
  "open": 12,
  "close": 21,
  "doing": "mending a strap",
  "always": false
 },
 {
  "place": "Adventurers Guild",
  "who": "Keith",
  "from": 1,
  "to": 20,
  "open": 14,
  "close": 25,
  "doing": "dealing",
  "always": false
 },
 {
  "place": "Adventurers Guild",
  "who": "Aqua",
  "from": 1,
  "to": 14,
  "open": 17,
  "close": 24,
  "doing": "on a table, a fan on her nose, a glass on the fan",
  "always": false
 },
 {
  "place": "Adventurers Guild",
  "who": "Yunyun",
  "from": 3,
  "to": 13,
  "open": 11,
  "close": 18,
  "doing": "at a table laid for two, alone, with cards",
  "always": false
 },
 {
  "place": "Main Gate",
  "who": "two guards",
  "from": 1,
  "to": 20,
  "open": 6,
  "close": 29,
  "doing": "leaning, one at a time",
  "always": true
 },
 {
  "place": "Main Gate",
  "who": "Megumin",
  "from": 1,
  "to": 14,
  "open": 10,
  "close": 16,
  "doing": "going out upright or being carried in",
  "always": false
 },
 {
  "place": "Main Square",
  "who": "the smith",
  "from": 1,
  "to": 20,
  "open": 6,
  "close": 18,
  "doing": "hammering at the same breastplate",
  "always": true
 },
 {
  "place": "Main Square",
  "who": "the merchants' chairman",
  "from": 1,
  "to": 20,
  "open": 9,
  "close": 20,
  "doing": "counting awnings",
  "always": false
 },
 {
  "place": "Main Square",
  "who": "the crow",
  "from": 1,
  "to": 20,
  "open": 5,
  "close": 9,
  "doing": "on the bins",
  "always": true
 },
 {
  "place": "Kazuma's Mansion",
  "who": "Aqua",
  "from": 2,
  "to": 14,
  "open": 9,
  "close": 23,
  "doing": "on the sofa. Hers",
  "always": false
 },
 {
  "place": "Kazuma's Mansion",
  "who": "Megumin",
  "from": 2,
  "to": 20,
  "open": 17,
  "close": 24,
  "doing": "at the table with the cat, winning",
  "always": false
 },
 {
  "place": "Kazuma's Mansion",
  "who": "Darkness",
  "from": 2,
  "to": 6,
  "open": 18,
  "close": 24,
  "doing": "peeling something, badly on purpose",
  "always": false
 },
 {
  "place": "Kazuma's Mansion",
  "who": "Darkness",
  "from": 8,
  "to": 20,
  "open": 20,
  "close": 26,
  "doing": "with papers under one arm",
  "always": false
 },
 {
  "place": "Kazuma's Mansion",
  "who": "Kazuma Satou",
  "from": 2,
  "to": 5,
  "open": 12,
  "close": 27,
  "doing": "in the warm, tinkering",
  "always": false
 },
 {
  "place": "Kazuma's Mansion",
  "who": "Chomusuke",
  "from": 3,
  "to": 20,
  "open": 5,
  "close": 29,
  "doing": "where it's warmest and highest",
  "always": true
 },
 {
  "place": "Wiz's Magical Item Shop",
  "who": "Wiz",
  "from": 1,
  "to": 20,
  "open": 9,
  "close": 20,
  "doing": "behind the counter, looking up hopefully",
  "always": true
 },
 {
  "place": "Wiz's Magical Item Shop",
  "who": "Vanir",
  "from": 4,
  "to": 20,
  "open": 8,
  "close": 20,
  "doing": "sweeping, selling, insulting",
  "always": true
 },
 {
  "place": "Wiz's Magical Item Shop",
  "who": "Aqua",
  "from": 3,
  "to": 14,
  "open": 14,
  "close": 20,
  "doing": "drinking tea and saying what's undead about the place",
  "always": false
 },
 {
  "place": "Eris Church",
  "who": "a nun of Eris",
  "from": 1,
  "to": 20,
  "open": 6,
  "close": 20,
  "doing": "ladling soup",
  "always": true
 },
 {
  "place": "Eris Church",
  "who": "Darkness",
  "from": 1,
  "to": 6,
  "open": 7,
  "close": 9,
  "doing": "third pew, head down",
  "always": false
 },
 {
  "place": "Axis Branch Church",
  "who": "Cecily",
  "from": 8,
  "to": 15,
  "open": 10,
  "close": 22,
  "doing": "on the step with a clipboard and a bun",
  "always": true
 },
 {
  "place": "Cemetery",
  "who": "Wiz",
  "from": 1,
  "to": 12,
  "open": 22,
  "close": 27,
  "doing": "a lantern, a low voice, souls going up like sparks",
  "always": false
 },
 {
  "place": "Police Station",
  "who": "the jailer",
  "from": 1,
  "to": 20,
  "open": 6,
  "close": 29,
  "doing": "dealing for two",
  "always": true
 },
 {
  "place": "Police Station",
  "who": "Dust",
  "from": 1,
  "to": 14,
  "open": 22,
  "close": 31,
  "doing": "in cell three, asleep",
  "always": false
 },
 {
  "place": "Dustiness House",
  "who": "Hagen",
  "from": 1,
  "to": 20,
  "open": 6,
  "close": 23,
  "doing": "in the hall, not having heard anything",
  "always": true
 },
 {
  "place": "Dustiness House",
  "who": "Ignis",
  "from": 1,
  "to": 20,
  "open": 9,
  "close": 22,
  "doing": "in the study, over a report",
  "always": false
 },
 {
  "place": "Lord's Manor",
  "who": "Balter",
  "from": 1,
  "to": 7,
  "open": 7,
  "close": 19,
  "doing": "in the yard with a practice sword",
  "always": false
 },
 {
  "place": "Orphanage",
  "who": "the orphanage's matron",
  "from": 1,
  "to": 20,
  "open": 6,
  "close": 21,
  "doing": "tying a shoe",
  "always": true
 },
 {
  "place": "Orphanage",
  "who": "Vanir",
  "from": 12,
  "to": 20,
  "open": 13,
  "close": 16,
  "doing": "teaching long division by debts",
  "always": false
 },
 {
  "place": "Stables",
  "who": "the stable hand",
  "from": 1,
  "to": 20,
  "open": 5,
  "close": 21,
  "doing": "forking straw round sleepers",
  "always": true
 },
 {
  "place": "Coach Station",
  "who": "a lizard driver",
  "from": 1,
  "to": 20,
  "open": 5,
  "close": 20,
  "doing": "arguing with a lizard",
  "always": true
 },
 {
  "place": "the Plains",
  "who": "Kazuma Satou",
  "from": 1,
  "to": 3,
  "open": 11,
  "close": 16,
  "doing": "carrying somebody home, or running",
  "always": false
 },
 {
  "place": "Arcanletia",
  "who": "Zesta",
  "from": 1,
  "to": 15,
  "open": 8,
  "close": 22,
  "doing": "in the cathedral's door, arms open",
  "always": false
 },
 {
  "place": "Arcanletia",
  "who": "Cecily",
  "from": 1,
  "to": 6,
  "open": 9,
  "close": 21,
  "doing": "fainting in front of tourists",
  "always": false
 },
 {
  "place": "Crimson Magic Village",
  "who": "Bukkororii",
  "from": 1,
  "to": 20,
  "open": 12,
  "close": 22,
  "doing": "invisible, two steps from where he vanished",
  "always": false
 },
 {
  "place": "Crimson Magic Village",
  "who": "Soketto",
  "from": 1,
  "to": 20,
  "open": 10,
  "close": 20,
  "doing": "in front of her shop, waiting for a customer who can fight",
  "always": false
 },
 {
  "place": "Crimson Magic Village",
  "who": "Yuiyui",
  "from": 1,
  "to": 20,
  "open": 5,
  "close": 22,
  "doing": "cooking one onion for four",
  "always": true
 },
 {
  "place": "Crimson Magic Village",
  "who": "Arue",
  "from": 1,
  "to": 20,
  "open": 14,
  "close": 26,
  "doing": "at a cafe table with a manuscript",
  "always": false
 },
 {
  "place": "Capital",
  "who": "recruits from the front",
  "from": 1,
  "to": 20,
  "open": 8,
  "close": 20,
  "doing": "washing mud off in the fountain",
  "always": true
 },
 {
  "place": "Royal Castle",
  "who": "Iris",
  "from": 1,
  "to": 14,
  "open": 9,
  "close": 21,
  "doing": "at lessons, or at a board with the pieces set up",
  "always": false
 },
 {
  "place": "Royal Castle",
  "who": "Claire",
  "from": 1,
  "to": 20,
  "open": 6,
  "close": 23,
  "doing": "half a step behind her",
  "always": true
 },
 {
  "place": "Royal Castle",
  "who": "Rain",
  "from": 1,
  "to": 20,
  "open": 7,
  "close": 22,
  "doing": "carrying books, excusing somebody",
  "always": false
 },
 {
  "place": "Royal Castle",
  "who": "Heidel",
  "from": 1,
  "to": 20,
  "open": 5,
  "close": 24,
  "doing": "already holding what you were about to ask for",
  "always": true
 },
 {
  "place": "Fortress",
  "who": "soldiers off duty",
  "from": 1,
  "to": 20,
  "open": 5,
  "close": 24,
  "doing": "playing cards on a drum",
  "always": true
 },
 {
  "place": "Casino District",
  "who": "dealers in white gloves",
  "from": 1,
  "to": 20,
  "open": 0,
  "close": 23,
  "doing": "shuffling",
  "always": true
 },
 {
  "place": "Elroad Palace",
  "who": "Levy",
  "from": 1,
  "to": 20,
  "open": 11,
  "close": 23,
  "doing": "tossing a coin",
  "always": false
 },
 {
  "place": "Elroad Palace",
  "who": "Lugkraft",
  "from": 1,
  "to": 10,
  "open": 0,
  "close": 23,
  "doing": "at the desk; the light's on",
  "always": true
 },
 {
  "place": "White Room",
  "who": "Chris",
  "from": 1,
  "to": 20,
  "open": 0,
  "close": 23,
  "doing": "in the chair opposite, as Eris, hands in her lap",
  "always": false
 },
 {
  "place": "Highway to the City of Water",
  "who": "coach drivers",
  "from": 1,
  "to": 20,
  "open": 7,
  "close": 19,
  "doing": "arguing about whose turn the badlands are",
  "always": false
 },
 {
  "place": "Main Spring",
  "who": "two guards of the Eris Church",
  "from": 1,
  "to": 20,
  "open": 6,
  "close": 22,
  "doing": "comparing permits",
  "always": true
 },
 {
  "place": "Arcanletia Inn",
  "who": "the innkeeper",
  "from": 1,
  "to": 20,
  "open": 6,
  "close": 23,
  "doing": "folding leaflets into slippers",
  "always": true
 },
 {
  "place": "Guild of Arcanletia",
  "who": "a tired clerk from Axel",
  "from": 1,
  "to": 20,
  "open": 9,
  "close": 18,
  "doing": "counting the weeks till a transfer",
  "always": true
 },
 {
  "place": "Little Eris Chapel",
  "who": "the priest of Eris",
  "from": 1,
  "to": 20,
  "open": 7,
  "close": 20,
  "doing": "sweeping up a window",
  "always": true
 },
 {
  "place": "Mysterious Facility",
  "who": "a Crimson sentry in an eyepatch",
  "from": 1,
  "to": 20,
  "open": 8,
  "close": 20,
  "doing": "guarding it from the wrong side",
  "always": false
 },
 {
  "place": "Tomb of the Dark God",
  "who": "Komekko",
  "from": 1,
  "to": 17,
  "open": 14,
  "close": 17,
  "doing": "sliding stones about, for old times' sake",
  "always": false
 },
 {
  "place": "Chief's House",
  "who": "Yunyun's mother",
  "from": 1,
  "to": 20,
  "open": 8,
  "close": 20,
  "doing": "in the garden, with a straight face",
  "always": false
 },
 {
  "place": "Donnelly Manor",
  "who": "Karen Donnelly",
  "from": 1,
  "to": 20,
  "open": 10,
  "close": 22,
  "doing": "testing a wire with one finger",
  "always": false
 },
 {
  "place": "Guild of the Capital",
  "who": "a clerk with a monocle",
  "from": 1,
  "to": 20,
  "open": 8,
  "close": 22,
  "doing": "sorting quests by casualties",
  "always": true
 },
 {
  "place": "Alexei Town House",
  "who": "a footman with a cold",
  "from": 1,
  "to": 7,
  "open": 8,
  "close": 22,
  "doing": "pretending not to have noticed the window",
  "always": true
 },
 {
  "place": "Capital Inn",
  "who": "the landlord",
  "from": 1,
  "to": 20,
  "open": 6,
  "close": 24,
  "doing": "polishing a mug that's clean",
  "always": true
 },
 {
  "place": "Gemstone Shop",
  "who": "the jeweller",
  "from": 1,
  "to": 20,
  "open": 10,
  "close": 18,
  "doing": "breathing on a stone",
  "always": true
 },
 {
  "place": "Duxion Farm",
  "who": "the duck-keeper",
  "from": 1,
  "to": 20,
  "open": 6,
  "close": 19,
  "doing": "counting, twice",
  "always": true
 },
 {
  "place": "Brydle City",
  "who": "knights of Brydle",
  "from": 1,
  "to": 20,
  "open": 6,
  "close": 21,
  "doing": "walking dragons, with great dignity",
  "always": true
 },
 {
  "place": "Ruins of Noise",
  "who": "scrap-diggers",
  "from": 1,
  "to": 20,
  "open": 7,
  "close": 18,
  "doing": "digging, each inside his string",
  "always": false
 },
 {
  "place": "Nightless City",
  "who": "the man at the desk",
  "from": 1,
  "to": 20,
  "open": 10,
  "close": 24,
  "doing": "raising an eyebrow",
  "always": true
 },
 {
  "place": "Labyrinth of Desire",
  "who": "the lady of the labyrinth",
  "from": 1,
  "to": 20,
  "open": 14,
  "close": 26,
  "doing": "reading over your shoulder through a mirror",
  "always": true
 },
 {
  "place": "Old Road",
  "who": "two beginners and a slime",
  "from": 1,
  "to": 20,
  "open": 8,
  "close": 17,
  "doing": "all three unsure who's winning",
  "always": false
 },
 {
  "place": "Underground Sewers",
  "who": "a drain-man with a lantern",
  "from": 1,
  "to": 20,
  "open": 7,
  "close": 16,
  "doing": "talking to the pipes by name",
  "always": false
 },
 {
  "place": "Magic-Sealer Cave",
  "who": "Crimson pupils",
  "from": 1,
  "to": 20,
  "open": 9,
  "close": 15,
  "doing": "hitting a rock and announcing it",
  "always": false
 },
 {
  "place": "Oasis of Everlasting Summer",
  "who": "date farmers",
  "from": 1,
  "to": 20,
  "open": 5,
  "close": 20,
  "doing": "up a palm, or under it",
  "always": true
 },
 {
  "place": "Samuidoh",
  "who": "beastfolk at the long table",
  "from": 1,
  "to": 20,
  "open": 6,
  "close": 22,
  "doing": "eating, and making room for one more",
  "always": true
 },
 {
  "place": "Squall's Home",
  "who": "Squall, the hermit",
  "from": 1,
  "to": 20,
  "open": 16,
  "close": 32,
  "doing": "mending something, listening",
  "always": false
 }
];
const PRICES = [
 {
  "what": "registration at the Guild",
  "by": [
   {
    "from": 1,
    "to": 20,
    "text": "1,000 eris"
   }
  ]
 },
 {
  "what": "a day on the wall gang",
  "by": [
   {
    "from": 1,
    "to": 20,
    "text": "about 10,000 eris a head, paid at six"
   }
  ]
 },
 {
  "what": "a bed in the stables",
  "by": [
   {
    "from": 1,
    "to": 20,
    "text": "a few hundred eris, or help with the horses"
   }
  ]
 },
 {
  "what": "an inn room, plain",
  "by": [
   {
    "from": 1,
    "to": 3,
    "text": "about 3,000 eris; in winter more, and full"
   },
   {
    "from": 4,
    "to": 20,
    "text": "about 3,000 eris"
   }
  ]
 },
 {
  "what": "a fried frog plate",
  "by": [
   {
    "from": 1,
    "to": 20,
    "text": "500 eris, beer 200"
   }
  ]
 },
 {
  "what": "a Giant Toad, delivered",
  "by": [
   {
    "from": 1,
    "to": 20,
    "text": "5,000 eris for the meat"
   }
  ]
 },
 {
  "what": "a cabbage, caught alive",
  "by": [
   {
    "from": 1,
    "to": 1,
    "text": "10,000 eris a head"
   }
  ]
 },
 {
  "what": "a Snow Sprite",
  "by": [
   {
    "from": 2,
    "to": 2,
    "text": "100,000 eris each, and there's a reason"
   }
  ]
 },
 {
  "what": "a short sword, used",
  "by": [
   {
    "from": 1,
    "to": 20,
    "text": "10,000 to 30,000 eris"
   }
  ]
 },
 {
  "what": "decent plate, repaired again",
  "by": [
   {
    "from": 1,
    "to": 20,
    "text": "200,000 eris, \"for you, Crusader\""
   }
  ]
 },
 {
  "what": "a potion at Wiz's",
  "by": [
   {
    "from": 1,
    "to": 20,
    "text": "5,000 to a million; ask what it does"
   }
  ]
 },
 {
  "what": "a lighter from Kazuma's workshop",
  "by": [
   {
    "from": 3,
    "to": 20,
    "text": "1,000 eris"
   }
  ]
 },
 {
  "what": "an escort on the coach to Arcanletia",
  "by": [
   {
    "from": 1,
    "to": 20,
    "text": "ride free, 10,000 a day, more for each beast"
   }
  ]
 },
 {
  "what": "Teleport to the capital",
  "by": [
   {
    "from": 1,
    "to": 20,
    "text": "300,000 eris a head"
   }
  ]
 },
 {
  "what": "a bath in Arcanletia",
  "by": [
   {
    "from": 1,
    "to": 20,
    "text": "800 eris; soap extra; faith free"
   }
  ]
 },
 {
  "what": "a cheap ring in Elroad",
  "by": [
   {
    "from": 10,
    "to": 10,
    "text": "400 eris, and it's worth a kingdom"
   }
  ]
 },
 {
  "what": "a night in the cells",
  "by": [
   {
    "from": 1,
    "to": 20,
    "text": "a fine of 20,000, or somebody who fetches you"
   }
  ]
 },
 {
  "what": "the harvest-month tax",
  "by": [
   {
    "from": 12,
    "to": 12,
    "text": "half of all income above ten million, on one day; whoever isn't found by midnight is free"
   }
  ]
 },
 {
  "what": "a gem from the turtle's back",
  "by": [
   {
    "from": 13,
    "to": 13,
    "text": "from nothing to a year's rent"
   }
  ]
 },
 {
  "what": "an antidote at Vanir's",
  "by": [
   {
    "from": 15,
    "to": 15,
    "text": "five times what it was"
   }
  ]
 },
 {
  "what": "a piece of finest manatite",
  "by": [
   {
    "from": 16,
    "to": 17,
    "text": "ten million and more; one man's bought all of it"
   }
  ]
 },
 {
  "what": "the bounty on the masked thief",
  "by": [
   {
    "from": 6,
    "to": 20,
    "text": "200 million eris"
   }
  ]
 },
 {
  "what": "the party's debt",
  "by": [
   {
    "from": 1,
    "to": 3,
    "text": "40 million eris left after the flood; paid off on Day 106"
   }
  ]
 }
];
const MUSIC = [];
const PIECES = {};

return { WORLD, PEOPLE, PLACES, CALENDAR, REGULARS, PRICES, MUSIC, PIECES };
})();
// ---- core.js
const $core_js = (() => {
const { WORLD, PEOPLE, PLACES, CALENDAR, REGULARS } = $data_js;
// Reads the chat and says what is. No app, no web page, no clock and no dice of its own in here:
// the same messages always give the same answer. That is what makes swiping, editing and deleting safe.
// The same file runs in SillyTavern, in both halves of a Lumiverse extension, in Tavo and in the tests.

// ------------------------------------------------------------------ small things
const strip = (s) => String(s ?? '').replace(/<\/?[a-z][^>\n]{0,300}>/gi, '').replace(/\*\*|__|`/g, '').trim();
const plain = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").replace(/^\s*the\s+/, '').replace(/\s+/g, ' ').trim();
const slug = (s) => plain(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/** A number between 0 and 1 out of a text. Same text, same number: a swipe doesn't roll again. */
function dice(seed) {
  let h = 2166136261; for (const c of String(seed)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); }
  h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296;
}
/** Of several records with a stretch of arcs, the one for now. If there is none, the last one before; never one from later on. */
function atArc(rows, arc) {
  let best = null; for (const r of rows || []) { if (arc >= r.from && arc <= r.to) return r; if (r.to < arc && (!best || r.to > best.to)) best = r; } return best;
}

// ------------------------------------------------------------------ one reply → its header
const RULE = /^\s*(?:(?:\*\s*){3,}|-{3,}|_{3,})\s*$/, TITLE = /^[\s#*=>-]*WORLD STATE[\s#*=-]*$/i;
const LABELS = { phase: 'Campaign Phase', objective: 'Campaign Objective', chronology: 'Chronology', modes: 'Modes', identity: 'Identity', standing: 'Standing', condition: 'Condition', purse: 'Purse', cast: 'Cast', threads: 'Threads', event: 'Event' };
const LABEL = Object.fromEntries(Object.entries(LABELS).map(([k, v]) => [k, new RegExp(`^\\W*${v}\\s*(?:—[^:]{0,30})?:\\s*(.*)$`, 'i')]));
const DAY = /^\W*Day\s+(\d{1,5})\b(.*)$/i, SPOT = /^[^\w[(]*◆\s*(.+)$/, ARC = new RegExp(WORLD.arcToken);

/** Forgives a missing title, stars around words and lines that aren't there. Returns null if this isn't a header. */
function readHeader(text) {
  const all = String(text ?? '').replace(/\r\n?/g, '\n').split('\n'), at = all.findIndex((l) => TITLE.test(l)), L = [];
  for (let i = at + 1; i < all.length && L.length < 40; i++) { if (RULE.test(all[i])) { if (L.length) break; continue; } const l = strip(all[i]); if (l) L.push(l); }
  const h = { titled: at >= 0, lines: [], day: null, date: '', hour: null, clock: '', part: '', path: [], place: '', road: '', arc: null, phase: '', branch: '', cast: [], coins: '', rent: '', pay: '' };
  for (const l of L) {
    let m; const before = h.lines.length;
    if (h.day == null && (m = DAY.exec(l))) {
      const [, date = '', time = ''] = m[2].split('|').map((s) => s.trim()), t = /(\d{1,2})[:.](\d{2})/.exec(time || date);
      h.day = Number(m[1]); h.date = date; h.clock = t ? `${t[1].padStart(2, '0')}:${t[2]}` : ''; h.hour = t ? Math.min(23, +t[1]) * 60 + Math.min(59, +t[2]) : null; h.part = time.replace(/^[\d:.\s]+/, ''); h.lines.push(l);
    } else if (!h.place && !h.road && (m = SPOT.exec(l))) {
      const r = /\[?In Transit:\s*([^\]]+)/i.exec(m[1]); if (r) h.road = r[1].trim(); else { h.path = m[1].split(/\s*(?:→|➔|›|->)\s*/).map((s) => s.replace(/^\[|\]$/g, '').trim()).filter(Boolean); h.place = h.path.at(-1) || ''; } h.lines.push(l);
    } else for (const [k, re] of Object.entries(LABEL)) if ((m = re.exec(l))) { h[k] = k === 'cast' ? people(m[1]) : m[1].trim(); h.lines.push(l); break; }
    if (!h.arc && (m = ARC.exec(l))) { h.arc = Number(m[1]); if (h.lines.length === before) h.lines.push(l); }
  }
  h.branch = /\bBranch:\s*([^|]+)/i.exec(h.phase)?.[1].trim() || '';
  const [coins = '', ...rest] = String(h.purse || '').split(/\s*·\s*/); h.coins = coins; for (const r of rest) { const m = /^(Rent|Pay):\s*(.+)$/i.exec(r); if (m) h[m[1].toLowerCase()] = m[2]; }
  // without its title line it only counts if the day stands there and at least a place or an arc
  return h.day != null && (h.titled || h.arc) && (h.place || h.road || h.arc) ? h : null;
}
const people = (s) => strip(s).replace(/\([^)]*\)/g, '').split(/\s*[,;·|]\s*|\s+and\s+/).map((n) => n.trim()).filter((n) => n && !/^(?:nobody|no one|none|n\/a|-|—|alone)\.?$/i.test(n));

// ------------------------------------------------------------------ lines in square brackets: what reaches the player from afar
const WINDOW = /^[ \t>*_]*\[(Letter from|Notice|News|Discovered|Pay|Rent|To do|Done)\b[ \t]*,?[ \t]*([^:\]\n]{0,80}?)[ \t]*:[ \t]*([^\]\n]{1,600})\][ \t*_]*$/gim;
function readWindows(text) {
  const out = []; for (const m of String(text ?? '').matchAll(WINDOW)) out.push({ kind: m[1].toLowerCase(), who: strip(m[2]), text: strip(m[3]), parts: strip(m[3]).split(/\s*\|\s*/) }); return out;
}

// ------------------------------------------------------------------ the whole chat
const memo = new Map();
/** Reading a long chat costs time once. The key is the text itself, so an edited message is simply another one. */
function read(text) {
  let r = memo.get(text); if (r) return r; r = { head: readHeader(text), windows: readWindows(text) };
  if (memo.size > 4000) memo.clear(); memo.set(text, r); return r;
}
const unwritten = (m) => !m.user && /^[\s.…]*$/.test(m.text);
/**
 * chat: [{ user, hidden, text }], oldest first. Returns everything the panel shows and the model is told.
 * Nothing in here is remembered from last time: delete three messages and the answer is the one from three messages ago.
 */
function look(chat, cardName = '') {
  const L = (chat || []).filter((m) => !m.hidden); while (L.length && unwritten(L.at(-1))) L.pop();      // a reply that is only just being written doesn't count yet
  const f = { ours: false, head: null, was: null, first: null, lost: false, turn: 0, windows: [], todo: [], homes: new Set() };
  let lastReply = null;
  for (const m of L) {
    if (m.user) { f.turn++; continue; }
    const r = read(m.text), h = r.head; lastReply = r;
    if (h) { f.first ??= h; f.was = f.head; f.head = h; }
    for (const w of r.windows) {
      f.windows.push({ ...w, day: f.head?.day ?? null });
      if (w.kind === 'to do') f.todo.push({ what: w.parts[0], who: w.parts[1] || w.who, when: w.parts[2] || '', day: f.head?.day ?? null });
      if (w.kind === 'done') { const d = plain(w.parts[0]); f.todo = f.todo.filter((t) => { const q = plain(t.what); return !(q === d || q.startsWith(d) || d.startsWith(q)); }); }
      if (w.kind === 'discovered') for (const n of Object.keys(PEOPLE)) if (plain(w.text).includes(plain(n)) && /\b(?:lives?|sleeps?|room|home|house|bed)\b/i.test(w.text)) f.homes.add(n);
    }
  }
  f.ours = !!f.head?.arc || WORLD.cardWords.some((w) => plain(cardName).includes(w));
  if (!f.head) return f;
  f.lost = !!lastReply && !lastReply.head;
  const h = f.head; f.arc = WORLD.arcs.find((a) => a.n === h.arc) || null; f.place = placeOf(h); f.now = h.day * 1440 + (h.hour ?? 720);
  f.canon = !h.branch || /^(?:canon|baseline|none)\b/i.test(h.branch);                                // the player has changed the course: from then on the calendar is only a plan
  f.people = h.cast.map((n) => personAt(n, h.arc, f.homes)); f.regulars = regularsAt(f); f.heard = f.canon ? heard(f) : []; f.due = f.canon ? due(f) : [];
  return f;
}
function placeOf(h) {
  if (!h || h.road) return null; let best = null, n = 0;
  for (const s of [...h.path].reverse()) { for (const p of PLACES) for (const q of [p.sign, ...(p.also || [])]) if (plain(s).includes(plain(q)) && q.length > n) { best = p; n = q.length; } if (best) return best; } return null;
}
/** What somebody looking at them would see now. Where they sleep only once the story has said it. */
function personAt(name, arc, homes = new Set()) {
  const key = Object.keys(PEOPLE).find((n) => plain(n) === plain(name)) || Object.keys(PEOPLE).find((n) => PEOPLE[n].words.some((w) => plain(w) === plain(name)));
  if (!key) return { name, known: false };
  const p = PEOPLE[key], a = arc || 1; return { name: key, known: true, wears: atArc(p.looks, a)?.wears || '', carries: atArc(p.hand, a)?.carries || '', sleeps: homes.has(key) ? atArc(p.homes, a)?.where || '' : '', picture: pictureOf(p, a) };
}
/** The newest picture up to this arc. Never a later one: a face can give away an ending as well as a sentence can. */
const pictureOf = (p, arc) => atArc((p.pictures || []).map((x) => ({ from: x.arc, to: x.arc, file: x.file })), arc)?.file || '';
/** Who usually sits here at this hour. "Most days" is rolled once for the day and the person, so nobody flickers in and out. */
function regularsAt(f) {
  if (!f.place || f.head.hour == null) return []; const hour = Math.floor(f.head.hour / 60), here = new Set(f.head.cast.map(plain));
  return REGULARS.filter((r) => r.place === f.place.name && f.head.arc >= r.from && f.head.arc <= r.to && ((hour >= r.open && hour < r.close) || hour + 24 < r.close) && !here.has(plain(r.who))
    && (r.days ? r.days.includes(f.head.day) : r.always || dice(`${f.head.day}|${r.who}`) < 0.7));
}

// ------------------------------------------------------------------ the calendar
/** When the talk of the town has it: at once if everybody saw it, in the evening if only a quarter did. Private and secret things never. */
const known = (e) => (e.reach === 'W' ? e.at + 60 : e.reach === 'R' ? Math.max(e.at + 60, Math.floor(e.at / 1440) * 1440 + 18 * 60) : Infinity);
const heard = (f) => CALENDAR.filter((e) => known(e) <= f.now).map((e) => ({ ...e, old: known(e) < (f.first.day - 1) * 1440 })).reverse();
/** What the clock has passed since the reply before, and what comes in the next three quarters of an hour. No list of "told" is kept: it follows from the last two headers. */
function due(f) {
  const since = f.was ? f.was.day * 1440 + (f.was.hour ?? 720) + 45 : f.now - 60; return CALENDAR.filter((e) => e.at > since && e.at <= f.now + 45).slice(-3);
}

// ------------------------------------------------------------------ what the model is told: short lines, only when there is something to say
const hhmm = (at) => `${String(Math.floor((at % 1440) / 60)).padStart(2, '0')}:${String(at % 60).padStart(2, '0')}`;
/**
 * hint  is read by the lorebook too: exact codes, no free text, or half the town would wake up.
 * due   is free text and hidden from the lorebook.
 * guard is the last header, for a reply that forgot its own. The lorebook must read it: its keys live on those lines.
 */
function notes(f, on = true) {
  const n = { hint: '', due: '', guard: '' }; if (!on || !f?.ours || !f.head) return n;
  if (f.lost) n.guard = `[The last reply left out its WORLD STATE header. This was the last one. Print it again before the scene, brought up to date.]\n${f.head.lines.join('\n')}`;
  if (f.due.length) {
    n.hint = `[${WORLD.dueToken}: ${WORLD.arcs.find((a) => a.n === f.head.arc)?.id || ''}]`;
    n.due = `[Due by the calendar about now, for the narrator, not to be quoted: ${f.due.map((e) => `Day ${Math.floor(e.at / 1440)}, ${hhmm(e.at)}: ${e.what}${e.reach === 'S' ? ' (secret)' : e.reach === 'F' ? ' (only those concerned know)' : ''}`).join(' · ')}]`;
  }
  return n;
}
/** What the screen depends on. If this text is the same as last time there is nothing to draw. */
const print = (f) => JSON.stringify([f.ours, f.lost, f.canon, f.head?.lines, f.people, f.regulars?.map((r) => r.who), f.heard?.length, f.todo, f.windows.length, f.windows.at(-1)?.text]);
/** One line for the corner of the screen per thing that has just arrived. The key makes sure it comes once. */
function news(f) {
  const out = []; if (!f.head) return out; const say = { 'letter from': (w) => [`Letter from ${w.who}`, w.text], notice: (w) => [`Notice, ${w.who}`, w.text], news: (w) => ['News', w.text], discovered: (w) => ['Discovered', w.parts[0]], pay: (w) => ['Paid', w.text] };
  f.windows.forEach((w, i) => { if (say[w.kind]) out.push({ key: `w${i}|${slug(w.text).slice(0, 40)}`, title: say[w.kind](w)[0], text: say[w.kind](w)[1] }); });
  for (const e of [...(f.heard || [])].reverse()) if (!e.old) out.push({ key: `c${e.arc}|${e.at}`, title: `${e.who} says`, text: e.say });
  return out;
}

return { plain, slug, dice, atArc, readHeader, readWindows, look, placeOf, personAt, pictureOf, regularsAt, heard, due, notes, print, news };
})();
// ---- sky.js
const $sky_js = (() => {
const { dice } = $core_js;
// Weather, seasons and feasts. All out of the date: the same day always has the same sky, on every device and after every swipe.

const MONTHS = [['October', 31], ['November', 30], ['December', 31], ['January', 31], ['February', 28], ['March', 31], ['April', 30], ['May', 31], ['June', 30], ['July', 31], ['August', 31], ['September', 30]];
const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
/** Day 1 is Monday, 1 October. Day 0 is the day before. */
function dateOf(day) {
  let n = day - 1, y = 0; while (n < 0) { n += 365; y--; } while (n >= 365) { n -= 365; y++; } let m = 0; while (n >= MONTHS[m][1]) { n -= MONTHS[m][1]; m++; }
  return { week: WEEK[(((day - 1) % 7) + 7) % 7], d: n + 1, m, month: MONTHS[m][0], year: y + 1, season: ['autumn', 'autumn', 'winter', 'winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn'][m] };
}
const saidDate = (day) => { const t = dateOf(day); return `${t.week}, ${t.d} ${t.month}`; };
const SKIES = { clear: ['☀️', 'Clear'], fair: ['🌤️', 'Fair'], cloud: ['☁️', 'Overcast'], rain: ['🌧️', 'Rain'], storm: ['⛈️', 'Thunderstorm'], fog: ['🌫️', 'Fog'], wind: ['🍃', 'Windy'], snow: ['🌨️', 'Snow'], frost: ['❄️', 'Hard frost'], heat: ['🥵', 'Heat'] };
const ODDS = { autumn: 'clear fair fair cloud cloud rain rain fog wind', winter: 'clear cloud cloud snow snow snow frost frost fog', spring: 'clear fair fair cloud rain rain wind', summer: 'clear clear clear fair fair heat heat rain storm' };
const TOLD = [['snow', /\b(?:it(?:['’]s| is) snowing|snow(?:flakes)? (?:is |are )?(?:fall|com)\w*|falling snow|snowstorm|blizzard)\b/i], ['storm', /\b(?:thunder(?:storm)?|lightning flash\w*|the storm)\b/i], ['rain', /\b(?:it(?:['’]s| is) raining|the rain\b|rain (?:drums|falls|runs|patters|hammers)|pouring rain|drizzl\w+)/i], ['fog', /\b(?:the fog|thick fog|the mist)\b/i], ['heat', /\b(?:sweltering|the heat (?:lies|stands|shimmers))\b/i]];
/** What the last reply says about the sky counts more than the dice. Under a roof, in a dungeon or in heaven there is none. */
function skyOf(f, text = '') {
  if (!f?.head) return null; const spot = f.place?.name || ''; if (/^(?:White Room|Archive|Heaven)/.test(spot)) return null;
  const t = dateOf(f.head.day); for (const [k, re] of TOLD) if (re.test(text)) return { k, icon: SKIES[k][0], name: SKIES[k][1], season: t.season, told: true };
  const L = ODDS[t.season].split(' '), k = L[Math.floor(dice(`sky|${f.head.day}`) * L.length)]; return { k, icon: SKIES[k][0], name: SKIES[k][1], season: t.season, told: false };
}
/** The year in Axel. Month and day; the ones with a star are the books', the rest is this world's. */
const FEASTS = [
  [10, 1, 'The day Kazuma arrived', 'Nobody celebrates it but Aqua, who expects a present.'], [10, 21, 'Cabbage harvest', 'They fly in from the west, ten thousand eris each. Bring a net and a shield. ★'], [11, 11, 'Lantern evening', 'The orphans carry turnips with faces through the town. The turnips are beaten first.'],
  [11, 25, 'First Snow Sprite', 'Whoever sees one first is stood a drink; whoever kills one kneels. ★'], [12, 24, 'The Holy Night', 'Eris’s church sings. The Axis branch sings louder.'], [1, 1, 'New Year', 'The Guild closes for four hours. It is a record.'], [2, 14, 'Day of chocolates', 'Imported by people from Japan. Dust has got none for nine years running.'],
  [3, 20, 'The thaw', 'The canal is let in again; everything lost in autumn comes by.'], [10, 31, 'Tax day', 'A siren, and every adventurer in town discovers business elsewhere. ★'], [5, 5, 'Day of the horse', 'The stables are swept, and one apologises to the horses.'], [6, 15, 'Tomato week', 'Red, ripe, and quick on their feet.'],
  [7, 30, 'Festival of thanks', 'Two churches, two goddesses, one town square, and no sleep for days. ★'], [8, 8, 'Night of the lake', 'Boats with candles, one for everybody who isn’t there.'], [8, 30, 'Pike run', 'The season’s pike comes flying over the hills, sword first.'], [9, 12, 'Apple truce', 'For one day the Church of Eris and the Axis branch share a stall. By noon it’s two stalls.'], [9, 29, 'The Guild’s stock-taking', 'Luna counts everything. One lowers one’s voice.'],
];
const at = (m, d) => { let n = 0; for (const [name, len] of MONTHS) { if (MONTHS.findIndex((x) => x[0] === name) === (m + 2) % 12) return n + d; n += len; } return n; };
/** The next feasts from this day on: [{ in: days, name, text, date }] */
function feastsFrom(day, count = 4) {
  const now = ((((day - 1) % 365) + 365) % 365) + 1; return FEASTS.map(([m, d, name, text]) => { const n = at(m, d); return { in: (n - now + 365) % 365, name, text, date: `${d} ${MONTHS[(m + 2) % 12][0]}` }; }).sort((a, b) => a.in - b.in).slice(0, count);
}
/** One short line for the narrator, so that the rain in the panel is the rain in the story. */
function skyLine(f, text = '') { const s = skyOf(f, text), t = skyOf({ ...f, head: { ...f.head, day: f.head.day + 1 } }); return s ? `[Weather, for the narrator, unless the scene needs another: Day ${f.head.day} ${s.name.toLowerCase()}; Day ${f.head.day + 1} ${t.name.toLowerCase()}.]` : ''; }

return { dateOf, saidDate, SKIES, skyOf, FEASTS, feastsFrom, skyLine };
})();
// ---- backend.js
const $backend_js = (() => {
const { look, notes } = $core_js;
const { skyLine } = $sky_js;
// Entry for Lumiverse, the half on the server. tools/build.mjs makes dist/backend.js of it.
// It has no page. It reads the chat with the same core.js, puts the short lines into the prompt, and keeps the little that belongs to a chat.

const file = (chat) => `chats/${String(chat).replace(/[^A-Za-z0-9_-]/g, '_')}.json`, said = (m) => ({ user: m.is_user ?? m.role === 'user', hidden: !!m.hidden, text: String(m.content ?? '') });
const quiet = new Map();                                                              // players who have switched the lines off
async function wants(user) { if (!quiet.has(user)) quiet.set(user, (await spindle.userStorage.getJson('settings.json', { fallback: {}, userId: user }).catch(() => ({})))?.notes === false); return !quiet.get(user); }

const told = (f, L) => ({ ...notes(f), sky: f.ours && f.head ? skyLine(f, String([...L].reverse().find((m) => !(m.is_user ?? m.role === 'user'))?.content ?? '').split(/^\s*\*{3,}\s*$/m).pop()) : '' });

spindle.onFrontendMessage(async (m, user, session) => {
  if (!m?.nr) return; const back = (a) => spindle.sendToFrontend({ nr: m.nr, ...a }, user, session ? { frontendSessionId: session } : undefined);
  try {
    if (m.t === 'chat') back({ data: await spindle.chat.getMessages(m.chat, { light: true }) });
    else if (m.t === 'get') back({ data: await spindle.userStorage.getJson(file(m.chat), { fallback: {}, userId: user }) });
    else if (m.t === 'set') { await spindle.userStorage.setJson(file(m.chat), m.data, { userId: user }); back({ data: true }); }
    else if (m.t === 'settings') { quiet.set(user, m.notes === false); await spindle.userStorage.setJson('settings.json', { notes: m.notes !== false }, { userId: user }); back({ data: true }); }
    else back({ error: `unknown question ${m.t}` });
  } catch (e) { back({ error: String(e?.message || e) }); }
});

// ------------------------------------------------------------------ first the lorebook: it doesn't read what an extension adds, so it is told which pages those lines call for
const RX = /^\/([\s\S]+)\/([a-z]*)$/, ready = new Map();
/** One key of a lorebook entry against a text, by Lumiverse's rules. */
function hits(key, text, e) {
  const k = String(key || '').trim(), m = RX.exec(k), i = e.case_sensitive ? '' : 'i'; if (!k) return false;
  try {
    if (m) return new RegExp(m[1], m[2].replace(/[gy]/g, '')).test(text); if (e.use_regex) return new RegExp(k, i).test(text);
    const q = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return new RegExp(e.match_whole_words ? `(?<!\\w)${q}(?!\\w)` : q, i).test(text);
  } catch { return false; }
}
/** Which entries the lines wake. The first key must stand in the lines themselves; the second keys may also stand in the messages the entry reads. */
function wakes(entries, text, messages, depth) {
  const out = [], groups = new Set(), tail = (n) => (n > 0 ? messages.slice(-n) : []).map((m) => m.content);
  for (const e of entries) {
    if (e.disabled || e.constant || e.delay_until_recursion || !(e.key || []).some((k) => hits(k, text, e))) continue;
    const second = (e.keysecondary || []).filter(Boolean);
    if (e.selective && second.length) { const T = [text, ...tail(e.scan_depth ?? depth)], H = second.map((k) => T.some((x) => hits(k, x, e))), any = H.some(Boolean), all = H.every(Boolean); if (![all, !any, any, !all][e.selective_logic ?? 2]) continue; }
    if (e.group_name) { if (groups.has(e.group_name)) continue; groups.add(e.group_name); } out.push(e.id);
  }
  return out;
}
spindle.registerWorldInfoInterceptor(async (c) => {
  if (c.purpose === 'query') return; const n = (await wants(c.userId)) ? told(look(c.messages.map(said)), c.messages) : {}; ready.set(c.chatId, n); if (ready.size > 200) ready.delete(ready.keys().next().value);
  const text = [n.guard, n.hint].filter(Boolean).join('\n'); if (!text) return; const forced = wakes(c.entries, text, c.messages, c.activationSettings?.globalScanDepth ?? c.messages.length); return forced.length ? { forced } : undefined;
}, 90);

// ------------------------------------------------------------------ then the lines themselves: in the chat, one message up, as system
spindle.registerInterceptor(async (messages, c) => {
  if (!c?.chatId || c.generationType === 'quiet' || !(await wants(c.userId))) return messages;
  const L = messages.map((m, i) => ({ m, i })).filter((x) => x.m.__isChatHistory && typeof x.m.content === 'string'); if (!L.length) return messages;
  // the step above has read the chat as it is stored; what arrives here has already been shortened by the display rules
  const n = ready.get(c.chatId) || told(look(L.map((x) => ({ user: x.m.role === 'user', hidden: false, text: x.m.content }))), L.map((x) => x.m)), text = [n.guard, n.hint, n.due, n.sky].filter(Boolean).join('\n'); ready.delete(c.chatId); if (!text) return messages;
  const at = L.at(-1).i, out = [...messages]; out.splice(at, 0, { role: 'system', content: text }); return { messages: out, breakdown: [{ messageIndex: at, name: 'KonoSuba Companion' }] };
}, 90);

return { hits, wakes };
})();
export const hits = $backend_js.hits;
export const wakes = $backend_js.wakes;
