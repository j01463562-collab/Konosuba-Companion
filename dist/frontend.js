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
// ---- world-data.js
const $world_data_js = (() => {
// Made by comp_src/build_world.py from the pages of the world. Change the world and run it again.
const CAST = {"Kazuma Satou": {"role": "adventurer from Japan", "line": "He died of a tractor that never touched him and took a goddess along. Brilliant plans, thin sword, the best luck in Axel and the worst name.", "g": "party", "look": [["Face", "Ordinary, and he knows it: narrow, straight nose, a chin that's waiting for a beard. At rest he looks as if he'd just been woken and told the price. When he's got a plan one corner of his mouth goes up, and people who know him pick up their things."], ["Eyes", "Brown, a bit heavy-lidded, quick underneath. They go to the exits first, then to the purse, then to the face."], ["Hair", "Brown, short, cut by himself; one tuft at the back has never once given in."], ["Build", "165 cm (5'5\"), light, narrow shoulders. He's got wiry over the years without noticing, strong in the legs from running away. Slouches; straightens up when somebody's in danger, and then he seems taller."], ["Skin and marks", "Indoor pale in winter, brown to the elbow in summer. A thin white line round the throat that only Aqua mentions. Ink and onion on his fingers."], ["Hands and voice", "Clever, warm, never still. A light tenor that cracks when he's caught, and drops half a tone when he means it."]], "from_": 1, "pic": "kazuma-satou", "clear": 1}, "Aqua": {"role": "goddess of water, arch-priest", "line": "Heals anything, spends everything, cries easily and cooks wonderfully. Don't tell her that she isn't a goddess.", "g": "party", "look": [["Face", "Flawless, an oval off a church window: small nose, soft cheeks, a mouth made for blessings and generally full. Every feeling crosses it at full size. Asleep, or praying in earnest, she's so beautiful that it's quiet for a moment."], ["Eyes", "Large, blue as deep water with light in it, long lashes. They fill in half a second and are dry again just as fast."], ["Hair", "Water-blue, to the back of her knees, partly wound up into a ring that's held by a blue crystal; one strand bobs on top. It never tangles and never quite dries."], ["Build", "157 cm (5'2\"), slender, long legs, narrow waist, a full, well-shaped bust in good proportion; the figure of a statue, and the posture of somebody on a sofa. Much stronger than she looks."], ["Skin and marks", "Very fair, never sunburnt, not one scar. Grass stains."], ["Clothes", "a sleeveless dark blue dress with white and light blue edging and a short pleated skirt, detached sleeves, high boots, a yellow bow with a green stone; over it the pink feather shawl that's holy, and that she uses as a blanket."], ["Voice", "Clear and high, carries across a market. Singing, or giving a last blessing, it goes low and still, and doesn't seem to come from her."]], "from_": 1, "pic": "aqua", "clear": 1}, "Megumin": {"role": "arch-wizard of the Crimson Magic Clan", "line": "One spell, once a day, the greatest there is. After that somebody has to carry her.", "g": "party", "look": [["Face", "Small and pointed, straight nose, brows that do the talking. The default's grave self-importance; it's gone the moment there's food."], ["Eyes", "Crimson, large, with a glow in them that brightens with temper, pride or a full moon. One's sometimes under an eyepatch that has no medical reason."], ["Hair", "Black-brown, straight, chin-length, with two longer strands in front that swing when she turns round for effect."], ["Build", "152 cm (5'0\"), slight, light, narrow-boned, nineteen and grown, and tired of being asked. Stands with her feet apart and her chin up. After an Explosion: horizontal."], ["Skin and marks", "Fair, burnt at the tip of the nose in July. Scorched fingertips."], ["Clothes", "a wide pointed hat with a face stitched on it, black cloak with gold edging, a red dress, fingerless gloves, one bandaged leg, boots. The staff's taller than she is."], ["Voice", "Youngish and low, very exact. When she declaims it rolls; when she's touched it gets short."]], "from_": 1, "pic": "megumin", "clear": 1}, "Darkness": {"role": "crusader", "line": "The hardest wall in the kingdom, and she's never hit anything. There's a good family behind the armour.", "g": "party", "look": [["Face", "A noble's, long and fine-cut, high cheekbones, a firm chin. Serious, open, honest to the point of being no use at cards. Goes red from the ears inward."], ["Eyes", "Light blue, steady, slightly downturned, which gives her a kind look even in a helmet."], ["Hair", "Golden blonde, straight, to the small of her back, in a high ponytail with a red band; two plaited strands at the sides. Loose at home, and pinned up it makes her a stranger."], ["Build", "170 cm (5'7\"), tall, broad-shouldered and muscular, a soldier's back and a stomach like a washboard, which she'd like nobody to know. A very large bust, and hips to match; plate has to be made to measure and so do blouses. Carries it all like a flag. Sits down like a lady."], ["Skin and marks", "Fair and warm. Old bruises, yellow and violet, no scars; nothing gets through. Calluses in the palm."], ["Clothes", "white and yellow plate over a black undersuit, a long white skirt, a two-handed sword. At home a tight black top and a skirt, or, if her father's coming, silk."], ["Voice", "A deep, clear alto made for commands. It goes breathy when an enemy's rude, and one's friends look at the floor."]], "from_": 1, "pic": "darkness", "clear": 1}, "Wiz": {"role": "keeper of the magic shop", "line": "The kindest shopkeeper in Axel. Whatever she buys in is brilliant, dear and of no use to anybody.", "g": "axel", "look": [["Face", "Gentle, a soft oval, small mouth; looks as if she'd just forgotten something and it was her fault. Once a year there's somebody else in it, cool, straight-browed, and the shop gets cold."], ["Eyes", "Large, brown-gold, tired at the edges. One of them's usually behind her hair."], ["Hair", "Long, wavy, warm brown, to the waist, a thick lock over the right eye; the ends are always a bit frosted in winter."], ["Build", "160 cm (5'3\"), softly rounded, slim waist, a very large bust that the robe can't do anything about and she'd like to. Bows from the hip, often, and takes care where the shelves are."], ["Skin and marks", "White as milk, bluish at the temples, cool as a cellar to the touch. After Aqua's been in: slightly see-through. She doesn't age; twenty, for a good while."], ["Clothes", "a purple dress under a dark hooded robe with gold cord, a choker, long gloves; the shop's pink apron over everything."], ["Voice", "Soft, high, runs ahead of itself into apologies. In a fight it's a full third lower, and doesn't hurry."]], "from_": 2, "pic": "wiz", "clear": 1}, "Yunyun": {"role": "arch-wizard, future chief of the Crimson clan", "line": "Megumin's self-declared rival. Can do nearly everything except ask whether you've got time.", "g": "crimson", "look": [["Face", "Regular, well-behaved, quick to flush; a mouth that starts sentences and takes them back."], ["Eyes", "Crimson, large, rounder than Megumin's. They glow when she's happy, so everybody in the room knows."], ["Hair", "Black-brown, to the shoulder blades, in two low tails with pink ribbons, combed for somebody who might come round."], ["Build", "160 cm (5'3\"), taller than her rival, which she apologises for. Straight, trained, light on her feet with a dagger. Sits on the front third of a chair. Nineteen, grown up, chief-to-be."], ["Skin and marks", "Fair. Paper cuts from playing cards."], ["Clothes", "a pink and black dress with a tie, a black cloak, long stockings, a short wand at her belt and a bag with three board games in it, in case."], ["Voice", "Clear and polite, with a wobble; in battle, no wobble at all, and people turn round to see who said that."]], "from_": 1, "pic": "yunyun", "clear": 1}, "Vanir": {"role": "masked duke of hell, shop assistant", "line": "Sees everything, sells everything, and lives on the face you make when you find out.", "g": "axel", "look": [["Face", "Half of it's a black and white mask, tight over the eyes and nose. What's underneath, a strong jaw and a very well-pleased mouth, is clay that he's modelled himself."], ["Eyes", "Red, two lights behind the slits. When he sees through somebody they narrow, with appetite."], ["Hair", "Black, short, smooth, parted as if with a ruler. A crow approves of it."], ["Build", "188 cm (6'2\"), broad shoulders, straight back, long arms made for bowing. Weighs nothing on the stairs. In sunlight he throws the right shadow, a moment late."], ["Clothes", "black tailcoat, white shirt, white gloves, a cape for occasions; in the shop an apron with the shop's name on it that he irons himself."], ["Voice", "A full, sonorous baritone with a laugh that begins low, takes its time and is heard in the next street: \"Fu-ha-ha-ha!\" He never raises it otherwise."]], "from_": 3, "pic": "vanir", "clear": 1}, "Chris": {"role": "thief with a scar on her cheek", "line": "Quick fingers, a fair heart, and always elsewhere when the goddess Eris is spoken of.", "g": "axel", "look": [["Face", "Small, cheeky, a pointed chin, a grin with one side higher than the other. When there's a grave or a child near, it's a different face, much older, and only for a blink."], ["Eyes", "Light blue-violet, direct, laughing."], ["Hair", "Silver, short, choppy, cut with a knife."], ["Build", "158 cm (5'2\"), slim, boyish, quick; climbs like a cat and lands like one. Somebody's always taking her for a lad, and she minds more than she says."], ["Skin and marks", "Pale, a small old scar on the right cheek. She scratches it with one finger when she's embarrassed or lying. That's the thing to notice."], ["Clothes", "short leather jacket and trousers, a green scarf, a dagger in the small of her back; for certain nights black, and half a mask over the mouth."]], "from_": 1, "pic": "chris", "clear": 1}, "Iris": {"role": "first princess of Belzerg", "line": "Well-behaved, curious, and stronger than her knights care to mention.", "g": "court", "look": [["Face", "Fine and clear like a coin, small nose, thoughtful mouth. At court it doesn't move. With her sleeve in somebody's fist and a story going on, she looks her age, and happy."], ["Eyes", "Blue, wide, extremely attentive."], ["Hair", "Golden, straight, to the middle of her back, with a fine plait round the head; in disguise under a hood that everybody recognises."], ["Build", "153 cm (5'0\"), slight, upright, eighteen. She doesn't look as though she could lift the sword. She can lift the table."], ["Skin and marks", "Fair, cared for; a sword callus on the right hand that Claire puts cream on."], ["Clothes", "a white dress with blue and gold, a small tiara, gloves; on journeys a merchant's plain travelling dress. The holy sword's always within reach."], ["Voice", "Light, formal, complete sentences. \"Elder Brother\" is said more quickly than the rest."]], "from_": 6, "pic": "iris", "clear": 1}, "Dust": {"role": "warrior and public nuisance", "line": "Owes everybody money. When it gets serious he moves like somebody who once learnt it properly.", "g": "axel", "look": [["Face", "Lean, sharp, would be handsome if he left it alone. Two days' beard. A grin that arrives before he does."], ["Eyes", "Red-brown, narrow, sizing up; for a second, if somebody holds a spear wrong, very sober."], ["Hair", "Blond, darker at the roots, sticking out at the back; he says it's natural, all of it."], ["Build", "175 cm (5'9\"), long, hard, a rider's thighs. Hangs in chairs. When he forgets himself he stands like a guardsman."], ["Skin and marks", "Tanned, an old burn on the left forearm, scars on the hands that a sword doesn't make."], ["Clothes", "a red-brown jacket with a fur collar, open, a short sword he hates, boots with one good sole."], ["Voice", "Rough, loud, wheedling. When he says \"princess\" and isn't joking it goes quiet."]], "from_": 1, "pic": "dust", "clear": 1}, "Rin": {"role": "wizard in Taylor's party", "line": "The one with common sense, and with the boot that Dust knows best.", "g": "axel", "voice": "Hand it over. The other pocket. Thank you.", "look": [["Face", "Heart-shaped, freckles across the nose, eyebrows that say \"really?\" for her."], ["Eyes", "Brown, clear, unimpressed."], ["Hair", "Brown, shoulder-length, one side held back with a clip."], ["Build", "155 cm (5'1\"), small, neat, quick. Walks two steps ahead of three men and doesn't look round."], ["Clothes", "a green hooded cape, short dress, boots, a staff, and a furry false tail that she won't explain."], ["Voice", "Dry and bright. It's the same whether she's casting or saying \"Pay it back.\""]], "from_": 1, "pic": "rin", "clear": 1}, "Taylor": {"role": "crusader, leader of his party", "line": "Reliable as a door. Speaks for four and apologises for one.", "g": "axel", "voice": "We'll do it properly. Then we'll have a drink. In that order.", "look": [["Face", "Square, honest, a broken nose that healed well. Looks like the man one asks for directions."], ["Eyes", "Grey, patient."], ["Hair", "Short, dark brown, receding a little; he's noticed."], ["Build", "183 cm (6'0\"), a door with a shield in front of it."], ["Clothes", "scuffed plate, a cloak he folds."], ["Voice", "Slow bass; counts to three before he answers Dust."]], "from_": 1, "pic": "taylor", "clear": 0}, "Keith": {"role": "archer in Taylor's party", "line": "Good eyes, big plans, no follow-through.", "g": "axel", "voice": "I saw it first. I said it first. Rin, didn't I say it?", "look": [["Face", "Thin, long, a grin with a gap in it."], ["Eyes", "Light, narrow; sees a deer at four hundred metres and a hint never."], ["Hair", "Dark blond, hanging in his face, on purpose."], ["Build", "178 cm (5'10\"), all elbows, archer's shoulder on one side."], ["Clothes", "a leather jerkin, a bandana, a quiver with a hip flask in it."], ["Voice", "A drawl, and then a whistle he always regrets."]], "from_": 1, "pic": "keith", "clear": 1}, "Luna": {"role": "receptionist at the Guild", "line": "Knows every party by its unpaid bills. Smiles from eight to six.", "g": "axel", "voice": "Welcome to the Adventurers Guild! ... Oh. It's you four.", "look": [["Face", "Friendly, an oval with a small mole by the mouth, and a smile that's put on at eight and taken off at six. Fine shadows under the eyes; she's got a powder for that."], ["Eyes", "Golden-brown, warm. They read forms upside down."], ["Hair", "Light golden, long, wavy, over one shoulder, a pencil in it that she's looking for."], ["Build", "165 cm (5'5\"), slim waist, rounded hips, and the largest bust in the Guild, about which there's a rule on the notice board since last winter. Stands up straight all day in good shoes; takes them off under the counter."], ["Clothes", "the Guild's uniform: white blouse with bare shoulders, a yellow ribbon, a brown bodice and skirt."], ["Voice", "Bright, professional, a bell on a counter. Without witnesses it's a fifth lower, and says what it thinks."]], "from_": 1, "pic": "luna", "clear": 1}, "Mitsurugi Kyouya": {"role": "swordsman with a holy sword", "line": "A hero as in the books, and nobody gets his name right.", "g": "axel", "voice": "Lady Aqua! Are they treating you well?", "look": [["Face", "The one on the cover: even, clear, a good jaw, a sincere brow."], ["Eyes", "Light brown, earnest; look straight at people."], ["Hair", "Chestnut, a bit long, falls right without help."], ["Build", "180 cm (5'11\"), long-legged, trained, moves like somebody who's had lessons."], ["Clothes", "blue plate with gold, a blue cloak, the demon-cutting sword Gram at his hip, or, on certain days, an empty scabbard."], ["Voice", "A warm tenor that says noble things as if they were normal."]], "from_": 1, "pic": "mitsurugi-kyouya", "clear": 1}, "Clemea": {"role": "fighter in Mitsurugi's party", "line": "She'll defend him against anyone. Mostly against Fio.", "g": "axel", "voice": "Give it BACK!", "look": [["Face", "Narrow, spirited, chin first."], ["Eyes", "Violet, quick to flash."], ["Hair", "Dark purple, short, with a clip."], ["Build", "166 cm (5'5\"), a fighter's, all spring."], ["Clothes", "light armour, bare arms, a sword."], ["Voice", "Bright and offended on somebody's behalf."]], "from_": 1, "pic": "clemea", "clear": 0}, "Fio": {"role": "thief in Mitsurugi's party", "line": "Quick, loyal, jealous of Clemea.", "g": "axel", "voice": "There's a trap there. And there. You're standing on the third.", "look": [["Face", "Round, freckled, ready to laugh."], ["Eyes", "Green."], ["Hair", "Green, in a plait that hangs over her shoulder."], ["Build", "158 cm (5'2\"), light, quick."], ["Clothes", "a thief's leather, daggers, a scarf from Kyouya."], ["Voice", "Fast, high, ends in questions."]], "from_": 1, "pic": "fio", "clear": 0}, "Sena": {"role": "royal prosecutor", "line": "Correct to the last comma, with a bell that rings at lies.", "g": "court", "voice": "Please answer yes or no. ... The bell didn't ring. Why didn't the bell ring?", "look": [["Face", "Severe and well cut, straight brows, thin lips that are pressed together before a hard question."], ["Eyes", "Dark violet, sharp behind narrow glasses."], ["Hair", "Black, straight, smooth to the shoulder blades, one strand tucked behind the ear every four minutes."], ["Build", "167 cm (5'6\"), slim, upright, a full bust under a buttoned jacket that doesn't approve of it. Walks as if she'd got a summons in her hand."], ["Clothes", "the prosecution's dark suit, a tie, boots, a folder; off duty a cardigan, and she's a different person who's shy about it."], ["Voice", "Cool, exact, clipped at the ends. When a lie bell contradicts her it gets one tone higher."]], "from_": 3, "pic": "sena", "clear": 1}, "Alderp Barnes Alexei": {"role": "lord of Axel", "line": "Rich, polite in public, and nobody quite remembers what one meant to accuse him of.", "g": "court", "voice": "My dear fellow, surely we can overlook that.", "look": [["Face", "Broad, sweating, small mouth, a beard trimmed to hide a chin."], ["Eyes", "Pale, damp, they stay on people too long."], ["Hair", "Yellow-grey, thin, greased."], ["Build", "170 cm, very fat, rings that no longer come off."], ["Clothes", "brocade in a warm room."], ["Voice", "Oily, with a wheeze; high when he isn't obeyed."]], "from_": 2, "pic": "alderp-barnes-alexei", "clear": 0}, "Balter": {"role": "the lord's adopted son", "line": "A knight as one wishes for them. Darkness finds that disappointing.", "g": "court", "voice": "I'd be glad if you'd do me the honour of a bout. A real one.", "look": [["Face", "Handsome in a quiet way, sincere, faint worry lines."], ["Eyes", "Light blue."], ["Hair", "Blond, cut for a helmet."], ["Build", "182 cm, fit, courteous even in how he stands."], ["Clothes", "a knight's plain good coat."], ["Voice", "Pleasant, unhurried, never raised, not even at his father."]], "from_": 3, "pic": "balter", "clear": 0}, "Ignis": {"role": "head of House Dustiness", "line": "The kingdom's shield, and father of a daughter who's his only weak spot.", "g": "court", "voice": "So you're the young man. Sit. Tell me what she's really like at work.", "look": [["Face", "Long, lined, a moustache; Darkness's chin."], ["Eyes", "Blue, kind, sleepless."], ["Hair", "Fair gone grey."], ["Build", "180 cm, was strong; since the poison the coat's too wide."], ["Clothes", "old velvet, a dressing gown, a blanket somebody's tucked in."], ["Voice", "Tired and humorous."]], "from_": 3, "pic": "ignis", "clear": 0}, "Hagen": {"role": "butler of House Dustiness", "line": "He's seen everything and has fetched a towel.", "g": "court", "voice": "The young lady is not at home, sir. She is not at home in the garden, by the third bench.", "look": [["Face", "A weathered butler's face, a face like a closed door that's fond of the house."], ["Eyes", "Grey."], ["Hair", "White, exact."], ["Build", "175 cm, straight as a rod."], ["Clothes", "black, brushed."], ["Voice", "\"Milady\" in eleven different meanings."]], "from_": 3, "pic": "hagen", "clear": 0}, "Claire": {"role": "bodyguard to the princess", "line": "House Sinfonia, white suit, quick sword. Regards every man near Iris as a security risk.", "g": "court", "voice": "Lower your eyes, commoner. Lower. ... That is a carpet. Not that low.", "look": [["Face", "Handsome, regular, chin up. Smiles for the princess and nobody else."], ["Eyes", "Blue-grey, watchful; fond, about once an hour, in one direction."], ["Hair", "Short, light blonde, side parting, not one hair wrong."], ["Build", "170 cm (5'7\"), slim and athletic, a fencer's shoulders, a small bust under a white coat that's cut like a man's. Moves without a sound until she wants to be heard."], ["Clothes", "a white suit with gold buttons, black gloves, a noble's sword."], ["Voice", "Low, ringing, brought up to give orders; it cracks at the words \"Lady Iris\" and \"smiled\"."]], "from_": 6, "pic": "claire", "clear": 1}, "Rain": {"role": "court wizard", "line": "The quiet one behind Claire, who does the work.", "g": "court", "voice": "I'm so sorry about her. I'm so sorry about him as well. I'm Rain. We've met. Four times.", "look": [["Face", "Soft, pretty, easy to overlook; she's been overlooked by a door-keeper for six years."], ["Eyes", "Grey, mild, tired."], ["Hair", "Ash brown, plain, in a knot that's come undone by noon."], ["Build", "160 cm (5'3\"), slender, a modest bust, rounded shoulders from carrying other people's luggage and blame."], ["Clothes", "a dark court mage's robe, good once, a staff, a list."], ["Voice", "Quiet; begins with \"Um\" and is right."]], "from_": 6, "pic": "rain", "clear": 1}, "Komekko": {"role": "Megumin's little sister", "line": "Small, hungry, fearless. Will be greater than all of them.", "g": "crimson", "voice": "Are you the hero? Do heroes have sausages?", "look": [["Face", "Round, solemn, with something on the chin that was somebody else's."], ["Eyes", "Crimson, large as saucers when there's food."], ["Hair", "Black, bobbed, a leaf in it."], ["Build", "a child's, small and sturdy, twelve."], ["Clothes", "a robe that was her sister's, darned, with pockets."], ["Voice", "Flat, clear, merciless."]], "from_": 5, "pic": "komekko", "clear": 1}, "Hyoizaburou": {"role": "maker of magic tools", "line": "Megumin's father. His inventions are works of art, which is why nobody buys them.", "g": "crimson", "voice": "Behold! It reduces your weight by a half! And your strength by three quarters!", "look": [["Face", "Gaunt, noble, an artist's; ink on the forehead."], ["Eyes", "Crimson, blazing at an idea, wandering at a bill."], ["Hair", "Black, long, tied up with string."], ["Build", "177 cm, thin as his soup."], ["Clothes", "a craftsman's robe with burn holes."], ["Voice", "Sepulchral and proud, then very fast."]], "from_": 5, "pic": "hyoizaburou", "clear": 1}, "Yuiyui": {"role": "Megumin's mother", "line": "Keeps four people alive on nothing at all, and has plans for her daughter.", "g": "crimson", "voice": "You've got a mansion? With how many rooms? Do have the big piece.", "look": [["Face", "Young for a mother of two, neat, smiling, with a small vertical line between the brows that means the larder."], ["Eyes", "Crimson, calculating kindly."], ["Hair", "Black, shoulder length, held back with a pencil."], ["Build", "158 cm (5'2\"), slim, wiry, a small bust, quick housekeeping hands."], ["Clothes", "a dark kimono-like dress, apron, sleeves up."], ["Voice", "Sweet. A Sleep spell comes in the same tone as good night."]], "from_": 5, "pic": "yuiyui", "clear": 1}, "Arue": {"role": "would-be novelist of the clan", "line": "An eyepatch, and a chapter for every occasion.", "g": "crimson", "voice": "Don't stop. You were just about to be tragic.", "look": [["Face", "Thoughtful, pen against the lip."], ["Eyes", "One crimson, one under a patch, for literature."], ["Hair", "Black, long, straight, in a loose tail."], ["Build", "tall, unhurried, a classmate of Megumin's."], ["Clothes", "dark robe, inky cuffs, a notebook."], ["Voice", "Low and even; narrates herself in the third person."]], "from_": 5, "pic": "arue", "clear": 1}, "Funifura": {"role": "wizard of the Crimson clan", "line": "From Megumin's class. A brother she'd do anything for.", "g": "crimson", "voice": "Oh, him? He was my lover in a past existence. Keep the change.", "look": [["Face", "Vain, lively, pretty and knows a mirror when she sees one."], ["Eyes", "Crimson."], ["Hair", "Black, in two high tails."], ["Build", "average, light."], ["Clothes", "the clan's robe, shortened, with a badge."], ["Voice", "Shrill and confiding."]], "from_": 5, "pic": "funifura", "clear": 0}, "Dodonko": {"role": "wizard of the Crimson clan", "line": "From Megumin's class, and usually where Funifura is.", "g": "crimson", "voice": "Three? You said two yesterday.", "look": [["Face", "Lazy lids, a grin."], ["Eyes", "Crimson."], ["Hair", "Black-brown, one long side tail."], ["Build", "average, slouches."], ["Clothes", "as Funifura, a week later."], ["Voice", "Drawled; agrees with everything first."]], "from_": 5, "pic": "dodonko", "clear": 0}, "Bukkororii": {"role": "cobbler's son, red-eyed ranger", "line": "Guards the village when somebody's watching.", "g": "crimson", "voice": "We were never here.", "look": [["Face", "Unshaven, mild, unmarried."], ["Eyes", "Crimson, going to one particular window."], ["Hair", "Black, uncombed."], ["Build", "178 cm, thin, a shoemaker's son who doesn't make shoes."], ["Clothes", "a very dramatic cloak over pyjamas."], ["Voice", "Heroic outdoors, a mumble at home."]], "from_": 5, "pic": "bukkororii", "clear": 1}, "Soketto": {"role": "fortune-teller of the clan", "line": "The best-looking and the most sensible person in the village; both keep her busy.", "g": "crimson", "voice": "I see ... a broom in your future. There's the broom.", "look": [["Face", "Clear, composed, the prettiest in the village by general vote."], ["Eyes", "Crimson, cool, looking a second ahead."], ["Hair", "Black, very long, straight."], ["Build", "165 cm (5'5\"), slim, straight, a dancer's calm."], ["Clothes", "a dark robe with a slit for kicking, a crystal in a bag, a wooden training sword."], ["Voice", "Even and amused, like someone who's read the last page."]], "from_": 5, "pic": "soketto", "clear": 1}, "Zesta": {"role": "highest priest of the Axis Church", "line": "A saint in his own opinion.", "g": "axis", "voice": "You look troubled. That's the tax on not being a member.", "look": [["Face", "Benevolent, silver-bearded, twinkling; a bishop off a biscuit tin. Then he says something."], ["Eyes", "Grey-blue, moist, delighted."], ["Build", "176 cm, sixty and in alarming health."], ["Clothes", "blue and white archbishop's vestments, very clean, slippers."], ["Voice", "A pulpit's. It's just as warm for scripture and for things one shouldn't say to policemen."]], "from_": 4, "pic": "zesta", "clear": 0}, "Cecily": {"role": "priest of the Axis Church", "line": "Sweet, tireless, with an application form up each sleeve.", "g": "axis", "voice": "Big Sister Cecily's here! Sign first, cry afterwards.", "look": [["Face", "Really lovely as long as it's still: wide brow, dimples, a saint's smile. Then the eyes find somebody without a religion and it comes undone."], ["Eyes", "Blue-green, wide, with a gleam."], ["Hair", "Blonde, long, a wave in it, half out of the veil."], ["Build", "164 cm (5'5\"), comfortably rounded, a large bust, soft arms that hug before one's agreed to it. Runs astonishingly fast from the police."], ["Clothes", "the Axis Church's blue and white nun's habit, sleeves full of forms, a bottle."], ["Voice", "Honey, then a shriek, then honey. Sings well."]], "from_": 4, "pic": "cecily", "clear": 1}, "Beldia": {"role": "general of the Demon King, a Dullahan", "line": "A knight of the old school who carries his head under his arm and has a word to say about noise.", "g": "demon", "voice": "Who is it?! Who keeps firing explosions at my HOUSE? Every day!", "look": [["Face", "Under his arm. A strong, tired officer's face with a short beard in a black helmet, and red points for eyes; it looks up at people from below, for reasons."], ["Build", "200 cm (6'7\") without the head, which he counts. Black plate from neck to heel, the edges worn bright, a torn violet cape."], ["Voice", "Booms from hip height, and gets shrill about his castle's west wing."]], "from_": 1, "pic": "beldia", "clear": 1}, "Hans": {"role": "general of the Demon King", "line": "A guest at the springs of Arcanletia who doesn't like soap.", "g": "demon", "voice": "No. I don't want a pamphlet. I didn't want one yesterday.", "look": [["Face", "As somebody else's: a well-fed man of fifty with a moustache and good teeth. When he loses his temper it forgets to be one."], ["Build", "178 cm, heavy, soft; in earnest, eight metres of violet slime with whatever he's eaten turning slowly inside it."], ["Clothes", "A tourist's good coat."], ["Voice", "Jovial, a bit wet at the consonants."]], "from_": 4, "pic": "hans", "clear": 0}, "Sylvia": {"role": "general of the Demon King", "line": "A chimera with style and an army.", "g": "demon", "voice": "That was brave. Hold still, and it'll be quick.", "look": [["Face", "Striking, long, painted: a dark lip, arched brows, one mole."], ["Eyes", "Golden, slit when she's looking at a weapon."], ["Hair", "Deep red to the hips, one side over a shoulder. An ear that's pointed, with a ring; the other belongs to something else."], ["Build", "185 cm (6'1\"), imposing, wide shoulders, long legs, a very large bust in a deep neckline, and she'll tell you which parts were born and which were chosen: she's a chimera, a man and a woman and nine other things, and is proud of the seams. From the waist down, one evening, a snake forty metres long."], ["Clothes", "a red evening gown with a slit, claws."], ["Voice", "A dark contralto, amused; when she's angry there are two of them."]], "from_": 5, "pic": "sylvia", "clear": 1}, "Wolbach": {"role": "general of the Demon King", "line": "A red-haired traveller who likes hot springs and black cats.", "g": "demon", "voice": "You again. Mind if I come in? It's hot.", "look": [["Face", "Calm, grown-up, a fine straight nose, a mouth that's been polite for a very long time."], ["Eyes", "Yellow, cat's pupils. She keeps them lowered with strangers."], ["Hair", "Short, red, sticking out a little at the sides like ears."], ["Build", "168 cm (5'6\"), womanly and strong, broad hips, a very large bust, all of it under a black robe that shows nothing until the hot spring, where she covers herself with a towel and good manners."], ["Skin and marks", "Warm brown. Moves without noise. Two horns, small, under the hood."], ["Voice", "Low, slow, a purr at the bottom of it. Laughs without opening her mouth."]], "from_": 9, "pic": "wolbach", "clear": 0}, "Maxwell": {"role": "duke of hell", "line": "A thing in a cellar that can turn the truth round.", "g": "demon", "voice": "Hyuu ... hyuu ... Alderp. Alderp, are you unhappy yet?", "look": [["Face", "Beautiful, a boy's, and the back of the head's missing."], ["Eyes", "Empty, wide."], ["Hair", "Fair."], ["Build", "slender, moves as if hung up."], ["Clothes", "a page's tailcoat."], ["Voice", "\"Hyuu, hyuu.\" A breath through a keyhole, and sometimes, politely, a word."]], "from_": 7, "pic": "maxwell", "clear": 0}, "Levy": {"role": "prince of Elroad", "line": "Heir to a country of gamblers. He's small and he's got a big mouth.", "g": "court", "voice": "Heads, you stay for dinner. Tails, so do I, elsewhere.", "look": [["Face", "Fine, spoilt, clever, dark rings that are powdered over."], ["Eyes", "Violet, quick at figures."], ["Hair", "Dark, curled for court."], ["Build", "slight, not very tall, a boy who grew up beside a treasury."], ["Clothes", "a prince's green silk, loud."], ["Voice", "Arrogant on the surface, and it hurries when he's honest."]], "from_": 10, "pic": "levy", "clear": 0}, "Lugkraft": {"role": "chancellor of Elroad", "line": "Runs a kingdom from behind a smile.", "g": "court", "voice": "Alas, the budget, Your Highness.", "look": [["Face", "Distinguished, smooth, a grey goatee, no age. When the light's wrong the skin fits a little loosely."], ["Eyes", "Yellowish, courteous."], ["Hair", "Grey, slicked back."], ["Build", "183 cm, thin; his shadow's rather larger."], ["Clothes", "a minister's black with a chain."], ["Voice", "Velvet over gravel."]], "from_": 10, "pic": "lugkraft", "clear": 0}, "Duke": {"role": "a gentleman of hell", "line": "Handsome, wealthy, in love. That's what he says.", "g": "demon", "voice": "I can think only of her. I must have her alone, by night, in the cemetery.", "look": [["Face", "Noble, long, scarred at the brow, a warrior's; one goes on looking for the smile."], ["Eyes", "Gold."], ["Hair", "White, long, tied."], ["Build", "195 cm (6'5\"), broad, a fallen angel's shoulders; there are wings, folded away, that he doesn't talk about."], ["Clothes", "a white coat with silver fastenings, a staff."], ["Voice", "Deep, formal, slightly out of date."]], "from_": 13, "pic": "duke", "clear": 0}, "Serena": {"role": "dark priest", "line": "Gentle voice, clean hands, and favours that add up.", "g": "demon", "voice": "Did it hurt? It doesn't now.", "look": [["Face", "Pale, delicate, kind; the kindness has been put on with great care. Beneath it's boredom, and beneath that something very old and hungry."], ["Eyes", "Dark, wet, attentive. They don't blink when she's healing."], ["Hair", "Black, straight, long, under a dark veil."], ["Build", "163 cm (5'4\"), slim, small-boned, a soft medium bust; holds one hand with the other as if to keep it there."], ["Clothes", "a high-necked black habit, no emblem; a black pearl on a cord."], ["Voice", "A nurse's at three in the morning. When it drops there's no pity in it at all."]], "from_": 15, "pic": "serena", "clear": 0}, "Count Zeeleschilt": {"role": "count, and a large penguin", "line": "A nobleman of hell who lives for tax day and is popular with children.", "g": "demon", "voice": "I say! One doesn't simply cut off another fellow's fingernail!", "look": [["Face", "A penguin's. It's a costume. Under it, by night: aristocratic, pale, extremely tired."], ["Build", "round as a barrel by day; tall and thin without."], ["Clothes", "the costume, a cape."], ["Voice", "High and official; low when somebody says \"sweat\"."]], "from_": 12, "pic": "count-zeeleschilt", "clear": 0}, "Sylphina": {"role": "Darkness's young cousin", "line": "Frail, brave, and calls somebody Mama by mistake.", "g": "court", "voice": "All right, Mama, I will!", "look": [["Face", "Small, earnest, Darkness's eyes."], ["Eyes", "Blue."], ["Hair", "Golden, in two soft tails with bows."], ["Build", "a child's, delicate, eleven or so."], ["Clothes", "a frock, a shawl she's been told to keep on."], ["Voice", "Careful; \"Mama\" is said with great pride."]], "from_": 12, "pic": "sylphina", "clear": 0}, "Aigis": {"role": "sacred armour that talks", "line": "The strongest armour in the world, with an opinion about who may wear it.", "g": "heaven", "voice": "No men! No axes! And nobody over ... all right, let's hear their voice first.", "look": [["Face", "A visor that's got more expression than it should have."], ["Build", "178 cm of white and gold plate, hollow, waxed. Marks: a dent it's sulking about. Walks like a dandy, sits like a visitor."], ["Voice", "A young man's, tinny, forward, straight into one's head; hums while it's being polished."]], "from_": 8, "pic": "aigis", "clear": 0}, "Kyoichi Yasaka": {"role": "a boy from Japan", "line": "An old story with a dark coat. Ask when you get to it.", "g": "demon", "voice": "So you're the hero? You? ... Well, take a seat. I've been sitting here for centuries; it's not comfortable.", "from_": 17, "pic": "kyoichi-yasaka", "clear": 0}, "Eris": {"role": "goddess of fortune", "line": "Receives the dead in a white room, very kindly. The coins of the kingdom are named after her.", "g": "heaven", "from_": 1, "pic": "eris", "clear": 1}, "Yumiko Satou": {"role": "Kazuma's mother", "line": "Forty-nine, she/her. Small, quick, brown hair in a clip, reading glasses pushed up and lost there. Part-time at a dry cleaner's; knows half the town by its collars.", "g": "japan", "voice": "It's nikujaga. I'm not saying anything. I'm just saying it's nikujaga.", "look": [["Face", "Friendly, round, tired in a tidy way; Kazuma's eyebrows."], ["Eyes", "Brown."], ["Hair", "Black, permed, a grip."], ["Build", "small and quick."], ["Clothes", "an apron with a duck on it."], ["Voice", "Light, busy; stops in the middle when a stair creaks."]], "from_": 0, "pic": "yumiko-satou", "clear": 0}, "Masato Satou": {"role": "Kazuma's father", "line": "Fifty-three, he/him. Broad, tired, a surveyor for the town with a tan that stops at the collar. One beer an evening, poured with ceremony.", "g": "japan", "voice": "Mm. ... There's an opening at the office. Just carrying poles. ... No? ... Mm.", "look": [["Face", "Long, mild, unshaven on Sundays; Kazuma's mouth."], ["Eyes", "Brown behind glasses."], ["Hair", "Greying."], ["Build", "170 cm, thin, stoops."], ["Clothes", "a cardigan, a tie till nine."], ["Voice", "Few words, half of them jokes that nobody notices."]], "from_": 0, "pic": "masato-satou", "clear": 0}, "Takuya Satou": {"role": "Kazuma's younger brother", "line": "Nineteen, he/him. Same face, better posture. Trains as a cook, up at five, burns on both wrists.", "g": "japan", "voice": "Second door. Don't bother knocking, he's got headphones. Tell him I need the bathroom at six. Tell him that he's an idiot.", "from_": 0, "pic": "takuya-satou", "clear": 0}, "Grandmother Satou": {"role": "his father's mother", "line": "Eighty-one, she/her. Tiny, deaf when it suits her, plays cards for coins and cheats.", "g": "japan", "voice": "Eh? Speak up. ... I heard you the first time, I wanted to see if you'd say it again.", "from_": 0, "pic": "grandmother-satou", "clear": 0}, "Saki Minase": {"role": "the girl who was going to marry him when they were seven", "line": "Twenty-two, she/her. Short hair, a florist's apron, green thumbs in the literal sense. Two streets away.", "g": "japan", "voice": "Kazu? He's ... is he all right? He stopped saying hello in ninth grade. I thought I'd done something.", "from_": 0, "pic": "saki-minase", "clear": 0}, "Ryouji Kurokawa": {"role": "the upperclassman on the motorbike", "line": "Twenty-four, he/him. Bleached hair growing out, a garage of his own with one lift. Looks like trouble; does the old people's bicycles for nothing.", "g": "japan", "voice": "Satou? The kid who glares? ... Did I run over his cat or something?", "from_": 0, "pic": "ryouji-kurokawa", "clear": 0}, "Nao Fujimori": {"role": "the one he pushed", "line": "Twenty-two, she/her, at the same university as Kazuma, where he's enrolled and hasn't been seen. A long scarf, a phone with a cracked corner, always in the middle of a message.", "g": "japan", "from_": 0, "pic": "nao-fujimori", "clear": 0}, "Mr Oosawa": {"role": "seventy, drives the tractor", "line": "He/him. Cabbages on the trailer, a straw hat, brakes that he's proud of. He'd stopped a good metre before them.", "g": "japan", "voice": "I'd stopped. I'd STOPPED. I was saying good morning.", "from_": 0, "pic": "mr-oosawa", "clear": 0}, "Tofu Knight": {"role": "leads Kazuma's guild in the old online game", "line": "Thirty-six, he/him, a tax adviser called Shimizu; nobody knows. Online: a wall in pink armour.", "g": "japan", "from_": 0, "pic": "tofu-knight", "clear": 0}, "Nurse Kanda": {"role": "at the town hospital", "line": "Thirty-four, she/her. Flat shoes, a voice for four in the morning.", "g": "japan", "from_": 0, "pic": "nurse-kanda", "clear": 0}, "The shop owner, Mr Hino": {"role": "keeps the game shop at the station", "line": "Fifty-eight, he/him. Cardigan, a cat on the till, first editions under glass.", "g": "japan", "ours": 1, "voice": "Limit's one per customer. I don't make the rules. I do, actually.", "from_": 0, "pic": "the-shop-owner-mr-hino", "clear": 0}, "Mrs Mitsurugi": {"role": "Kyouya's mother", "line": "Fifty, she/her. A big house in the next town, a piano with the lid closed.", "g": "japan", "ours": 1, "from_": 0, "pic": "mrs-mitsurugi", "clear": 0}, "The Angel at the Desk": {"role": "took over Aqua's chair", "line": "Looks thirty, she/her. White wings folded like an umbrella, a pencil behind each ear.", "g": "heaven", "voice": "Next, please. I'm sorry for your loss, which is you. Tick here.", "from_": 1, "pic": "the-angel-at-the-desk", "clear": 0}, "Augusta Dustiness": {"role": "Darkness's mother", "line": "Dead these nineteen years. A portrait on the first landing: tall, fair, laughing at whoever painted it, a scar across the knuckles.", "g": "court", "from_": 1, "pic": "augusta-dustiness", "clear": 0}, "The King of Belzerg": {"role": "father of Jatice and Iris", "line": "Fifty-four, he/him. A bear in a dented breastplate, a crown he keeps in his saddlebag. Hasn't slept in a bed since spring.", "g": "court", "voice": "Up, up, no kneeling, it's wet. Which one are you? The one who LOST at cards to my daughter, or the one who didn't?", "from_": 1, "pic": "the-king-of-belzerg", "clear": 0}, "The Queen Mother Elfriede": {"role": "his mother, in the capital", "line": "Seventy-eight, she/her. Runs the kingdom's kitchen, and therefore the kingdom. A stick with a sword in it.", "g": "court", "ours": 1, "voice": "Sit up. You're not a sack. Who's your grandmother?", "from_": 1, "pic": "the-queen-mother-elfriede", "clear": 0}, "Prince Jatice": {"role": "Iris's elder brother", "line": "Twenty-eight or so, he/him. Fair, thin from the field, a voice gone from shouting orders. Takes his gloves off to shake hands.", "g": "court", "from_": 1, "pic": "prince-jatice", "clear": 0}, "The Demon King's Daughter": {"role": "commands at the front; the last of the eight", "line": "Looks about thirty, she/her. Horns, a field coat, a map case, a charm at the wrist that matches her father's.", "g": "court", "voice": "You're either very lost or very stupid. ... Lost. Good. Sit. It's soup.", "look": [["Face", "Fine-boned, tired, soldierly; lets nobody see her surprised twice."], ["Eyes", "Red-violet, level."], ["Hair", "Black, braided for field use. Horns, two, short, curved back; one's chipped."], ["Build", "171 cm (5'7\"), lean, hard, about thirty, an officer's stance; a medium bust strapped flat under a coat for riding. Marks: sword scars on both forearms."], ["Clothes", "a grey hooded travelling coat, good boots, a charm on a cord missing from her neck."], ["Voice", "Low, old-fashioned, courteous; commands without raising it."]], "from_": 19, "pic": "the-demon-king-s-daughter", "clear": 0}, "The chief of the Crimson clan": {"role": "Yunyun's father", "line": "Forty-nine, he/him. Black cloak, beard, a pause before every sentence for the lightning.", "g": "crimson", "voice": "By the time you read this ... I shall have had lunch.", "from_": 1, "pic": "the-chief-of-the-crimson-clan", "clear": 1}, "Yunyun's mother": {"role": "the only quiet person in the village", "line": "Forty-six, she/her. Came from outside, married in; keeps a garden and a straight face.", "g": "crimson", "ours": 1, "from_": 1, "pic": "yunyun-s-mother", "clear": 0}, "Funifura's little brother": {"role": "sickly, about thirteen", "line": "A CHILD: play him as one. Pale, polite, builds models of monsters from splints; knows that his sister exaggerates her lovers and corrects her spelling in the letters.", "g": "crimson", "from_": 1, "pic": "funifura-s-little-brother", "clear": 0}, "Rosalind Alexei": {"role": "the lord's dead wife", "line": "Dead eleven years. Small portrait, turned to the wall in his study; Balter has the only other one, in a watch.", "g": "court", "from_": 1, "pic": "rosalind-alexei", "clear": 0}, "Wiz's old party": {"role": "four adventurers, twenty-odd years ago", "line": "Brandt, swordsman, now sixty, breeds sheep. Marisol, priest, now fifty-five, a bishop who writes twice a year and never asks the question. Tobi, thief, dead of old wine, happily.", "g": "axel", "from_": 1, "pic": "wiz-s-old-party", "clear": 0}, "Elena, Khiel's lady": {"role": "dead for centuries", "line": "Bones in a bed with a clean blanket, until Day 67. In stories: laughing, in somebody else's cloak, on a very frightened horse.", "g": "heaven", "from_": 1, "pic": "elena-khiel-s-lady", "clear": 0}, "Aigis's last master": {"role": "dead", "line": "Came from Japan, was seventeen when he came and sixty-one when he died, in bed, of a cold, forty years a hero. He never took the helmet off in rooms because Aigis was talking.", "g": "axel", "from_": 1, "pic": "aigis-s-last-master", "clear": 0}, "The branch master": {"role": "head of the Axel Guild; always \"just out\"", "line": "Sixty, she/her, Dorothea. Small, one eye, a cardigan over a mail shirt. She isn't out.", "g": "axel", "from_": 1, "pic": "the-branch-master", "clear": 0}, "Luna's mother": {"role": "writes every Friday", "line": "Fifty-four, she/her, in a village three days east. Four married daughters and one receptionist.", "g": "axel", "ours": 1, "from_": 1, "pic": "luna-s-mother", "clear": 0}, "Rin's father": {"role": "ferryman", "line": "Fifty-one, he/him. Brown-red beard, arms like ropes. Knows exactly one thing about Dust, and it's that his daughter doesn't talk about him in every letter.", "g": "axel", "ours": 1, "from_": 1, "pic": "rin-s-father", "clear": 0}, "The lady with the white dragon": {"role": "somebody Dust doesn't name", "line": "Twenty-five, she/her. Another country, a balcony, a habit of climbing down from it.", "g": "court", "from_": 1, "pic": "the-lady-with-the-white-dragon", "clear": 0}, "Baroness Sinfonia": {"role": "head of House Sinfonia", "line": "Fifty-two, she/her. White suit as well, better cut. Has a file on everybody who's ever dined with the princess; Kazuma Satou's is in two volumes.", "g": "court", "ours": 1, "from_": 1, "pic": "baroness-sinfonia", "clear": 0}, "Rain's family": {"role": "poor nobles with a leaking roof", "line": "Father, mother, five brothers, one good coat between them, which whoever has an appointment wears. They're very proud of her and think she's called \"Your Highness\" by mistake.", "g": "court", "ours": 1, "from_": 1, "pic": "rain-s-family", "clear": 0}, "Sena's superior": {"role": "in the capital", "line": "Sixty-three, he/him. Thin, exact, kept Alderp's file at the bottom of the drawer for ten years, because he couldn't remember why it was important.", "g": "court", "ours": 1, "from_": 1, "pic": "sena-s-superior", "clear": 0}, "The Destroyer's engineer": {"role": "the Doctor who built the Destroyer", "line": "A bored Japanese genius. The Destroyer, the Crimson clan and most other disasters are his.", "g": "demon", "look": [["Face", "unshaven, clever, rings under the eyes."], ["Eyes", "brown, bloodshot, amused."], ["Hair", "shaggy brown; in later years a high bald forehead and long grey at the back."], ["Build", "172 cm, stooped, noodles and no sun."], ["Clothes", "a lab coat with soup on it, sandals."], ["Voice", "a yawn with footnotes."]], "from_": 2, "pic": "the-destroyer-s-engineer", "clear": 0}, "Zesta's mother": {"role": "in Arcanletia, very old, an Eris believer", "line": "Ninety, she/her. Goes to the wrong church every Sunday on her son's arm, and he waits outside with a leaflet.", "g": "axis", "ours": 1, "voice": "He was such a quiet child.", "from_": 1, "pic": "zesta-s-mother", "clear": 0}, "Cecily's parents": {"role": "bakers", "line": "A respectable couple who tell people that their daughter's at sea. She sends them soap. They wash with it.", "g": "axis", "ours": 1, "from_": 1, "pic": "cecily-s-parents", "clear": 0}, "Old Benno": {"role": "keeper of the public baths", "line": "Sixty-six, he/him. Wet slippers, a slate, a memory for who had how much slime on them. Price list on the wall: adult 300, adult with frog 900.", "g": "axel", "ours": 1, "from_": 1, "pic": "old-benno", "clear": 0}, "Marthe Quill": {"role": "landlady of the Third Stair", "line": "Fifty-eight, she/her. Boarding house for adventurers; the third stair creaks and she hears it in her sleep. Rent on Mondays.", "g": "axel", "ours": 1, "voice": "You're late, you're bleeding and you haven't wiped your feet. In that order.", "from_": 1, "pic": "marthe-quill", "clear": 0}, "Pip Harrow": {"role": "prints the Axel Gazette", "line": "Twenty-nine, they/them. Ink to the elbows, a pencil in the hair, prints four pages twice a week and has been sued by a goddess.", "g": "axel", "ours": 1, "from_": 1, "pic": "pip-harrow", "clear": 0}, "Doctor Ambrose Vell": {"role": "the town's doctor", "line": "Forty-four, he/him. A doctor in a town with an Arch-priest: he has the hangovers, the teeth and the grief, which can't be blessed away. Bills nobody.", "g": "axel", "ours": 1, "from_": 1, "pic": "doctor-ambrose-vell", "clear": 0}, "Gerda Stonehand": {"role": "runs the training ground", "line": "Forty-seven, she/her, half dwarf, beardless, sick of the question. A Warrior of level 31 with one knee. Three lessons 5,000 eris; the first is falling down.", "g": "axel", "ours": 1, "voice": "Good. Now do it while somebody's shouting at you. HEY!", "look": [["Face", "Broad, pock-marked, a grin with a gold tooth."], ["Eyes", "Green."], ["Hair", "Red, cropped."], ["Build", "168 cm (5'6\"), stocky, powerful forearms, a heavy bust under a leather apron; fifty and could carry you."], ["Clothes", "training leathers, a missing finger."], ["Voice", "Gravel; praises by insulting less."]], "from_": 1, "pic": "gerda-stonehand", "clear": 0}, "Silas Crane": {"role": "pawnbroker in the Back Alley", "line": "Fifty, he/him. White gloves, a scale, a shelf labelled A: a feather shawl that comes in on Mondays and goes out on Fridays.", "g": "axel", "ours": 1, "from_": 1, "pic": "silas-crane", "clear": 0}, "Lieselotte": {"role": "manages a certain café", "line": "Looks thirty-five, older than the town, she/her, a demon. Black dress, reading glasses, order book. Adults only, by the door and by the form; she checks.", "g": "demon", "voice": "Name, address, hour. Please don't drink too much, sir, or you'll have paid for sleep.", "from_": 1, "pic": "lieselotte", "clear": 0}, "Oskar and Ingrid Fell": {"role": "parents of an adventurer who didn't come back", "line": "Baker and baker, sixty. Their Anton died at the gate on Day 42; if Aqua raised the dead he's their Anton with a scar, who can't bear bells. If she didn't, there's bread on a doorstep every forty-second day.", "g": "axel", "ours": 1, "from_": 1, "pic": "oskar-and-ingrid-fell", "clear": 0}, "Tamsin Reed": {"role": "adventurer, archer, level 9", "line": "Twenty-five, she/her. Three years in Axel; the same quest slip in her pocket since the first week. Good shot, bad nerves.", "g": "axel", "ours": 1, "from_": 1, "pic": "tamsin-reed", "clear": 0}, "Bram Oldcastle": {"role": "adventurer, Crusader, level 12", "line": "Thirty-one, he/him. Took up the shield because of Darkness; found out why she does it; kept the shield. Cooks for ten.", "g": "axel", "ours": 1, "voice": "I want it noted that I did not enjoy that.", "from_": 1, "pic": "bram-oldcastle", "clear": 0}, "Vesper": {"role": "adventurer, wizard, level 14", "line": "Twenty-seven, she/they. Expelled from an academy in the capital for asking why. Notes on everything, eyebrows drawn on since a day with Megumin.", "g": "axel", "ours": 1, "from_": 1, "pic": "vesper", "clear": 0}, "Corvin Ash": {"role": "from Japan; his cheat's a disappointment", "line": "Thirty, he/him; was called Asahi Karasu. Asked the goddess for \"infinite storage\" and got a cupboard. It's infinite.", "g": "axel", "ours": 1, "from_": 1, "pic": "corvin-ash", "clear": 0}, "Hildegard Prym": {"role": "inspector of the crown's savings office", "line": "Forty-one, she/her. Grey coat buttoned to the top, steel spectacles, a ledger under her arm that's outlived two coats. Eats alone, standing up.", "g": "axel", "ours": 1, "voice": "That isn't a reason. That's an anecdote. ... Go on, please.", "look": [["Face", "Spare, fifty, attentive; a line round the mouth from holding pins."], ["Eyes", "Grey over half-moon glasses."], ["Hair", "Iron grey, a bun with two pencils."], ["Build", "163 cm, thin, straight, sensible shoes."], ["Clothes", "grey wool, a clasped ledger."], ["Voice", "Dry, fair, never hurried. It wants to understand."]], "from_": 18, "pic": "hildegard-prym", "clear": 0}, "Cornelius Vatch": {"role": "owner of the Grand Parade of Terrors", "line": "Fifty or so, he/him. Top hat, waxed moustache, red coat with other people's medals on it. Beautiful hands; they shake before he goes on.", "g": "axel", "ours": 1, "voice": "Ladies, gentlemen, taxpayers! What would you give to sleep soundly? ... I've got a tariff.", "look": [["Face", "Jolly, red-cheeked, waxed moustache; the eyes don't take part."], ["Eyes", "Green."], ["Hair", "Black, dyed."], ["Build", "181 cm, a barrel on dancer's feet."], ["Clothes", "a top hat, checked waistcoat, a cane that's hollow."], ["Voice", "A showman's; when nobody pays, a creditor's."]], "from_": 18, "pic": "cornelius-vatch", "clear": 0}, "Old Gulp": {"role": "king toad, retired terror", "line": "Big as a cart; last year as a barn. Weeps easily. Once had a blue-haired priest in his mouth and has compared everything with that since.", "g": "demon", "ours": 1, "from_": 18, "pic": "old-gulp", "clear": 0}, "Marshal Osric Bellamont": {"role": "marshal of the northern front", "line": "Sixty-six, he/him. Straight as a post, white moustache, a uniform that's been brushed every day for forty years. Two medals in his pocket that he doesn't wear; they aren't his.", "g": "court", "ours": 1, "voice": "You weren't there, madam. I say that without reproach. It's a statement of position.", "look": [["Face", "Hewn, a white moustache, one eyebrow burnt away."], ["Eyes", "Iron blue."], ["Hair", "White, cropped."], ["Build", "186 cm, sixty-four, stiff in one knee."], ["Clothes", "a field uniform, medals in a drawer."], ["Voice", "Parade ground; hums when he builds."]], "from_": 19, "pic": "marshal-osric-bellamont", "clear": 0}, "Chancellor Toft": {"role": "keeper of the dead king's accounts", "line": "An imp, about four hundred, four feet tall with the hat. Ink on both ears, a folder bigger than he is.", "g": "demon", "ours": 1, "voice": "Here, here, and here. It's of no significance. It's only the kingdom.", "from_": 19, "pic": "chancellor-toft", "clear": 0}, "Perrier": {"role": "a demon who'd like to be king", "line": "Looks thirty, she/her. Red from her hair to her boots, armour with too many clasps. Laughs before the joke.", "g": "demon", "voice": "Kneel! ... You needn't all do it at once. ... One of you?", "from_": 19, "pic": "perrier", "clear": 0}, "Grumm": {"role": "army cook of the other side", "line": "An orc-sized quiet man with a rolling pin in his belt. Thirty years of soup for forty thousand.", "g": "axel", "ours": 1, "voice": "Salt?", "from_": 1, "pic": "grumm", "clear": 0}, "Tabulariel": {"role": "auditor, second class, from Heaven", "line": "Looks twenty-five, she/her. Grey wings, folded to regulation, a tape measure, white gloves, hair in a knot that doesn't move in the wind.", "g": "heaven", "ours": 1, "voice": "One sofa. Two metres ten. Emotional value: ... is there a unit for that?", "from_": 20, "pic": "tabulariel", "clear": 0}, "Regina": {"role": "goddess of puppets and revenge", "line": "Looks like somebody one's met. She/her. Grey dress, neat, threads round one finger.", "g": "heaven", "voice": "That was very wrong of him. Would you like it if he knew how that feels? ... No? You needn't say yes. I only heard you.", "look": [["Face", "Sharp, elegant, offended for four hundred years."], ["Eyes", "Violet."], ["Hair", "Black with one white strand, to the hip."], ["Build", "172 cm (5'8\"), slim, a medium bust, holds herself like a verdict. A forgotten goddess."], ["Clothes", "a faded violet robe, bare feet."], ["Voice", "Low and precise, with an echo where followers used to be."]], "from_": 20, "pic": "regina", "clear": 0}, "Princess Leonor": {"role": "princess of Brydle", "line": "Twenty-four or so, she/her. Pale gold hair, a straight back, very good at sitting still, and it costs her something.", "g": "court", "voice": "I was taught to say that I'm glad you came. I'm saying it now because it's true, and I do hope you hear the difference.", "look": [["Face", "Rin's, to the last freckle, if Rin had grown up with a tutor."], ["Eyes", "Brown, bright, bored by walls."], ["Hair", "Brown, long, dressed high, a pin that's come loose."], ["Build", "156 cm (5'1\"), small, straight, light on a saddle."], ["Clothes", "a travelling dress that cost a village, boots."], ["Voice", "Imperious, quick to laugh; says one particular name softly."]], "from_": 15, "pic": "princess-leonor", "clear": 0}, "Faitfore": {"role": "a white dragon", "line": "Big as a chapel, white, one horn chipped from play. Clever; understands everything; sulks like a cat.", "g": "axel", "look": [["Face", "A girl's in white with nothing behind her manners but hunger; in truth a dragon's, long, wise, pale yellow about the eyes."], ["Hair", "White to the hips."], ["Build", "slight as a girl; as a dragon eleven metres, white as frost, one wing-tip notched."], ["Clothes", "a white shift, no shoes."], ["Voice", "Hardly any words. All of them are about food, or Rein."]], "from_": 15, "pic": "faitfore", "clear": 0}, "Burton": {"role": "a biologist with footnotes", "line": "In his thirties, he/him. Glasses mended with wire, eleven pockets, no fear of animals and none of royalty.", "g": "axel", "voice": "Splendid! Don't move. It's only dangerous if one's edible. ... Are you?", "from_": 14, "pic": "burton", "clear": 0}, "Karen Donnelly": {"role": "a noblewoman with a stone", "line": "About twenty-five, she/her. Dresses too good for a wood, a smile that's been practised.", "g": "axel", "from_": 1, "pic": "karen-donnelly", "clear": 0}, "Lolierina": {"role": "deputy chief of police in Axel", "line": "She/her. Neat uniform, notebook, a list of good matches with half of the names crossed off; Kazuma's was on it for eleven minutes.", "g": "axel", "look": [["Face", "Round, severe on purpose."], ["Eyes", "Brown."], ["Hair", "Chestnut, plaited up under the cap."], ["Build", "156 cm (5'1\"), sturdy, a full bust that the uniform's third button is fighting; stands on tiptoe behind the desk. A grown woman with a warrant."], ["Clothes", "the deputy chief's blue coat, whistle."], ["Voice", "Shouts \"Halt!\" very well."]], "from_": 3, "pic": "lolierina", "clear": 0}, "Zatou Ozuma": {"role": "a hero with an unlucky name", "line": "Thirty, he/him. Scar, honest eyes, a sword that's seen something. Travels with Megumi the wizard, Acua the priest and Luckless the crusader, all three of them competent.", "g": "axel", "voice": "I'm not THAT one. ... No. With a Z.", "from_": 6, "pic": "zatou-ozuma", "clear": 1}, "Carmilla": {"role": "a vampire on the run", "line": "Looks twenty-six, she/her. Pale, polite, allergic to the menu. WANTS: a quiet evening.", "g": "demon", "look": [["Face", "Pale, elegant, a beauty from another century, somewhat hunted lately."], ["Eyes", "Dark red."], ["Hair", "Black, waved, to the waist."], ["Build", "169 cm (5'7\"), slender, long-necked, a medium bust in a high-collared gown."], ["Clothes", "black velvet, a parasol."], ["Voice", "Hushed, foreign, polite to garlic."]], "from_": 3, "pic": "carmilla", "clear": 0}, "Host": {"role": "high-ranking demon, servant of a Dark God", "line": "Big, horned, broad accent, he/him. Manners of a good farmhand. WANTS: his mistress back; she's asleep in a school bag and he's never been told.", "g": "demon", "voice": "Name's Host! High-level demon! ... Did I do that right, kid?", "from_": 1, "pic": "host", "clear": 0}, "Arnes": {"role": "a demon with bad luck", "line": "Looks thirty, she/her. A hood that keeps slipping, a bracelet that attracts exactly the wrong men. WANTS: the black kitten that's half a god.", "g": "demon", "from_": 1, "pic": "arnes", "clear": 0}, "Rex": {"role": "an adventurer with a big mouth", "line": "Late twenties, he/him, a scar on the nose since Host. With Sophie, spear, and Terry, axe. Called Megumin little, once.", "g": "axel", "from_": 1, "pic": "rex", "clear": 0}, "Clarice": {"role": "a beginner, level 2", "line": "Nineteen, she/her. Chain mail that's too big, an unshakeable good mood. WANTS: a fourth for the party.", "g": "axel", "from_": 1, "pic": "clarice", "clear": 0}, "Klein Gilbert": {"role": "painter from the capital", "line": "Art is Explosion. He'd like to see one closer.", "g": "axis", "voice": "Hold it. HOLD it. Now let it all go!", "look": [["Face", "gaunt, singed eyebrows, paint in a short beard."], ["Eyes", "grey, burning."], ["Hair", "ash brown, long, tied with a paint rag."], ["Build", "180 cm, thin."], ["Clothes", "a noble's coat used as an apron, a long scarf."], ["Voice", "hushed, then not. The books don't describe him; this is ours."]], "from_": 3, "pic": "klein-gilbert", "clear": 0}, "Pucchin": {"role": "teacher at the Crimson academy", "line": "Megumin's and Yunyun's form teacher. Marks for the pose first, for the magic second.", "g": "crimson", "voice": "Correct. And now say it so that I believe you.", "look": [["Face", "square, tired, unshaven by a day."], ["Eyes", "Crimson, narrowed as if at small print."], ["Hair", "black, combed with fingers."], ["Build", "176 cm, solid gone a little soft."], ["Clothes", "tunic, trousers, leather boots; on training days a cape and a rod."], ["Voice", "chalk and coffee."]], "from_": 5, "pic": "pucchin", "clear": 0}, "Agnes Weatherby": {"role": "keeps a boarding house in Axel", "line": "Sixty, she/her. Six rooms, five lodgers, one that's always kept free. WANTS: to know how the story ended that her husband told every evening; he died in the middle.", "g": "axel", "ours": 1, "voice": "He'd got as far as the bridge. There was somebody ON the bridge. And then he choked on a cherry stone, the stupid man.", "from_": 1, "pic": "agnes-weatherby", "clear": 0}, "Fitch": {"role": "messenger, nineteen, knows every door", "line": "He/him. All elbows, runs everywhere. WANTS: to be a hero; has written down what each one in Axel did wrong.", "g": "axel", "ours": 1, "from_": 1, "pic": "fitch", "clear": 0}, "Sister Perpetua": {"role": "nun of the Eris Church in Axel", "line": "Fifty, she/her. Forearms like a smith, dice in the prayer book. WANTS: a new roof for the orphans' room, and she prays to the goddess of luck in the most direct way there is.", "g": "axel", "ours": 1, "from_": 1, "pic": "sister-perpetua", "clear": 0}, "Hobb Tinderley": {"role": "lights Axel's lamps", "line": "Seventy, he/him, a ladder on his shoulder. Sees everybody who's awake at the wrong hour. WANTS: a successor.", "g": "axel", "ours": 1, "from_": 1, "pic": "hobb-tinderley", "clear": 0}, "Isolde Farrow": {"role": "baker, formerly level 41", "line": "Fifty-five, she/her. Flour to the elbows, a missing finger, never says which quest. WANTS: to be left alone with her bread till ten.", "g": "axel", "ours": 1, "voice": "Hero? It was four years. I've been a baker for twenty-two. Which would you put on the sign?", "from_": 1, "pic": "isolde-farrow", "clear": 0}, "Dunstan Vole": {"role": "assistant at the tax office", "line": "Thirty, he/him, a cold all the year round. WANTS: to be greeted. HABIT: knows what everybody earns, and tells nobody, and nobody thanks him for it.", "g": "axel", "ours": 1, "from_": 1, "pic": "dunstan-vole", "clear": 0}, "Nettle": {"role": "breeds slimes for laundries", "line": "Thirty-three, she/her. Rubber gloves, stained smile. WANTS: respect for slimes.", "g": "axel", "ours": 1, "from_": 1, "pic": "nettle", "clear": 0}, "Father Gladwin": {"role": "formerly of the Eris Church", "line": "Forty-eight, he/him. Digs graves at the cemetery now; says it's the same work, with less talk. WANTS: a sign, and he'd take it badly.", "g": "axel", "ours": 1, "from_": 1, "pic": "father-gladwin", "clear": 0}, "Captain Rook Marsden": {"role": "barge captain on the road to Arcanletia", "line": "Forty-four, she/her. Pipe, weather face, a barge called Second Wife. WANTS: to beat the coach, once.", "g": "axel", "ours": 1, "from_": 1, "pic": "captain-rook-marsden", "clear": 0}, "Sepp and Vroni": {"role": "two inns, one square, twenty years of war", "line": "Married once, to each other. He's got the view, she's got the cook. WANTS: neither'll say.", "g": "axel", "ours": 1, "from_": 1, "pic": "sepp-and-vroni", "clear": 0}, "Ulla of the Low Bell": {"role": "diver in Crabwater", "line": "Thirty-six, she/her. Holds her breath for six minutes and her tongue for years. WANTS: the bell of the drowned church.", "g": "axel", "ours": 1, "from_": 1, "pic": "ulla-of-the-low-bell", "clear": 0}, "Ser Tobias Lark": {"role": "wandering knight, by post", "line": "Twenty-eight, he/him. Armour from three grandfathers, and a horse that's cleverer. WANTS: a lady to serve; writes to Darkness and gets the answers from her father.", "g": "court", "ours": 1, "from_": 1, "pic": "ser-tobias-lark", "clear": 0}, "Madame Orsolya": {"role": "matchmaker and bookmaker", "line": "Sixty, she/her. Rings, a fan, a memory for faces. Arranges marriages and takes bets on how they'll go.", "g": "axel", "ours": 1, "from_": 1, "pic": "madame-orsolya", "clear": 0}, "Ishmael Dray": {"role": "smuggler between Elroad and Belzerg", "line": "Forty, he/him. Quiet, clean boots, three passports. WANTS: out.", "g": "axel", "ours": 1, "from_": 1, "pic": "ishmael-dray", "clear": 0}, "Wilhelmina Stock": {"role": "runs the canteen at the fortress", "line": "Fifty-two, she/her. A ladle like a mace. Feeds three hundred and knows who writes home.", "g": "axel", "ours": 1, "from_": 1, "pic": "wilhelmina-stock", "clear": 0}, "Corporal Ember": {"role": "a young demon who'd had enough", "line": "Looks twenty, he/him. Small horns under a knitted cap. WANTS: to open a tea room.", "g": "demon", "ours": 1, "from_": 1, "pic": "corporal-ember", "clear": 0}, "Miyo of the Long Road": {"role": "a hero who came sixty years ago", "line": "Seventy-nine, she/her. From Osaka, with a gift she's never told anyone about: she always knows the way home, and hers is shut. WANTS: to hear somebody speak like at home, one more time.", "g": "axel", "ours": 1, "from_": 1, "pic": "miyo-of-the-long-road", "clear": 0}, "Quillon Ferreday": {"role": "map-maker in the capital", "line": "Thirty-five, he/him. Draws the best maps in the kingdom from other people's stories; gets dizzy at the city gate. WANTS: one place that he's seen himself.", "g": "axel", "ours": 1, "from_": 1, "pic": "quillon-ferreday", "clear": 0}, "Berengar and the Goat": {"role": "goatherd, and a goat that may be a god", "line": "Sixty-eight, he/him, deaf in one ear. The goat's called Chancellor and people bring it questions. WANTS: a goat that's just a goat.", "g": "axel", "ours": 1, "from_": 1, "pic": "berengar-and-the-goat", "clear": 0}, "Chomusuke": {"role": "Megumin's black cat", "line": "Small wings, a cross on the brow, and a purr in a register cats haven't got.", "g": "party", "from_": 1, "pic": "chomusuke", "clear": 1}, "Emperor Zel": {"role": "Aqua's chick", "line": "Bought as a dragon's egg. Yellow, round, and beasts step aside for him.", "g": "party", "from_": 7, "pic": "emperor-zel", "clear": 1}, "Khiel": {"role": "a lich, long ago the best wizard of his country", "line": "Stole a king's bride, or saved her; it depends whom one asks.", "g": "heaven", "from_": 2, "pic": "khiel", "clear": 0}, "Nerimaki": {"role": "wizard of the Crimson clan", "line": "From Megumin's class; the bar's daughter.", "g": "crimson", "from_": 5, "pic": "nerimaki", "clear": 0}, "Sophie": {"role": "spear fighter in Rex's party", "line": "From An Explosion on This Wonderful World.", "g": "axel", "from_": 1, "pic": "sophie", "clear": 0}, "Terry": {"role": "axe fighter in Rex's party", "line": "The one who thinks first.", "g": "axel", "from_": 1, "pic": "terry", "clear": 0}, "Cabbage Emperor": {"role": "head of the vegetable estate", "line": "He's as big as a house and wants to be recognised.", "g": "axel", "ours": 1, "from_": 18, "pic": "cabbage-emperor", "clear": 1}, "Headmaster": {"role": "principal of the Crimson academy", "line": "He opens every school year with a speech that nobody has heard the end of.", "g": "crimson", "voice": "And that, children, was only the prologue.", "look": [["Face", "long and creased, most of it behind a beard."], ["Eyes", "Crimson, turned amber by round tinted glasses."], ["Hair", "grey to the chest, with moustache and brows to match."], ["Build", "168 cm, lean, bent over his rod until somebody's watching."], ["Clothes", "a wizard's hat and robe cut in a way no tailor admits to."], ["Voice", "a cracked bell."]], "from_": 5, "pic": "headmaster", "clear": 0}, "Kaikai": {"role": "wizard of the Crimson clan", "line": "From Megumin's class. Sleeps with one eye open; the other's under her hair.", "g": "crimson", "voice": "Mm. It's behind you. ... No, the other behind.", "look": [["Face", "round, pale, drowsy."], ["Eyes", "Crimson, heavy-lidded, sleepy bags; one's usually hidden."], ["Hair", "brown, over the left eye, one lock upright."], ["Build", "157 cm, slight, always leaning on something."], ["Clothes", "a dark robe with a pillow's crease in it, the old school badge as a clasp."], ["Voice", "a yawn with grammar."]], "from_": 5, "pic": "kaikai", "clear": 0}, "Sakiberii": {"role": "wizard of the Crimson clan", "line": "From Megumin's class. Two purple-streaked tails and a price for everything.", "g": "crimson", "voice": "Forged in darkness! Well, dusk.", "look": [["Face", "pointed, lively, a dimple she uses."], ["Eyes", "Crimson, bright, counting."], ["Hair", "brown with purple locks, two high tails."], ["Build", "159 cm, quick, light on her feet."], ["Clothes", "a short black cape with too many pockets, striped stockings."], ["Voice", "a small bell with a tariff."]], "from_": 5, "pic": "sakiberii", "clear": 0}, "Sansara": {"role": "wizard of the Crimson clan", "line": "From Megumin's class. Wears animal ears and will explain them.", "g": "crimson", "voice": "The wind says you're hungry. The wind's never wrong.", "look": [["Face", "oval, calm, a scratch or two from her patients."], ["Eyes", "Crimson, wide, unblinking."], ["Hair", "brown, long, straight, under a headband with furred ears."], ["Build", "161 cm, slim, moves without noise."], ["Clothes", "a long robe with cat hair on it from four cats."], ["Voice", "low, as if something were asleep."]], "from_": 5, "pic": "sansara", "clear": 0}, "Poritan": {"role": "wizard of the Crimson clan", "line": "From Megumin's class. The village's shortest hair and shortest fuse.", "g": "crimson", "voice": "Done! What was it?", "look": [["Face", "freckled, open, wind-burnt."], ["Eyes", "Crimson, looking at the next corner."], ["Hair", "brown, short, combed flat once a day."], ["Build", "160 cm, wiry, long stride."], ["Clothes", "robe hitched up and pinned, good boots, bad socks."], ["Voice", "clear, ahead of itself."]], "from_": 5, "pic": "poritan", "clear": 0}, "Makaromi": {"role": "wizard of the Crimson clan", "line": "From Megumin's class. Keeps the minutes of a village that never sits still.", "g": "crimson", "voice": "For the record: was the dragon there, or was it a manner of speaking?", "look": [["Face", "narrow, serious, ink on the chin."], ["Eyes", "Crimson behind round glasses."], ["Hair", "dark, smooth, held by a blue-green headband."], ["Build", "158 cm, slight, straight-backed."], ["Clothes", "a buttoned black robe, sleeve guards."], ["Voice", "even, with commas."]], "from_": 5, "pic": "makaromi", "clear": 0}, "Chakamiya": {"role": "baker of the Crimson village", "line": "Calls himself Master of Yeast. The rolls bear him out.", "g": "crimson", "voice": "Behold! It has risen. As I foretold at five.", "look": [["Face", "broad, pink from the oven."], ["Eyes", "Crimson, merry."], ["Hair", "dark grey, thick; a big moustache with flour in it."], ["Build", "172 cm, plump, forearms like loaves."], ["Clothes", "baker's whites, tall cap, a black cape over them for deliveries."], ["Voice", "a warm oven door."]], "from_": 5, "pic": "chakamiya", "clear": 0}, "Shikobei": {"role": "fisherman of the Crimson village", "line": "One day he'll catch a Kraken. The village is a week from the sea.", "g": "crimson", "voice": "She's down there. She knows my name.", "look": [["Face", "sharp, sun-dark, salt lines without salt."], ["Eyes", "Crimson, screwed up at the water."], ["Hair", "black, cropped under a hood."], ["Build", "174 cm, lean and fit."], ["Clothes", "an old-fashioned Japanese fisherman's outfit, bare calves, fishing goggles."], ["Voice", "low, so as not to warn them."]], "from_": 5, "pic": "shikobei", "clear": 0}, "Torosuke": {"role": "keeper of the Deadly Poison Café", "line": "The best pancakes in the kingdom, under the worst name.", "g": "crimson", "voice": "Your last meal. With syrup?", "look": [["Face", "fine-boned, lined, moustache waxed."], ["Eyes", "Crimson, half closed."], ["Hair", "greying, combed back, one sprig of white at the forehead."], ["Build", "173 cm, slim, very upright."], ["Clothes", "black waistcoat, white shirt, long apron."], ["Voice", "velvet."]], "from_": 5, "pic": "torosuke", "clear": 0}, "Pekonyan": {"role": "ghost of an old Crimson wizard", "line": "He took home a cursed rock because it looked cool, and he's been sorry ever since.", "g": "crimson", "voice": "I am Pekonyan! Dead, but in STYLE!", "look": [["Face", "hollow, whiskered, see-through at the edges."], ["Eyes", "Crimson, the brightest thing about him."], ["Hair", "white wisps, moving in no wind."], ["Build", "165 cm and a hand's breadth of air under it."], ["Clothes", "the travelling robe he left in, still dusty."], ["Voice", "from the next room."]], "from_": 5, "pic": "pekonyan", "clear": 0}, "Hyanhyan": {"role": "noble lady and arch-wizard of Axel", "line": "A fan, red eyes, and a first name she'll do anything to keep you from hearing.", "g": "court", "voice": "How rustic. Do sit; the chair's used to worse.", "look": [["Face", "fine, cold, a small mark under the lip; the lower half behind a fan."], ["Eyes", "Crimson, long-lashed; she blames the candlelight."], ["Hair", "black, dressed high with gold pins."], ["Build", "170 cm in heels, a tall hourglass: full bust, narrow laced waist, broad hips under a train she steers like a ship."], ["Skin", "very pale."], ["Clothes", "dark silk to the floor, bare shoulders at a ball, long gloves."], ["Voice", "low, amused, never hurried."]], "from_": 9, "pic": "hyanhyan", "clear": 0}, "Ruffian": {"role": "the big man by the Guild's door", "line": "Mohawk, bare chest, spiked shoulders. Weaves the finest cloth in Axel.", "g": "axel", "voice": "Never seen you before. Looking to die young?", "look": [["Face", "rough-hewn, scar on the nose from a loom."], ["Eyes", "small, dark, kind."], ["Hair", "a tall mohawk, moustache, beard."], ["Build", "198 cm, chest like a barrel, big careful hands."], ["Clothes", "green trousers, rose braces, white bracers, plated shoulders and shoes, no shirt."], ["Voice", "a cart on cobbles."]], "from_": 1, "pic": "ruffian", "clear": 1}, "Galil": {"role": "adventurer with a warhammer", "line": "Shouted at Darkness for a whole day, died, and said sorry.", "g": "axel", "voice": "WHO charges into the MIDDLE?!", "look": [["Face", "heavy jaw under a dark half mask."], ["Eyes", "grey, worried."], ["Hair", "yellow, in all directions."], ["Build", "192 cm, hulking, a scar right across from Day 42."], ["Clothes", "shoulder armour, waistband, grey trousers, brown boots."], ["Voice", "a gate."]], "from_": 1, "pic": "galil", "clear": 0}, "Heinz": {"role": "adventurer with a katana", "line": "Asked a Crusader to fan him with her sword, since she couldn't hit him.", "g": "axel", "voice": "Easy, darling, you'll miss me anyway.", "look": [["Face", "square, smooth, a cocky chin."], ["Eyes", "green, half shut."], ["Hair", "yellow, a high quiff held by something flammable."], ["Build", "181 cm, lean."], ["Clothes", "a long black coat, cloth bands round his middle, blue trousers, dark boots."], ["Voice", "a drawl."]], "from_": 1, "pic": "heinz", "clear": 0}, "Sedol": {"role": "adventurer with a battle axe", "line": "Lost an arm-wrestling match and has been spreading rumours ever since.", "g": "axel", "voice": "Muscles like a stevedore, I'm told. Under all that plate.", "look": [["Face", "round, flushed, two small moustaches with a gap."], ["Eyes", "brown, darting."], ["Hair", "dark, stands straight up."], ["Build", "169 cm, plump, one forearm thicker than the other."], ["Clothes", "brown vest, grey trousers, grey boots."], ["Voice", "a stage whisper."]], "from_": 1, "pic": "sedol", "clear": 0}, "Morgan": {"role": "adventurer, cowboy hat", "line": "One half of Sakamaki and Morgan. Kicks off the football match at the wedding.", "g": "axel", "voice": "This here town's just about big enough.", "look": [["Face", "broad, weather-red."], ["Eyes", "hazel, squinting at an imagined sun."], ["Hair", "pale brown, a full moustache."], ["Build", "170 cm, stocky, bow-legged by choice."], ["Clothes", "hat, waistcoat, chaps, spurs that catch on things."], ["Voice", "a rusty hinge, in a good mood."]], "from_": 7, "pic": "morgan", "clear": 0}, "Sakamaki": {"role": "adventurer, poncho", "line": "The other half. Thin, purple moustache, says \"partner\" and means it.", "g": "axel", "voice": "Reckon it'll rain, partner.", "look": [["Face", "long, leathery, hollow-cheeked."], ["Eyes", "pale blue."], ["Hair", "mauve, thin; a horseshoe moustache."], ["Build", "183 cm, lean, leans."], ["Clothes", "poncho, red bandana, dusty boots."], ["Voice", "smoke and gravel."]], "from_": 7, "pic": "sakamaki", "clear": 0}, "Ran": {"role": "new adventurer, \"Kazuma's biggest fan\"", "line": "Paid by the Guild to admire him. She's asked for a rise.", "g": "axel", "voice": "No WAY! And then what did you do, Kazuma?", "look": [["Face", "heart-shaped, bright, a professional smile and a private one."], ["Eyes", "amber, quick."], ["Hair", "brown and cream and pink like a Neapolitan ice, a fringe and twin tails."], ["Build", "158 cm, sporty, always half turned to the door."], ["Clothes", "dark green undersuit, short overalls, scarf, shoulder guard, long gloves, high boots."], ["Voice", "two of them."]], "from_": 8, "pic": "ran", "clear": 1}, "Seris": {"role": "adventurer and follower of Eris", "line": "Light armour, a holy pendant and a very short way with jokes about her goddess.", "g": "axel", "voice": "Say it again. Slowly. I'd like Lalatina to hear it.", "look": [["Face", "frank, sun-browned, a jaw that sets."], ["Eyes", "blue-grey."], ["Hair", "fair, cut short under the helmet's edge."], ["Build", "167 cm, strong shoulders, balanced like a fencer."], ["Clothes", "light armour over a blue tunic, silver Eris charm."], ["Voice", "warm, then a drill square."]], "from_": 1, "pic": "seris", "clear": 0}, "Angie": {"role": "veteran from the front", "line": "Small, scarred and gruff, with a cigar that isn't lit.", "g": "axel", "voice": "Kid, I've seen things.", "look": [["Face", "small, snub-nosed, a scar through one brow, a scowl on loan."], ["Eyes", "brown, wide when she forgets."], ["Hair", "red, rough-cut, tied with bandage."], ["Build", "149 cm, compact, stands with her feet apart."], ["Skin", "nicks and burns on hands and arms."], ["Clothes", "light, much-mended armour, a coat a size too large."], ["Voice", "lowered on purpose; it slips."]], "from_": 12, "pic": "angie", "clear": 0}, "Darkstalker": {"role": "retired royal spy", "line": "Follows Kazuma's party from the shadows. She's a fan.", "g": "axel", "voice": "They shared an umbrella. I'm FINE.", "look": [["Face", "thin, pretty, usually masked to the eyes."], ["Eyes", "violet-grey, shadowed, shining when they hold hands."], ["Hair", "black, a long tail down the back of the hood."], ["Build", "168 cm, slender and hard-trained, long legs; a medium bust bound flat under the wrappings, so that people take her for a man."], ["Skin", "one arm paler and without a scar on it."], ["Clothes", "a ninja's black, soft shoes, too many knives."], ["Voice", "a whisper."]], "from_": 12, "pic": "darkstalker", "clear": 0}, "Assassin": {"role": "retired royal spy, cat-eared", "line": "Darkstalker's partner. Takes life easy; it used to be other people's.", "g": "axel", "voice": "Let 'em, dear. They'll sort it out.", "look": [["Face", "heart-shaped, sleepy, a small fang."], ["Eyes", "gold, slit in the light."], ["Hair", "sandy, shaggy, two large cat ears."], ["Build", "165 cm, lithe, strong thighs, narrow waist, a fairly full bust under a loosened wrap; a long restless tail."], ["Skin", "old scars across the ribs."], ["Clothes", "ninja black worn like a dressing gown."], ["Voice", "honey on gravel."]], "from_": 12, "pic": "assassin", "clear": 0}, "Ein": {"role": "party leader with an axe", "line": "Patient, decent, and the man who had to turn Megumin away.", "g": "axel", "voice": "No harm done. Is everybody all right? Then no harm done.", "look": [["Face", "broad, open, copper-brown."], ["Eyes", "dark, steady."], ["Hair", "dark red, spiky, tied behind his head."], ["Build", "188 cm, well built, a back people get carried on."], ["Clothes", "leather and mail, a sash his mother made."], ["Voice", "a big drum, played softly."]], "from_": 1, "pic": "ein", "clear": 0}, "Jack": {"role": "elf, archer", "line": "Says one word a day, and it's usually the right one.", "g": "axel", "voice": "Left.", "look": [["Face", "long, pale, still."], ["Eyes", "light green."], ["Hair", "pale blond, one tight braid; pointed ears."], ["Build", "179 cm, slender, long-armed."], ["Clothes", "moss-coloured cloak, bracer, soft boots."], ["Voice", "rare; pleasant."]], "from_": 1, "pic": "jack", "clear": 0}, "Lott": {"role": "spearman", "line": "If something annoys him you'll know, and so will the street.", "g": "axel", "voice": "Oh, wonderful. Slimes. Did anybody ASK me about slimes?", "look": [["Face", "long, sharp, eyebrows in permanent objection."], ["Eyes", "brown."], ["Hair", "chestnut red, upright."], ["Build", "186 cm, lanky, elbows."], ["Clothes", "padded jacket, one knee patched, a scarf he was given and hates and wears."], ["Voice", "a saw."]], "from_": 1, "pic": "lott", "clear": 0}, "Thomas": {"role": "priest of Eris", "line": "Heals well, breathes badly.", "g": "axel", "voice": "It's only a scratch! It's only a, oh dear, it's a large scratch.", "look": [["Face", "round, soft, always a little shiny."], ["Eyes", "hazel, anxious."], ["Hair", "fair, short, under a tall blue priest's cap."], ["Build", "171 cm, chubby."], ["Clothes", "robes of the Eris order, hem singed at one side since that evening."], ["Voice", "a kind kettle."]], "from_": 1, "pic": "thomas", "clear": 0}, "Megumi": {"role": "wizard in Ozuma's party", "line": "One letter short of trouble. Gets blamed for craters.", "g": "axel", "voice": "I have NEVER blown up an inn!", "look": [["Face", "oval, clever, flushed."], ["Eyes", "dark brown behind spectacles."], ["Hair", "black, straight, shoulder-length."], ["Build", "156 cm, slight, very upright."], ["Clothes", "a blue-black robe, pointed hat, everything ironed."], ["Voice", "clear, rising."]], "from_": 6, "pic": "megumi", "clear": 1}, "Acure": {"role": "priest in Ozuma's party", "line": "Says sorry for the weather. People ask her to do party tricks.", "g": "axel", "voice": "I'm so sorry, he didn't mean it. Did you, Ozuma?", "look": [["Face", "gentle, round-cheeked."], ["Eyes", "light brown, trusting."], ["Hair", "a pale green-gold with a breath of blue, long and straight."], ["Build", "160 cm, soft-shouldered, small steps."], ["Clothes", "a white and blue priest's robe and hood, a wooden charm."], ["Voice", "a lullaby at reading speed."]], "from_": 6, "pic": "acure", "clear": 1}, "Rakless": {"role": "crusader in Ozuma's party", "line": "Hits what she aims at. It startles people.", "g": "axel", "voice": "I'll take the front. You've four seconds.", "look": [["Face", "regular, grave, a thin scar at the hairline."], ["Eyes", "blue going to sea green."], ["Hair", "strawberry blonde, a high side tail."], ["Build", "170 cm, straight, strong, no wasted movement."], ["Clothes", "a red and gold Crusader's coat over plate, a crest filed off."], ["Voice", "cool water."]], "from_": 6, "pic": "rakless", "clear": 1}, "Brad": {"role": "sword master from Wiz's old party", "line": "Once one of the best parties in the world. Now he burns the porridge.", "g": "axel", "voice": "We think first. Then we hit it. Rosary, please. FIRST.", "look": [["Face", "strong, tired in a happy way."], ["Eyes", "dark blue."], ["Hair", "short, dark, grey at the sides."], ["Build", "184 cm, a swordsman's shoulders and the start of a belly."], ["Clothes", "a cook's apron; for bad days a black breastplate, light shoulder guards, a cape."], ["Voice", "a good captain's."]], "from_": 13, "pic": "brad", "clear": 0}, "Rosary": {"role": "arch-priest from Wiz's old party", "line": "Devout, quick-tempered, and the only one who ever nearly shut Vanir up.", "g": "axel", "voice": "In the name of Eris, SIT DOWN.", "look": [["Face", "pretty, lively, laughter lines and a frown line in competition."], ["Eyes", "warm brown."], ["Hair", "light brown, to the shoulders, held back with a headband."], ["Build", "163 cm, a trim, strong figure grown rounder since the child: medium bust, soft waist, good hips, quick feet."], ["Clothes", "a robe over a short dress, apron on top, Eris talisman."], ["Voice", "a church bell in a good mood."]], "from_": 13, "pic": "rosary", "clear": 0}, "Yukinori": {"role": "the late swordsman's friend from Wiz's old party", "line": "He and Karen held Beldia off for months. He isn't alive any more.", "g": "axel", "look": [["Face", "narrow, humorous, a broken nose."], ["Eyes", "dark brown."], ["Hair", "black, tied short."], ["Build", "175 cm, wiry."], ["Clothes", "travel-worn coat, a sword from the east."], ["Voice", "light and hoarse. The books don't describe him; this is ours."]], "from_": 13, "pic": "yukinori", "clear": 0}, "Karen of the old party": {"role": "fighter from Wiz's old party", "line": "The quiet strength of five friends. She isn't alive any more.", "g": "axel", "look": [["Face", "strong-boned, calm, a dimple on one side only."], ["Eyes", "slate grey."], ["Hair", "dark red, one thick plait."], ["Build", "176 cm, broad-shouldered, long-limbed, a full bust strapped down under mail, hips made for a sword belt."], ["Skin", "weathered, scarred knuckles."], ["Clothes", "mail, a green cloak."], ["Voice", "low. The books don't describe her; this is ours."]], "from_": 13, "pic": "karen-of-the-old-party", "clear": 0}, "Maris": {"role": "priest of Eris", "line": "Gentle with the poor, and once with Keith's nose, but not gently.", "g": "axel", "voice": "The soup's at noon, the sermon's at one, and the door's THERE, Mr Keith.", "look": [["Face", "small, neat, freckled."], ["Eyes", "soft brown."], ["Hair", "ash blonde under a veil."], ["Build", "159 cm, slim, surprisingly good stance."], ["Clothes", "robe of the Eris order, flour on one cuff, a graze on the right knuckles."], ["Voice", "soft, carries to the back pew."]], "from_": 1, "pic": "maris", "clear": 0}, "Michael": {"role": "wine merchant", "line": "Better than anything in the capital, says a goddess. She'd know.", "g": "axel", "voice": "Lady Aqua. No. Pay for the last one. ... A small one, then.", "look": [["Face", "broad, ruddy, clever."], ["Eyes", "grey-green."], ["Hair", "brown, receding; side whiskers."], ["Build", "174 cm, comfortable round the middle."], ["Clothes", "leather apron, sleeves tied, a tasting cup on a chain."], ["Voice", "a cork coming out."]], "from_": 6, "pic": "michael", "clear": 0}, "Joseph": {"role": "farmhand", "line": "Stood his ground against snails. The bamboo came from below.", "g": "axel", "voice": "She'll come up quiet this year. ... She won't, will she?", "look": [["Face", "square, sun-dark, good-natured."], ["Eyes", "brown, on the horizon."], ["Hair", "black, short."], ["Build", "185 cm, well built, a slight limp in bamboo weather."], ["Clothes", "straw hat, braces, a cushion."], ["Voice", "a slow cart."]], "from_": 6, "pic": "joseph", "clear": 0}, "Norris": {"role": "guard at Dustiness House", "line": "He's heard something. This time he's right.", "g": "court", "voice": "Did you hear that? ... I heard that.", "look": [["Face", "long, a great chin, a nose that gets there first, light wrinkles."], ["Eyes", "blue, alert."], ["Hair", "grey, under a round dark helmet with a red brow."], ["Build", "182 cm, stiff, creaks."], ["Clothes", "red parade coat, white belt, polished to the soles."], ["Voice", "a whisper on parade."]], "from_": 7, "pic": "norris", "clear": 0}, "Abram Tranzam": {"role": "nobleman of Axel", "line": "A friendly lord with a haunted house, and the haunting's his father.", "g": "court", "voice": "Please, no 'my lord', come in, mind the, oh, it's opened by itself again.", "look": [["Face", "round, open, ruddy."], ["Eyes", "brown, soon wet."], ["Hair", "chestnut, side parting."], ["Build", "177 cm, comfortable, light on his feet at a dance."], ["Clothes", "a plum-coloured coat, a mourning band he forgets to take off."], ["Voice", "warm and carrying. The books don't describe him; this is ours."]], "from_": 2, "pic": "abram-tranzam", "clear": 0}, "Pickles Tranzam": {"role": "a lord, deceased, in a toy bear", "line": "Died of a jelly, came back for a drink.", "g": "court", "voice": "I led a blameless life! It was EXHAUSTING.", "look": [["Face", "in the portrait long, noble, moustached; as a bear stitched, one button eye looser."], ["Eyes", "grey; or buttons."], ["Hair", "white; or plush."], ["Build", "tall and spare in life, 30 cm of toy now."], ["Clothes", "a painted sash; a real ribbon."], ["Voice", "old port and dust."]], "from_": 2, "pic": "pickles-tranzam", "clear": 0}, "Akudo": {"role": "nobleman who collects rare pets", "line": "Alive or stuffed, he isn't particular.", "g": "court", "voice": "Is it dead? I paid for live. ... Stuff it, then.", "look": [["Face", "puffy, powdered, a thin small moustache."], ["Eyes", "pale, wet, greedy."], ["Hair", "mid-length, rolled in curls that take two servants."], ["Build", "168 cm, very fat, small feet."], ["Clothes", "brocade, a collar that props his chins."], ["Voice", "through the nose."]], "from_": 4, "pic": "akudo", "clear": 0}, "Auleep": {"role": "baron, Alderp's accountant, wanted", "line": "The books balanced beautifully. They were a different town's.", "g": "court", "voice": "A misunderstanding. A rounding. I'm being ROUNDED.", "look": [["Face", "big, soft, damp; a blonde moustache."], ["Eyes", "small, adding up."], ["Hair", "fair, combed straight back."], ["Build", "183 cm, obese."], ["Clothes", "red and blue with gold stripes, white gloves."], ["Voice", "butter; then vinegar."]], "from_": 8, "pic": "auleep", "clear": 0}, "Potemkin": {"role": "nobleman of legend", "line": "Famine, civil war, corruption: he punched it.", "g": "court", "look": [["Face", "aged, noble, moustache like a bracket."], ["Eyes", "calm, in the one honest portrait."], ["Hair", "combed, silver."], ["Build", "190 cm, an old gentleman to the wrists and a blacksmith from there."], ["Clothes", "top hat, tailcoat, split seams at the shoulders."], ["Voice", "a drum with manners."]], "from_": 1, "pic": "potemkin", "clear": 0}, "Helmet Guy": {"role": "nobleman with a helmet and a secret love", "line": "He loves Dust. Dust would like it noted that he hasn't asked for this.", "g": "axis", "voice": "Was he here? Was he WELL?", "look": [["Face", "square, melancholy, a black horseshoe moustache."], ["Eyes", "round, dark."], ["Hair", "black, flattened."], ["Build", "178 cm, fit under the brocade."], ["Clothes", "a noble's coat, a knight's battered helmet, on some days the whole suit."], ["Voice", "an echo."]], "from_": 1, "pic": "helmet-guy", "clear": 0}, "White Robe": {"role": "gatekeeper of the Demon King's castle", "line": "The strongest wizard in the world. He'd prepared a speech.", "g": "demon", "voice": "Halt, mortals! Ere you tread upon ... I wasn't finished.", "look": [["Face", "behind a smooth white mask; under it fine, ageless, disappointed."], ["Eyes", "pale gold."], ["Hair", "white."], ["Build", "187 cm, slender, upright."], ["Clothes", "a white robe to the ground, a white staff, a pair of white wings one isn't meant to notice."], ["Voice", "a cathedral, reading aloud."]], "from_": 16, "pic": "white-robe", "clear": 0}, "Nos": {"role": "dark knight of the Demon King's guard", "line": "Upright, strong, and easily convinced.", "g": "demon", "voice": "Logia? Is that you? Say something only Logia would say. ... Good enough!", "look": [["Face", "strong, simple, a cleft chin."], ["Eyes", "red, frank."], ["Hair", "black, helmet-flat."], ["Build", "191 cm, powerful."], ["Clothes", "pitch-black plate and a longsword; without them a shirt and not much else."], ["Voice", "a parade ground with a heart."]], "from_": 16, "pic": "nos", "clear": 0}, "Shuten": {"role": "chief of an ogre tribe", "line": "Two metres tall, honourable, thirsty. Beating the weak bores her.", "g": "demon", "voice": "You're trembling. Sit. Drink. THEN tremble.", "look": [["Face", "broad, handsome, tusks filed blunt, a scar on the lip."], ["Eyes", "amber."], ["Hair", "black-red mane down to the belt; two horns."], ["Build", "215 cm, heavy muscle on a grand scale: very full bust, hard waist, hips like a ship's bow, arms that knock down Crusaders."], ["Skin", "reddish bronze."], ["Clothes", "tiger skin, chest wraps, a chief's rope of beads."], ["Voice", "thunder on holiday."]], "from_": 8, "pic": "shuten", "clear": 0}, "Swatinaze": {"role": "orc of the plain", "line": "The fastest runner on the plain. Kazuma knows.", "g": "demon", "voice": "Stop running, dear! It only makes you more impressive!", "look": [["Face", "snout, short tusks, yellow teeth, painted eyelids."], ["Eyes", "small, blue, hopeful."], ["Hair", "dirty blonde, one bow; pig's ears."], ["Build", "178 cm, big, heavy, fast; nobody expects fast."], ["Clothes", "a frilled festival dress with grass stains."], ["Voice", "a foghorn being charming."]], "from_": 5, "pic": "swatinaze", "clear": 0}, "Amaryllis": {"role": "demon on floor thirteen", "line": "A crying girl's face on a spider's body. It's a costume.", "g": "demon", "voice": "Please. A wizard did this to me. ... Closer. ... BOO.", "look": [["Face", "put on; a pale little girl's, too still."], ["Eyes", "large, wet, all of them."], ["Hair", "blonde curls."], ["Build", "a spider as big as a cart under a small head."], ["Clothes", "a hair ribbon."], ["Voice", "a music box; then a landlady."]], "from_": 16, "pic": "amaryllis", "clear": 0}, "Vampire Ancestor": {"role": "the first vampire, later a tomato farmer", "line": "Lord of the deepest dungeon. Puts the kettle on.", "g": "demon", "voice": "WELCOME TO YOUR GRAVE. Do you take milk?", "look": [["Face", "pale, grand, widow's peak, eyebrows for a balcony."], ["Eyes", "deep red, a little short-sighted."], ["Hair", "black, swept back."], ["Build", "194 cm, imposing; stoops when he thinks nobody's looking."], ["Clothes", "cape with a red lining; later gardening gloves and a hat as big as a table."], ["Voice", "an organ; a flute."]], "from_": 16, "pic": "vampire-ancestor", "clear": 0}, "Dungeon Master": {"role": "builder of the tower outside Axel", "line": "Snakes for hair, twenty floors, and a consultant called Kazuma.", "g": "demon", "voice": "Humans! Hmph. ... Wait, say that again, about the slippery stairs?", "look": [["Face", "sharp, elegant, a scholar's frown."], ["Eyes", "yellow-green, slit; behind smoked glasses out of politeness."], ["Hair", "snakes, eleven, each with its own mood."], ["Build", "172 cm, slim and long-waisted: a medium bust, narrow hips, a dancer's neck that has to carry eleven snakes."], ["Skin", "faint scales at throat and wrists."], ["Clothes", "a builder's apron over a high-collared dark dress."], ["Voice", "cool, hissing slightly at the edges."]], "from_": 11, "pic": "dungeon-master", "clear": 0}, "Wolfgang Crow": {"role": "vampire, new to it", "line": "King of the Undead for one afternoon, nearly.", "g": "demon", "voice": "You may kneel. You're allowed to be frightened.", "look": [["Face", "handsome, chalk-white, a sneer."], ["Eyes", "blood red."], ["Hair", "blonde, very short."], ["Build", "183 cm, slim, poses."], ["Clothes", "a noble's black evening dress, cave dust on the hem."], ["Voice", "velvet with a lisp when the fangs catch."]], "from_": 2, "pic": "wolfgang-crow", "clear": 0}, "Shack the Ripper": {"role": "swordsman of ill fame", "line": "A terror of the streets who only ever ruined people's clothes.", "g": "axel", "look": [["Face", "heavy, most of it beard."], ["Eyes", "grey, exact."], ["Hair", "dark, under a top hat."], ["Build", "190 cm, large, light-footed."], ["Clothes", "a suit, a long overcoat, a katana. His own were always in perfect order."], ["Voice", "a gentleman's."]], "from_": 2, "pic": "shack-the-ripper", "clear": 0}, "Succubus receptionist": {"role": "receptionist at the Café with No Sign", "line": "Calm, charming and in constant mortal danger. She serves the tea without a tremble.", "g": "axel", "voice": "First visit? Take your time, sir. Everybody's first pen runs dry.", "look": [["Face", "oval, composed, a beauty that doesn't hurry."], ["Eyes", "cyan."], ["Hair", "pink, long, smooth to the hip; pointed ears."], ["Build", "169 cm, slender, long legs, a slim waist with a noticeably full bust above it and a hostess's straight back; small wings and a tail, put away in daylight."], ["Clothes", "at work black silk and lace under an open jacket; by day a plain dress and a hat."], ["Voice", "warm milk, a drop of something in it."]], "from_": 2, "pic": "succubus-receptionist", "clear": 0}, "Jarippa": {"role": "baby red dragon", "line": "Paid for the seat. Kept it.", "g": "party", "look": [["Face", "blunt, wide-mouthed, two small horns coming."], ["Eyes", "gold."], ["Build", "60 cm, round-bellied, wings like folded gloves."], ["Skin", "red scales; white from the jaw down the throat."], ["Clothes", "a silk collar."], ["Voice", "a kettle's first note."]], "from_": 4, "pic": "jarippa", "clear": 0}, "Melvillei": {"role": "Aqua's leviathan", "line": "She said dragon, he said eel. She was right, for once.", "g": "party", "look": [["Face", "long, whiskered, mild."], ["Eyes", "deep blue."], ["Build", "from 40 cm to eleven metres in a season; a serpent, later with four paws."], ["Skin", "blue-green, slippery, a pale belly."], ["Clothes", "a bow, at first."], ["Voice", "a drain; a bell under water."]], "from_": 8, "pic": "melvillei", "clear": 0}, "Minomonzaburoo": {"role": "baby minotaur", "line": "Followed Megumin home. Belonged to somebody.", "g": "party", "voice": "Moo?", "look": [["Face", "a calf's, damp nose, a brass ring."], ["Eyes", "brown, enormous."], ["Build", "50 cm, sturdy, horns like thumbs."], ["Skin", "short brown fur."], ["Clothes", "a small loincloth and a collar with an address nobody had read."], ["Voice", "a very small horn."]], "from_": 6, "pic": "minomonzaburoo", "clear": 0}, "Wolfgang Siegwald": {"role": "white tiger cub", "line": "Aqua's full name for him is Wolfgang Siegwald. The others say Jake.", "g": "party", "look": [["Face", "broad, pink nose."], ["Eyes", "ice blue."], ["Build", "40 cm, all paws."], ["Skin", "white fur, grey stripes."], ["Clothes", "other people's."], ["Voice", "a hinge with ambitions."]], "from_": 3, "pic": "wolfgang-siegwald", "clear": 1}, "Deadscream Bloody Mary": {"role": "the plant behind the mansion", "line": "Looks like a baby with a leaf on top. She's heard everything you said.", "g": "party", "voice": "You can't prove it.", "look": [["Face", "a chubby infant's."], ["Eyes", "green, far too attentive."], ["Hair", "pale down, a sprout of leaves on the crown."], ["Build", "40 cm above ground; don't ask about below."], ["Clothes", "a flowerpot, some of the time."], ["Voice", "a gurgle; a chairwoman's."]], "from_": 13, "pic": "deadscream-bloody-mary", "clear": 0}};
const SPOTS = {"Adventurers Guild": {"map": "town", "x": 42.5, "y": 50.0, "z": 1, "img": "adventurers-guild", "path": "Belzerg → Axel → Adventurers Guild", "what": "the big hall that's tavern, office and living room for everybody in Axel who carries a sword. Doors open at six and don't quite close.", "there": "the counter with its windows, the quest board, forty tables, a kitchen that fries frog, a loudspeaker for bad news, a corner with a card reader that prints what one's worth.", "play": "everybody hears everything. Whoever's new is bought a drink; whoever's rich buys. Quests come off the board by hand and go to a clerk with a name on them.", "inside": [["The Counter", "Luna's window has the longest queue. Registration 1,000 eris, before you're anybody. Paid for beasts by the piece, out of the back door, weighed."], ["The Board", "green slips for walks with frogs, red ones for people with a will. The oldest slip hangs at the bottom and has gone yellow: nobody's ever read it aloud."], ["The Tables", "by the kitchen the loud ones, by the wall those who are planning. One table has a burn in the shape of a hat."], ["Upstairs", "two rooms, a records office, the branch master who's always \"just out\"."]]}, "Main Gate": {"map": "town", "x": 88.0, "y": 57.0, "z": 1, "img": "main-gate", "path": "Belzerg → Axel → Main Gate", "what": "the south gate in the ring wall, two leaves of oak, a gatehouse, two bored guards. Monsters are let see that there's a wall.", "there": "a winch, a bell, a bench, a wall that's been rebuilt so often that one can date it like a tree.", "play": "here the emergencies happen. On Day 34 and 42 a headless knight, on Day 82 a fortress on legs, in midwinter an army.", "inside": [["The Gatehouse", "a stove, dice, a logbook (\"four persons out, one carried in\")."], ["On The Wall", "you see the plains, the wood, the hill with the castle; on clear days, craters."], ["The New Stones", "lighter. Among them a hand's print, small, beautifully plastered, and a signature that says she's a goddess."]]}, "Main Square": {"map": "town", "x": 48.0, "y": 45.5, "z": 1, "img": "main-square", "path": "Belzerg → Axel → Main Square", "what": "cobbles, a fountain, stalls till five, and the shopping street that leads off it.", "there": "greengrocer with a cage for the lively vegetables; the smith; the second-hand armourer; crepes; a notice board of the merchants' association.", "play": "news is an hour younger here than in the Guild and twice as wrong. Vegetables try to leave.", "inside": [["The Smithy", "one wall's all bills to one Crusader."], ["The Fountain", "people throw coins with Eris's face on them. Once a blue-haired person was found in it, \"purifying\"."], ["By Night", "lamps, a cat, the baker."]]}, "Kazuma's Mansion": {"map": "town", "x": 28.0, "y": 54.0, "z": 1, "img": "kazuma-s-mansion", "path": "Belzerg → Axel → Kazuma's Mansion", "what": "a big old manor at the edge of town, once a noble's, once haunted; from Day 76 the home of four people who'd had a stable. Before that it's empty and one hears crying.", "there": "a hall with a fireplace and a sofa with an owner; kitchen; bathroom, one, with a rota; rooms upstairs; a garden with a small grave that's kept neat.", "play": "one knocks and is inside a quarrel. There's always enough food and never enough hot water.", "inside": [["The Hall", "sofa by the fire (Aqua's, by treaty). From arc 3 a low table with a quilt and heat under it: whoever sits down doesn't get up."], ["Upstairs", "a hat in one window, dumbbells behind one door that nobody mentions, a room with everything in it, and one with bolts."], ["The Garden", "the grave of Anna Filante Estroid. Somebody tells it stories. Later a row of vegetables that seems to be listening."], ["The Bath", "a sign, OCCUPIED, on both sides."]]}, "Wiz's Magical Item Shop": {"map": "town", "x": 37.0, "y": 66.0, "z": 1, "img": "wiz-s-magical-item-shop", "path": "Belzerg → Axel → Wiz's Magical Item Shop", "what": "a small, tidy, empty shop in a side street, full of excellent goods with one drawback each.", "there": "shelves of potions (most of them explode: when opened, shaken, warmed or doubted), a counter, one good chair, tea. From Day 107 a masked assistant and, for the first time, customers.", "play": "touch nothing. Ask what it does; then ask what else it does.", "inside": [["The Shelves", "a ring against curses which comes off only when you're cursed. A chest that keeps food fresh as long as nobody's hungry. Boxes marked RETURN in a firm hand."], ["The Back Room", "ledgers in two hands, one hopeful."], ["Upstairs", "one room, a painting of five people laughing. She's in it. She hasn't changed."]]}, "Eris Church": {"map": "town", "x": 54.0, "y": 35.0, "z": 1, "img": "eris-church", "path": "Belzerg → Axel → Eris Church", "what": "the state church's house in Axel: white, high, well swept.", "there": "a nave, a statue with a veil, a poor box that's empty in the morning and mysteriously full on other mornings; a hall for weddings.", "play": "quiet; free soup at noon. The wedding of Day 259 took place here and the carpet still shows it.", "inside": [["The Third Pew", "a noble girl prayed here daily for one friend. There's a mark where her hands were."], ["The Statue", "people say that it's a head taller than she is. Nobody says so inside, and nobody knows how they know."]]}, "Axis Branch Church": {"map": "town", "x": 33.0, "y": 42.0, "z": 1, "img": "axis-branch-church", "path": "Belzerg → Axel → Axis Branch Church", "what": "two rooms and a leaking roof with a very large sign.", "there": "a pulpit made of fruit crates, forms, a cupboard with jelly slime, a bed. From arc 8 on, Cecily.", "play": "whoever sits down has nearly joined. The creed says roughly: do what makes you happy today, and don't put up with demons.", "inside": [["The Cupboard", "donations in kind, all edible."], ["The Roof", "she's up there with a hammer and a hymn. In arc 16 somebody blue slept in the attic for a night."]]}, "Cemetery": {"map": "town", "x": 79.0, "y": 93.0, "z": 1, "img": "cemetery", "path": "Belzerg → Axel → Cemetery", "what": "the common graveyard on a rise outside the wall, for those who'd no money for a funeral.", "there": "crooked stones, one big tree, a hut. By night souls that haven't found the way, and somebody in a hood who shows it to them.", "play": "cold, not evil. Whoever comes with a spade is suspected; whoever comes with a lantern is probably Wiz.", "inside": [["The Tree", "where one waits. On Day 430 a grey stranger with flowers."], ["The Poor'S Corner", "no names, fresh candles."]]}, "Police Station": {"map": "town", "x": 52.0, "y": 60.0, "z": 1, "img": "police-station", "path": "Belzerg → Axel → Police Station", "what": "a yellow building with a bench outside for relatives.", "there": "a desk, a bell that hears lies, four cells, a jailer who plays cards.", "play": "the bell only rings for what you believe to be false; careful answers are an art here. A night costs a fine or somebody who comes for you.", "inside": [["Cell Three", "a cushion, tally marks in Dust's hand, a game board scratched into the floor."], ["The Interview Room", "table, bell, and Sena's pencil, sharpened at both ends."]]}, "Dustiness House": {"map": "town", "x": 47.0, "y": 21.0, "z": 1, "img": "dustiness-house", "path": "Belzerg → Axel → Dustiness House", "what": "an old noble house with more history than furniture. The family gives its money away and mends its curtains.", "there": "a hall with portraits, a study, a training yard, kitchens, a side gate that's been left unlocked by a butler with a limp.", "play": "voices go down by themselves. From arc 7 on Axel is governed from the dining table.", "inside": [["Second Floor", "her room. Dolls in a cupboard which she'll break your arm for mentioning."], ["The Study", "reports about four adventurers in a locked drawer, much read."], ["The Yard", "a post, hit on every side but the front."]]}, "Lord's Manor": {"map": "town", "x": 57.0, "y": 24.0, "z": 1, "img": "lord-s-manor", "path": "Belzerg → Axel → Lord's Manor", "what": "the seat of the lord of the region. Gold on everything that would hold still. On Day 82 something burning falls out of the sky on it; rebuilt by arc 7, bigger.", "there": "a reception room to wait in, a longer room to be made to wait in, guards, a cellar nobody's sent to twice.", "play": "the servants are kind and frightened. Something about the house makes one forget what one had meant to say.", "inside": [["The Cellar", "a door with no key-hole on this side. Someone's wheezing, rather happily. You'll come upstairs with a headache and think of the weather."], ["After Day 262", "seals on the doors, account books in heaps."]]}, "Orphanage": {"map": "town", "x": 66.0, "y": 66.0, "z": 1, "img": "orphanage", "path": "Belzerg → Axel → Orphanage", "what": "a long low house of the Eris Church with thirty children, from arc 12 a school as well.", "there": "a dormitory, a schoolroom that smells of ink, a yard with a slide somebody strong has built.", "play": "hands get held. Everything said here is repeated at supper.", "inside": [["The Schoolroom", "on Thursdays arithmetic with a masked gentleman (\"If a goddess owes you 300 eris, how often will she cry?\")."], ["The Sickroom", "four beds; ten, in the first week of November."]]}, "Stables": {"map": "town", "x": 82.0, "y": 63.0, "z": 1, "img": "stables", "path": "Belzerg → Axel → Stables", "what": "the cheapest bed in town: straw behind the inn, shared with horses who don't snore as much.", "there": "six stalls, a loft, a pump, a door that doesn't shut.", "play": "most careers in Axel begin here. In winter the eyelashes freeze.", "inside": [["The Two End Stalls", "his and hers. On a beam, cut with a short sword: a tally of nights, given up at sixty."]]}, "Back Alley": {"map": "town", "x": 33.0, "y": 62.0, "z": 2, "img": "back-alley", "path": "Belzerg → Axel → Back Alley", "what": "a narrow lane behind the main street with a door that grown men walk past slowly, three times. The Succubus Café.", "there": "an ordinary-looking eatery without a sign, staffed by succubi in human form — beautiful waitresses with something folded under their aprons. They sell pleasant dreams to male adventurers in exchange for a little vitality, harmlessly; the men fill in a form describing their ideal dream, go to bed early and sober, and a succubus visits them in the night. The town's worst-kept secret (K-42): every man in Axel knows, and every man would die before telling a woman. The succubi and the town look after each other; they harm nobody, they pay taxes, and the men's morale has never been higher.", "play": "comedy of male secrecy and female suspicion. Men staring at ceilings, forms filled in behind a hand, Kazuma trying to go to bed early and sober on the one night Darkness's family sends the best crab in the country. When a succubus is caught in Aqua's barrier, Kazuma puts himself between her and his party at the cost of his dignity — and keeps the secret. Adults only.", "inside": [["The Form", "name, address, preferred dream, \"will you have drunk alcohol tonight?\" Then the wind turns the page."]]}, "Coach Station": {"map": "town", "x": 80.0, "y": 52.0, "z": 1, "img": "coach-station", "path": "Belzerg → Axel → Coach Station", "what": "a yard with lizards and horses, timetables and people who've forgotten something.", "there": "coaches to Arcanletia (a day and a half) and the capital (longer; the rich go by Teleport), guards for hire, a kiosk with travel sickness drops.", "play": "adventurers ride cheap if they'll fight. Things find the coach. Aqua attracts half of them.", "inside": [["The Bench", "whoever's been left sits here. In midwinter a note was found on it, blue ink, \"I'm NOT waiting for anyone\"."]]}, "the Plains": {"map": "town", "x": 95.0, "y": 78.0, "z": 1, "img": "the-plains", "path": "Belzerg → Axel → the Plains", "what": "grass, ponds, a few woods and craters round Axel. Good soil for beginners and cabbages.", "there": "Giant Toads in the warm months, Snow Sprites in the cold, goblins on the mountain road, a one-shot rabbit; in autumn cabbages overhead.", "play": "one sees far, and it sees you. After an Explosion things wake that had been asleep underneath.", "inside": [["The Craters", "some are ponds already, with ducks. There's a chart of them in a mansion, with marks out of a hundred."], ["The Wood", "a tree that looks like an injured girl, and isn't. Leave it. Truly."]]}, "Khiel's Dungeon": {"map": "world", "x": 40.0, "y": 60.0, "z": 1, "img": "khiel-s-dungeon", "path": "Belzerg → Khiel's Dungeon", "what": "a beginners' dungeon half a day from Axel, cleaned out for years, with a passage at the bottom that nobody had seen until Day 67.", "there": "stairs, dark, treasure chests that are bait; at the end a small room with a bed, a skeleton in good clothes, and his wife's bones laid straight.", "play": "without light one hears oneself think. Undead come to whoever's holiest.", "inside": [["The Last Room", "\"I took her away from people who didn't want her. The king sent his armies. We were very happy.\" Empty after Day 67."], ["Day 99", "a masked man at a workbench, making small copies of himself that hug and explode."]]}, "Lake": {"map": "world", "x": 42.0, "y": 72.5, "z": 1, "img": "lake", "path": "Belzerg → Lake", "what": "Axel's water, an hour away: green in summer, a cage with a goddess in it on Day 40.", "there": "reeds, Brutal Alligators, a jetty; much further up the big lake in a dead land, where a hydra sleeps on other people's mana.", "play": "whatever Aqua sits in gets clean, and whatever's got teeth comes to complain.", "inside": [["The Upper Lake", "grey water, no birds till Day 243. Then grass."]]}, "Ruined Castle": {"map": "world", "x": 50.0, "y": 57.0, "z": 1, "img": "ruined-castle", "path": "Belzerg → Ruined Castle", "what": "an old fort on a hill, two hours from Axel. Empty, people say, till about Day 25.", "there": "a gate, a tower, a hall with undead knights who'd like to get some sleep.", "play": "from the bend it's sport. From inside it isn't.", "inside": [["The Hall", "a chair, a horse's blanket, plaster dust on everything, a letter of complaint begun three times."], ["After Day 42", "nobody. Bats, and a view."]]}, "Arcanletia": {"map": "world", "x": 26.0, "y": 56.5, "z": 1, "img": "arcanletia", "path": "Belzerg → Arcanletia", "what": "the city of water and hot springs, headquarters of the Axis Church. White houses, blue roofs, canals, a mountain that steams.", "there": "bathhouses, a cathedral by the lake, the spring on the mountain with guards; and people with leaflets, everywhere, crying, fainting, being old friends of yours.", "play": "nobody gets ten steps without a form. Whoever wears Eris's charm is spat at by a dog. They're kind when it counts.", "inside": [["The Cathedral", "a confessional that sells soap; a slide; a very good choir."], ["The Spring", "pipes, a gate, hot stone. On Day 165 it was black, then it was clear for ever, and it's plain water since. Tourism's suffered."], ["The Leaflet", "on the back there's a second leaflet."]]}, "Crimson Magic Village": {"map": "world", "x": 29.0, "y": 31.0, "z": 1, "img": "crimson-magic-village", "path": "Belzerg → Crimson Magic Village", "what": "sixty houses in a wood where nobody else would live, inhabited by three hundred Arch-wizards with red eyes who think of life as a performance.", "there": "a school, an inn, a cafe, a cobbler, a fortune-teller; for tourists a griffin of stone (it was alive), a sword in a rock (it's got a time spell on it), a weapon hidden in the washing-line prop; a sealed store under the ground.", "play": "every greeting's a speech. If someone says \"It's begun\", supper is ready. Attacked by an army they hire out chairs.", "inside": [["Megumin'S House", "one storey, thin walls, five bowls. Guests get the good one."], ["The Chief'S House", "a guest book that's hardly been used."], ["The Hill", "a seal; an unnamed evil god is supposed to be under it, and it's used for picnics."], ["The Store", "from the old country of Noise: a thing that kills wizards, a machine that plays games, a note in a language only Kazuma can read (\"I made it because it's cool. Sorry\")."]]}, "Capital": {"map": "world", "x": 54.0, "y": 38.0, "z": 1, "img": "capital", "path": "Belzerg → Capital", "what": "the king's city, close enough to the front that the siren's tested weekly. Rich, loud, brave.", "there": "ring walls, noble quarter, markets with everything, a Guild where nobody's below level thirty.", "play": "\"Low-level? Oh, how sweet.\" When the siren goes, waiters take off their aprons and pick up spears.", "inside": [["The Noble Quarter", "Alderp's town house, big windows, stolen goods. On the wall a poster with a mask on it."], ["The Wall", "on Day 504, a sword that lights the whole street, and a voice that sings baritone."]]}, "Royal Castle": {"map": "world", "x": 57.0, "y": 34.0, "z": 1, "img": "royal-castle", "path": "Belzerg → Capital → Royal Castle", "what": "white, tall, polite. Iris's home and her fence.", "there": "great hall, treasure rooms on the third floor, guest wing, a garden with one swing.", "play": "Claire's a step behind the princess; servants know everything and say \"nothing, sir\".", "inside": [["The Guest Wing", "a bell pull with a butler at the end of it, a bed one can get lost in."], ["Her Room", "a board game with chewed pieces, shelves of heroes; under the pillow a cheap ring, from arc 10 on."], ["The Treasure Room", "on Day 210 it had two visitors, one necklace, and thirty knights."]]}, "Fortress": {"map": "world", "x": 63.0, "y": 23.5, "z": 1, "img": "fortress", "path": "Belzerg → Fortress", "what": "the last strong place between the enemy and the capital's road. Every day at a certain hour a piece of it isn't there any more.", "there": "a wall, soldiers who've stopped shaving, a kitchen without spices, a wood; two hours off, a hot spring that belongs to nobody.", "play": "jokes, thin ones. When Aqua's plastered it the wall has murals, and the soldiers would die for her.", "inside": [["The Wall", "harder where it's painted. A blue flower, a chick with a crown."], ["The Spring", "steam, a rock to lean on. A red-haired woman who's glad of company, until Day 330."]]}, "Count's Castle": {"map": "world", "x": 14.0, "y": 63.0, "z": 1, "img": "count-s-castle", "path": "Belzerg → Count's Castle", "what": "a small castle by a cold lake, a day and a half from Axel. Black and white tiles.", "there": "a tea room, a corridor with good carpets, servants with strangely round shoulders.", "play": "everything's formal. The master of the house is a penguin and one doesn't mention it.", "inside": [["The Bedchamber", "ice, a night cap, a zip."], ["The Trophy Shelf", "medals from the king, for tax paid early."]]}, "Casino District": {"map": "world", "x": 79.0, "y": 52.0, "z": 1, "img": "casino-district", "path": "Elroad → Casino District", "what": "Elroad's heart: a street that has no night. The kingdom hasn't got an army; it's got odds.", "there": "tables, wheels, machines with levers, free drinks for losers, jewellers for winners, a stall with rings for four hundred eris.", "play": "Kazuma wins till he's asked to leave. Aqua loses till she's asked to stay.", "inside": [["The Back Table", "ministers, dealers, a coin that lands on its edge."], ["The Pawnshop", "a feather shawl, twice."]]}, "Elroad Palace": {"map": "world", "x": 82.0, "y": 48.0, "z": 2, "img": "elroad-palace", "path": "Elroad → Elroad Palace", "what": "a palace that was once a casino, or the other way round. Red velvet, tired gold.", "there": "an audience hall with bad acoustics for poor relations, a treasury, a minister's office with the light always on.", "play": "smiles, figures. They laugh at a princess until Day 358.", "inside": [["The Minister'S Office", "no mirror. No bed. The books balance to the coin."], ["The Mine", "gold, outside the city, and a dragon on top of it till a certain afternoon."]]}, "Demon King's Castle": {"map": "world", "x": 72.0, "y": 11.0, "z": 1, "img": "demon-king-s-castle", "path": "The Demon King's land → Demon King's Castle", "what": "black, enormous, in a wide dead plain; round it a barrier that stands as long as enough of eight lives stand behind it.", "there": "a gate tower, kitchens, barracks, a labyrinth of corridors with traps, a throne hall on top with a teleport circle in the floor.", "play": "only from arc 16 on. They're soldiers here, with rotas and mothers, and they're strong.", "inside": [["The Corridors", "on Day 504 two people who can't fight, one with a map upside down."], ["The Throne Hall", "a huge chair with a cushion; a window to the north; a circle that leads, if one pushes someone in, to the bottom of the deepest dungeon in the world."], ["The Guard Commander'S Room", "tea for prisoners, biscuits, a goat's head on the commander."]]}, "World's Deepest Dungeon": {"map": "world", "x": 86.0, "y": 33.0, "z": 1, "img": "world-s-deepest-dungeon", "path": "Belzerg → World's Deepest Dungeon", "what": "a shaft into the world that hardly anyone's come back from. Level one goes in with a demon and a Lich on Day 489, for a fee.", "there": "levels as big as towns, things that don't have names, chests that talk.", "play": "dark, method, tea breaks. \"The next one, please,\" says a voice in a mask.", "inside": [["A Camp", "a teapot on ice that doesn't melt, a lantern, somebody asleep with a sword he can't lift yet."], ["The Bottom", "a round hall, bare. On Day 504 two men were in it, and then a light."]]}, "White Room": {"map": "heaven", "x": 50.0, "y": 58.0, "z": 1, "img": "white-room", "path": "Heaven → White Room", "what": "the room between. Two chairs, black and white floor, no walls one can see.", "there": "whoever has just died here meets Eris, silver-haired, sorry, ready with a kind word. Those from Japan met somebody bluer, with crisps.", "play": "quiet, no hurry, one's hands are clean. A voice from above, shouting that it's time to come back, spoils it. She says that it's against the rules. She snaps her fingers.", "inside": [["The Desk", "forms in a stack, an apron on a hook; under the forms a list of fried things."], ["The Other Door", "Japan, a next life, or a wish. On Day 504 somebody's asked which."]]}, "Satou House": {"map": "hinode", "x": 34.0, "y": 40.0, "z": 1, "img": "satou-house", "path": "Japan → Hinode → Satou House", "what": "two floors, a persimmon tree, a gate that sticks; a surveyor, his wife, his mother and two grown sons. The books only say that there's a family; the house is ours.", "there": "shoes in a row and one pair that's never moved; a kitchen with the radio on; a small room with a card table; stairs with a seventh step.", "play": "before 1 October there's a light upstairs all night. Afterwards there's one downstairs.", "inside": [["The Kitchen", "five chairs, four used. Whoever rings the bell gets fed. Yumiko from six, Takuya at five, Masato's beer at seven."], ["The Door Upstairs", "a tray outside it, a sign KEEP OUT in a twelve-year-old's writing. Inside: curtains, a screen, a jersey, a very good chair."], ["After Him", "the room as it was. In the bin a list: \"1. get game 2. shower 3. maybe say something nice to Mum\"."]]}, "Station Street": {"map": "hinode", "x": 45.0, "y": 21.0, "z": 1, "img": "station-street", "path": "Japan → Hinode → Station Street", "what": "a covered shopping street with half its shutters down, and a queue on one night of the year.", "there": "Hino's game shop with a cat on the till; a florist with buckets on the pavement; a noodle bar with six stools; a garage at the end.", "play": "on 1 October from four in the morning forty people stand here in the cold, pleased. One of them in a green jersey hasn't been outdoors since June.", "inside": [["Hino'S", "one per customer. He keeps a chair for whoever looks as if they'd fall over."], ["The Florist", "Saki, from eight. She'd say hello if one looked up."], ["The Garage", "Kurokawa. A motorbike with a story that nobody's asked about."]]}, "Hinode Crossing": {"map": "hinode", "x": 48.5, "y": 44.0, "z": 1, "img": "hinode-crossing", "path": "Japan → Hinode → Crossing", "what": "a road from the fields that meets a road from the station, a light, a painted crossing.", "there": "a mirror on a pole, a vending machine, cabbages going by.", "play": "on 1 October at 07:42 a girl with a phone, a tractor at walking pace, and somebody running who never runs. Whoever's there can shout, hold a sleeve, or be the one who runs.", "inside": [["Afterwards", "flowers, a game wrapped in foil, a cabbage. A man with a measuring wheel."]]}, "Hinode University": {"map": "hinode", "x": 72.0, "y": 34.0, "z": 1, "img": "hinode-university", "path": "Japan → Hinode → Hinode University", "what": "a small university on a hill that takes everybody and forgives most things. Kazuma's enrolled here, third year, credits: four.", "there": "a canteen with one good dish, an attendance list with a name nobody can put a face to, a bench with a view.", "play": "his seat's free. The lecturer's got used to it and says \"Satou, absent\" kindly.", "inside": [["The Bench", "Nao, humming. She once sat next to him in the entrance exam and lent him a rubber. He still has it."]]}, "Hinode Hospital": {"map": "hinode", "x": 80.0, "y": 60.0, "z": 1, "img": "hinode-hospital", "path": "Japan → Hinode → Hinode Hospital", "what": "white, small, too warm. A night nurse who knows how to stand beside people.", "there": "", "play": "at 08:15 on 1 October there's a very brief silence here. On the third floor a girl's leg is being set.", "inside": [["The Corridor", "four people who got there by three different ways. Nobody's laughing, whatever he's been told."]]}, "Riverside Path": {"map": "hinode", "x": 40.0, "y": 75.0, "z": 1, "img": "riverside-path", "path": "Japan → Hinode → Riverside Path", "what": "grass, a bicycle path, a bridge under which two seven-year-olds once agreed to marry.", "there": "", "play": "good for telling somebody something. The names are still scratched in the concrete. The K is backwards.", "inside": [["The Bench", "somebody's carved a score into it, two names, one of them unbeaten."], ["Under The Bridge", "a crate of old comics that everybody reads and nobody owns. Volume nine is missing."]]}, "Hinode Shrine": {"map": "hinode", "x": 17.0, "y": 60.0, "z": 1, "img": "hinode-shrine", "path": "Japan → Hinode → Hinode Shrine", "what": "forty steps, a fox with a chipped ear, a box for coins; the deity's supposed to have something to do with water.", "there": "", "play": "whoever throws in a coin and complains loudly enough is heard by somebody at a desk with a bag of crisps. She doesn't always listen.", "inside": [["By Night", "one light. On the wishing boards: \"Let him come down for supper.\""]]}, "Public Bathhouse": {"map": "town", "x": 57.0, "y": 55.0, "z": 2, "img": "public-bathhouse", "path": "Belzerg → Axel → Public Bathhouse", "what": "red brick, steam from the chimney, two doors. After work all of Axel's in it.", "there": "Benno and his slate; a men's side, a ladies' side, a wall between them that doesn't reach the ceiling, so that quarrels can go on; cold milk in bottles.", "play": "labour and gossip come off here. The price for people with frog on them is on the board.", "inside": [["The Changing Room", "hooks with names. A new name costs a round of milk."], ["The Boiler", "down some stairs; warm, quiet, a bench. People come here to cry or to make plans."]]}, "Third Stair": {"map": "town", "x": 40.0, "y": 41.0, "z": 2, "img": "third-stair", "path": "Belzerg → Axel → Third Stair", "what": "a narrow house with nine rooms for adventurers. Marthe Quill, rent on Mondays.", "there": "a long table, soup, a coat stand with swords, a cupboard that's locked.", "play": "3,000 a night, 18,000 a week, breakfast with it. The first address of whoever's done with the stables.", "inside": [["The Table", "seven o'clock. Tamsin's quiet, Bram cooks, Vesper reads aloud from warnings."], ["The Attic Room", "cheap, since somebody once had an Explosion practice partner in it. View of the hill."]]}, "Training Ground": {"map": "town", "x": 65.0, "y": 78.0, "z": 1, "img": "training-ground", "path": "Belzerg → Axel → Training Ground", "what": "sand, posts, a fence with spectators.", "there": "Gerda Stonehand, dummies with rude faces, a bucket.", "play": "skills are learnt off somebody who has them; here one can find such a person before breakfast. A Crusader sometimes comes to miss things.", "inside": [["The Posts", "twelve, numbered. Number seven's been replaced so often that it's got a birthday."], ["The Shed", "practice swords, liniment, Gerda's kettle. One pays in firewood."], ["The Fence", "people who only came to watch. By the third day Gerda hands them something heavy."]]}, "Axel Gazette": {"map": "town", "x": 52.5, "y": 50.0, "z": 2, "img": "axel-gazette", "path": "Belzerg → Axel → Axel Gazette", "what": "a cellar with a press, four pages twice a week, Pip Harrow.", "there": "", "play": "whoever comes in with a story is given a chair; whoever comes in with a complaint is given the chair next to it. On Day 411 a certain article's written here.", "inside": [["The Press", "groans, bites, has a name (Bertha)."], ["The Morgue", "every issue since the founding, by weather. Under \"explosions\" there's a second cupboard."], ["The Desk", "Pip, two pencils, a list called THINGS THAT ARE TRUE AND CAN'T BE PRINTED."]]}, "Vell's Practice": {"map": "town", "x": 42.0, "y": 34.0, "z": 2, "img": "vell-s-practice", "path": "Belzerg → Axel → Vell's Practice", "what": "two rooms over a cobbler's; jars, a skeleton with a hat, a queue of people who'd rather not say.", "there": "", "play": "for whatever Aqua can't: teeth, nerves, a cough of the lungs, a widow. He gives it time.", "inside": [["The Waiting Room", "five chairs, one of them for whoever's bleeding. A jar with lollies, teeth in the other one."], ["The Back Room", "a real table, clean, a lamp, and a shelf of splints cut to size: K, A (never used), M, D (reinforced)."]]}, "Noble Quarter": {"map": "town", "x": 41.0, "y": 23.0, "z": 2, "img": "noble-quarter", "path": "Belzerg → Axel → Noble Quarter", "what": "twelve streets with trees, high walls, dogs with pedigrees. The Dustiness house is the shabby one with the door open.", "there": "a park with a pond, a tailor who sighs, a fencing master in a back court, houses that are only lived in for the season.", "play": "servants know everything. After Day 260 three of the houses are for sale at once.", "inside": [["The Gates", "each has a bell and somebody whose job it is not to hear it."], ["The Servants' Lane", "behind the houses. Here one hears who's in debt, who's in love and who's moving out by night."], ["The Little Park", "benches with names of the dead on them. Nannies, truce, gossip."]]}, "Little Theatre": {"map": "town", "x": 47.0, "y": 70.0, "z": 2, "img": "little-theatre", "path": "Belzerg → Axel → Little Theatre", "what": "ninety seats, one curtain, a trapdoor that sticks. Plays about heroes who don't look like that.", "there": "", "play": "from arc 4 \"The Butcher of Generals\" runs, a tragedy in four acts. Whoever's played in it may come free, and shouldn't. There's always a part to be had.", "inside": [["The Stage", "twelve feet wide. The trapdoor works now and then, rarely when it's meant to."], ["The Costumes", "three crowns, one bear, a goddess that has to be laced from behind."], ["The Box", "always sold to the same masked gentleman, who laughs in the wrong places."]]}, "Waterworks": {"map": "town", "x": 55.0, "y": 74.0, "z": 2, "img": "waterworks", "path": "Belzerg → Axel → Waterworks", "what": "sluices, a round tower, tunnels under half the town, dry-footed in the middle.", "there": "", "play": "after the flood of Day 42 three weeks of repairs, 9,000 a day. Down there: rats, a slime somebody's fond of, a door with a new lock.", "inside": [["The Locked Door", "behind it Aigis's old crate, two masks on a nail, and a tin with biscuits."]]}, "Café with No Sign": {"map": "town", "x": 36.0, "y": 73.0, "z": 2, "img": "cafe-with-no-sign", "path": "Belzerg → Axel → Back Alley → Café with No Sign", "what": "a tidy café behind a plain door, adults only. In the books: the shop of the succubi, which the men of Axel don't talk about.", "there": "small tables, order slips with boxes to tick, three polite customers pretending that they don't know each other. Lieselotte, and Lolisa with a tray.", "play": "one fills in a form, pays 5,000, goes home and sleeps. The joke's the bureaucracy, and the solidarity. The dream itself is never told.", "inside": [["The Notice By The Till", "\"No drink beforehand. No names of real persons under any circumstances. Management may refuse.\""]]}, "Kingsbridge": {"map": "world", "x": 50.0, "y": 41.5, "z": 2, "img": "kingsbridge", "path": "Belzerg → Capital → Kingsbridge", "what": "the capital's lower town along a grey river: dyers, soldiers' families, soup.", "there": "a bridge with houses on it, a market for things out of dead men's bags, a board with lists of names from the front.", "play": "here people know somebody on the wall. The masked thieves' money ends up in this district, on doorsteps, in the morning.", "inside": []}, "Royal Library": {"map": "world", "x": 58.0, "y": 39.5, "z": 3, "img": "royal-library", "path": "Belzerg → Capital → Royal Library", "what": "five floors, ladders on rails, a librarian who can hear a page being turned down.", "there": "", "play": "hero chronicles from eight centuries. The names are strange and the hair's always black. On the top floor a shelf in a script that nobody can read, unless they can: manuals, mostly, and one comic.", "inside": []}, "Knights' Barracks": {"map": "world", "x": 51.0, "y": 35.0, "z": 3, "img": "knights-barracks", "path": "Belzerg → Capital → Knights' Barracks", "what": "a square, a pump, eight hundred beds, half of them empty.", "there": "", "play": "recruits are taken from level 10, or from whoever's stubborn. Mornings: running. Evenings: letters. Prince Jatice's horse stands here when he does.", "inside": []}, "Axis Headquarters": {"map": "world", "x": 23.5, "y": 52.5, "z": 2, "img": "axis-headquarters", "path": "Belzerg → Arcanletia → Axis Headquarters", "what": "a cathedral with a slide. Zesta's seat; the finest spring of the town comes up in the cellar.", "there": "a confessional with a complaints box, a choir that's asked to stop, Tristan with an abacus.", "play": "everybody's taken in: thieves, runaways, people who love whom one shouldn't have to hide. The form's long. The soup is good.", "inside": []}, "Lakeside Promenade": {"map": "world", "x": 22.5, "y": 60.0, "z": 2, "img": "lakeside-promenade", "path": "Belzerg → Arcanletia → Lakeside Promenade", "what": "white railings, lamps in the water, stalls with buns \"made by elves\". The elf takes his ears off for lunch.", "there": "", "play": "round ears, stick-on ears, a dwarf with a beard on a string. They're a real elf and a real dwarf; it's the customers who insist.", "inside": []}, "Crimson Academy": {"map": "world", "x": 32.0, "y": 28.5, "z": 2, "img": "crimson-academy", "path": "Belzerg → Crimson Magic Village → Crimson Academy", "what": "the clan's school. One graduates by learning Advanced Magic; there's also a course in entrances.", "there": "a teacher in a cloak on the roof; a classroom with three empty seats that still have names on them; a playground with a crater.", "play": "pupils are children, and are played as such. For adults there's an evening class. Megumin's marks are under glass; so is the bill.", "inside": []}, "Hyoizaburou's Workshop": {"map": "world", "x": 26.5, "y": 28.0, "z": 3, "img": "hyoizaburou-s-workshop", "path": "Belzerg → Crimson Magic Village → Hyoizaburou's Workshop", "what": "a small wooden house with a workshop and a hole in the roof, in which things are made that work perfectly at something nobody wants.", "there": "", "play": "Wiz is his best customer. There's little to eat and three people who talk about it nobly. Bring food.", "inside": []}, "Clan Sights": {"map": "world", "x": 25.5, "y": 33.0, "z": 2, "img": "clan-sights", "path": "Belzerg → Crimson Magic Village → Clan Sights", "what": "the clan's tourist trade: a holy sword in a rock (turned out last year; the ten-thousandth to pull gets it, by magic lock), a spring that grants wishes to whoever throws metal in (the smith empties it on Fridays), baths with a promising name, a bar with a pink sign.", "there": "", "play": "everything's fake, and what's under it is real. The guide winks at the wrong places.", "inside": []}, "Bar Succubus Lingerie": {"map": "world", "x": 31.0, "y": 34.5, "z": 3, "img": "bar-succubus-lingerie", "path": "Belzerg → Crimson Magic Village → Bar Succubus Lingerie", "what": "an ordinary tavern with rooms and middle-aged men; the name's by the clan's cleverest.", "there": "", "play": "every stranger asks the same thing. Nerimaki pours, and wants news of her friends as payment. In arc 14 there's a suit of armour upstairs that sings.", "inside": []}, "Mint Street": {"map": "world", "x": 80.0, "y": 57.0, "z": 3, "img": "mint-street", "path": "Elroad → Mint Street", "what": "the street behind the casinos where those live who've lost: eleven pawnshops, one soup kitchen, a choir.", "there": "", "play": "a man who once owned the third casino washes glasses in the fourth. He'll tell you the system. It doesn't work; it's a good story.", "inside": [["The Changers", "scales, a stool, a cat that can tell a false coin."], ["The Cellar", "a game that isn't in the casinos' books. One plays for years: of whose life isn't said."], ["The Window", "a coin on a cushion, bent. The one that broke the bank."]]}, "Halfway Inn": {"map": "world", "x": 37.0, "y": 62.0, "z": 2, "img": "halfway-inn", "path": "Belzerg → Road → Halfway Inn", "what": "an inn at a fork: Axel, the capital, Arcanletia. Coaches stop for forty minutes.", "there": "one long table, a stove, a guest book in which half the heroes of the kingdom complain about the soup.", "play": "whoever's running away from something eats here next to whoever's looking for them.", "inside": [["The Taproom", "three sorts of traveller: too early, too late, and on the run."], ["The Stairs", "creak in a particular order. The landlady knows who's going to whom."], ["The Stable", "a coach with the wheels off since the autumn; somebody lives in it."]]}, "Crabwater": {"map": "world", "x": 6.0, "y": 74.0, "z": 1, "img": "crabwater", "path": "Belzerg → Crabwater", "what": "twenty houses on stilts by a cold sea; crabs that have to be asked. In arc 16 somebody blue passed through and blessed the nets by falling into them.", "there": "", "play": "they take you out at four. The catch goes for you with claws and grammar.", "inside": [["The Quay", "crabs with a sense of personal space. One pays them a toll in cabbage leaves."], ["The Smokehouse", "stories, eel, an old merman with his feet in a bucket."], ["At Ebb", "the wreck shows. At flood it's heard."]]}, "Lastlight": {"map": "world", "x": 47.0, "y": 11.0, "z": 1, "img": "lastlight", "path": "Belzerg → Lastlight", "what": "the last village before the Demon King's land: a wall, a well, sixty people who refuse to move.", "there": "", "play": "soldiers of both sides have drunk at this well, on different days. The innkeeper's got two sets of cups.", "inside": [["The Lamp", "burns for whoever's still out. It's never been let go out, and nobody remembers for whom it was first lit."], ["The Shop", "one of everything. The pocket calculator stands in a niche, with flowers."], ["The Last Fence", "on the far side the grass is a different colour, and something's leaning on it, chewing."]]}, "Greymoor Farm": {"map": "town", "x": 10.0, "y": 88.0, "z": 1, "img": "greymoor-farm", "path": "Belzerg → the Plains → Greymoor Farm", "what": "a farm for fighting vegetables, an hour from Axel. Nets on poles, a tower, a grandmother with a ladle.", "there": "", "play": "day work, 8,000, helmet provided. Onions go for the eyes. In the field at the back stand the ones that have given their word.", "inside": []}, "Unlit Chapel": {"map": "world", "x": 54.0, "y": 72.0, "z": 2, "img": "unlit-chapel", "path": "Belzerg → the Plains → Unlit Chapel", "what": "a church without a roof to a goddess whose name has worn off the stone. On Day 384 somebody still prays here, transparently.", "there": "", "play": "after that it's empty, and the cat likes to sleep on the altar.", "inside": []}, "Monster Nursery": {"map": "world", "x": 57.0, "y": 78.0, "z": 1, "img": "monster-nursery", "path": "Belzerg → the Plains → Old Silver Mine", "what": "an abandoned silver mine, a morning from Axel; from Day 556 sheds, cages and a smell of liquorice. After Day 580 it's burnt timber.", "there": "a winch, forty cages, barrels of black syrup, a bed with a top hat on the pillow.", "play": "the beasts in here are as strong as they used to be, and ill. The one who's got the key sleeps with it on.", "inside": [["The Cages", "each has a name plate, painted with love. He was fond of them once."], ["The Vat", "black, slow, warm. Something in it's still giving orders."], ["The Lowest Shaft", "water trickles through here, dark, and further down lie the cabbage fields."]], "from_": 18}, "Parade Meadow": {"map": "town", "x": 95.0, "y": 66.0, "z": 2, "img": "parade-meadow", "path": "Belzerg → Axel → Parade Meadow", "what": "the meadow before the main gate; from Day 552 to 580 forty striped tents.", "there": "a brass band, burnt sugar, a tame terror behind each curtain, a ticket booth with a very polite skeleton.", "play": "one pays to be frightened, and pays again not to be.", "inside": [["The Big Tent", "sawdust, a spotlight, room for six hundred. He practises his bow in here when it's empty."], ["Behind The Wagons", "where the terrors have their supper. Old Gulp's in the last one and asks after a priest."]], "from_": 18}, "Emperor's Field": {"map": "world", "x": 53.0, "y": 80.0, "z": 2, "img": "emperor-s-field", "path": "Belzerg → the Plains → Emperor's Field", "what": "the biggest cabbage fields in the kingdom, an hour's walk from Axel, below the mine. From Day 581 they hum at night.", "there": "rows to the horizon, a scarecrow that's changed sides, in the middle a head as big as a house, with a crown of leaves.", "play": "he can be spoken to. He wants recognition of the vegetable estate. Aqua translates, more or less.", "inside": [], "from_": 18}, "Conference Room": {"map": "town", "x": 25.0, "y": 49.0, "z": 3, "img": "conference-room", "path": "Belzerg → Axel → Mansion → Conference Room", "what": "the mansion's living room, Days 612 to 665. The sofa's been moved out under protest.", "there": "four tables pushed together, a seating plan (fourteenth version), two pots of soup, a clerk, a cat in the middle.", "play": "as long as both sides eat under this roof there's a truce. Every word goes into the minutes, the ones about the soup too.", "inside": [["The East Wing", "folders, a bell for calling an imp, a cook who's been weeping over the spice rack."], ["The Kitchen At Night", "two cups, one lamp. The real talks are held in here."]], "from_": 19}, "Cellar of Kings": {"map": "world", "x": 74.5, "y": 15.0, "z": 3, "img": "cellar-of-kings", "path": "the North → Demon King's Castle → Cellar of Kings", "what": "under the throne room a staircase goes down past everybody who's ever sat there. Arc 19.", "there": "one landing for each king: his things, as he left them, and what he was homesick for, standing about in the air like weather.", "play": "on every floor somebody else's homesickness takes hold of one of you. The others have to call them by name. Fighting's possible and is no use.", "inside": [["The Fourth Landing", "a garden from a country that doesn't exist any more. It smells of oranges. One wants to stay."], ["The Ninth Landing", "a battlefield, tidied up, each helmet polished. He'd known their names."], ["The Last Door", "a desk, a school uniform on a hanger, a phone long dead, a letter that begins \"Dear Mum\"."]], "from_": 19}, "Archive of Unanswered Prayers": {"map": "heaven", "x": 24.0, "y": 48.0, "z": 1, "img": "archive-of-unanswered-prayers", "path": "Heaven → Archive of Unanswered Prayers", "what": "an endless hall of pigeonholes between here and up there. Arc 20.", "there": "ladders, dust with a light in it, letters that rustle when somebody says a name. A desk with a cold cup; the clerk's never been replaced.", "play": "whoever reads one hears it in the voice of whoever sent it. Whoever answers one wants to answer the next. After a day one's forgotten that one had meant to go.", "inside": [["Shelf A", "Axel. More than one would think, and most are for somebody else."], ["The Stable Letter", "first winter, straw on it. It's quite short, and it's from him."], ["The Returns Window", "Regina's, once. Grown over with thread."]], "from_": 20}, "Heaven's Lower Court": {"map": "heaven", "x": 77.0, "y": 47.0, "z": 1, "img": "heaven-s-lower-court", "path": "Heaven → Lower Court", "what": "a courtroom of cloud and dark wood, Days 728 to 730. The benches go on for as long as anyone wants to come.", "there": "a bell that rings at a lie, a dock with a cushion that Aqua's brought along, a very large pair of spectacles above the bench.", "play": "nobody can lie before the bell; one can be silent. It's written down.", "inside": [["The Witness Room", "twelve chairs, a plate of biscuits, people who'd never otherwise sit side by side."], ["The Stairs Down", "at the bottom one can see Axel, very small, with its lamps lit."]], "from_": 20}, "Eyrie of Brydle": {"map": "world", "x": 79.0, "y": 83.0, "z": 1, "img": "eyrie-of-brydle", "path": "Beyond → Brydle → Eyrie", "what": "a hundred and five stalls cut in a cliff; one's empty and swept every day.", "there": "wind, warm scales, harness on hooks, a portrait with its face to the wall.", "play": "one doesn't ask whose the empty saddle is. One waits until somebody says it.", "inside": [["The Long Ledge", "where riders say goodbye. There are boot marks worn into the stone."], ["The Hatchery", "warm sand, seven eggs, all of them late. Somebody sings to them, and stops when one comes in."]]}, "Saltmere": {"map": "world", "x": 90.0, "y": 67.0, "z": 1, "img": "saltmere", "path": "Beyond → Saltmere", "what": "a white harbour town on a sea without water. The ships run on runners over the salt, with patched sails; the quays smell of tar and nothing at all of fish.", "there": "the Hall of Scales, an inn where water costs more than wine, shops that show their weights in the window.", "play": "every bargain's weighed. A lie makes the salt go bitter on one's tongue, and everybody sees one's face.", "inside": [["The Hall Of Scales", "seven chairs, seven balances, and lately they've been giving seven answers."], ["The Rain Bell", "rusty. It's rung three times in four hundred years."]]}, "Ferry of the March": {"map": "world", "x": 55.0, "y": 91.0, "z": 1, "img": "ferry-of-the-march", "path": "Beyond → Drowned March → Ferry", "what": "a raft, a rope, an old woman with a lamp on her hat.", "there": "", "play": "she takes one across for a thing one's lost. She means it literally: it's lying on the bottom and she knows where.", "inside": [["Lost Market", "once a month, on barrels: boots, crowns, first teeth, a letter one never sent."]]}, "Highway to the City of Water": {"map": "world", "x": 33.5, "y": 59.0, "z": 2, "img": "highway-to-the-city-of-water", "path": "Belzerg → Highway to the City of Water", "what": "the coach road from Axel to Arcanletia: grass, then wooded hills, then villages, then a day of cracked brown nothing before the crags.", "there": "milestones, a well with a chain on the bucket, wheel ruts deep enough to steer by, places where every caravan stops because the last one did.", "play": "in the badlands one camps in a ring and keeps a watch. Things that run very fast at hard objects live here, and there's usually a crusader aboard.", "inside": [["The Badlands", "no shade, no birds. Running Hawk-kites race anything that looks solid and swerve at the last moment."], ["The Camp Ring", "coaches in a circle, one fire, stories. Whoever's an adventurer is asked to sit on the outside."]], "from_": 4}, "Main Spring": {"map": "world", "x": 21.0, "y": 55.0, "z": 2, "img": "main-spring", "path": "Belzerg → Arcanletia → Main Spring", "what": "the place on the mountain behind the cathedral where Arcanletia's hot water comes out of the rock.", "there": "a steaming basin as big as a square, pipes that divide and divide again, settling ponds, a wall round it all and a gate.", "play": "too hot to touch and too precious to spill. Whoever ruins this ruins the Church, and at least one person has thought of that.", "inside": [["The Gate", "two guards, a rule book, a form for each finger one wishes to dip."], ["The Pipes", "each has the name of a bathhouse. One's labelled SOAP and nobody'll say why."]], "from_": 4}, "Arcanletia Inn": {"map": "world", "x": 28.5, "y": 58.5, "z": 3, "img": "arcanletia-inn", "path": "Belzerg → Arcanletia → Arcanletia Inn", "what": "the big inn by the canal where the coaches stop: three storeys, blue shutters, baths behind.", "there": "two baths and one in the middle that saves on walls, slippers in pairs, tea, a drawer of leaflets the maids empty at night.", "play": "the one place in town where nobody converts you before breakfast. Good for plans, quarrels and the sort of evening when somebody finally says something.", "inside": [["The Baths", "bamboo fence, stars. The attendant rings a bell before anybody could walk in on anybody."], ["The Lobby", "a red-haired guest with yellow eyes, now and then, who's here for her health and never says from what."]], "from_": 4}, "Guild of Arcanletia": {"map": "world", "x": 24.0, "y": 58.8, "z": 3, "img": "guild-of-arcanletia", "path": "Belzerg → Arcanletia → Guild of Arcanletia", "what": "a small, clean, blue-tiled Guild that has more leaflets on its board than quests.", "there": "three clerks, a well, a rule: NO CONVERTING IN THE QUEUE. It's been struck through, and written up again.", "play": "the locals bring their own healing and are nearly impossible to frighten. Outsiders are asked for help with things the locals did.", "inside": [["The Well", "in the middle of the hall. People bless it in passing, all day, so the mops have to be kept out of it."], ["The Lost Corner", "umbrellas, hats, three converts who haven't found their way out of the choir yet."]], "from_": 4}, "Little Eris Chapel": {"map": "world", "x": 27.8, "y": 54.0, "z": 3, "img": "little-eris-chapel", "path": "Belzerg → Arcanletia → Little Eris Chapel", "what": "the only church of Eris in the city of Aqua: one room, new windows every month.", "there": "five benches, a bucket for what's thrown, a priest who's applied for hardship pay.", "play": "whoever's kind here has an ally for good. By night a certain fair-haired sister comes and does something to the door.", "inside": [["The Bucket Room", "eggs, leaflets, soap, sorted. The soap's used."], ["The Back Door", "Axis believers knock there at night when they're really in trouble. It's never mentioned by either side."]], "from_": 4}, "Woodland Trail": {"map": "world", "x": 27.8, "y": 43.0, "z": 2, "img": "woodland-trail", "path": "Belzerg → Woodland Trail", "what": "the footpath from Arcanletia to the Crimson village, a day and more through the country's worst neighbourhood. No coach will take you.", "there": "old trees, a wide open stretch where one's seen from everywhere, claw marks at a height that starts conversations.", "play": "go quietly, in single file, and feel nothing for anything that looks as though it needed help. In the open stretch live the orcs, and they're looking for husbands.", "inside": [["The Open Stretch", "Orc country. Every one of them's a woman, strong as a door and honourable about nothing except weddings."], ["The Lonely Girl", "a child on a tree root with a bandaged ankle. It's a plant. It's patient. It doesn't bleed when it's hungry."]], "from_": 5}, "Mysterious Facility": {"map": "world", "x": 33.5, "y": 25.0, "z": 3, "img": "mysterious-facility", "path": "Belzerg → Crimson Magic Village → Mysterious Facility", "what": "a grey block without a style, at the village's edge: a laboratory of lost Noise. The clan's kept it as a mystery, because a mystery's worth more than an answer.", "there": "a steel door with a pad of arrows, dust-free corridors, shelves of weapons and toys, and it's hard to say which are which.", "play": "somebody who reads Japanese is suddenly the most learned person in the kingdom. What's in the diaries should be broken to people gently.", "inside": [["The Store", "the Magic Killer, long as a street, propped up for years as a washing-line. A game machine that still has somebody's high score."], ["The Diary", "\"They asked me for a weapon against wizards, in case the ones I made go bad. Fine. Whatever.\""]], "from_": 5}, "Tomb of the Dark God": {"map": "world", "x": 30.5, "y": 26.0, "z": 3, "img": "tomb-of-the-dark-god", "path": "Belzerg → Crimson Magic Village → Tomb of the Dark God", "what": "broken pillars round a low plinth, on which a puzzle of stone holds half a goddess in. The clan moved it here from somewhere else, because it'd look good.", "there": "pieces that slide, a picnic blanket somebody forgot, a sign with the entry fee.", "play": "it was built to stop heroes and has twice been opened by a hungry little girl with nothing better to play with.", "inside": [["The Puzzle", "worn smooth at the height of a child's hands."], ["The Empty Middle", "what was in there is asleep on a hat in Axel and wants its fish."]], "from_": 5}, "Chief's House": {"map": "world", "x": 29.0, "y": 33.6, "z": 3, "img": "chief-s-house", "path": "Belzerg → Crimson Magic Village → Chief's House", "what": "the largest house of the village, tidy, with a garden; the chief of the Crimson clan lives here, and his wife, and a room that's kept just as it was.", "there": "a receiving room with a chair for effect, maps, a garden bench for two that one person used to sit on.", "play": "the chief writes letters more dramatic than the facts. Ask his wife afterwards.", "inside": [["Yunyun'S Room", "games for two or more, all in mint condition. A houseplant with a name."]], "from_": 5}, "Snowfield Woods": {"map": "world", "x": 40.5, "y": 55.0, "z": 1, "img": "snowfield-woods", "path": "Belzerg → Snowfield Woods", "what": "a wood where it's winter even when it isn't. In the cold months it's full of Snow Sprites, white and round and worth 100,000 apiece.", "there": "silence, firs, sprites like dandelion clocks, each of which brings spring half a day nearer if it dies.", "play": "catching them's easy. Then the one comes who's in charge of winter. He's courteous. Put down your weapon, bow, and mean it.", "inside": [["The Clearing", "footprints of a great many people, and none going on past the middle."], ["Deeper", "a cleft of blue ice going down (the games have a dungeon there; see Ice Mountain)."]], "from_": 2}, "Donnelly Manor": {"map": "town", "x": 6.0, "y": 60.0, "z": 2, "img": "donnelly-manor", "path": "Belzerg → Axel → Donnelly Manor", "what": "a mansion in the trees outside Axel, behind iron fences and a really thoughtful number of traps. Karen Donnelly lives here.", "there": "a drive that isn't where it seems to be, bells on wires, a garden that's only for looking at.", "play": "everybody asks what she's afraid of. It's burglars who are any good.", "inside": [["The Hall", "eleven chairs, of which one's a chair."], ["The Study", "drawings of locks, a letter to \"the thief who took nothing\", unanswered."]]}, "Treasure Island": {"map": "town", "x": 93.0, "y": 52.0, "z": 1, "img": "treasure-island", "path": "Belzerg → Axel → Treasure Island", "what": "a hill that wasn't there yesterday: the back of a tortoise as big as a district, which comes up once in ten years or so to sun itself. Its shell's grown over with ore.", "there": "manatite, crystal, gems lying about like gravel, and rocks with teeth that only look like more of it.", "play": "one day, everybody rich. Beasts are asleep in the caves; knock first. The animal's fond of being scratched and hates nobody.", "inside": [["The Rim", "beginners, buckets, a woman selling lemonade at gem prices."], ["The Crest", "the good veins, and the good mimics."]], "from_": 13}, "Guild of the Capital": {"map": "world", "x": 55.5, "y": 40.5, "z": 3, "img": "guild-of-the-capital", "path": "Belzerg → Capital → Guild of the Capital", "what": "marble, a chandelier, waiters with spears behind the bar. Nobody under level thirty talks loudly.", "there": "a board in three languages, a trophy wall, clerks who can tell your level from your boots.", "play": "\"From Axel? How charming. Do you still have the toads?\" The quests here start with the word \"army\".", "inside": [["The Trophy Wall", "horns, a commander's helmet, one plush toad somebody from Axel sent."], ["The Quiet Room", "for those who've just come from the front. There's always coffee, and nobody asks."]], "from_": 6}, "Alexei Town House": {"map": "world", "x": 52.0, "y": 40.0, "z": 3, "img": "alexei-town-house", "path": "Belzerg → Capital → Alexei Town House", "what": "Alderp's house in the capital: a rich front, and at the back windows that haven't been mended, since nobody important sees them.", "there": "gilt, guards, stolen things among the bought ones, a kitchen on the ground floor with a loose window.", "play": "the household counts the spoons and not the paintings.", "inside": [["The Kitchen", "the window's been \"about to be repaired\" for eleven years."], ["The Collection", "something in there hums when a certain silver-haired thief is near."]], "from_": 6}, "Capital Inn": {"map": "world", "x": 56.8, "y": 36.6, "z": 3, "img": "capital-inn", "path": "Belzerg → Capital → Capital Inn", "what": "a good, plain inn near the gate, where people stay who've just been asked to leave the castle.", "there": "beds one can hear, a stew, a landlord who's seen every sort of hero go up the street and come back down.", "play": "here people take off the armour. What wasn't said at court gets said at this table.", "inside": [["The Corner Table", "wine rings, knife marks, a view of the castle one's just been asked to leave."], ["The Yard", "carts at dawn, a groom who's seen all sorts of farewells and turns to his horse."]], "from_": 6}, "Gemstone Shop": {"map": "world", "x": 53.0, "y": 36.4, "z": 3, "img": "gemstone-shop", "path": "Belzerg → Capital → Gemstone Shop", "what": "velvet, lamps, and a bell on the door that rings differently for people who can pay.", "there": "rings, charms, magic stones, manatite in a case with its own guard.", "play": "they smile at Darkness and follow Kazuma round. Whoever buys a ring here is a rumour by evening.", "inside": [["The Case", "manatite, one guard, two locks, and a price without a number on it."], ["The Workbench", "a lens, tweezers, a ring somebody never came back for."]], "from_": 6}, "Duxion Farm": {"map": "world", "x": 83.5, "y": 54.5, "z": 3, "img": "duxion-farm", "path": "Elroad → Duxion Farm", "what": "a farm by a river outside Elroad's capital, where ducklings with leeks on their backs are bred. Fluffy, trusting, and worth more experience than a dragon's cousin.", "there": "ponds, a fence, a shop with plush ones, a big sign: NOT FOR ADVENTURERS.", "play": "the hardest fight in the world: nothing here defends itself, and everyone's level could go up.", "inside": [["The Near Pond", "the tame ones. They sit on your feet."], ["The Shop", "plush ducks, duck biscuits, a donations box for the ones that were lost."]], "from_": 10}, "Brydle City": {"map": "world", "x": 73.5, "y": 79.0, "z": 1, "img": "brydle-city", "path": "Beyond → Brydle → Brydle City", "what": "the dragon knights' city, inside a white wall so high that arrows get tired. Its crest is a white dragon.", "there": "landing roofs, streets swept by wings, a palace with balconies one could climb down from, if one were that sort of princess.", "play": "proud, exact, cold in the evening. Ask about the youngest dragon knight there ever was and the inn goes quiet.", "inside": [["The Wall", "white so that the marks show. They're washed off each night."], ["The Balcony", "ivy, trained very strong on one side. The gardener's never been asked about it."]], "from_": 14}, "Ruins of Noise": {"map": "world", "x": 17.0, "y": 17.0, "z": 1, "img": "ruins-of-noise", "path": "Beyond → Ruins of Noise", "what": "what's left of the cleverest country there was. It built a fortress on legs against the Demon King, and that was the first thing the fortress walked over.", "there": "slag, flowers, straight roads, one row of eight round holes a hundred paces apart that goes right through the palace.", "play": "everything here was once a good idea.", "inside": [["The Palace", "half of it. The throne's in the other half."], ["The Workshop", "a cot, eleven hundred cups, a wall of drawings of girls with cat ears, labelled WEAPONS PLAN."]], "from_": 5}, "Nightless City": {"map": "world", "x": 53.0, "y": 51.5, "z": 2, "img": "nightless-city", "path": "Belzerg → Nightless City", "what": "a dungeon run like a fairground, with coloured lamps and an entry fee, in pairs only. Nobody's ever died in it and nobody's ever finished it. The list calls it \"impregnable\".", "there": "glue, mirrors, a haunted corridor, a room of cockroaches for no reason but malice, and then a hall of glowing fairies, very lovely, where one's supposed to say something nice.", "play": "it doesn't try to hurt you, it tries to embarrass you. A pair that's quarrelling is lost at the second door. Keep it to blushing.", "inside": [["The Last Door", "opens when both have told the truth about each other. It's hardly ever been used."]], "from_": 3}, "Labyrinth of Desire": {"map": "world", "x": 59.5, "y": 30.5, "z": 3, "img": "labyrinth-of-desire", "path": "Belzerg → Labyrinth of Desire", "what": "a labyrinth that belongs to an old succubus, once of the café in Axel, who's retired and bored. It only does anything if two go in.", "there": "soft carpet, pink lamps, notices on the walls that tell a pair what to do before the next door opens.", "play": "comedy of manners: hold hands; praise three things; dance; feed each other the soup. She lets anyone out who asks, and is cross for a day. Never more than that on the page.", "inside": [["The First Room", "two chairs, one cushion, a notice: SHARE."], ["Her Parlour", "slippers, knitting, a wall of thank-you letters from couples who've been married forty years."]], "from_": 9}, "Underground Research Facility": {"map": "world", "x": 39.0, "y": 67.0, "z": 2, "img": "underground-research-facility", "path": "Belzerg → Underground Research Facility", "what": "mossy ruins with a golem in front, built by the Doctor from Japan a few days after he arrived, to look properly ancient. Underneath it's a laboratory with lifts.", "there": "a Titan Golem that takes its job seriously, corridors, vaults full of things from home that nobody here can name: a fan, a rice cooker, forty robots that were to be maids.", "play": "the monsters are real and the treasure's junk, unless one's from Japan, and then one cries a bit over an electric fan.", "inside": [["The Entrance", "the moss is painted on."], ["The Maid Works", "forty in a row. They curtsy when the power's on, and then they ask for a master, and won't take no."]], "from_": 4}, "Secret Research Facility": {"map": "world", "x": 40.5, "y": 70.0, "z": 3, "img": "secret-research-facility", "path": "Belzerg → Underground Research Facility → Secret Research Facility", "what": "under the laboratory, the real laboratory: neon tubes, tanks, benches that build golems all by themselves.", "there": "a production line, glass cylinders, a console with a red button and a note: DON'T (seriously).", "play": "whatever's made here is finished, brilliant and pointless. If it's switched on, it goes on till it's out of parts.", "inside": [["The Line", "arms, belts, sparks; golem number one, again."], ["The Console", "the red button's got a cardboard box over it, and the box has been lifted, often."]], "from_": 4}, "Old Road": {"map": "town", "x": 93.0, "y": 88.0, "z": 2, "img": "old-road", "path": "Belzerg → Axel → Old Road", "what": "a paved road out of Axel that goes to a town nobody lives in any more. Grass in the joints, small beasts on the warm stones.", "there": "a milestone with the name knocked off, brambles, beginners with sticks.", "play": "the first walk outside for anyone who's just got a card. Nothing here kills you if you're two.", "inside": [["The Milestone", "AXEL 1. The other side's been chiselled off."], ["The Bridge", "three planks and a slime that takes toll in biscuits."]]}, "Neighbourhood Ruins": {"map": "world", "x": 47.5, "y": 74.0, "z": 2, "img": "neighbourhood-ruins", "path": "Belzerg → Neighbourhood Ruins", "what": "the town next door, dead so long that Axel's forgotten why. Walls without roofs, doors without houses.", "there": "ivy, kobolds, a dry fountain, drains that are still in working order and still on Axel's accounts.", "play": "a good place to practise, and a poor place to wonder where the goblins keep coming from.", "inside": [["The Cellars", "one has a tunnel in it that wasn't dug by people."]]}, "Underground Sewers": {"map": "town", "x": 60.0, "y": 86.0, "z": 2, "img": "underground-sewers", "path": "Belzerg → Axel → Underground Sewers", "what": "Axel's drains, centuries old, well built, and inhabited.", "there": "brick vaults, a walkway one boot wide, a storeroom with spare pipes from the founders' time, toads that have moved in where it's warm.", "play": "whoever takes this job needed the money. Aqua's offended when it's suggested, and it's clean where she's been.", "inside": [["The Storeroom", "pipes from the founders' time, greased, numbered, with a rat who's evidently in charge."], ["The Big Vault", "pillars, warm mist, toads up to their eyes."]]}, "Goblin Cave": {"map": "world", "x": 52.0, "y": 63.5, "z": 2, "img": "goblin-cave", "path": "Belzerg → Goblin Cave", "what": "tunnels dug by Assault Ants and taken over by goblins, who've made a kingdom of it: homes, a treasury, a barracks, a throne room with a corridor of guards at each corner.", "there": "cooking smells, drums, stolen washing; in the depths rooms joined by portals, where a lich does research nobody's allowed to ask about.", "play": "they're not stupid. They post sentries, they set traps, and they've got a queen who does the thinking.", "inside": [["The Treasury", "spoons, wheels, one good sword, forty left boots."], ["The Depths", "jars, notes, a voice that says \"Close the door, there's a draught.\""]], "from_": 4}, "Mystery Tower": {"map": "town", "x": 92.0, "y": 31.0, "z": 2, "img": "mystery-tower", "path": "Belzerg → Axel → Mystery Tower", "what": "a crooked tower that stood on an empty field one morning. It's got a magic stone in its belly and shows people what they're afraid of.", "there": "stairs that change their minds, tiles that turn you round, floors where no skill works; monsters that aren't there and hit you all the same.", "play": "each one meets something else. Strong men come out white and tell of a rabbit. Never make fun of what somebody else's floor had on it.", "inside": [["The Ground Floor", "dark. One hears one's own steps, and then a few more."], ["The Top", "small, dusty, a stone that shines, and nothing there to be afraid of. Most people find that the worst."]], "from_": 4}, "Shangri-La": {"map": "world", "x": 11.0, "y": 45.0, "z": 1, "img": "shangri-la", "path": "Belzerg → Shangri-La", "what": "an everlasting spring of pavilions, lakes and peach trees in the western wastes. Everything's made by hand: the water's glass, the blossom's glued on.", "there": "dolls that pour tea, dolls that fish, sooner or later a doll with your face; and a master who's lonely and calls it art.", "play": "one's treated beautifully and isn't let go easily. What's real here is whatever's a bit ugly.", "inside": [["The Tea Pavilion", "cups glued to saucers. The one that isn't is his."], ["The Workshop", "drawers of hands, a row of faces drying, an empty chair with your name on a slip of paper."]], "from_": 6}, "Island in the Sky": {"map": "world", "x": 65.5, "y": 65.0, "z": 1, "img": "island-in-the-sky", "path": "Above Belzerg → Island in the Sky", "what": "rock, ruins and trees in the clouds, held up by more magic than there ought to be, and empty for centuries.", "there": "golems that go on watering dead gardens, beasts that have forgotten the ground, a temple with an altar for seven stones, and rooms that test people one after another.", "play": "don't let Megumin near the edge. Don't let her near the middle either.", "inside": [["The Altar", "seven hollows. A wish is supposed to be in it for whoever fills them all."], ["The Ten Rooms", "a slab takes your hand and your name, and then it's particular about the order."]], "from_": 8}, "Great Tree Labyrinth": {"map": "world", "x": 33.0, "y": 48.0, "z": 1, "img": "great-tree-labyrinth", "path": "Belzerg → Great Tree Labyrinth", "what": "a tree as big as a town, grown from a seed off a giant tortoise's back. It's drunk the land around it dry.", "there": "passages of root and bark, plants that eat, old scaffolding from people who thought they could harvest here.", "play": "herbs worth a fortune and vines that know it. Fire's a bad idea. Everybody's told that twice, and one person three times.", "inside": [["The Roots", "wet, blue-lit, things with too many legs that are only shy."], ["The Crown", "wind, sun, a harvesters' hut with the kettle still on its hook."]], "from_": 7}, "Magic-Sealer Cave": {"map": "world", "x": 35.5, "y": 34.5, "z": 2, "img": "magic-sealer-cave", "path": "Belzerg → Magic-Sealer Cave", "what": "a cave in which no magic works. The Crimson clan, of all people, uses it as a gym.", "there": "glowing slabs, red shrine gates the clan put up because they look good, wooden swords, at the bottom a crystal as big as a house.", "play": "Arch-wizards with sticks. Whoever's trained with a sword is a god here for an afternoon.", "inside": [["The Four Side Passages", "one beast each and one lever each. The clan keeps a league table."], ["The Crystal Hall", "one hears one's own heart. A visitors' book, every name with a title."]], "from_": 5}, "Bottomless Labyrinth": {"map": "world", "x": 60.0, "y": 50.0, "z": 1, "img": "bottomless-labyrinth", "path": "Belzerg → Bottomless Labyrinth", "what": "a dungeon of the old school: stone, torches, stairs down, and nobody knows how many.", "there": "halls, pits, monsters by the floor, chalk marks of thieves who keep their hideouts in the parts that others are afraid of.", "play": "count your torches, halve them, turn round. On the good floors somebody's hung up a curtain and lives there.", "inside": [["Floor Seven", "curtains, a stove, a price list. Thieves live here and pay each other rent."], ["Below Twenty", "no chalk, no dust. Somebody's sweeping."]], "from_": 6}, "Mysterious Big Pit": {"map": "world", "x": 63.0, "y": 55.5, "z": 2, "img": "mysterious-big-pit", "path": "Belzerg → Mysterious Big Pit", "what": "a hole. Round, deep, warm air coming up. It's on the maps with a question mark, and the question mark's been there longest.", "there": "an edge, a rope from somebody else, ledges with doors.", "play": "everyone throws a stone in. It's better not to hear the answer.", "inside": [["The First Ledge", "a bench, a lunch box, a note: BACK SOON. It's old."], ["The Doors", "seven, going down. The fifth's warm to the touch."]], "from_": 8}, "Decayed Fort": {"map": "world", "x": 38.0, "y": 32.0, "z": 3, "img": "decayed-fort", "path": "Belzerg → Crimson Magic Village → Decayed Fort", "what": "a fort of logs the clan built against the Demon King's army, before they noticed that they didn't need one.", "there": "rot, crooked passages, traps set by great-grandfathers with a sense of theatre, and mechanical things that come out at night.", "play": "the walls are harmless, the floor isn't. The machines come from underneath.", "inside": [["The Great-Grandfathers' Gallery", "every trap's got a brass plate with its maker's full titles."], ["The Third Door", "machine oil on the hinges, and it's fresh."]], "from_": 5}, "Fort Underground Ruins": {"map": "world", "x": 39.5, "y": 29.0, "z": 3, "img": "fort-underground-ruins", "path": "Belzerg → Crimson Magic Village → Decayed Fort → Fort Underground Ruins", "what": "the Doctor's second store, beneath the Decayed Fort: straight, bright and full.", "there": "halls of golems in rows, a door that wants a gamer's password, consoles, and a big red button on the wall.", "play": "somebody always presses the button. It wakes the biggest thing in the store, and that's delighted to be asked.", "inside": [["The Hall Of Rows", "two hundred golems; one's facing the wrong way, and seems happier."], ["The Big Door", "up, up, down, down. After that one's in, and wishes one weren't."]], "from_": 5}, "Temple of Everlasting Summer": {"map": "world", "x": 91.0, "y": 76.0, "z": 1, "img": "temple-of-everlasting-summer", "path": "Beyond → Temple of Everlasting Summer", "what": "a temple of the fire spirits in the middle of a desert, next to a pyramid that feels upstaged.", "there": "twisted halls, portals, dried-out pilgrims who still want to see the altar, and vegetables that fled here from the kitchens of the world.", "play": "hot. Armour's a pan. Aqua's worshipped by people who've never heard of her, purely for the water.", "inside": [["The Hall Of Portals", "sand on one side, a kitchen garden on the other."], ["The Flame", "small, polite, thousands of years old. It'd like to be asked how it is."]], "from_": 8}, "Oasis of Everlasting Summer": {"map": "world", "x": 87.5, "y": 78.5, "z": 2, "img": "oasis-of-everlasting-summer", "path": "Beyond → Temple of Everlasting Summer → Oasis of Everlasting Summer", "what": "palms and water by the temple's corner, with a broken wall round it that was to have kept it for somebody.", "there": "date farmers, a well, vines, things in the reeds that come to drink and things that come for those.", "play": "truce at the water till sundown. After that it's a dining room.", "inside": [["The Well-Head", "names scratched in the stone, one of them in Japanese letters."], ["The Broken Wall", "lizards, shade, a good view of who's coming to drink."]], "from_": 8}, "Underwater Temple": {"map": "world", "x": 20.5, "y": 62.5, "z": 2, "img": "underwater-temple", "path": "Belzerg → Arcanletia → Underwater Temple", "what": "Aqua's old temple, on the floor of Arcanletia's lake. It sank because her faithful had wanted to go into grilled squid.", "there": "statues of her in every pool, pews, a bubble of old magic, and the squids, which have done well.", "play": "she's never been so moved. She'd like it raised, at once, by you.", "inside": [["The Inner Room", "opens to two short swords of the high priests. One's being used as a letter-opener."], ["The Kraken", "very old, very pious."]], "from_": 5}, "Ice Mountain": {"map": "world", "x": 38.5, "y": 52.5, "z": 2, "img": "ice-mountain", "path": "Belzerg → Snowfield Woods → Ice Mountain", "what": "deep in the snow wood, a mountain that so many sprites have settled on that it's ice right through.", "there": "blue tunnels, clefts, adventurers standing in the walls with an expression of mild surprise.", "play": "whispers carry, shouts bring down the roof. An Explosion here's a decision for everybody.", "inside": [["The Gallery Of The Surprised", "eleven adventurers in the wall; one's holding up a finger, about to say something."], ["The Throne Hollow", "flat snow, one deep print of a straw sandal."]], "from_": 2}, "Northern Land": {"map": "world", "x": 39.5, "y": 11.5, "z": 1, "img": "northern-land", "path": "Belzerg → Northern Land", "what": "Belzerg's top edge: tundra, wind, little sun, much sky.", "there": "beastfolk, snow sprites by the thousand, vegetables that have come north for the quiet, and one village.", "play": "people are few and therefore polite. Nobody's turned from a door here; the door would freeze open.", "inside": [["The Way-Posts", "painted poles, each with a pot at its foot. Take the soup, leave some wood."], ["The Long Lake", "ice that sings at night."]], "from_": 8}, "Samuidoh": {"map": "world", "x": 36.0, "y": 8.5, "z": 2, "img": "samuidoh", "path": "Belzerg → Northern Land → Samuidoh", "what": "the beastfolk's village in the far north: turf roofs, long tables, ears turning towards you before you've knocked.", "there": "fields under snow that grow the best cabbages, corn and potatoes in the kingdom, if the frost lets them; meat on hooks; children in heaps.", "play": "they talk broad, eat much and say what they think. Whoever's hungry's a guest. Whoever asks to touch the ears is told no, and how often it's been asked today.", "inside": [["The Glass Fields", "tents of something clear, in which it's May. Somebody from Axel had the idea."]], "from_": 8}, "Mount Worm": {"map": "world", "x": 33.0, "y": 13.0, "z": 2, "img": "mount-worm", "path": "Belzerg → Northern Land → Mount Worm", "what": "a volcano with snow on it, near Samuidoh, so high that one gets silly at the top.", "there": "ground that gives way, melons with muscles, caves in which people once put things that no one was ever to touch.", "play": "sealed things have labels, and the labels are worn. If it hums, leave it.", "inside": [["The Shelf Of Seals", "jars, chains, a gauntlet that's cold on hot ground. Don't read the labels aloud."], ["The Rim", "melons, steam, thin air and thinner judgement."]], "from_": 8}, "Squall's Home": {"map": "world", "x": 42.0, "y": 7.0, "z": 3, "img": "squall-s-home", "path": "Belzerg → Northern Land → Squall's Home", "what": "a cave in the snow wood where somebody lives alone on purpose: monsters come to him wherever he is, so he's gone where there's nobody else to hurt.", "there": "a tidy hearth, one cup, claw marks round the door, no insects at all, which he'd tell you is the best thing about it.", "play": "he'll send you away, kindly, twice. If you stay there's soup, and then there's a fight outside, and he's sorry.", "inside": [["The Hearth", "one stool; a second one, unfinished, behind the woodpile."], ["The Ledge Outside", "scratched rock, a broom for clearing up in the morning."]], "from_": 8}};
const SLOTS = [{"n": 1, "t": "KS-SIDE-01", "name": "Megumin's Turn", "main": 0, "d0": 0, "d1": 0, "lead": "Megumin", "src": "An Explosion, volume 1", "arc": 1, "at": "08:20. Crimson Magic Village, the Academy's leaving class", "hook": "Ten girls, one grading, and a teacher who sells his own medicine. Megumin's top of the class and hasn't eaten since yesterday. The whole village expects her to take Advanced Magic, and she's got a secret about a cloaked woman, a crater and one enormous spell.", "img": "01"}, {"n": 2, "t": "KS-SIDE-02", "name": "Yunyun's Turn", "main": 0, "d0": 0, "d1": 1, "lead": "Yunyun", "src": "An Explosion, volume 2", "arc": 1, "at": "09:10. Crimson Magic Village, then the road", "hook": "School's over. Megumin leaves with a hat, a cat and no money; Yunyun follows at exactly the distance of somebody who isn't following. Between them and Axel lie a city full of leaflets, a caravan and a demon called Arnes, who wants the cat.", "img": "01"}, {"n": 3, "t": "KS-ARC-01", "name": "The Goddess He Picked", "main": 1, "d0": 1, "d1": 43, "lead": "", "src": "Volume 1", "arc": 1, "at": "10:00. Axel, the main square", "hook": "A boy who died of fright and the goddess he picked out of spite have nothing in their pockets and a registration fee to pay. Straw beds, toads that swallow you whole, a steal that goes dreadfully wrong, flying cabbages, and at the end a knight at the gate who carries his head under his arm and is really very offended.", "img": "01"}, {"n": 4, "t": "KS-SIDE-03", "name": "The Strongest Duo", "main": 0, "d0": 1, "d1": 16, "lead": "Megumin", "src": "An Explosion, volume 3", "arc": 1, "at": "09:30. Axel, the Adventurers Guild, the other end of the hall", "hook": "The same fortnight in which Kazuma carries planks. Megumin applies to every party in Axel, and every party has seen the crater. Yunyun has written rules for a friendship that nobody's applied for.", "img": "01"}, {"n": 5, "t": "KS-SIDE-04", "name": "Dragon Slayer Megumin", "main": 0, "d0": 36, "d1": 36, "lead": "Megumin", "src": "short story", "arc": 1, "at": "10:30. The quarry outside Axel", "hook": "The civil engineer needs a boulder gone, and the Guild has recommended somebody. \"She's quite good at gone.\" Up on the rock there's a nest with something young in it that's got wings and a temper, and whoever kills even a small one may call herself something.", "img": "01"}, {"n": 6, "t": "KS-SIDE-05", "name": "Behind the Scenes", "main": 0, "d0": 42, "d1": 110, "lead": "Dust", "src": "Dust's Spin-off, volume 1", "arc": 1, "at": "11:00. The bench outside the Guild", "hook": "Dust, with a single coin and a plan for each half of it. He'll sell you a magic sword that isn't his, court a Crusader for her purse and go to jail in comfort. It's volumes 1 to 3 from the seat behind, and he'd rather you didn't ask how he learnt to use a spear.", "img": "01"}, {"n": 7, "t": "KS-ARC-02", "name": "The Winter Debt", "main": 1, "d0": 44, "d1": 86, "lead": "", "src": "Volume 2", "arc": 2, "at": "06:40. Axel, the stables", "hook": "There's ice in the bucket and forty million on the bill. Snow Sprites, and the General who loves them; a Lich who can't afford tea; a mansion that nobody wants because of a girl who likes stories. And then the earth shakes, because the fortress on eight legs is on its way, with Axel in the middle of its path.", "img": "02"}, {"n": 8, "t": "KS-SIDE-06", "name": "The Amazingly Lucky Silver-Haired Girl", "main": 0, "d0": 45, "d1": 46, "lead": "Chris", "src": "short story", "arc": 2, "at": "14:00. A corner behind the main square", "hook": "Chris comes round it at a run with a purse that isn't hers, and Aqua hanging on to her belt. The owner's a cheated beginner. The next corner's got Megumin behind it, and a cursed gem nobody will let go of.", "img": "02"}, {"n": 9, "t": "KS-SIDE-07", "name": "Megumin the Ripper", "main": 0, "d0": 48, "d1": 49, "lead": "Megumin", "src": "short story", "arc": 2, "at": "19:00. The Guild, the long table", "hook": "A man lays a sword on it. \"It belonged to Shack the Ripper. Who'd like to hold it?\" Whoever does has to cut something up. By the time Megumin has a go there isn't much furniture left, and she's the best swordsman in Axel for exactly one day.", "img": "02"}, {"n": 10, "t": "KS-SIDE-08", "name": "Aqua-sensei", "main": 0, "d0": 77, "d1": 77, "lead": "Aqua", "src": "short story", "arc": 2, "at": "11:00. Axel, a shopping street", "hook": "\"Sensei!\" A well-dressed gentleman's on his knees. The woman who can't be trusted with a bucket turns out to be the artist half the nobility's waiting for. She draws in foam and wipes it out herself.", "img": "02"}, {"n": 11, "t": "KS-SIDE-09", "name": "To Become the King of the Undead", "main": 0, "d0": 79, "d1": 79, "lead": "Wiz", "src": "short story", "arc": 2, "at": "15:00. Wiz's shop, then a cave", "hook": "In the cave is a vampire called Wolfgang Crow, with a speech ready. He says that liches are shut-ins. Wiz, who never raises her voice, says that vampires are vain. Somebody has to be referee, and it's the goddess.", "img": "02"}, {"n": 12, "t": "KS-SIDE-10", "name": "The Archpriest of Axel", "main": 0, "d0": 84, "d1": 84, "lead": "Aqua", "src": "short story", "arc": 2, "at": "10:00. The house of Tranzam, Noble Quarter", "hook": "Drawers open by themselves. The late Lord Pickles choked on jelly and isn't gone yet, and he's got a list: one good bottle, one last look round, and a diary behind a false wall that must be burnt before his wife finds it.", "img": "02"}, {"n": 13, "t": "KS-SIDE-11", "name": "The Crimson Clan Is Highly Intelligent", "main": 0, "d0": 85, "d1": 85, "lead": "Megumin", "src": "short story", "arc": 2, "at": "16:00. The mansion, rain on the windows", "hook": "\"Best of eleven!\" for the fourth time. He's winning and she pays in flicks on the wrist. Then somebody knocks. Double or quits: who's at the door? She's got reasons, he's got reasons, and nobody's opening it.", "img": "02"}, {"n": 14, "t": "KS-ARC-03", "name": "The Trial and the Mask", "main": 1, "d0": 87, "d1": 140, "lead": "", "src": "Volume 3", "arc": 3, "at": "08:00. A cell in the middle of Axel", "hook": "He saved the town and is accused of blowing up a lord's house. A prosecutor, a bell that rings when you lie, and friends who come to rescue him every night, badly. Then a dungeon that breeds little bombs with a mask on, a demon who sees through everybody, and Darkness, meeting a suitor who's worryingly nice.", "img": "03"}, {"n": 15, "t": "KS-SIDE-12", "name": "A Crusader to Protect", "main": 0, "d0": 100, "d1": 104, "lead": "Darkness", "src": "short story", "arc": 3, "at": "09:00. The mansion, breakfast", "hook": "Darkness has a quest sheet with something on it that's got feelers, and isn't looking at anybody. She stands in front of the others, and next morning she can't open a jam jar. The whole town would like to protect her. She hates it.", "img": "03"}, {"n": 16, "t": "KS-SIDE-13", "name": "Axel's Explosive Detective", "main": 0, "d0": 108, "d1": 111, "lead": "Megumin", "src": "short story", "arc": 3, "at": "07:30. The front door, snow", "hook": "A policeman with a warrant has been standing there for ten minutes. Explosions in the hills, daily, just after hers. So Megumin puts on a detective's hat and accuses, one after another, everybody she's ever quarrelled with.", "img": "03"}, {"n": 17, "t": "KS-SIDE-14", "name": "The Counselling Corner", "main": 0, "d0": 112, "d1": 128, "lead": "Vanir", "src": "Consulting with this Masked Devil, chapter 1", "arc": 3, "at": "09:00. The Guild, a small table by the stairs", "hook": "A masked gentleman takes one thousand eris and tells you the truth. All of it. Hopeful lovers, a receptionist, a girl who'd like a friend. What he lives on is the look on their faces.", "img": "03"}, {"n": 18, "t": "KS-SIDE-15", "name": "The Demon King's Generals Are Busy", "main": 0, "d0": 113, "d1": 118, "lead": "Aqua", "src": "short story", "arc": 3, "at": "11:00. The mansion's sofa, then the market", "hook": "\"There are two generals of the Demon King in this town and everybody says good morning to them.\" Aqua shadows one of them for a week. By the evening she's got the stall opposite and they've both sold out.", "img": "03"}, {"n": 19, "t": "KS-SIDE-16", "name": "Aqua Spreads the Word", "main": 0, "d0": 119, "d1": 119, "lead": "Aqua", "src": "short story", "arc": 3, "at": "13:00. Axel's busiest street", "hook": "Two hundred leaflets and a goddess with stage fright. Chris, who prays to somebody else, or says so, explains to the passers-by what this goddess is like. Warmly. Rather well informed.", "img": "03"}, {"n": 20, "t": "KS-SIDE-17", "name": "Crusader of the Sleeping Forest", "main": 0, "d0": 120, "d1": 120, "lead": "Darkness", "src": "short story", "arc": 3, "at": "08:00. The edge of the forest", "hook": "\"Kazuma, I'd like you to hit me.\" \"Good morning to you too.\" Whoever hears the singing in the wood falls asleep where they stand, so one goes in pairs and slaps each other awake. The siren isn't hunting. She's practising.", "img": "03"}, {"n": 21, "t": "KS-SIDE-18", "name": "Explosion Is Art", "main": 0, "d0": 123, "d1": 123, "lead": "Megumin", "src": "short story", "arc": 3, "at": "10:00. A side street, a painter on his knees", "hook": "Klein Gilbert has painted everything that explodes and would now like the original. What's missing is a subject. Too small. Too brown. The Eris Church, yes! Then comes an upstart's house, and the builders he never paid.", "img": "03"}, {"n": 22, "t": "KS-SIDE-19", "name": "Salted Rice for Supper", "main": 0, "d0": 124, "d1": 124, "lead": "Darkness", "src": "short story", "arc": 3, "at": "17:00. The mansion's garden", "hook": "Darkness has lost her temper in words no noble lady knows, and Kazuma's asked for an encore. A duel, then, and two people on the sofa with a bet on it. Loser gets rice with salt.", "img": "03"}, {"n": 23, "t": "KS-SIDE-20", "name": "A Game One Really Ought to Know", "main": 0, "d0": 126, "d1": 126, "lead": "Kazuma", "src": "short story", "arc": 3, "at": "18:30. The mansion, the living room", "hook": "He comes in, and three people who've been whispering crouch down one behind the other. It's a game. Everybody knows it. Really? He doesn't? The rules grow while they're explaining them.", "img": "03"}, {"n": 24, "t": "KS-SIDE-21", "name": "A Friend with a Pale Complexion", "main": 0, "d0": 127, "d1": 127, "lead": "Aqua", "src": "short story", "arc": 3, "at": "20:00. The Guild, not the window table", "hook": "\"This is Carmilla! We met just now! She's shy!\" The whole table understands within a minute. Aqua orders garlic bread for two and gives her new friend a holy charm.", "img": "03"}, {"n": 25, "t": "KS-SIDE-22", "name": "A Meeting with a White Tiger", "main": 0, "d0": 129, "d1": 133, "lead": "Aqua", "src": "short story", "arc": 3, "at": "09:00. The woods north of Axel", "hook": "A bounty on a white tiger that's never hurt anybody. Something white steps between them and a set of teeth, lays a small bundle at Aqua's feet and goes to sleep. It's a cub, and it's ill.", "img": "03"}, {"n": 26, "t": "KS-SIDE-23", "name": "Violent Crimson Stream", "main": 0, "d0": 135, "d1": 137, "lead": "Yunyun", "src": "short story", "arc": 3, "at": "10:00. The Guild, a girl behind her soup", "hook": "A winter storm's rolling towards Axel with a great spirit in the middle of it, and two Crimson wizards could turn it back. One feels passed over. The other's been invited to something and has brought sandwiches for sixty.", "img": "03"}, {"n": 27, "t": "KS-SIDE-24", "name": "The Undead Ruler of the Neighbourhood Association", "main": 0, "d0": 138, "d1": 138, "lead": "Wiz", "src": "short story", "arc": 3, "at": "21:00. The cemetery", "hook": "The neighbours' test of courage: once round, with somebody jumping out. \"Who's brought a REAL one?\" Aqua's volunteered Wiz, and Wiz doesn't think that she's frightening.", "img": "03"}, {"n": 28, "t": "KS-SIDE-25", "name": "A Proper Mage", "main": 0, "d0": 140, "d1": 140, "lead": "Megumin", "src": "short story", "arc": 3, "at": "18:00. The Guild", "hook": "\"I'd like to see a real wizard for once,\" says Kazuma, to a wizard. She draws a circle, sets a cauldron in it, chants, and makes a really very good stew. Eleven colleagues feel that their honour's at stake.", "img": "03"}, {"n": 29, "t": "KS-ARC-04", "name": "The City of Water", "main": 1, "d0": 141, "d1": 172, "lead": "", "src": "Volume 4", "arc": 4, "at": "11:00. The mansion, the heated table", "hook": "Rich, warm, and nobody will fetch the tea. A dream shop with a discreet door, a wager, and a holiday: Arcanletia, city of hot springs, where every single inhabitant has a form for you to sign. The water's turning, and the gentleman who complains about the soup isn't a gentleman.", "img": "04"}, {"n": 30, "t": "KS-SIDE-26", "name": "Crimson-Eyed Rookie Killer", "main": 0, "d0": 142, "d1": 149, "lead": "Megumin", "src": "short story", "arc": 4, "at": "10:00. A pet shop with a cage in the window", "hook": "A Beginner's Bane, eating fruit. It's sold already, to a noble who'd like to hunt it in his park. Megumin comes every day with a Kiri. On the last day it doesn't get up.", "img": "04"}, {"n": 31, "t": "KS-SIDE-27", "name": "A Letter for Darkness", "main": 0, "d0": 144, "d1": 144, "lead": "Darkness", "src": "short story", "arc": 4, "at": "10:30. The mansion, upstairs", "hook": "A letter with a crest. He ought to have knocked. She can't scream because of the others, somebody's on the stairs, and each of his good ideas makes it worse: hand, cupboard, both of them in it.", "img": "04"}, {"n": 32, "t": "KS-SIDE-28", "name": "An Ovation for the Mad-Dog Mage", "main": 0, "d0": 150, "d1": 150, "lead": "Megumin", "src": "short story", "arc": 4, "at": "13:00. The Guild's door", "hook": "He opens it and forty people say: \"Thank goodness, her guardian.\" A veteran from out of town has called somebody short, and she's given him her will to hold. It says that whoever's holding this did it.", "img": "04"}, {"n": 33, "t": "KS-ARC-05", "name": "The Crimson Village", "main": 1, "d0": 173, "d1": 184, "lead": "", "src": "Volume 5", "arc": 5, "at": "09:00. The mansion, a silence", "hook": "Yunyun stands on the carpet, scarlet, with a letter from home and a request that makes four people put their cups down at once. It turns out to be the first chapter of somebody's novel. The Crimson village really is under siege, though. The village is treating the siege as entertainment. Bows with a flourish, a tailor with opinions, Megumin's family and its empty larder, and something in the woods that eats weapons.", "img": "05"}, {"n": 34, "t": "KS-ARC-06", "name": "The Princess and the Thief", "main": 1, "d0": 185, "d1": 211, "lead": "", "src": "Volume 6", "arc": 6, "at": "09:00. The mansion's hall", "hook": "Darkness is on her knees, begging all of them to say no. A princess would like to hear adventures told, and somebody tells them well. A ball, a bottle, a man who isn't allowed to go home, and a thief on the castle roof who needs an assistant.", "img": "06"}, {"n": 35, "t": "KS-SIDE-29", "name": "Enjoy These Herbicide-Free Vegetables", "main": 0, "d0": 185, "d1": 185, "lead": "Aqua", "src": "short story", "arc": 6, "at": "08:00. Axel, the market", "hook": "A leaflet: VEGETABLES, HALF PRICE. They've been sedated, says Aqua, that's why. It's wearing off. By eleven the carrots are over the wall and the onions have taken a hostage.", "img": "06"}, {"n": 36, "t": "KS-SIDE-30", "name": "Beware of Impersonators", "main": 0, "d0": 186, "d1": 192, "lead": "Kazuma", "src": "short story", "arc": 6, "at": "12:00. A street in Axel", "hook": "A real hero stops Kazuma. \"I'm looking for a certain Satou Kazuma.\" His name's Zatou Ozuma, and he's been slapped in every inn from here to Arcanletia. Kazuma says he's called Tanaka.", "img": "06"}, {"n": 37, "t": "KS-SIDE-31", "name": "Spring Scenery", "main": 0, "d0": 187, "d1": 187, "lead": "Aqua", "src": "short story", "arc": 6, "at": "09:00. The mansion, then a hill", "hook": "\"The cherry trees are in bloom! Get UP!\" In this world they'd bite, he's sure of it. They don't. They're exactly like at home, and for a second he hasn't got an answer.", "img": "06"}, {"n": 38, "t": "KS-ARC-07", "name": "The Runaway Bride", "main": 1, "d0": 212, "d1": 262, "lead": "", "src": "Volume 7", "arc": 7, "at": "10:00. The mansion, an open window", "hook": "A letter that Darkness reads standing up and puts away. An egg that costs more than a house. A hydra in the lake with a debt attached to it, and then she's gone, and there's a wedding dress, and a church door that somebody's got to kick in, in front of everybody.", "img": "07"}, {"n": 39, "t": "KS-SIDE-32", "name": "Righting Wrongs", "main": 0, "d0": 214, "d1": 222, "lead": "Vanir", "src": "Consulting with this Masked Devil, chapter 2", "arc": 7, "at": "10:00. Axel, the south gate", "hook": "A young lady called Alice, blonde, brave, with a very large sword and a masked servant, is looking for evil. Everybody knows who she is. The whole town kindly pretends to be wicked for a week, and one of them isn't pretending.", "img": "07"}, {"n": 40, "t": "KS-SIDE-33", "name": "Goddess Number Two", "main": 0, "d0": 243, "d1": 262, "lead": "Dust", "src": "Dust's Spin-off, volume 2", "arc": 7, "at": "14:00. A bench, and an uninvited guest", "hook": "Dust died once, for an afternoon, and somebody was kind to him. He'd like to know what for. It needs a girl who has no friends, a trip to a town full of leaflets, and a rolling sphere that takes away everybody's will to get up.", "img": "07"}, {"n": 41, "t": "KS-SIDE-34", "name": "The Troublemakers of Axel", "main": 0, "d0": 261, "d1": 263, "lead": "Kazuma", "src": "short story", "arc": 7, "at": "09:00. The Guild, a list on the door", "hook": "\"Would the FOLLOWING adventurers please report.\" An inspector's coming from headquarters. It'd be best to do something harmless, properly. Toads. Aqua has a basket of little snakes with her.", "img": "07"}, {"n": 42, "t": "KS-ARC-08", "name": "Two Churches, One Festival", "main": 1, "d0": 263, "d1": 316, "lead": "", "src": "Volume 8", "arc": 8, "at": "15:00. The garden, cicadas", "hook": "A girl with a scar on her cheek would like to ask a favour, and he knows, and she knows he knows. A festival for two goddesses with one budget, a suit of armour that only wants to be worn by somebody nice, and an adviser who shouldn't have been given a budget.", "img": "08"}, {"n": 43, "t": "KS-SIDE-35", "name": "The Devil and the Forbidden Book", "main": 0, "d0": 265, "d1": 265, "lead": "Vanir", "src": "short story", "arc": 8, "at": "23:30. The alley behind Wiz's shop", "hook": "A queue in long coats, not looking at one another. A picture book's being released, one copy each. Those at the front open theirs, and there's a groan of a kind he's never heard.", "img": "08"}, {"n": 44, "t": "KS-SIDE-36", "name": "An Interest in a Lady", "main": 0, "d0": 266, "d1": 280, "lead": "Vanir", "src": "Consulting with this Masked Devil, chapter 3", "arc": 8, "at": "09:00. The Guild, counter two", "hook": "He brings her coffee. He's noticed her new hairpin. Luna's overworked and no fool, Vanir's got no heart and good manners, and it takes a fortnight to ripen a hope before one bites into it.", "img": "08"}, {"n": 45, "t": "KS-SIDE-37", "name": "The Best Mage in Town", "main": 0, "d0": 267, "d1": 267, "lead": "Megumin", "src": "short story", "arc": 8, "at": "16:00. The Plains, on somebody's back", "hook": "She's spent her Explosion on a view, and now there are kobolds. Eleven of them. In the queue at the gate somebody's boasting, somebody says \"best mage in town\", and Yunyun turns round.", "img": "08"}, {"n": 46, "t": "KS-SIDE-38", "name": "VS! Yunyun against Megumin", "main": 0, "d0": 270, "d1": 270, "lead": "Yunyun", "src": "short story", "arc": 8, "at": "09:00. The mansion, the morning after a sleepover", "hook": "Yunyun says, meaning nothing by it, that she's ahead on points. Five rounds, then. Who frightens children less. Who's better at chess. Who can walk past a police station.", "img": "08"}, {"n": 47, "t": "KS-SIDE-39", "name": "Amical Concern", "main": 0, "d0": 283, "d1": 283, "lead": "Darkness", "src": "short story", "arc": 8, "at": "11:00. A hedge opposite the Eris Church", "hook": "\"Chris is behaving oddly,\" whispers Darkness. \"She's been doing good deeds.\" Three people follow her, and each of them's sure of something different. She really can't explain it.", "img": "08"}, {"n": 48, "t": "KS-SIDE-40", "name": "Rain for This Withered Land", "main": 0, "d0": 286, "d1": 286, "lead": "Aqua", "src": "short story", "arc": 8, "at": "10:00. The fields south of Axel", "hook": "A special request, for Aqua by name. The ground's cracking and the farmers have put up an altar with forty bottles on it. She's going to do it properly, with words that are old, and for a minute it's quite still.", "img": "08"}, {"n": 49, "t": "KS-SIDE-41", "name": "On a Certain Midsummer's Night", "main": 0, "d0": 298, "d1": 298, "lead": "Aqua", "src": "short story", "arc": 8, "at": "22:00. The Guild, one candle", "hook": "Too hot to sleep, so: ghost stories. His frightens nobody. Then Aqua says that she'll tell something from work.", "img": "08"}, {"n": 50, "t": "KS-SIDE-42", "name": "The New Elite Thief Gang", "main": 0, "d0": 316, "d1": 323, "lead": "Megumin", "src": "Bonus Story, volume 1", "arc": 8, "at": "09:30. The mansion, a poster with a mask on it", "hook": "Megumin admires the masked thieves. She founds a gang to support them, with a clubhouse in the best street, badges, and a princess as its lowest rank. The thieves' boss sits next to her at breakfast and says nothing.", "img": "08"}, {"n": 51, "t": "KS-SIDE-43", "name": "Other People's Dreams", "main": 0, "d0": 316, "d1": 341, "lead": "Dust", "src": "Dust's Spin-off, volume 3", "arc": 8, "at": "11:00. Vanir's table", "hook": "A mask that lets you be somebody else, a job as bodyguard to a princess who mustn't know, and a night in a dream on a white dragon. Everything in this story's lent, and he gives all of it back.", "img": "08"}, {"n": 52, "t": "KS-ARC-09", "name": "The Red-Haired Wanderer", "main": 1, "d0": 317, "d1": 341, "lead": "", "src": "Volume 9", "arc": 9, "at": "18:00. A crater, a hot wind", "hook": "She's on somebody's back and says that one day she'll tell him why it had to be that spell. There's smoke at the front, a red-haired woman in the hot spring who's nice to talk to, and a black cat that's got two owners.", "img": "09"}, {"n": 53, "t": "KS-SIDE-44", "name": "The Power of the Crimson Demons", "main": 0, "d0": 322, "d1": 322, "lead": "Yunyun", "src": "short story", "arc": 9, "at": "15:00. A back street, behind a wall", "hook": "Megumin's got a black dress on and her hair up, and has been to the theatre by herself. Now she's going into the police station of her own free will. Her two guardians hold out for an hour.", "img": "09"}, {"n": 54, "t": "KS-ARC-10", "name": "The Kingdom of Casinos", "main": 1, "d0": 342, "d1": 364, "lead": "", "src": "Volume 10", "arc": 10, "at": "10:00. The mansion", "hook": "He's asking everybody where one finds a wild Dullahan these days. A princess needs an escort to a country that's one large casino, a prince won't lend her a coin, a prime minister isn't what he looks like, and there's a dragon that nobody's put on the bill.", "img": "10"}, {"n": 55, "t": "KS-SIDE-45", "name": "The Gang Strikes Back", "main": 0, "d0": 342, "d1": 343, "lead": "Kazuma", "src": "Bonus Story, volume 1", "arc": 10, "at": "22:00. A roof with somebody else on it", "hook": "A Lowly Assistant, his Chief, and a masked third person whose eyes glow in the dark. This is where Megumin learns who the brigade is. She's proud, and a little hurt.", "img": "10"}, {"n": 56, "t": "KS-SIDE-46", "name": "The Boss of Cell Block Three", "main": 0, "d0": 342, "d1": 364, "lead": "Dust", "src": "Dust's Spin-off, volume 4", "arc": 10, "at": "12:00. The Guild, somebody in tears", "hook": "A small demon from the Café has gone to Elroad to make her fortune and been locked up. Dust breaks in, breaks out and plays one honest game of cards in his life, against a prince.", "img": "10"}, {"n": 57, "t": "KS-SIDE-47", "name": "Protection", "main": 0, "d0": 342, "d1": 352, "lead": "Vanir", "src": "Consulting with this Masked Devil, chapter 4", "arc": 10, "at": "10:00. The street behind the Café", "hook": "Six people sell the same fear to the same five shops, and each of them thinks he's the only one. Somebody hires Vanir.", "img": "10"}, {"n": 58, "t": "KS-ARC-11", "name": "Little Sisters", "main": 1, "d0": 365, "d1": 391, "lead": "", "src": "Volume 11", "arc": 11, "at": "16:00. The Royal Castle, flags out", "hook": "For once they're for them. A lifetime of roast goose and no goodbye. Then he's thrown out for his own good, breaks into his own house, and Komekko comes to stay, who's got a sister that's a hero, she's told, and an appetite. All of Axel behaves itself.", "img": "11"}, {"n": 59, "t": "KS-SIDE-48", "name": "The Strongest Skill", "main": 0, "d0": 365, "d1": 365, "lead": "Megumin", "src": "short story", "arc": 11, "at": "21:00. The Royal Castle, a banquet", "hook": "The princess killed the dragon with one stroke, and the stroke's called Sacred Explode. Explode, says Megumin. Doesn't that remind you of something? By midnight half the court believes it.", "img": "11"}, {"n": 60, "t": "KS-SIDE-49", "name": "For Lady Iris's Sake", "main": 0, "d0": 366, "d1": 366, "lead": "Darkness", "src": "short story", "arc": 11, "at": "10:00. The castle courtyard", "hook": "Claire and Darkness, with drawn swords, both very polite. Iris only wanted to praise them. One of them can hit, the other can't be knocked down. It could take until spring.", "img": "11"}, {"n": 61, "t": "KS-SIDE-50", "name": "The Dangers of That Skill", "main": 0, "d0": 368, "d1": 368, "lead": "Kazuma", "src": "short story", "arc": 11, "at": "20:00. A ballroom, the edge of it", "hook": "He can read lips now, and one shouldn't. \"What about those two over there?\" says Aqua. A young count's paying Darkness compliments he can't say aloud.", "img": "11"}, {"n": 62, "t": "KS-SIDE-51", "name": "Oranges", "main": 0, "d0": 388, "d1": 389, "lead": "Megumin", "src": "short story", "arc": 11, "at": "10:00. The mansion's lawn", "hook": "Two Crimson wizards with their eyes shut, muttering, and Komekko with a basket of oranges, out of everybody's hands. He teaches her a completely useless spell from an old game.", "img": "11"}, {"n": 63, "t": "KS-ARC-12", "name": "The Knight's Lullaby", "main": 1, "d0": 392, "d1": 410, "lead": "", "src": "Volume 12", "arc": 12, "at": "11:00. The mansion's hall", "hook": "A small voice says \"Mama\", and Darkness drops a plate. It's tax season, the most dangerous one. Handcuffs with no key, a question on a dark night that gets an honest answer, and children who fall ill because they're gifted.", "img": "12"}, {"n": 64, "t": "KS-SIDE-52", "name": "The Unbelievably Lucky Silver-Haired Thief", "main": 0, "d0": 394, "d1": 394, "lead": "Chris", "src": "short story", "arc": 12, "at": "20:00. The Guild, everybody standing on benches", "hook": "\"Who's luckier, really, Chris or Kazuma?\" Neither of them has ever lost at rock-paper-scissors. A hundred rounds, then, and the loser takes something off: gloves, a cloak, a boot. It's November.", "img": "12"}, {"n": 65, "t": "KS-SIDE-53", "name": "A Noble Girl's Popped Up", "main": 0, "d0": 409, "d1": 409, "lead": "Darkness", "src": "short story", "arc": 12, "at": "08:00. Breakfast", "hook": "\"You used to have such dignity,\" said Megumin yesterday. Today there's a lady at the table, in silk, with a fan, who enquires after everybody's rest. It's Darkness. She's making a point.", "img": "12"}, {"n": 66, "t": "KS-ARC-13", "name": "The Lich's Proposal", "main": 1, "d0": 411, "d1": 432, "lead": "", "src": "Volume 13", "arc": 13, "at": "10:00. The mansion's door", "hook": "Wiz, with a letter, and paler than usual. Somebody has written to say that he wants to meet her, alone, as he's always wanted to. Axel understands: a proposal! There's a turtle to be fed, a dress to be bought, and a very old rival who means something else entirely.", "img": "13"}, {"n": 67, "t": "KS-SIDE-54", "name": "The Promise", "main": 0, "d0": 411, "d1": 474, "lead": "Dust", "src": "Dust's Spin-off, volume 5", "arc": 13, "at": "09:00. Axel, the gate", "hook": "A girl in white has walked through three countries, is hungry, and is looking for a man called Rein. There's no one of that name here, says Dust, and pays for her breakfast. She's a dragon. She waited.", "img": "13"}, {"n": 68, "t": "KS-SIDE-55", "name": "A Real Magic Item", "main": 0, "d0": 414, "d1": 414, "lead": "Kazuma", "src": "short story", "arc": 13, "at": "11:00. A stall on the market", "hook": "A travelling dealer's got magic things that WORK, and nobody in Axel's prepared for it. For once he'd like to give them something nice.", "img": "13"}, {"n": 69, "t": "KS-SIDE-56", "name": "The Winter Moon Is ...", "main": 0, "d0": 426, "d1": 426, "lead": "Yunyun", "src": "short story", "arc": 13, "at": "17:00. A clearing, very cold", "hook": "Two people have built a small stove. \"Did anybody follow you?\" It's a recipe the Crimson clan hands down by whispering, and it's got to do with moonlight, says one.", "img": "13"}, {"n": 70, "t": "KS-SIDE-57", "name": "How Wiz Became a Lich", "main": 0, "d0": 432, "d1": 434, "lead": "Vanir", "src": "Consulting with this Masked Devil, chapter 5", "arc": 13, "at": "23:00. Wiz's shop, after she's gone to bed", "hook": "He doesn't often tell a story for nothing. A woman was called the Ice Witch once, had four friends, a curse on all of them and one year left; and she went down into a dungeon to make a very bad bargain.", "img": "13"}, {"n": 71, "t": "KS-ARC-14", "name": "The Crimson Trials", "main": 1, "d0": 433, "d1": 458, "lead": "", "src": "Volume 14", "arc": 14, "at": "09:00. The mansion, luggage", "hook": "Yunyun wants to be the next chief, has failed twice and has one try left. For the trials she needs a partner, and there's only one person she can ask, who's got a condition. The village sells tickets.", "img": "14"}, {"n": 72, "t": "KS-SIDE-58", "name": "The Thief Gang's Winter", "main": 0, "d0": 442, "d1": 456, "lead": "Megumin", "src": "Bonus Story, volume 2", "arc": 14, "at": "09:00. The clubhouse, snow on the badge", "hook": "Yunyun's going to be chief, Iris is needed at home, and Megumin's noticed that things like this stop some time. So: one more proper winter for the gang, with a party of ordinary people in it.", "img": "14"}, {"n": 73, "t": "KS-ARC-15", "name": "The Dark Priest", "main": 1, "d0": 459, "d1": 486, "lead": "", "src": "Volume 15", "arc": 15, "at": "10:00. The Guild", "hook": "A healer in black with a gentle voice helps everybody, free of charge, and everybody owes her something. She's a general. Only one person can see it, and nobody's going to believe him, because it's him.", "img": "15"}, {"n": 74, "t": "KS-SIDE-59", "name": "Farewell, My Knight", "main": 0, "d0": 476, "d1": 486, "lead": "Dust", "src": "Dust's Spin-off, volume 6", "arc": 15, "at": "14:00. Axel, a girl with Rin's face", "hook": "Princess Leonor has a week. Dust has to say a thing properly that ended years ago, and somebody who isn't a princess is listening.", "img": "15"}, {"n": 75, "t": "KS-ARC-16", "name": "Runaway Goddess", "main": 1, "d0": 487, "d1": 503, "lead": "", "src": "Volume 16", "arc": 16, "at": "09:00. The mansion, too much room in it", "hook": "A note. Aqua's gone to beat the Demon King by herself, because then she can go home. He's level one again, so he goes shopping: friends, a dungeon with a hundred floors, three hundred slaps, and every bit of money he's ever saved.", "img": "16"}, {"n": 76, "t": "KS-SIDE-60", "name": "One Wall, One Town, One Spear", "main": 0, "d0": 487, "d1": 504, "lead": "Dust", "src": "Dust's Spin-off, volume 7", "arc": 16, "at": "08:00. Axel, the wall", "hook": "While the hero's away an army's coming, and what's at home is drunkards, waitresses, demons and grannies. Somebody will have to say how one holds a wall. He knows it, and he'll have to say how he knows.", "img": "16"}, {"n": 77, "t": "KS-ARC-17", "name": "These Wonderful Adventurers", "main": 1, "d0": 504, "d1": 540, "lead": "", "src": "Volume 17", "arc": 17, "at": "09:00. The hill before the castle", "hook": "\"Explosion.\" And again. And again. An unbreakable barrier, a goddess in the corner of a dusty room, a tired old king with a kind of question, and at the very end three offers in a white room and one wish.", "img": "17"}, {"n": 78, "t": "KS-ARC-18", "name": "Nobody Needs Adventurers", "main": 1, "d0": 541, "d1": 600, "lead": "", "src": "ours, after the books", "arc": 18, "at": "09:00. The Guild, chairs still on the tables", "hook": "Peace has broken out and it's terrible. One slip on the board, about a cat, and eleven parties apply for it. A lady with a ledger works out what a guild costs. A gentleman in a top hat sells subscriptions against fear. This one isn't in any book: it's ours, and it's yours.", "img": "18"}, {"n": 79, "t": "KS-ARC-19", "name": "The Empty Throne", "main": 1, "d0": 601, "d1": 665, "lead": "", "src": "ours, after the books", "arc": 19, "at": "20:00. The mansion's door, rain", "hook": "Somebody in a grey hood asks in old-fashioned words whether this is where the man lives who steals. She doesn't know the price of anything, and folds her blanket like a soldier. In the north there's an empty throne, and too many people who'd like to sit on it.", "img": "19"}, {"n": 80, "t": "KS-ARC-20", "name": "The Goddess Audit", "main": 1, "d0": 666, "d1": 730, "lead": "", "src": "ours, after the books", "arc": 20, "at": "08:00. The breakfast table", "hook": "An envelope that nobody brought, addressed to Aqua. It glows faintly and it says OVERDUE. Heaven would like to go through the books: every miracle, every drink, every one of the people she sent to this world.", "img": "20"}];
const DEEDSOFTHEWORLD = [{"d": 0, "t": "KS-SIDE-01", "n": "The spell nobody learns", "what": "At the Crimson Academy Megumin takes Explosion instead of Advanced Magic and drives off a whole swarm with it. Yunyun had learnt the wrong spell for her sake", "world": "a demon did it, says the village", "who": ["Megumin", "Yunyun", "Komekko", "Host"], "at": "Crimson Magic Village"}, {"d": 1, "t": "KS-ARC-01", "n": "A goddess comes along", "what": "Kazuma Satou dies of fright on a crossing in Japan and picks Aqua herself as his gift. They arrive in Axel with nothing", "world": "a loud pair in the square; the blue one cried", "who": ["Kazuma Satou", "Aqua"], "at": "Axel"}, {"d": 1, "t": "KS-SIDE-02", "n": "A red sky over Axel", "what": "On the road to Axel Megumin destroys the demon Arnes, who'd looked round for one second at something godly coming down", "world": "thunder, they say; the caravan says otherwise", "who": ["Megumin", "Yunyun", "Arnes"], "at": "the road to Axel"}, {"d": 15, "t": "KS-SIDE-03", "n": "The end of Host", "what": "Megumin defeats the high-ranking demon Host outside Axel while Yunyun, Rex and his people hold him. She gives the reward away", "world": "Rex's party got him. Rex says it was a girl; nobody believes it", "who": ["Megumin", "Yunyun", "Host", "Rex"], "at": "the Plains"}, {"d": 16, "t": "KS-ARC-01", "n": "The notice", "what": "Megumin answers the crooked notice of two beginners, because nobody else would take her. One toad later she's in", "world": "somebody's looking for advanced classes only. It's been laughed at", "who": ["Kazuma Satou", "Aqua", "Megumin"], "at": "Axel"}, {"d": 17, "t": "KS-ARC-01", "n": "The fourth", "what": "Darkness asks to be let in and is refused. She comes back until she's in", "world": "a Crusader's been seen with that party. Poor woman", "who": ["Darkness", "Kazuma Satou"], "at": "Axel"}, {"d": 21, "t": "KS-ARC-01", "n": "Cabbage day", "what": "The cabbages fly over Axel. The four fight side by side for the first time, more or less", "world": "a good harvest, ten thousand apiece", "who": ["Kazuma Satou", "Aqua", "Megumin", "Darkness"], "at": "the Plains"}, {"d": 24, "t": "KS-ARC-01", "n": "The Lich in the graveyard", "what": "The four find Wiz sending the poor dead on their way at night, and let her go", "world": "nothing. They've kept quiet", "who": ["Wiz", "Kazuma Satou", "Aqua"], "at": "Cemetery"}, {"d": 33, "t": "KS-ARC-01", "n": "Death in seven days", "what": "Beldia curses Darkness at the gate because of the daily explosions. Aqua lifts it as soon as he's gone", "world": "a Crusader's doomed; then she isn't, and people feel a bit silly", "who": ["Beldia", "Darkness", "Megumin"], "at": "Main Gate"}, {"d": 36, "t": "KS-SIDE-04", "n": "A boulder, less", "what": "Megumin blows up a boulder with a young wyvern's nest on it and would like to be called Dragon Slayer", "world": "the quarry's got more room", "who": ["Megumin", "Kazuma Satou"], "at": "the quarry"}, {"d": 40, "t": "KS-ARC-01", "n": "Gram changes hands", "what": "Kazuma beats Mitsurugi Kyouya with one Steal and sells the holy sword Gram", "world": "the hero of the magic sword lost to a beginner, by foul means", "who": ["Kazuma Satou", "Mitsurugi Kyouya"], "at": "Axel"}, {"d": 42, "t": "KS-ARC-01", "n": "Beldia falls", "what": "Beldia comes back with his dead army. Kazuma steals his head, Aqua drowns him in half a lake and purifies him", "world": "the first general has fallen, in the town of beginners", "who": ["Kazuma Satou", "Aqua", "Beldia"], "at": "Main Gate"}, {"d": 43, "t": "KS-ARC-01", "n": "Reward, less damages", "what": "300 million for the general; 340 million for the wall the water took along. The four are in debt", "world": "everybody drank to their health and nobody's asked who pays", "who": ["Kazuma Satou", "Luna"], "at": "Adventurers Guild"}, {"d": 46, "t": "KS-SIDE-06", "n": "Fortune's bad day", "what": "Chris beats a card sharp at his own game and gives a beginner his purse back", "world": "a cheat has left Axel in his socks", "who": ["Chris", "Aqua", "Kazuma Satou"], "at": "Axel"}, {"d": 49, "t": "KS-SIDE-07", "n": "The Ripper's sword", "what": "For one day Megumin's the best swordsman in Axel, until a toad opens its mouth", "world": "many halved wardrobes", "who": ["Megumin"], "at": "Adventurers Guild"}, {"d": 56, "t": "KS-ARC-02", "n": "Winter General", "what": "Kazuma's beheaded by the Winter General over a snow sprite, meets Eris, and is called back by Aqua", "world": "the snow quest's been struck off", "who": ["Kazuma Satou", "Aqua", "Eris"], "at": "the snowfields"}, {"d": 67, "t": "KS-ARC-02", "n": "Khiel goes home", "what": "Aqua sends the Lich Khiel to his Elena, at the bottom of a looted dungeon", "world": "nothing. The four came back very quiet", "who": ["Aqua", "Kazuma Satou"], "at": "Khiel's Dungeon"}, {"d": 76, "t": "KS-ARC-02", "n": "A house with a ghost in it", "what": "The four move into the haunted mansion. A little girl called Anna goes on living there", "world": "the mansion's peaceful now, for certain meanings of peaceful", "who": ["Kazuma Satou", "Aqua", "Megumin", "Darkness"], "at": "Mansion"}, {"d": 77, "t": "KS-SIDE-08", "n": "An artist nobody knew", "what": "Aqua turns out to be the master whom half the nobility's waiting for. She won't take money for it", "world": "a new Aqua-sensei! And it's dried up", "who": ["Aqua", "Kazuma Satou"], "at": "Axel"}, {"d": 79, "t": "KS-SIDE-09", "n": "King of the undead", "what": "Aqua referees between Wiz and the vampire Wolfgang Crow until he's ash and she's see-through", "world": "the magic shop's shut for a week", "who": ["Wiz", "Wolfgang Crow", "Aqua"], "at": "a cave near Axel"}, {"d": 82, "t": "KS-ARC-02", "n": "Destroyer stops", "what": "Aqua breaks the barrier, Wiz and Megumin take the legs off. The heat's teleported away: into the lord's house", "world": "the Destroyer was stopped at Axel's gate by a Crusader who didn't step aside", "who": ["Aqua", "Wiz", "Megumin", "Darkness", "Kazuma Satou"], "at": "the Plains"}, {"d": 84, "t": "KS-SIDE-10", "n": "A lord's last wish", "what": "Aqua sends off old Lord Pickles in a toy bear, one sentence too early", "world": "the Tranzam house is quiet again. Its lord isn't", "who": ["Aqua", "Darkness"], "at": "Noble Quarter"}, {"d": 85, "t": "KS-SIDE-11", "n": "Who's at the door", "what": "Megumin and Kazuma prove by logic who's outside, and leave her in the rain while they do", "world": "nothing", "who": ["Megumin", "Kazuma Satou", "Chris"], "at": "Mansion"}, {"d": 86, "t": "KS-ARC-02", "n": "Arrested for terrorism", "what": "Sena arrests Kazuma in the middle of his own victory party, for the lord's house", "world": "the hero of the Destroyer's a terrorist. One had always thought so", "who": ["Sena", "Kazuma Satou", "Alderp Barnes Alexei"], "at": "Adventurers Guild"}, {"d": 89, "t": "KS-ARC-03", "n": "The crest", "what": "The bell rings, the lord bends the court; Darkness holds up the Dustiness crest and buys time with herself", "world": "that Crusader's a daughter of House Dustiness!", "who": ["Darkness", "Kazuma Satou", "Alderp Barnes Alexei"], "at": "Axel"}, {"d": 95, "t": "KS-ARC-03", "n": "Yunyun's back", "what": "Yunyun returns with Advanced Magic, saves her rival from toads and demands the promised duel", "world": "a very polite girl's looking for somebody to fight with", "who": ["Yunyun", "Megumin"], "at": "the Plains"}, {"d": 98, "t": "KS-ARC-03", "n": "A decent suitor", "what": "Balter, the lord's son, asks for Darkness's hand, and is so decent that she beats him up", "world": "the engagement's off. Nobody knows who won", "who": ["Balter", "Darkness", "Kazuma Satou"], "at": "Dustiness House"}, {"d": 99, "t": "KS-ARC-03", "n": "The mask falls", "what": "Vanir takes over Darkness's body; she holds out so well that he complains. Megumin blows both of them up at her own request", "world": "the second general's dead", "who": ["Vanir", "Darkness", "Megumin"], "at": "Khiel's Dungeon"}, {"d": 104, "t": "KS-SIDE-12", "n": "A lady for two days", "what": "A curse makes Darkness as weak as a lady; the whole town protects her until it wears off in the middle of a table", "world": "the Messenger's been finished off, by somebody on her way to the baker's", "who": ["Darkness", "Wiz"], "at": "Axel"}, {"d": 107, "t": "KS-ARC-03", "n": "One Vanir more", "what": "Vanir, on his second life, starts work in Wiz's shop. He isn't a general any more", "world": "a very charming gentleman in a mask gives good advice there", "who": ["Vanir", "Wiz"], "at": "Wiz's Magical Item Shop"}, {"d": 110, "t": "KS-SIDE-05", "n": "Somebody with a spear", "what": "On a short cut Dust saves three people with a spear and pretends it was the bread", "world": "Dust was drunk again", "who": ["Dust", "Rin", "Taylor", "Keith"], "at": "the woods"}, {"d": 111, "t": "KS-SIDE-13", "n": "The culprit was a mushroom", "what": "Megumin clears her name as a detective, and it's her fault all the same", "world": "mushrooms! They went off by themselves", "who": ["Megumin", "Lolierina", "Yunyun"], "at": "Axel"}, {"d": 118, "t": "KS-SIDE-15", "n": "Two generals, no complaints", "what": "Aqua shadows Vanir for a week and is offered a permanent job on the market", "world": "the masked gentleman's very popular", "who": ["Aqua", "Vanir", "Kazuma Satou"], "at": "Axel"}, {"d": 119, "t": "KS-SIDE-16", "n": "One convert", "what": "Aqua hands out two hundred leaflets. Chris helps, and gets all the followers", "world": "that silver-haired girl's an angel", "who": ["Aqua", "Chris"], "at": "Axel"}, {"d": 120, "t": "KS-SIDE-17", "n": "A song too soft", "what": "Darkness and Kazuma find a siren with stage fright in the wood, and miss a day", "world": "she sings beautifully, one's told, up to the second verse", "who": ["Darkness", "Kazuma Satou"], "at": "the forest"}, {"d": 123, "t": "KS-SIDE-18", "n": "A painter and his subject", "what": "Megumin blows up an upstart's house for the painter Klein Gilbert. The builders get their wages at last", "world": "gas, says the official report", "who": ["Megumin", "Klein Gilbert"], "at": "Axel"}, {"d": 124, "t": "KS-SIDE-19", "n": "\"I love you, Daddy\"", "what": "Kazuma beats Darkness in the garden and sends her to her father until dawn", "world": "Lord Dustiness looks ten years younger", "who": ["Darkness", "Kazuma Satou", "Ignis"], "at": "Mansion"}, {"d": 126, "t": "KS-SIDE-20", "n": "A cake with the wrong number", "what": "Three women invent a game to hide a surprise, and hurt his feelings by mistake", "world": "the game's got a league now", "who": ["Aqua", "Megumin", "Darkness", "Kazuma Satou"], "at": "Mansion"}, {"d": 127, "t": "KS-SIDE-21", "n": "Nearly killed with kindness", "what": "Aqua makes friends with the vampire Carmilla and gives her garlic, holy charms and a healing", "world": "the vampire's left town", "who": ["Aqua", "Carmilla"], "at": "Adventurers Guild"}, {"d": 128, "t": "KS-SIDE-14", "n": "Advice, not guaranteed", "what": "Vanir sets up his table in the Guild to pay the rent. Everything he says is true", "world": "there's a queue", "who": ["Vanir", "Luna", "Yunyun"], "at": "Adventurers Guild"}, {"d": 133, "t": "KS-SIDE-22", "n": "Jake goes home", "what": "The four bring a white tiger's cub back to its mother", "world": "the bounty's been withdrawn, nobody knows by whom", "who": ["Aqua", "Kazuma Satou"], "at": "the forest"}, {"d": 137, "t": "KS-SIDE-23", "n": "The storm turns", "what": "Aqua quarrels a great storm spirit to a standstill; Megumin and Yunyun finish it", "world": "the storm passed Axel by", "who": ["Aqua", "Megumin", "Yunyun", "Wiz"], "at": "the Lake"}, {"d": 138, "t": "KS-SIDE-24", "n": "Somebody's brought a real one", "what": "Wiz helps with the neighbours' test of courage and is nearly purified for it", "world": "best test of courage in years", "who": ["Wiz", "Aqua"], "at": "Cemetery"}, {"d": 140, "t": "KS-SIDE-25", "n": "Stew, by a proper mage", "what": "Megumin shows what a real wizard is: first with a stew, then through the window", "world": "the Guild smells of soup", "who": ["Megumin"], "at": "Adventurers Guild"}, {"d": 144, "t": "KS-SIDE-27", "n": "A cupboard with two people in it", "what": "Kazuma brings Darkness a letter without knocking, and they wait among winter coats", "world": "nothing whatsoever", "who": ["Darkness", "Kazuma Satou"], "at": "Mansion"}, {"d": 149, "t": "KS-SIDE-26", "n": "Fruit before the gate", "what": "Megumin talks a noble out of a Beginner's Bane, staff in hand, and it goes home", "world": "somebody's leaving fruit at the gate", "who": ["Megumin"], "at": "Axel"}, {"d": 150, "t": "KS-SIDE-28", "n": "The mad dog and the veteran", "what": "A veteran's called Megumin short. He's moved", "world": "never tease the one with the hat", "who": ["Megumin"], "at": "the Plains"}, {"d": 152, "t": "KS-ARC-04", "n": "Death by lizard", "what": "Kazuma breaks his neck falling from a tree and doesn't want to come back. Aqua makes him an offer, loudly", "world": "he had a cold", "who": ["Kazuma Satou", "Eris", "Aqua"], "at": "the Plains"}, {"d": 164, "t": "KS-ARC-04", "n": "Hans", "what": "Hans, the deadly poison slime, falls to Wiz's ice, Megumin's Explosion, Aqua's blow and the prayers of an entire mad town", "world": "the poison's gone, and so are the hot springs", "who": ["Hans", "Wiz", "Aqua", "Megumin", "Kazuma Satou"], "at": "Arcanletia"}, {"d": 178, "t": "KS-ARC-05", "n": "Sylvia", "what": "Sylvia swallows the Mage Killer. A railgun from the clan's old store, Yunyun's courage and Kazuma's shot finish her", "world": "the clan won, as ever, and it was beautiful", "who": ["Sylvia", "Yunyun", "Kazuma Satou", "Megumin"], "at": "Crimson Magic Village"}, {"d": 182, "t": "KS-ARC-05", "n": "A hundred and twenty points", "what": "Megumin offers to give up Explosion. Kazuma puts the points into it instead", "world": "nothing. She's stopped asking for marks for a week", "who": ["Megumin", "Kazuma Satou"], "at": "the wasteland"}, {"d": 185, "t": "KS-SIDE-29", "n": "Half-price vegetables", "what": "The market's vegetables wake up. Kazuma gains a level by supper", "world": "one potato's still at large", "who": ["Aqua", "Kazuma Satou"], "at": "Main Square"}, {"d": 187, "t": "KS-SIDE-31", "n": "Cherry trees", "what": "For one minute it's like at home. Then somebody opens the wine", "world": "the hill's got a gap in it", "who": ["Kazuma Satou", "Aqua", "Megumin", "Darkness"], "at": "a hill near Axel"}, {"d": 192, "t": "KS-SIDE-30", "n": "Two parties with the same name", "what": "The honest Zatou Ozuma and his friends beat their namesakes at everything, except the wolves", "world": "there are two of them?!", "who": ["Zatou Ozuma", "Kazuma Satou"], "at": "Axel"}, {"d": 193, "t": "KS-ARC-06", "n": "Big brother's been kidnapped", "what": "Princess Iris takes Kazuma to the capital because he's the first who's ever told her stories properly", "world": "the princess has a guest", "who": ["Iris", "Kazuma Satou", "Claire", "Rain"], "at": "Capital"}, {"d": 210, "t": "KS-ARC-06", "n": "The Silver-Haired Thieves", "what": "Chris and Kazuma, masked, take the ring that swaps bodies from Iris's neck, through the whole of the guard", "world": "two master thieves made fools of the castle. 200 million on their heads", "who": ["Chris", "Kazuma Satou", "Iris"], "at": "Royal Castle"}, {"d": 222, "t": "KS-SIDE-32", "n": "Alice rights a wrong", "what": "Iris wanders through Axel in disguise with a masked servant and stops one real villain among seven hired ones", "world": "such a nice young lady!", "who": ["Iris", "Vanir", "Claire"], "at": "Axel"}, {"d": 232, "t": "KS-ARC-07", "n": "A knight's debt", "what": "Darkness goes to the hydra alone each day, because of the debt she's told nobody about. Kazuma dies on the way of helping", "world": "a party came back from the lake carrying one of its own", "who": ["Darkness", "Kazuma Satou"], "at": "Lake"}, {"d": 243, "t": "KS-ARC-07", "n": "Kowloon Hydra", "what": "All of Axel's adventurers together bring the hydra down", "world": "the people of Axel did it. ALL of them, it says so on the wall", "who": ["Darkness", "Megumin", "Aqua", "Kazuma Satou", "Dust"], "at": "Lake"}, {"d": 259, "t": "KS-ARC-07", "n": "The bride is stolen", "what": "Kazuma buys Darkness out with everything he owns, at the altar", "world": "he threw twenty million on the floor and took the bride", "who": ["Darkness", "Kazuma Satou", "Megumin", "Aqua"], "at": "Eris Church"}, {"d": 260, "t": "KS-ARC-07", "n": "The lord's fee", "what": "Alderp has broken his contract; the demon Maxwell takes him along. Vanir's settled an old account", "world": "the lord has fled abroad", "who": ["Alderp Barnes Alexei", "Maxwell", "Vanir"], "at": "Lord's Manor"}, {"d": 262, "t": "KS-SIDE-33", "n": "Goddess number two", "what": "A cursed sphere takes away everybody's will to get up. Dust, who once died and met Eris, ends it with one thrust", "world": "three days on which nobody in Axel got up", "who": ["Dust", "Rin", "Taylor", "Keith"], "at": "Axel"}, {"d": 263, "t": "KS-SIDE-34", "n": "An inspector leaves early", "what": "The Guild's inspected. A snake, a toad, an Explosion", "world": "Axel: exemplary, not to be visited", "who": ["Kazuma Satou", "Luna", "Megumin"], "at": "the Plains"}, {"d": 265, "t": "KS-SIDE-35", "n": "A shocking book", "what": "Vanir sells a hundred demons a picture book with nothing in it but his mask", "world": "there'll be a second volume", "who": ["Vanir", "Kazuma Satou"], "at": "Wiz's Magical Item Shop"}, {"d": 267, "t": "KS-SIDE-37", "n": "Best mage in town", "what": "Megumin fights a kobold with a stick, on equal terms, and then Yunyun over a title", "world": "the gate has to be rehung", "who": ["Megumin", "Yunyun"], "at": "Main Gate"}, {"d": 270, "t": "KS-SIDE-38", "n": "Two all", "what": "Yunyun and Megumin fight five rounds. One wasn't counted", "world": "the constable's got a new file", "who": ["Yunyun", "Megumin", "Vanir"], "at": "Axel"}, {"d": 272, "t": "KS-ARC-08", "n": "Emperor Zel", "what": "An egg hatches. Aqua sees a dragon; it's a chick, with a remarkable amount of magic", "world": "the mansion's got a chicken", "who": ["Aqua"], "at": "Mansion"}, {"d": 280, "t": "KS-SIDE-36", "n": "Dinner, spoilt", "what": "Vanir lets Luna hope for a fortnight, and is hit by an inkwell; he calls it a success", "world": "300 eris on a masked demon, signed Luna", "who": ["Vanir", "Luna"], "at": "Adventurers Guild"}, {"d": 283, "t": "KS-SIDE-39", "n": "A friend's second job", "what": "Darkness follows Chris, is ashamed of it, and doesn't find out", "world": "nothing", "who": ["Darkness", "Chris", "Aqua"], "at": "Axel"}, {"d": 286, "t": "KS-SIDE-40", "n": "Rain", "what": "Aqua calls the rain for the farmers. For a minute she's exactly what she says she is", "world": "the drought's over! Who was that?", "who": ["Aqua"], "at": "the fields"}, {"d": 298, "t": "KS-SIDE-41", "n": "Forty people don't go home", "what": "Aqua tells a ghost story in the Guild", "world": "don't ask", "who": ["Aqua", "Kazuma Satou"], "at": "Adventurers Guild"}, {"d": 309, "t": "KS-ARC-08", "n": "The armour that ran away", "what": "Chris and Kazuma try to collect Aigis, the armour that talks, and it picks its own wearer", "world": "somebody's armour has walked off", "who": ["Chris", "Aigis", "Kazuma Satou"], "at": "Axel"}, {"d": 312, "t": "KS-ARC-08", "n": "Miss Eris", "what": "At the contest the real Eris stands on the stage; it saves the day and ends in a riot", "world": "the goddess was here! She winked!", "who": ["Eris", "Aqua", "Kazuma Satou", "Vanir"], "at": "Axel"}, {"d": 322, "t": "KS-SIDE-44", "n": "A poster", "what": "Megumin's the model for a police poster and thinks she looks noble in it", "world": "BEWARE OF UNLIT STREETS AND CRIMSON DEMONS", "who": ["Megumin", "Yunyun"], "at": "Police Station"}, {"d": 323, "t": "KS-SIDE-42", "n": "The other thief gang", "what": "Megumin, Yunyun, Iris, Cecily and Chris rescue the house that they'd meant to rob", "world": "five masked young ladies have saved a noble family. They've sent a bill", "who": ["Megumin", "Yunyun", "Iris", "Cecily", "Chris"], "at": "Axel"}, {"d": 338, "t": "KS-ARC-09", "n": "Goodbye, Wolbach", "what": "Megumin defeats Wolbach, the woman who once taught her the spell, with that spell", "world": "the general at the front has fallen", "who": ["Megumin", "Wolbach", "Kazuma Satou"], "at": "Fortress"}, {"d": 341, "t": "KS-SIDE-43", "n": "A princess has flown", "what": "In a mask Dust gives Princess Iris one night on a dragon, in a dream. She finds a white scale under her pillow", "world": "the princess slept well. The guard's been tripled", "who": ["Dust", "Iris", "Claire"], "at": "Royal Castle"}, {"d": 343, "t": "KS-SIDE-45", "n": "Three masks", "what": "Megumin finds out who the masked thieves are and goes along once. The stone that calls monsters is safe", "world": "Lady Donnelly's under investigation", "who": ["Megumin", "Chris", "Kazuma Satou", "Karen Donnelly"], "at": "the forest house"}, {"d": 352, "t": "KS-SIDE-47", "n": "Protection for a street", "what": "Vanir protects the back alley from its protectors and sends a bill", "world": "nobody collects there any more", "who": ["Vanir"], "at": "Back Alley"}, {"d": 356, "t": "KS-ARC-10", "n": "The griffin, for a bet", "what": "Iris cuts Prince Levy's griffin in two, because somebody's laughed at Kazuma", "world": "Belzerg's princess doesn't bluff", "who": ["Iris", "Levy", "Kazuma Satou"], "at": "Elroad Palace"}, {"d": 358, "t": "KS-ARC-10", "n": "Dragonslayer", "what": "Iris kills the Golden Dragon with one stroke", "world": "a dragonslayer, and just eighteen!", "who": ["Iris", "Kazuma Satou"], "at": "the gold mine"}, {"d": 361, "t": "KS-ARC-10", "n": "He wasn't human", "what": "The prime minister Lugkraft was a shape-shifter in the Demon King's pay. He dies in the night. Elroad pays for the war", "world": "the prime minister's had an accident", "who": ["Lugkraft", "Kazuma Satou", "Iris"], "at": "Elroad Palace"}, {"d": 364, "t": "KS-SIDE-46", "n": "One honest game", "what": "Dust breaks out of Elroad's prison and beats Prince Levy at cards, by luck and with help", "world": "he's got a ban for the whole country. Again", "who": ["Dust", "Levy", "Rin"], "at": "Elroad Palace"}, {"d": 365, "t": "KS-SIDE-48", "n": "Who copied whom", "what": "Megumin convinces half the court that the holy sword skill comes from Explosion", "world": "the archives are being searched", "who": ["Megumin", "Iris", "Claire"], "at": "Royal Castle"}, {"d": 366, "t": "KS-SIDE-49", "n": "A draw", "what": "Claire and Darkness fight for Iris's praise until both of them are on the ground", "world": "very moving, says the princess", "who": ["Darkness", "Claire", "Iris"], "at": "Royal Castle"}, {"d": 368, "t": "KS-SIDE-50", "n": "Lip reading for two", "what": "Aqua translates a refusal to the whole ballroom", "world": "Lady Dustiness has unusual tastes", "who": ["Aqua", "Darkness", "Kazuma Satou"], "at": "Royal Castle"}, {"d": 384, "t": "KS-ARC-11", "n": "A prayer's end", "what": "Lucy, the last priest of a forgotten goddess, quarrels with Aqua like a fishwife and goes in peace, before she can be hit", "world": "nothing. A farmer says that there was singing", "who": ["Aqua", "Komekko"], "at": "Unlit Chapel"}, {"d": 387, "t": "KS-ARC-11", "n": "The mountain with the griffin", "what": "Komekko's visit ends with a griffin, manticores and half a mountain chain, because she'd wished to see a big one", "world": "an earthquake, they say", "who": ["Komekko", "Megumin", "Kazuma Satou"], "at": "the mountains"}, {"d": 389, "t": "KS-SIDE-51", "n": "The useless spell", "what": "Kazuma teaches Komekko a spell from an old game. Everybody plays along, Vanir as well", "world": "all the children know it now", "who": ["Komekko", "Kazuma Satou", "Megumin", "Yunyun"], "at": "Main Gate"}, {"d": 394, "t": "KS-SIDE-52", "n": "Officially a draw", "what": "Chris and Kazuma find out who's luckier. Nobody won", "world": "a dozen adventurers have colds", "who": ["Chris", "Kazuma Satou"], "at": "Adventurers Guild"}, {"d": 396, "t": "KS-ARC-12", "n": "Tax day", "what": "Darkness hunts half of Axel's adventurers through the streets, handcuffed to Kazuma. The money's for a school", "world": "the governor's a monster. Oh. A school", "who": ["Darkness", "Kazuma Satou"], "at": "Axel"}, {"d": 406, "t": "KS-ARC-12", "n": "A count's fingernail", "what": "To save the children Kazuma takes medicine from the demon Count Zeeleschilt, who'd have given it if one had asked", "world": "the count's been robbed. He says he isn't cross", "who": ["Kazuma Satou", "Count Zeeleschilt", "Darkness"], "at": "Count's Castle"}, {"d": 408, "t": "KS-ARC-12", "n": "The children get up", "what": "Sylphina and the orphans recover from an illness that only the gifted get. The last ingredient was a fingernail", "world": "the children are well, thank Eris", "who": ["Sylphina", "Aqua", "Darkness"], "at": "Orphanage"}, {"d": 409, "t": "KS-SIDE-53", "n": "A lady at breakfast", "what": "Darkness proves that she's got dignity, for as long as it takes Aqua to come downstairs", "world": "nothing", "who": ["Darkness", "Aqua"], "at": "Mansion"}, {"d": 413, "t": "KS-ARC-13", "n": "Treasure Island", "what": "The Adamantropod comes up for air and Axel hacks a fortune off its back", "world": "everybody in Axel's got new shoes", "who": ["Kazuma Satou", "Wiz"], "at": "the Plains"}, {"d": 414, "t": "KS-SIDE-55", "n": "Presents that work", "what": "Kazuma buys his party something nice, and tests it in the street", "world": "he's got a new nickname", "who": ["Kazuma Satou", "Megumin", "Darkness"], "at": "Axel"}, {"d": 426, "t": "KS-SIDE-56", "n": "A recipe", "what": "Megumin and Yunyun burn something together, twice, in secret", "world": "smoke on the outskirts", "who": ["Megumin", "Yunyun"], "at": "near Axel"}, {"d": 430, "t": "KS-ARC-13", "n": "It was never a proposal", "what": "Duke wanted a fight to the death with the Ice Witch. Wiz, in a borrowed dress, wins. Aqua is Aqua", "world": "fireworks over the cemetery. In December?", "who": ["Wiz", "Duke", "Vanir", "Kazuma Satou"], "at": "Cemetery"}, {"d": 434, "t": "KS-SIDE-57", "n": "How Wiz became a Lich", "what": "Vanir tells what Wiz gave to save her friends, and what he'd promised her for it", "world": "nothing; he told it to exactly one listener", "who": ["Vanir", "Wiz"], "at": "Wiz's Magical Item Shop"}, {"d": 441, "t": "KS-ARC-14", "n": "A new chief", "what": "Yunyun passes the third trial alone, with everybody watching secretly from the wood. The same night Megumin destroys the Mad Bomber", "world": "the Crimson clan has a chief who says please", "who": ["Yunyun", "Megumin"], "at": "Crimson Magic Village"}, {"d": 456, "t": "KS-SIDE-58", "n": "The cat of glass", "what": "A Crystal Liger gives back the crown's necklace, because Megumin lowered her staff", "world": "extinct. It says so in the report", "who": ["Megumin", "Iris", "Yunyun", "Burton"], "at": "forest near the capital"}, {"d": 474, "t": "KS-ARC-15", "n": "The saint's mask", "what": "Serena is a general; she serves Regina. Kazuma drags her down to level one, and himself too", "world": "the saint's been arrested. And everybody had kissed her hand", "who": ["Serena", "Kazuma Satou"], "at": "Cemetery"}, {"d": 474, "t": "KS-SIDE-54", "n": "A promise, the second time", "what": "Dust takes up his old name, Rein Shaker, for one night and frees the white dragon Faitfore from a nobleman's cellar", "world": "a collector's lost his collection, and doesn't wish to talk about it", "who": ["Dust", "Faitfore", "Rin"], "at": "a country house"}, {"d": 486, "t": "KS-ARC-15", "n": "Aqua goes", "what": "Aqua leaves at midnight, to beat the Demon King by herself, because nobody else is getting round to it", "world": "the priest of the big mansion's gone on holiday", "who": ["Aqua", "Kazuma Satou"], "at": "Axel"}, {"d": 486, "t": "KS-SIDE-59", "n": "Goodbye, my knight", "what": "Leonor goes home of her own will. Dust says it to Rin that evening, in the wrong order", "world": "two girls with the same face were seen in Axel", "who": ["Dust", "Princess Leonor", "Rin"], "at": "Axel"}, {"d": 490, "t": "KS-ARC-16", "n": "The deepest dungeon", "what": "Kazuma, at level one, goes with Wiz and Vanir to the bottom of the world's deepest dungeon and becomes, on paper, very strong", "world": "three people came back at midnight, two with sacks", "who": ["Kazuma Satou", "Wiz", "Vanir"], "at": "World's Deepest Dungeon"}, {"d": 503, "t": "KS-ARC-16", "n": "Found her", "what": "They catch up with Aqua before the Demon King's castle. She lets them scold her", "world": "five people walked through the barrier like a curtain", "who": ["Aqua", "Kazuma Satou", "Megumin", "Darkness", "Yunyun"], "at": "Demon King's Castle"}, {"d": 504, "t": "KS-ARC-17", "n": "The Demon King falls", "what": "Kazuma traps Kyoichi Yasaka with himself at the bottom of the deepest dungeon and sets off Megumin's Explosion. Both die. Of all the wishes in heaven he takes the one that brings him back, and Aqua with him", "world": "the Demon King's dead. A hero did it. Which?", "who": ["Kazuma Satou", "Kyoichi Yasaka", "Aqua", "Megumin", "Darkness"], "at": "World's Deepest Dungeon"}, {"d": 504, "t": "KS-SIDE-60", "n": "One wall, one town, one spear", "what": "While Axel's attacked Dust rides Faitfore in front of everybody, spear in hand, and Rouzelli falls", "world": "THAT was Dust?!", "who": ["Dust", "Faitfore", "Rin", "Wiz"], "at": "Main Gate"}, {"d": 505, "t": "KS-ARC-17", "n": "Home", "what": "The party comes home. The town won't go to bed", "world": "they're BACK!", "who": ["Kazuma Satou", "Aqua", "Megumin", "Darkness"], "at": "Axel"}, {"d": 540, "t": "KS-ARC-17", "n": "Nothing happened", "what": "An ordinary day. The books end here", "world": "nothing has happened today in Axel", "who": ["Kazuma Satou", "Aqua", "Megumin", "Darkness"], "at": "Mansion"}, {"d": 556, "t": "KS-ARC-18", "n": "Fear for sale", "what": "Cornelius Vatch lets a beast loose on the northern coach, and sells sound sleep next morning", "world": "the roads are dangerous again", "who": ["Cornelius Vatch"], "at": "the northern road"}, {"d": 580, "t": "KS-ARC-18", "n": "The mine burns", "what": "The four find the cages in the old silver mine. The dregs of the king's power run off into the fields", "world": "smoke, liquorice, and forty tents gone in the night", "who": ["Cornelius Vatch", "Aqua", "Kazuma Satou", "Old Gulp"], "at": "Monster Nursery"}, {"d": 588, "t": "KS-ARC-18", "n": "The Emperor of Cabbages", "what": "An army of spring cabbages attacks in ranks. All of Axel fights, an inspector with a ledger in the front row", "world": "the siren, in spring. The stew lasted for a week", "who": ["Kazuma Satou", "Hildegard Prym", "Megumin"], "at": "Emperor's Field"}, {"d": 590, "t": "KS-ARC-18", "n": "Cost justified", "what": "Hildegard Prym was to shut the Guild and writes three words instead", "world": "the Guild stays", "who": ["Hildegard Prym", "Luna"], "at": "Adventurers Guild"}, {"d": 601, "t": "KS-ARC-19", "n": "A guest in the rain", "what": "The Demon King's daughter takes a room with the man who killed her father", "world": "a merchant's lodging at the mansion", "who": ["The Demon King's Daughter", "Kazuma Satou"], "at": "Mansion"}, {"d": 612, "t": "KS-ARC-19", "n": "Peace talks, with soup", "what": "Two sides that have been at war for centuries sit down in Kazuma's living room", "world": "in a PRIVATE HOUSE", "who": ["Darkness", "Iris", "Chancellor Toft", "Marshal Osric Bellamont"], "at": "Mansion"}, {"d": 632, "t": "KS-ARC-19", "n": "Masks of papier mache", "what": "\"Demons\" attack the talks. They're the Marshal's own men", "world": "demons broke the truce! Then somebody found a horn", "who": ["Marshal Osric Bellamont", "Iris", "The Demon King's Daughter"], "at": "Mansion"}, {"d": 652, "t": "KS-ARC-19", "n": "The Cellar of Kings", "what": "Behind the last door there's a school uniform and a letter to Mum. She learns who her father was", "world": "a party came up with old things nobody can read", "who": ["The Demon King's Daughter", "Kazuma Satou", "Megumin"], "at": "Cellar of Kings"}, {"d": 665, "t": "KS-ARC-19", "n": "Peace", "what": "Nobody sits down on the throne. It's put out with the rubbish, and there's a table in its place", "world": "bells on both sides", "who": ["The Demon King's Daughter", "Iris", "Kazuma Satou"], "at": "Mansion"}, {"d": 666, "t": "KS-ARC-20", "n": "OVERDUE", "what": "Heaven audits Aqua", "world": "screaming at breakfast", "who": ["Aqua", "Tabulariel"], "at": "Mansion"}, {"d": 703, "t": "KS-ARC-20", "n": "The archive", "what": "Among the unanswered prayers there's one of Kazuma's from the stables, first winter", "world": "every bell in Arcanletia rang by itself", "who": ["Aqua", "Kazuma Satou", "Tabulariel"], "at": "Archive of Unanswered Prayers"}, {"d": 716, "t": "KS-ARC-20", "n": "One day in Hinode", "what": "For one day a door stands open onto a street in Japan. A stranger has tea with the Satous", "world": "a smell of sea and petrol", "who": ["Kazuma Satou", "Aqua", "Yumiko Satou", "Masato Satou", "Takuya Satou"], "at": "Japan"}, {"d": 730, "t": "KS-ARC-20", "n": "Guilty on every count", "what": "Aqua's sentenced to stay where she is. Kazuma has to write the reports", "world": "every glass of water in Axel shone for one minute", "who": ["Aqua", "Kazuma Satou", "Sena", "Regina", "Eris"], "at": "Heaven's Lower Court"}];
const BEASTS = [{"n": "Kobold", "what": "knee-high, dog-faced, clubs; eleven of them, always eleven", "weak": "they count, and stop when one's missing", "leaves": "clubs, a sack of shiny things", "sign": "small footprints in single file", "fight": "They surround the largest and hit shins. By the third exchange somebody's fallen over and it gets embarrassing.", "peace": "Put down something shiny and walk backwards.", "said": "\"Nobody writes home about them.\" (Keith)", "img": "kobold"}, {"n": "Beginner's Bane", "what": "black, cat-shaped, large as a horse; follows goblins as a shepherd follows sheep, and eats those who hunt them", "weak": "light in the eyes, and it hates losing face", "leaves": "a pelt worth 200,000; a very bad week", "sign": "the goblins are too calm", "fight": "It waits until one's tired and pleased. First the wizard, then the one who runs.", "peace": "Don't take that goblin quest. Or bring fruit; Megumin did.", "said": "\"You think you're hunting.\" (Luna)", "img": "rookie-killer"}, {"n": "Giant Mole", "what": "as big as a cart, nearly blind, in a bad mood about noise", "weak": "sound; the nose", "leaves": "claws, a shaft, a farmer's gratitude", "sign": "a row of beans that goes under, one after the other", "fight": "The ground opens where you've just been. It's always where you've just been.", "peace": "Drum in the next field.", "said": "\"It's got the neighbour now.\" (a farmer)", "img": ""}, {"n": "Will-o'-the-wisp", "what": "cold little lights over wet ground, curious, not malicious", "weak": "salt, daylight, singing out of tune", "leaves": "a glass drop that glows when it's lied near", "sign": "your shadow's got a second shadow", "fight": "There isn't one. It leads, and you follow, and the mud does the rest.", "peace": "Turn your coat inside out and ask it the way politely.", "said": "\"They only want to show you something. It's a hole.\" (the ferrywoman)", "img": "ghost"}, {"n": "Mimic", "what": "a chest, a door, on one occasion a privy", "weak": "it's got to stay shut to digest", "leaves": "a splendid lock, half a boot", "sign": "no dust on it", "fight": "Your arm's in it. Now it's a negotiation.", "peace": "Knock. An empty chest doesn't hold its breath.", "said": "\"Never be the first to be pleased.\" (Gerda)", "img": "mimic"}, {"n": "Gargoyle", "what": "a waterspout that's had enough", "weak": "rain; it has to work then", "leaves": "good building stone", "sign": "pigeons don't sit on it", "fight": "Drops, once, heavily. Has to climb up again on foot.", "peace": "Clean out its gutter.", "said": "\"It isn't the falling, it's the waiting.\" (a mason)", "img": "gargoyle"}, {"n": "Skeleton", "what": "somebody who's been called up twice", "weak": "blessings, dogs, any hammer", "leaves": "a ring that belongs to someone", "sign": "a clicking that keeps in step", "fight": "They hit where they were taught to a hundred years ago; the footwork's out of date, and rather good.", "peace": "Say his name, if there's one on the ring.", "said": "\"We used to be in the same choir.\" (a priest)", "img": "skeleton"}, {"n": "Ghost", "what": "a person who's stopped in the middle of a sentence", "weak": "the end of that sentence", "leaves": "cold tea, relief", "sign": "the handwriting on the misted window", "fight": "It throws crockery, then it's sorry.", "peace": "Listen. It takes an hour, and it's always about something small.", "said": "\"They're not angry. They're late.\" (Aqua, on a good day)", "img": "ghost"}, {"n": "Dullahan", "what": "a knight beheaded unjustly, who rides with it under his arm; pronounces a death a week in advance", "weak": "running water, holy magic, his sense of honour", "leaves": "the fear, which stays", "sign": "hoof beats that stop exactly behind you", "fight": "He throws the head up, sees everything from above and strikes with both hands.", "peace": "Challenge him formally. He can't refuse.", "said": "\"He was very correct about it.\" (a survivor)", "img": "dullahan"}, {"n": "Lich", "what": "a great mage who wouldn't stop", "weak": "holy magic, sunlight on an empty stomach, friendliness", "leaves": "a phylactery, a cat, unpaid bills", "sign": "your fingers are cold and the lamp's blue", "fight": "You'll be asleep.", "peace": "Buy something.", "said": "\"She gave me my mana back. She said sorry.\" (a thief)", "img": "lich"}, {"n": "Vampire", "what": "old money, bad sleeper", "weak": "sun, garlic, being laughed at", "leaves": "a coat of the best cloth", "sign": "the mirror has only got you in it", "fight": "Fast, elegant, and offended if you use a pan.", "peace": "Don't invite it in. Or do, and serve nothing with garlic.", "said": "\"It bowed. Then it bit.\" (a coachman)", "img": ""}, {"n": "Griffin", "what": "an eagle with a lion's appetite; nests over trade routes", "weak": "wings close to the ground", "leaves": "feathers for a hundred pens, 500,000", "sign": "the horses are all looking up", "fight": "One pass, claws first. If you're still there it's impressed and does it again.", "peace": "A live pig, some way off.", "said": "\"Aim at the shadow and you'll hit the dust.\" (Keith)", "img": "griffin"}, {"n": "Manticore", "what": "a lion's body, a man's face, a tail with a sting, and it tells jokes", "weak": "it can't bear it when nobody laughs", "leaves": "a poison that chemists like", "sign": "somebody's chuckling in the rocks", "fight": "Sting, claw, punchline.", "peace": "Laugh in the right place.", "said": "\"It was the one about the bishop.\" (a merchant)", "img": "manticore"}, {"n": "Basilisk", "what": "a cock hatched by a toad; looks at one, and one stays", "weak": "mirrors, weasels", "leaves": "statues of tourists", "sign": "the grass is grey in a straight line", "fight": "Fight it with your back turned, by ear.", "peace": "Leave by the way you came. Backwards.", "said": "\"Third on the left's my uncle.\" (a guide)", "img": "basilisk"}, {"n": "Ogre", "what": "three metres of hunger with a club; married, usually", "weak": "the knee; the wife", "leaves": "a club, a very large pot", "sign": "the birds stop, and it smells of soup", "fight": "One blow would do. He's slow to be told so.", "peace": "Praise the soup.", "said": "\"The husband's easier.\" (Taylor)", "img": "troll"}, {"n": "Treant", "what": "an oak with a grievance", "weak": "fire, and it'll never be forgiven", "leaves": "acorns that grow in a week", "sign": "the path wasn't here yesterday", "fight": "It fights like a landslide, politely, leaf by leaf.", "peace": "Take your hat off and carry a bucket of water to it.", "said": "\"It asked after my grandfather.\" (a forester)", "img": "treant"}, {"n": "Yeti", "what": "white, broad, shy; collects mittens", "weak": "warmth: it falls asleep", "leaves": "a fur, or one mitten", "sign": "one footprint, then nothing for twenty metres", "fight": "It throws the mountain, in portions.", "peace": "Leave the left one.", "said": "\"It gave me mine back. Washed.\" (a carrier)", "img": "snow-werewolf"}, {"n": "Fire Drake", "what": "a dragon's poor relation, as long as a barn, spits", "weak": "the throat, right before it spits", "leaves": "scales for a shield, 1,000,000", "sign": "the stream's warm", "fight": "Lunges, spits, coughs. In that cough lies your life.", "peace": "Gold, thrown well to the left.", "said": "\"It coughs. Everything that coughs can be killed.\" (a dragon knight)", "img": "fire-drake"}, {"n": "Wyvern", "what": "two legs, two wings, no manners; in the mountains they're ridden", "weak": "the wing joints; a whistle at the right pitch", "leaves": "a saddle's worth of leather", "sign": "the goats have gone into the hut by themselves", "fight": "It wants to take you up and let go.", "peace": "A calm voice and a fish.", "said": "\"Look at its feet, never at its teeth.\" (Brydle saying)", "img": "wyvern"}, {"n": "Giant Crab", "what": "armoured like a gatehouse, goes sideways, delicious", "weak": "from in front, slowly; from the side, never", "leaves": "300 kilos of supper", "sign": "the sand's walking", "fight": "The left claw holds, the right cuts. Stay on the left.", "peace": "Wait for low tide.", "said": "\"Bring butter.\" (Saltmere saying)", "img": "crystal-crab"}, {"n": "Kraken", "what": "harbour master's nightmare; eight arms, and moods", "weak": "sound under water", "leaves": "ink, a wrecked customs boat", "sign": "the anchor's going up by itself", "fight": "The ship isn't the enemy. It thinks that the ship's got something of its.", "peace": "Give it back.", "said": "\"It wanted its egg.\" (Captain Marsden)", "img": "kraken"}, {"n": "Sandworm", "what": "comes up where one drums; on the steppe they race on them", "weak": "it can't turn round", "leaves": "teeth as long as an arm", "sign": "coins jump on a plate", "fight": "It passes. If you're standing on it, you pass as well.", "peace": "Stand still. For an hour.", "said": "\"I won eleven thousand on it.\" (a Runner)", "img": "worm"}, {"n": "Moon Hare", "what": "small, white, a horn; on a full moon there are four hundred", "weak": "hates being called sweet", "leaves": "horn powder, bites", "sign": "a white field where there wasn't any snow", "fight": "They all go for the ankles.", "peace": "Walk through singing. It doesn't matter what.", "said": "\"It's not one hare. It's never one hare.\" (Rin)", "img": "hare"}, {"n": "Potatoes, with intent", "what": "this world's vegetables are alive, freshest when they're fighting back", "weak": "boiling water, dignity", "leaves": "supper, and levels", "sign": "the cellar's humming", "fight": "They come in a body, underarm.", "peace": "Buy tinned.", "said": "\"Eat your enemies, dear.\" (a grandmother)", "img": "potato"}, {"n": "Pike of the season", "what": "fish that grow in fields here, and swim upstream through the barley", "weak": "nets at dawn", "leaves": "grilled, with salt, a good evening", "sign": "the corn's rippling and there's no wind", "fight": "It slaps.", "peace": "Come with a cat.", "said": "\"In my country they're in the SEA.\" (Kazuma)", "img": ""}, {"n": "Automaton", "what": "something that somebody built and then forgot to switch off", "weak": "its orders; the word on its forehead", "leaves": "cogs, a lamp that never goes out", "sign": "footprints all exactly the same depth", "fight": "It does its job. You're in it.", "peace": "Give it a different job.", "said": "\"It's still sweeping. It's been sweeping since the war.\" (a scrap-digger)", "img": "golem"}, {"n": "Living Armour", "what": "a suit without anybody in it that's looking for a purpose", "weak": "hinges, magnets, flattery", "leaves": "plate in your size, roughly", "sign": "polish", "fight": "It fights like whoever wore it last.", "peace": "Ask whom it's guarding.", "said": "\"It held the door for me.\" (a maid)", "img": "undead-knight"}, {"n": "Demon, low", "what": "a claw for hire from down below; homesick", "weak": "holy water, contracts read aloud", "leaves": "nothing, it goes home", "sign": "it smells of matches", "fight": "It's paid by the hour, and it looks at the clock.", "peace": "Offer half an hour more.", "said": "\"Mine's got a family.\" (a warlock)", "img": ""}, {"n": "Giant Toad", "what": "beginners' quarry, plains, not in winter. HOW IT HUNTS: sits, looks foolish, tongue. Swallows goats, children, wizards; no heavy metal. WHAT IT FEARS: nothing, it hasn't thought about it. WHERE IT'S WEAK: blades; when it's swallowing it holds still. SOUND BEFORE SIGHT: earth being pushed up from below. LEAVES BEHIND: meat, a bit tough, lemon helps.", "weak": "", "leaves": "meat, a bit tough, lemon helps.", "sign": "", "fight": "sits, looks foolish, tongue. Swallows goats, children, wizards; no heavy metal.", "peace": "", "said": "", "img": "toad"}, {"n": "Flying cabbages", "what": "once a year in autumn, over the plains, thousands. HOW IT HUNTS: it doesn't; it wants to live and leaves by air to die unseen in a far valley. They hit like fists. WEAK: nets, cold water, a Crusader who won't move. LEAVES BEHIND: 10,000 eris a head.", "weak": "nets, cold water, a Crusader who won't move.", "leaves": "10,000 eris a head.", "sign": "", "fight": "it doesn't; it wants to live and leaves by air to die unseen in a far valley. They hit like fists.", "peace": "", "said": "", "img": "cabbage"}, {"n": "Zombie Maker and the ordinary dead", "what": "at graveyards by night. A weak spirit that wears the best body and commands a few others. Slow, sad, smelly. FEARS: priests, dawn. WEAK: the head; prayers. SOUND: soil. They come to Aqua from miles away, pleading. It isn't an attack. It just looks like one.", "weak": "the head; prayers.", "leaves": "", "sign": "", "fight": "", "peace": "", "said": "", "img": "zombie"}, {"n": "Snow Sprites", "what": "winter, white plains. Small, white, round, harmless; each one dead brings spring half a day nearer. 100,000 each. BEHIND THEM: the Winter Shogun; whoever has a weapon in hand when he comes should let go of it, kneel, forehead in the snow.", "weak": "", "leaves": "", "sign": "", "fight": "", "peace": "", "said": "", "img": "snow-sprite"}, {"n": "Running Hawk-kites", "what": "the road to Arcanletia. They run at the hardest thing they can find and swerve in the last second: a courtship. A Crusader's the hardest thing for miles. She's touched.", "weak": "", "leaves": "", "sign": "", "fight": "", "peace": "", "said": "", "img": "hawkite"}, {"n": "Orcs", "what": "the plain before the Crimson village. Only the women are left, many, strong, keen on husbands with good blood. They greet any man on the plain with open arms and a marriage proposal; saying no is what they call flirting. In this card that's a full comedy chase over a mile of grass: Kazuma runs faster than he has ever run, they're held off by a Bottomless Swamp and by Yunyun, and he hides behind her cloak weeping. The girls take turns trying to calm him. It's the funniest thing the Crimson village has seen in years.", "weak": "", "leaves": "", "sign": "", "fight": "", "peace": "", "said": "", "img": "orc"}, {"n": "Mobile Fortress Destroyer", "what": "a fort on eight legs, built by a lost country, that's walked over everything for centuries. Barrier against magic, golems on deck, a reactor. On Day 82 before Axel. SOUND: the cups move first. WEAK: a priest breaks the barrier, two Explosions the legs; then there's still the stone in its belly.", "weak": "a priest breaks the barrier, two Explosions the legs; then there's still the stone in its belly.", "leaves": "", "sign": "", "fight": "", "peace": "", "said": "", "img": "destroyer"}, {"n": "Lizard Runners", "what": "spring; two-legged, chicken-hearted till a princess runner leads them, then a stampede. Wanted: whoever stays out of the way. Somebody didn't, on Day 152, up a tree.", "weak": "", "leaves": "", "sign": "", "fight": "", "peace": "", "said": "", "img": "lizard-runner"}, {"n": "Hydra", "what": "eight heads, a whole lake's mana. Heads grow again as long as it's got any. One wears it out, holds it with fifty ropes, and then a girl with a hat says something loud. Arc 7.", "weak": "", "leaves": "", "sign": "", "fight": "", "peace": "", "said": "", "img": "hydra"}, {"n": "Tranquility Girl and other sweet things", "what": "a plant that looks like a hurt young woman by the road, whom nobody can leave alone; one stays, and is content, and dies of it. It's a trap made of pity. In arc 13 to 14 one of them, a very small one, in a flowerpot, is Aqua's charge.", "weak": "", "leaves": "", "sign": "", "fight": "", "peace": "", "said": "", "img": "tranquility-girl"}, {"n": "One-Shot Bears and what lives round the clan", "what": "the wood round the Crimson village. A bear that needs one blow and knows it. Fire drakes, griffins, manticores that insult you. The villagers call it the garden.", "weak": "", "leaves": "", "sign": "", "fight": "", "peace": "", "said": "", "img": "one-punch-bear"}, {"n": "Dragons", "what": "rare, proud, rich. The gold one near Elroad sits on a mine; Iris has three minutes with it. The white one's called Faitfore. Young ones follow whoever once shared bread with them.", "weak": "", "leaves": "", "sign": "", "fight": "", "peace": "", "said": "", "img": "red-dragon"}, {"n": "Slimes", "what": "never the weak things from the games. They cling, they dissolve, they get into armour; no blade helps. The small ones are eaten as jelly in Arcanletia, grape is good. The deadly poison one had a face and opinions.", "weak": "", "leaves": "", "sign": "", "fight": "", "peace": "", "said": "", "img": "hans-slime"}];
const SHOPS = [{"n": "The Left Hand Inn", "at": "Axel, behind the stables", "who": "Bram Oldcastle", "sells": "beds, beer, breakfast for people who haven't slept", "best": "bed 2,000, breakfast 400", "secret": "the third stair's loose on purpose; it's his alarm"}, {"n": "Hemming's Wool", "at": "Axel, Mint Street", "who": "old Mrs Hemming", "sells": "gloves, scarves, a word in season", "best": "Megumin's gloves, twice a year, burnt at the fingertips", "secret": "three husbands, one crossbow"}, {"n": "Tinderley's Clocks", "at": "Axel, off the square", "who": "Hobb Tinderley", "sells": "clocks that go, and clocks that go somewhere", "best": "an alarm that apologises, 9,000", "secret": "the one in the window has been showing tomorrow since spring"}, {"n": "The Round Loaf", "at": "Axel, Baker's Lane", "who": "the Fells", "sells": "bread from four in the morning", "best": "yesterday's, 100, with a kind look", "secret": "in the oven's back wall there's a brick with children's names"}, {"n": "Stock and Barrel", "at": "Axel, main gate", "who": "Wilhelmina Stock", "sells": "rope, lamps, oil, all that one forgets", "best": "a \"First Dungeon\" bundle, 6,500", "secret": "she takes back what the dead didn't use, and gives the money to their parties"}, {"n": "The Second Life", "at": "Axel, back alley", "who": "Ishmael Dray", "sells": "armour with one previous owner", "best": "breastplate with a hole, half price", "secret": "he knows whose it was. One needn't ask"}, {"n": "Bubbles", "at": "Axel, by the baths", "who": "Sister Perpetua's cousin", "sells": "soap, towels, oils, gossip", "best": "frog-slime soap, 1,200, for afterwards", "secret": "sells best on days when those four go out"}, {"n": "The Grey Goose", "at": "Axel, noble quarter", "who": "a gentleman with no name", "sells": "paper, ink, sealing wax, discretion", "best": "love letters by the page, 3,000", "secret": "he writes both sides of eleven love affairs"}, {"n": "Madame Orsolya's", "at": "Axel, noble quarter", "who": "Madame Orsolya", "sells": "dresses, alterations, verdicts", "best": "taking in a ball dress for a knight, let out the shoulders, 40,000", "secret": "she's got everybody's measurements, and has never told"}, {"n": "Quick and Sons", "at": "Axel, beside the gate", "who": "Quick; the sons are fictitious", "sells": "swords for beginners", "best": "\"Greenhorn\", 18,000, honest iron", "secret": "he buys them back from the wards of the hospital"}, {"n": "The Paper Lantern", "at": "Axel, by the canal", "who": "Nettle", "sells": "charms, wards, incense", "best": "keeps ghosts off, 500; not Anna", "secret": "she makes them out of old Axis Church forms, that's why they work"}, {"n": "The Red Frog", "at": "Axel, main square", "who": "a retired adventurer called Moss", "sells": "fried toad, forty ways", "best": "toad in a basket, 600", "secret": "his left leg's in one of them"}, {"n": "Vell's Practice", "at": "Axel, Mint Street", "who": "Doctor Ambrose Vell", "sells": "stitches, splints, sarcasm", "best": "\"looks worse than it is\", 4,000", "secret": "he was a court doctor and told a duke the truth"}, {"n": "The Gazette's counter", "at": "Axel", "who": "Quillon Ferreday", "sells": "news, small ads, corrections", "best": "a small ad, 300 a line", "secret": "Yunyun's notice has been running at a loss for months; he hasn't told her"}, {"n": "Hyoizaburou's", "at": "Crimson Magic Village", "who": "Hyoizaburou", "sells": "magic items ahead of their time", "best": "an umbrella against meteors; once", "secret": "the only thing that works he keeps under a cloth"}, {"n": "Chekera's", "at": "Crimson Magic Village", "who": "Chekera, tailor", "sells": "robes, cloaks, capes, robes", "best": "\"Entrance\", floor-length, 80,000", "secret": "he's got one hundred and four cloaks at home and nowhere to go"}, {"n": "The Deadly Poison", "at": "Crimson Magic Village", "who": "a cook with a name", "sells": "very good food with frightful names", "best": "Blood of the Abyss (tomato soup), 700", "secret": "it's all vegetarian"}, {"n": "The Fortune at Number Five", "at": "Crimson Magic Village", "who": "Soketto", "sells": "futures", "best": "your spouse, 5,000; the truth, free", "secret": "she's got one card that she never turns over"}, {"n": "The Blessed Soap Works", "at": "Arcanletia", "who": "Brother Anselm", "sells": "soap, holy, stamped", "best": "a form with every bar", "secret": "it contains nothing holy whatever, and cleans perfectly"}, {"n": "The Honest Souvenir", "at": "Arcanletia", "who": "a man who's got no form", "sells": "postcards, towels, a way out of the back", "best": "\"I didn't sign\" badge, 1,000, under the counter", "secret": "the badge has been banned four times"}, {"n": "Spa of the Seven Steps", "at": "Arcanletia", "who": "Mother Agathe", "sells": "hot water in seven temperatures", "best": "private hour, 5,000", "secret": "the seventh one's really warm"}, {"n": "The Loaded Die", "at": "Elroad", "who": "a lady with a fan", "sells": "chips, drinks, sympathy", "best": "\"Bad Luck\", a green cocktail, free if you've lost all", "secret": "the ladies' powder room's where the real game is"}, {"n": "Pawn to King Four", "at": "Elroad", "who": "the brothers Vane", "sells": "loans on crowns, teeth, and titles", "best": "a duchy, slightly used", "secret": "they've got the king's second-best crown in the drawer"}, {"n": "The Turnspit", "at": "Elroad", "who": "a cook who's banned from every table", "sells": "roast, gravy, tips", "best": "the tip of the day, 2,000; wrong since March", "secret": "his wrongness is so reliable that one can bet against it"}, {"n": "Lastlight Provisions", "at": "on the road north", "who": "Agnes Weatherby", "sells": "boots, soup, bad news", "best": "everything's double, and she's sorry", "secret": "in the back a wall of things left \"till I come back\""}, {"n": "The Halfway Table", "at": "Halfway Inn", "who": "Mr and Mrs Halfway", "sells": "soup, beds, other people's stories", "best": "bed 2,500, story free", "secret": "they've got a room that's always reserved. For whom, neither says"}, {"n": "The Bell Below", "at": "Saltmere, under water", "who": "Ulla", "sells": "pearls, wrecks, echoes", "best": "an hour's breath, 8,000", "secret": "she sells back what was lost, at the price of a song"}, {"n": "Seventh Guild's Counter", "at": "Saltmere", "who": "a clerk with six stamps", "sells": "permits", "best": "a permit to ask for permits, 900", "secret": "the crates with no number are the honest ones"}, {"n": "Bone and Bridle", "at": "Brydle", "who": "Master Aldous", "sells": "tack for things that fly", "best": "saddle, wyvern, 600,000; waiting time two years", "secret": "one saddle's finished, polished, and not for sale"}, {"n": "The Tent of Odds", "at": "the High Steppe", "who": "Sepp and Vroni", "sells": "bets on anything that runs", "best": "your own race, odds 40 to 1", "secret": "they've bet against each other since the wedding"}, {"n": "Wound and Wonder", "at": "the Capital", "who": "Clarice", "sells": "potions that do what it says", "best": "expensive for that very reason, 12,000", "secret": "she used to be Wiz's customer. She still sends flowers"}, {"n": "The King's Second-hand", "at": "the Capital, by the barracks", "who": "Father Gladwin's helpers", "sells": "coats, boots, hope", "best": "pay what you can", "secret": "princess Iris's old gloves are in the box, and nobody's noticed"}];
const ITEMS = [{"n": "Gram", "kind": "holy sword", "look": "black hilt, blue edge, hums near him", "does": "cuts everything, stone, steel, spells", "catch": "only for the one it was given to; in anybody else's hand it's a good sword", "price": "Mitsurugi's; pawned once for 180,000", "src": "B"}, {"n": "Calibur", "kind": "royal sword", "look": "white and gold, a sun on the pommel", "does": "Sacred Explode; keeps curses off whoever carries it", "catch": "answers royal blood; looks down on breakfast knives", "price": "Iris's", "src": "B"}, {"n": "Chunchunmaru", "kind": "short katana", "look": "small, plain, a proud little label", "does": "cuts, for its length", "catch": "the name's stuck; it can't be got off", "price": "Kazuma's", "src": "B"}, {"n": "Aigis", "kind": "sacred armour", "look": "white and gold, talkative", "does": "the strongest armour there is; heals the wearer", "catch": "has opinions about the wearer", "price": "its own", "src": "B"}, {"n": "The body-swapping amulet", "kind": "sacred treasure", "look": "a pretty pendant with a word on it that only a Japanese reads", "does": "swaps two people's bodies for a while; if one dies, for good", "catch": "it's rather sweaty", "price": "locked up, twice", "src": "B"}, {"n": "The lie bell", "kind": "magic tool", "look": "brass, court-size", "does": "rings at a lie", "catch": "doesn't ring at the truth told badly", "price": "the police's", "src": "B"}, {"n": "Adventurer's card", "kind": "magic tool", "look": "a small card, always a bit warm", "does": "shows level, skills, how many of what one's beaten", "catch": "it shows it to everybody", "price": "1,000 at the counter", "src": "B"}, {"n": "Manatite, best grade", "kind": "stone", "look": "clear violet, warm", "does": "pays for one great spell", "catch": "once; it costs as much as a house", "price": "10 to 20 million", "src": "B"}, {"n": "Teleport stone", "kind": "stone", "look": "blue, a crack through it", "does": "one jump to a registered place", "catch": "wherever the seller registered it", "price": "500,000", "src": "O"}, {"n": "Frost crystal", "kind": "crystal", "look": "rime on it in July", "does": "shuts a door with ice", "catch": "one has to be on the right side", "price": "40,000", "src": "B"}, {"n": "Scroll: Bind", "kind": "scroll", "look": "a rope drawn in ink", "does": "ties up the nearest", "catch": "the nearest", "price": "15,000", "src": "O"}, {"n": "Potion of Flirtation", "kind": "Wiz's stock", "look": "pink, in a heart-shaped bottle", "does": "makes one irresistible, to lizards", "catch": "see label, small print", "price": "30,000", "src": "O"}, {"n": "Potion of Growth, Explosive", "kind": "Wiz's stock", "look": "keep upright", "does": "doesn't make one grow", "catch": "explodes when it's opened, shaken, warmed or looked at sternly", "price": "8,000", "src": "B"}, {"n": "Portable privy with sound", "kind": "Wiz's stock", "look": "a small box with a swan", "does": "a clean lavatory anywhere, with rushing water for discretion", "catch": "the rushing can be heard for four miles, and calls monsters", "price": "120,000", "src": "B"}, {"n": "The Friendship Choker", "kind": "Wiz's stock", "look": "two collars", "does": "makes two people honest with one another", "catch": "can't be taken off until they are", "price": "60,000", "src": "B"}, {"n": "Desire Choker", "kind": "Wiz's stock", "look": "velvet, pretty", "does": "makes a wish come true if one suffers for it", "catch": "it tightens until the wish is fulfilled", "price": "90,000", "src": "B"}, {"n": "The Diet Bracelet", "kind": "Wiz's stock", "look": "gilt", "does": "burns fat", "catch": "and everything near it", "price": "25,000", "src": "O"}, {"n": "Doll that keeps ghosts away", "kind": "Wiz's stock", "look": "it's got his face", "does": "laughs at night, therefore", "catch": "it laughs at night", "price": "3,000, sells out", "src": "B"}, {"n": "Vanir mask", "kind": "Wiz's stock", "look": "black and white", "does": "good skin, high spirits in moonlight", "catch": "one gets such ideas", "price": "9,800", "src": "B"}, {"n": "Bottomless bag", "kind": "Wiz's stock", "look": "leather", "does": "holds anything", "catch": "doesn't give it back", "price": "200,000", "src": "O"}, {"n": "Compass of Heart's Desire", "kind": "magic tool", "look": "brass, a needle that hesitates", "does": "points to what one wants most", "catch": "at noon that's lunch", "price": "45,000", "src": "O"}, {"n": "The Cheap Ring", "kind": "ring", "look": "base silver, a chip of glass", "does": "nothing whatever", "catch": "there are three people who look at it", "price": "400 at a stall", "src": "B"}, {"n": "Charm of the Crimson clan", "kind": "charm", "look": "a small bag, embroidered, with a hair in it", "does": "protects from magic, they say", "catch": "there's a hair of each of them in it, and one that's the cat's", "price": "not for sale", "src": "B"}, {"n": "Megumin's staff", "kind": "staff", "look": "wood that's been seasoned with mana, a red stone", "does": "more bang", "catch": "smells of smoke, for good", "price": "hers", "src": "B"}, {"n": "Rabbit's-foot of the Runner", "kind": "charm", "look": "a very fast foot", "does": "one more step than the thing behind you", "catch": "one step", "price": "7,000", "src": "O"}, {"n": "Self-drawing map", "kind": "magic tool", "look": "blank till one gets lost", "does": "draws where one's been", "catch": "with comments", "price": "35,000", "src": "O"}, {"n": "Kettle of Hospitality", "kind": "household", "look": "copper, dented", "does": "always enough for one more", "catch": "there's always one more", "price": "22,000", "src": "O"}, {"n": "The Honest Mirror", "kind": "mirror", "look": "plain, framed in oak", "does": "shows one as others see one", "catch": "on Mondays", "price": "50,000", "src": "O"}, {"n": "Whistle for something", "kind": "whistle", "look": "bone", "does": "something always comes", "catch": "something", "price": "1,200", "src": "O"}, {"n": "Sleeping Mouse", "kind": "charm", "look": "silver, the size of a thumb", "does": "wakes one before danger", "catch": "also before breakfast", "price": "16,000", "src": "O"}, {"n": "Umbrella against meteors", "kind": "Hyoizaburou", "look": "iron, 14 kg", "does": "one meteor", "catch": "heavy; there hasn't been a meteor for ninety years", "price": "70,000", "src": "O"}, {"n": "Torch that lights the past", "kind": "Hyoizaburou", "look": "burns blue", "does": "shows what happened here yesterday", "catch": "only yesterday, only this spot, without sound", "price": "110,000", "src": "O"}, {"n": "Shoes of Silence", "kind": "Hyoizaburou", "look": "felt", "does": "nobody hears one", "catch": "one can't hear anything either", "price": "38,000", "src": "O"}, {"n": "Ring of the Second Wind", "kind": "ring", "look": "jade", "does": "gets one up once more", "catch": "then two days in bed", "price": "65,000", "src": "O"}, {"n": "Glove of Steal, left", "kind": "glove", "look": "grey silk", "does": "+luck to Steal", "catch": "chooses what it finds funniest", "price": "80,000", "src": "O"}, {"n": "Belt of the Grandmother", "kind": "belt", "look": "knitted", "does": "keeps a cold off, whatever the weather", "catch": "it's knitted", "price": "2,500", "src": "O"}, {"n": "Rope that argues", "kind": "rope", "look": "hemp, 20 m", "does": "holds everything", "catch": "after a discussion", "price": "5,500", "src": "O"}, {"n": "Pan of Justice", "kind": "weapon", "look": "cast iron", "does": "good against vampires, burglars, husbands", "catch": "rusts at a lie", "price": "9,000", "src": "O"}, {"n": "Tollkeeper's Lantern", "kind": "lantern", "look": "horn, green glass", "does": "ghosts pay attention to it, and a toll", "catch": "one has to give change", "price": "28,000", "src": "O"}, {"n": "Dice of the Second-Best", "kind": "dice", "look": "ivory", "does": "never lose badly", "catch": "never win", "price": "14,000", "src": "O"}, {"n": "Sword \"Greenhorn\"", "kind": "sword", "look": "honest iron, leather grip", "does": "does what a sword does", "catch": "squeaks when it's proud", "price": "18,000", "src": "O"}, {"n": "Spear with a blue cloth", "kind": "spear", "look": "ash, a royal eye on the blade that somebody's filed off", "does": "in the right hands, all of it", "catch": "it recognises them", "price": "Dust's; armoury, third rack", "src": "B"}, {"n": "Bow \"Not Again\"", "kind": "bow", "look": "yew, repaired", "does": "never misses the second time", "catch": "the first time", "price": "42,000", "src": "O"}, {"n": "Shield of the Third Man", "kind": "shield", "look": "round, three dents", "does": "takes one blow meant for a neighbour", "catch": "the bearer feels it", "price": "55,000", "src": "O"}, {"n": "Heated table", "kind": "from Japan", "look": "a low table with a quilt and a warm stone", "does": "peace", "catch": "nobody ever gets up again", "price": "60,000, patent Kazuma", "src": "B"}, {"n": "Lighter", "kind": "from Japan", "look": "tin, with a wheel", "does": "fire, for anybody, with no magic", "catch": "wizards are offended", "price": "700", "src": "B"}, {"n": "Game Boy, dead", "kind": "from Japan", "look": "grey, cracked", "does": "nothing", "catch": "a museum in the capital has it down as a prayer tablet", "price": "priceless", "src": "O"}, {"n": "The Destroyer's diary", "kind": "paper", "look": "a school exercise book", "does": "tells how a country went under, by the man who's guilty", "catch": "he's so very sorry, and it's so funny", "price": "the capital's archive", "src": "B"}, {"n": "Black pearl", "kind": "cursed", "look": "dull, cool", "does": "a note of everybody who owes something", "catch": "it grows heavier", "price": "Serena's", "src": "B"}, {"n": "Demon King's black plate", "kind": "relic", "look": "a chip out of the deepest floor", "does": "hums at night in the north", "catch": "someone always wants it back", "price": "under the stairs", "src": "B"}, {"n": "Bottle of dregs", "kind": "relic", "look": "thick, black, moves against the tilt", "does": "makes beasts strong for weeks", "catch": "then ill, then hungry", "price": "Vatch's, from Day 541", "src": "O"}];
const DUNGEONS = [{"n": "The Laundry", "at": "under Axel's baths; levels 1 to 6", "way": "through the third drying room, behind the sheets", "rooms": "THE MANGLE: it's never been switched off / THE LOST PROPERTY: four hundred single socks, organised / THE BOILER: a fire spirit who's on strike / THE STARCH: whoever falls in stands / THE LINE: everything that's ever been stolen from a garden, drying", "end": "the spirit wants one evening off, and somebody to stoke for him", "after": "the baths are warm for the first time in years; somebody gets his trousers back"}, {"n": "The Tax Archive", "at": "the capital, cellars; 10 to 20", "way": "with a pass, or with a trolley", "rooms": "THE QUEUE: it's older than the building / FORM HALL: every sheet you read adds one / THE DRAWERS: they bite / THE CLERK: a skeleton with sleeve guards; one may ask three things / THE STAMP: big as a bell", "end": "cancel one debt, anyone's, once. Not your own", "after": "somewhere a door that's been sealed for a generation is opened"}, {"n": "The Hive of Little Masks", "at": "the back passages of Khiel's Dungeon; 8 to 15", "way": "behind the wall that was broken through on Day 67", "rooms": "THE CLAY PITS / THE KILN: they pop when they're warm / THE MODEL ROOM: four hundred faces, and one's yours / THE CHAPEL OF DISAPPOINTMENT: a chest, and in it a note / THE GALLERY: they're all laughing", "end": "he's left a spare body here. It says good evening", "after": "the shop's got a new line of dolls"}, {"n": "The Sunken Casino", "at": "Elroad, under the lake; 25 to 35", "way": "with the lift that only goes down when you bet", "rooms": "THE CLOAKROOM: give something up / THE BLUE TABLE: they play for memories / THE KITCHEN: crab, armed / THE HOUSE: he deals, he's drowned, he's polite / THE VAULT: air", "end": "win against the house, or show it what winning would be for", "after": "a king's IOU comes up with the bubbles"}, {"n": "The Orchard That Walks", "at": "the forest north of the Crimson village; 15 to 25", "way": "one follows an apple", "rooms": "THE FIRST ROW: they're listening / THE WASPS / THE OLD PRESS: it's sweet, don't / THE SCARECROW: a man, once / THE MOTHER TREE", "end": "she wants somebody to say that it's autumn", "after": "cider, that shows you the summer you liked best"}, {"n": "The Lighthouse Upside Down", "at": "the Drowned March; 20 to 30", "way": "down the stairs, though it feels like up", "rooms": "THE LAMP: it lights the ground / FOG ROOM: say your name now and then / THE KEEPER'S TABLE: supper for one, warm / THE LOGBOOK: tomorrow's entry's been made / THE DOOR AT THE TOP, that's the bottom", "end": "somebody's got to stay the night and keep it lit", "after": "ships find home; the ferrywoman nods to you"}, {"n": "The School for Monsters", "at": "a ruin on the plains; 3 to 9", "way": "a bell rings at eight", "rooms": "THE CLASSROOM: nine kobolds, one stool too few / THE YARD: they practise \"Boo\" / THE STAFF ROOM: an ogress with a cold / THE EXAM: they have to rob you, properly / THE REPORT", "end": "sign the reports. Or fail them", "after": "there are fewer raids, and they say good evening first"}, {"n": "The Staircase of Good Reasons", "at": "in the mountains; 30 to 40", "way": "at the first step one thinks of a reason for going", "rooms": "EACH LANDING takes one away / THE BENCH: people who had only one / THE MIRROR, with tea / THE WIND: it argues / THE LAST STEP, a hand's breadth", "end": "there's nothing up there; it's a very good view", "after": "what one went up for has become a habit"}];
const PARTIES = [{"n": "Rutger's Lot", "who": "Rutger (Warrior, 34), Isa (Priest), Till (Archer), and a pony", "like": "from out of town, good boots, does everything by the book, and has the book with them", "want": "to be Axel's respectable party", "rival": "steady quests, bridges, escort", "said": "\"We've read the slip. Both sides.\"", "turn": "They'll be there on Day 504, at the east side, with the book open at \"Sieges\"."}, {"n": "The Seven Samurai (there are four)", "who": "four men from Japan who agreed on a theme", "like": "coats alike, swords alike, each had a different gift and none of them tells", "want": "glory with a camera angle", "rival": "dungeons that look good", "said": "\"We'll introduce ourselves first.\"", "turn": "One of them recognises an expression of yours, and cries."}, {"n": "The Widows of Kingsbridge", "who": "Hedda, Brunhild and Little Marge, all over sixty", "like": "took over their husbands' gear and are better than they were", "want": "a cottage, paid off", "rival": "bears, tax cases", "said": "\"In my day one bit back, dear.\"", "turn": "They adopt you. There's no appeal."}, {"n": "Sunflower Company", "who": "five beginners, average level 3", "like": "seventeen quests, seventeen disasters, still all alive", "want": "a tent that isn't on fire", "rival": "the bottom of the board", "said": "\"Which end do you hold?\"", "turn": "In a year they'll be good. If somebody shows them."}, {"n": "Black Ledger", "who": "Corvin Ash and two silent people", "like": "takes over debts; will do anything on paper", "want": "your signature", "rival": "rewards, quietly", "said": "\"It's nothing personal. It's on page two.\"", "turn": "He once was a beginner whom nobody pulled out of the frog."}, {"n": "The Choir", "who": "eight priests of Eris with maces", "like": "hum in harmony during a fight", "want": "the Axis Church to be on time, once", "rival": "undead", "said": "\"On three, dear brothers.\"", "turn": "They need a ninth voice for one evening; it's a very old crypt."}, {"n": "Fast Freddy", "who": "Freddy, alone", "like": "gets there first, always, finishes nothing", "want": "to be mentioned", "rival": "everything you've just set out for", "said": "\"Beat you to it!\"", "turn": "One day he isn't there first. Go and look."}, {"n": "Honey and Thorn", "who": "a married couple, Archer and Thief, 41 and 39", "like": "quarrel in the middle of an ambush, flawlessly", "want": "a second honeymoon", "rival": "treasure", "said": "\"LEFT, I said, I always say left!\"", "turn": "They split up. Each hires you. For the same dungeon."}, {"n": "The Order of the Closed Door", "who": "a dozen people in hoods", "like": "believe the Destroyer will come again, and make sandbags", "want": "to be right", "rival": "digging", "said": "\"You'll laugh. They always laughed.\"", "turn": "In the first spring of peace their sandbags are exactly what's needed."}, {"n": "Gwen Thistlewood", "who": "bounty hunter, 29, one eye green", "like": "works alone with a list; you may be on it by mistake", "want": "a name on that list that only she can read", "rival": "bounties", "said": "\"Turn round. Hm. No. Sorry.\"", "turn": "It's the name of her brother."}, {"n": "Rolf the Reasonable", "who": "Adventurer, 31, Kazuma's class", "like": "does everything Kazuma does, a year earlier, without the luck", "want": "to know what he's doing wrong", "rival": "clever plans", "said": "\"I had that idea as well. It killed my horse.\"", "turn": "He's the best second man anybody could have."}, {"n": "Three Aces of Elroad", "who": "professional gamblers who go adventuring when they're hunted", "like": "charming, broke", "want": "one more week", "rival": "dungeons with doors behind them", "said": "\"Odds are we live. Eleven to nine.\"", "turn": "They owe somebody whom you know."}];
const TRADES = [{"n": "Fishing", "how": "Lake, canal, or the barley in autumn. First the water, then the weather, then patience.", "wrong": "the line snaps; somebody's boot; the lake's got a hydra in it", "teach": "Old Benno on the canal bridge, who says nothing useful, all of it true", "road": "worms and a hazel rod; reads currents; night fishing; the big one that's got a name", "pay": "3,000 a good morning"}, {"n": "Cooking", "how": "Heat, time, salt, and in this country the vegetables have to be beaten first. Food gives levels, small ones.", "wrong": "it gets out of the pot", "teach": "the Guild's cook; Megumin's mother, who can do it with nothing", "road": "porridge; a feast for four; a dish somebody travels for; supper for two armies", "pay": "6,000 a shift"}, {"n": "Smithing", "how": "Iron, water, noise. Everybody wants a sword. What sells is hinges.", "wrong": "it's bent; it's bent, and somebody's paid", "teach": "Quick at the gate; a dwarf in Kingsbridge with a beard that's real", "road": "nails; tools; a blade that holds; one with a name", "pay": "9,000 a day"}, {"n": "Herbs and gathering", "how": "At dawn, at the edge of the wood, with a book, and somebody who's keeping an eye on the wood.", "wrong": "it looked just like it in the picture", "teach": "Nettle; Sister Perpetua", "road": "camomile; poison, on purpose; Tranquility flowers; the thing that only grows near dragons", "pay": "4,000 a basket"}, {"n": "Brewing", "how": "Potions want exactness; beer forgives.", "wrong": "it's green now", "teach": "Clarice in the capital; NOT Wiz", "road": "cough syrup; healing that heals; something new; something that shouldn't exist", "pay": "12,000 a bottle"}, {"n": "Farming", "how": "One holds the field against the crop. Helmet recommended.", "wrong": "the leeks have dug themselves in", "teach": "a farmer called Greymoor", "road": "radishes; onions; a cabbage harvest led by you; melons", "pay": "5,000 and dinner"}, {"n": "Carpentry", "how": "Axel's always got a hole in it.", "wrong": "a quarter of an inch", "teach": "the wall gang's foreman; Marshal Bellamont, later, on bridges", "road": "shelves; a door that shuts; a roof; a bridge that two sides walk on", "pay": "10,000 a day"}, {"n": "Music", "how": "A lute and the nerve.", "wrong": "the wrong inn for that song", "teach": "a siren in the forest; Perrier in Elroad", "road": "\"that one again?\"; three songs; they go quiet; they'll be humming it in a year", "pay": "what's in the hat"}, {"n": "Performing", "how": "Fans, water, balls, a goddess who'll show you once if you flatter her", "wrong": "she's jealous", "teach": "Aqua, party trick number one", "road": "applause from children; from drunks; from other performers; from a dead lord", "pay": "she takes no money, and be careful if you do"}, {"n": "Healing without magic", "how": "Clean hands, boiled water, telling people the truth slowly", "wrong": "they faint; you faint", "teach": "Doctor Vell, who's rude because he's fond of people", "road": "splints; stitches; a night's fever; the one everybody'd given up on", "pay": "8,000 a day, often in eggs"}, {"n": "Writing", "how": "One goes and looks, asks who paid, and spells the name right.", "wrong": "a correction, on page two", "teach": "Quillon Ferreday; Arue, who teaches the opposite", "road": "small ads; the frog report; a story somebody hides from you; the one they print it for", "pay": "300 a line"}, {"n": "Animals", "how": "Slowly, from the side, with something in your hand.", "wrong": "the bite; the bill", "teach": "the head groom at Brydle; Megumin's cat", "road": "hens; coach horses; lizard runners; one that nobody else can go near", "pay": "6,000, and hay"}];
const CLASSES = [{"n": "Adventurer", "stats": "the weakest class: Luck and nerve.", "way": "anybody.", "skills": "learns EVERY skill that somebody's shown and explained, at a higher price and with less force. A number is the level at which people usually get there.", "cant": "be the best at any one of them."}, {"n": "Warrior", "stats": "Strength, Stamina.", "way": "anybody who can lift it.", "skills": "One-handed / Two-handed Sword, Taunt, Heavy Swing (level 10), Second Wind (20). A number is the level at which people usually get there.", "cant": "magic, sneaking, sums."}, {"n": "Knight", "stats": "Stamina, a good name.", "way": "Strength and somebody who'll vouch for you.", "skills": "Sword, Shield Wall, Mounted Charge (12), Protection (15), Oath (25). A number is the level at which people usually get there.", "cant": "leave."}, {"n": "Crusader", "stats": "Stamina, Magic Resistance.", "way": "an advanced class; the faith of Eris helps.", "skills": "Decoy, Cover, Iron Wall (10), Resistances one by one, Sacrifice (30). A number is the level at which people usually get there.", "cant": "in one well-known case: hit."}, {"n": "Sword Master", "stats": "Strength, Dexterity.", "way": "an advanced class; Warrior first, as a rule.", "skills": "Weapon Mastery, Flash (12), Sever (20), Counter (28). A number is the level at which people usually get there.", "cant": "defend anybody but themselves."}, {"n": "Thief", "stats": "Dexterity, Luck.", "way": "quick hands, a friend with a lock.", "skills": "Steal, Bind, Ambush, Sense Trap, Disarm, Sense Treasure (15), Escape (18). A number is the level at which people usually get there.", "cant": "explain why they were there."}, {"n": "Archer", "stats": "Dexterity, sight.", "way": "a bow and patience.", "skills": "Snipe, Second Sight, Double Shot (10), Rain (22), Quiet Feet. A number is the level at which people usually get there.", "cant": "fight on the stairs."}, {"n": "Wizard", "stats": "Magic, Intelligence.", "way": "Intelligence over the line.", "skills": "basic magic, Fireball, Lightning, Freeze Gust, Bottomless Swamp (18), Sleep. A number is the level at which people usually get there.", "cant": "carry anything."}, {"n": "Arch-wizard", "stats": "Magic, very much of it.", "way": "an advanced class.", "skills": "Light of Saber, Cursed Lightning, Inferno, Crystal Prison, Teleport (30); and that one spell nobody takes. A number is the level at which people usually get there.", "cant": "live quietly."}, {"n": "Priest", "stats": "Magic, Luck, a bed near a church.", "way": "a god who'll have you.", "skills": "Heal, Purify, Blessing, Turn Undead (8), Sacred Break (20). A number is the level at which people usually get there.", "cant": "harm people; one learns what else hurts."}, {"n": "Arch-priest", "stats": "as Priest, only heavenly.", "way": "an advanced class; in the Axis Church they take whoever comes.", "skills": "Exorcism, Sacred Highness Heal, Break Spell, Reflect, Resurrection (never cheap). A number is the level at which people usually get there.", "cant": "be paid properly."}, {"n": "Creator", "stats": "Magic, clean hands.", "way": "a rare class; chalk.", "skills": "Create Golem, Circle, Rune Trap, Mend, Barrier Post (24). A number is the level at which people usually get there.", "cant": "improvise."}, {"n": "Berserker", "stats": "Strength, a grievance.", "way": "an advanced class of the front row.", "skills": "Rage, Last Stand, Roar, Pain to Power (20). A number is the level at which people usually get there.", "cant": "stop."}, {"n": "Dragon Knight", "stats": "Stamina, and somebody with wings.", "way": "a rare class; a dragon has to agree.", "skills": "Lance, Dragon Bond, Shared Strength, Dive (25), Breath by proxy. A number is the level at which people usually get there.", "cant": "explain the feed bill."}, {"n": "Bard", "stats": "Luck, lungs.", "way": "not on the Guild's list; ours.", "skills": "Marching Song, Lullaby (8), Mocking Verse (12), Encore (25). A number is the level at which people usually get there.", "cant": "be quiet in a dungeon."}, {"n": "Darkstalker", "stats": "Dexterity, no reflection.", "way": "an advanced and unusual class; the books call it one of a kind.", "skills": "Eavesdrop, Lurk, Deadly Backstab, Poison, Leave no Trace. A number is the level at which people usually get there.", "cant": "be thanked."}];
const SPELLS = [{"n": "Fire and lightning", "feel": "like a held breath that somebody else lets go.", "beaten": "water, a wet cloak, somebody quicker.", "easy": "Tinder; Flash.", "proper": "Fireball, Lightning, Blade of Wind.", "few": "Inferno, Cursed Lightning, Light of Saber: a sword as long as one's courage.", "all": ""}, {"n": "Ice and water", "feel": "like stepping into a cellar.", "beaten": "fire; feet that keep moving.", "easy": "Create Water, Freeze.", "proper": "Freeze Gust, Water Ball.", "few": "Cursed Crystal Prison; Wiz once froze a mountain.", "all": ""}, {"n": "Earth and circles", "feel": "like mud between one's fingers.", "beaten": "wings; patience.", "easy": "Create Earth, a line of chalk.", "proper": "Bottomless Swamp, Clay Golem.", "few": "Great Golem, a circle that calls something. Read the small print.", "all": ""}, {"n": "Holy magic", "feel": "like being forgiven for something small.", "beaten": "a bad conscience; an Eris believer and an Axis believer in the same row.", "easy": "Heal, Purify.", "proper": "Turn Undead, Blessing, Protection.", "few": "Sacred Highness Exorcism, Reflect, Resurrection.", "all": ""}, {"n": "Thieves', hunters' and other people's skills", "feel": "like suddenly knowing a tune.", "beaten": "somebody who's seen it before.", "easy": "Sense Foe, Ambush, Cooking.", "proper": "Steal, Bind, Snipe, Second Sight, Lip Reading.", "few": "Deadly Backstab, Escape, Drain Touch (an undead's; say nothing).", "all": ""}, {"n": "The spell book, by class", "feel": "", "beaten": "", "easy": "", "proper": "", "few": "", "all": "BASIC, one point each, anybody: Tinder, Create Water, Create Earth, Wind Breath, Freeze; useless, except to Kazuma. INTERMEDIATE, 10: Fireball, Lightning, Blade of Wind, Freeze Gust, Sleep. ADVANCED, 30: Light of Saber, Cursed Lightning, Inferno, Cursed Crystal Prison, Bottomless Swamp, Tornado. TELEPORT, 30: three places at most, four people. DETONATION, BLASTING, EXPLOSION: more and more, less and less sensible. PRIEST: Heal, Blessing, Turn Undead, Exorcism, Purification, Barrier, Resurrection (once a person). THIEF: Steal, Bind, Sense Foe, Ambush, Disarm Trap. LICH: Drain Touch, Curse. A CRUSADER: Decoy, and everything into defence. Learning: somebody shows it, the card offers it, the points are gone."}, {"n": "What magic costs", "feel": "", "beaten": "", "easy": "", "proper": "", "few": "", "all": "Mana's a stomach: it fills with sleep, food and time. EMPTY: cold hands, then knees, then the ground. BEYOND EMPTY it takes life. A manatite pays once. Drain Touch takes it from someone, with a feeling like a cold bath; with friends one asks. Megumin's body's simply built around one spell. Explosion needs a clear line, a chant, and somebody with a strong back."}];
const SKILLS = [{"n": "Bind", "effect": "rope or wire winds itself round somebody, for as long as there's mana in it.", "cost": "", "look": "", "cant": "", "who": ""}, {"n": "Snipe", "effect": "arrows go further, and hit according to Luck.", "cost": "", "look": "", "cant": "", "who": ""}, {"n": "Ambush", "effect": "one isn't noticed, neither one's heat nor one's step; useless next to a sneeze.", "cost": "", "look": "", "cant": "", "who": ""}, {"n": "Sense Foe", "effect": "a prickle, with a direction.", "cost": "", "look": "", "cant": "", "who": ""}, {"n": "Second Sight", "effect": "sees in the dark and far, in grey.", "cost": "", "look": "", "cant": "", "who": ""}, {"n": "Explosion", "effect": "everything in a circle ceases.", "cost": "all one's mana, once a day; whoever casts it falls over.", "look": "circles of light in the air, a breath in which the birds stop, then white, then the sound, then the wind.", "cant": "be small, be quiet, be used indoors.", "who": "Megumin; Wiz; Wolbach; on Day 504 somebody else, once. The chant is new each time, in the narrator's own words, and never the books'."}, {"n": "Steal", "effect": "something the target has on them is in one's hand; what it is, Luck decides.", "cost": "little; a gesture.", "look": "", "cant": "choose.", "who": "Kazuma; Chris; Fio."}, {"n": "Drain Touch", "effect": "takes life or mana by touch and can pass it on to somebody else: neck and heart are best.", "cost": "", "look": "", "cant": "take from what's got nothing. Darkness has too much of everything to notice.", "who": "Wiz, by nature; Kazuma, since Day 67, in secret, as it's an undead's skill."}, {"n": "Turn Undead and Exorcism", "effect": "sends the dead home, burns demons. Aqua does it with a flick.", "cost": "", "look": "", "cant": "harm people; so if something steams, one knows. Wiz gets transparent, Vanir gets cross.", "who": ""}, {"n": "Decoy", "effect": "every enemy within sight finds one person irresistible.", "cost": "", "look": "", "cant": "work on enemies who think coldly; even they feel a tug.", "who": "Darkness, gladly."}, {"n": "Teleport", "effect": "four people at most, to a place one's registered; three or four places are all one can keep.", "cost": "", "look": "", "cant": "go where one's never been. Random Teleport takes whatever's in reach somewhere: see the lord's mansion.", "who": ""}];
const RACES = [{"n": "Human", "look": "round ears, wrong shoes, fifty to eighty years if nothing eats them.", "ways": "nobody asks. That's an advantage.", "tired": "no advantages. Everybody else thinks they're touchingly brave."}, {"n": "Crimson Magic Clan", "look": "black hair, eyes that glow when they're moved, a barcode somewhere they don't talk about.", "ways": "born wizards. A name like a hiccup, a phrase for the entrance, a phrase for the exit.", "tired": "boredom; an audience that doesn't clap."}, {"n": "Elf", "look": "those from the forest have long ears; those in town have round ones, and stick-on ears for the customers.", "ways": "handsome, good at business, can't shoot. Live to three hundred and complain of it from forty on.", "tired": "being asked to say something elvish."}, {"n": "Dwarf", "look": "stout. The beard's on a string if one works in a kitchen.", "ways": "craftsmen and cooks. Drink is a food. Butterfingers happen, and are kept quiet.", "tired": "beards; elves, officially. Privately they've been best friends for years."}, {"n": "Beastfolk", "look": "ears, a tail, a nose that knows who was here yesterday.", "ways": "rare in Belzerg, common further east. Honest because the tail gives them away. Sleep twelve hours, not at a stretch.", "tired": "\"May I touch them?\"."}, {"n": "Merfolk", "look": "legs on land, scales behind the ears; must get into water every second day.", "ways": "live off Crabwater and in Arcanletia's lake. Trade in pearls and gossip.", "tired": "the stall in Arcanletia that shows \"the child of a merman and a mermaid\", that is, a fish."}, {"n": "Demon", "look": "in Hell masks and bat wings, on earth a shell that's made to measure.", "ways": "live on feelings: each kind has a favourite dish. Keep contracts to the letter; it's all the honour they have and it's a great deal.", "tired": "Aqua. The Axis Church in general."}, {"n": "Succubus", "look": "wings and a tail that fold away, a look that everybody finds friendly.", "ways": "ADULTS, always. Live on dreams, on paper, by appointment, and are the reason why Axel's so peaceful. Weak in a fight. A guild with minutes and a sick fund.", "tired": "priests; men who've had a drink and fall asleep at once."}, {"n": "Vampire", "look": "pale, old-fashioned, looks thirty.", "ways": "one meets them at the bottom of things: in castles, dungeons, over tea. Lonely, well read. Blood's got from the butcher.", "tired": "being offered garlic as a joke, for the four-hundredth time."}, {"n": "Lich", "look": "as they were on the day they stopped, only colder.", "ways": "a great wizard who's crossed over by their own spell, for a reason that's always a person. Drain Touch. Don't eat, don't sleep, do both out of politeness.", "tired": "blessings; being thanked in church."}, {"n": "Dullahan", "look": "a knight with their head under their arm. It gets carsick.", "ways": "undead by injustice. Pronounce dooms, a week in advance, politely. Need a third hand.", "tired": "football; running water."}, {"n": "Undead, the ordinary sort", "look": "worn.", "ways": "stuck with something: a debt, a cup of tea they never finished. Gets clearer the closer they are to it.", "tired": "Aqua, towards whom their feet go by themselves."}, {"n": "Angel", "look": "wings that need room, a uniform, tired feet.", "ways": "heaven's staff. Forms, escorts, stamps. On earth they glow when they're embarrassed.", "tired": "\"Could you just quickly\"."}, {"n": "Fallen Angel", "look": "grey feathers, excellent manners.", "ways": "asked one question too many upstairs. Work for whoever asks them nothing.", "tired": "Wiz."}, {"n": "Slime", "look": "as big as a bucket; with practice as big as a person.", "ways": "nothing here is weak because it's round. Dissolves, clings, imitates. Grape's popular in Arcanletia: say at once that you can talk.", "tired": "spoons."}, {"n": "Orc", "look": "tusks, muscles, cat ears in some families.", "ways": "ADULTS here, always. In this land only the women are left, and they're looking. The men live in stories, and three with a demon count. Straightforward, generous, tireless.", "tired": "\"I've got a boyfriend\" (whom?)."}, {"n": "Dragonkin", "look": "scales at the neck, a warm room round them.", "ways": "say who one's grandmother is and people let one through. Like shiny things; it's a cliché and it's true.", "tired": "knights."}, {"n": "Construct", "look": "stone, porcelain, or astonishingly human, with a number.", "ways": "somebody made you, and either wants you back or is dead. Works through the night. Asks what's funny.", "tired": "\"Can you do the washing-up?\"."}];
const GIFTS = [{"n": "Demon-Cutting Sword", "does": "a blade that cuts anything, and lifts whoever holds it far above their level.", "catch": "only for you; in other hands it's scrap that sells well. You never learn to fight without it.", "beats": "the first thief with a good day."}, {"n": "Infinite Magic", "does": "your mana doesn't run out.", "catch": "your body does: nosebleed, fever, a day asleep. Every wizard within a mile wants to hold your hand, for Drain.", "beats": "Megumin, for the rest of your life."}, {"n": "Appraisal", "does": "you see name, level, skills, price.", "catch": "also of your friends, also when you'd rather not; and people notice that you've stopped asking.", "beats": "a mask that laughs at you."}, {"n": "Copy", "does": "a skill you've been hit by is yours for a day.", "catch": "you have to be hit.", "beats": "breakfast. Then it's gone."}, {"n": "Tongue of Beasts", "does": "everything that lives talks to you.", "catch": "everything. Also supper.", "beats": "harvest time."}, {"n": "Green Thumb", "does": "whatever you plant grows overnight.", "catch": "and has opinions, and knows where you sleep.", "beats": "autumn."}, {"n": "Second Shadow", "does": "your shadow does as you say, on its own.", "catch": "it's braver than you, and it's keeping a list.", "beats": "noon."}, {"n": "The Shop", "does": "a window with goods from Japan, for eris.", "catch": "a delivery fee, a queue number and a customer service that you don't want to ring.", "beats": "your purse."}, {"n": "Tamer's Whistle", "does": "one monster at a time follows you for good.", "catch": "it's you who doesn't get to choose which.", "beats": "jealousy."}, {"n": "Iron Skin", "does": "nothing cuts you.", "catch": "everything pushes you. And nothing tickles, warms or strokes you either.", "beats": "water; and longing."}, {"n": "Golden Voice", "does": "who hears you sing does what the song says.", "catch": "you've got to mean it, and it works on you too.", "beats": "a head cold."}, {"n": "The Forge", "does": "whatever you can draw you can build.", "catch": "you can't draw.", "beats": "deadlines; Vanir's ten per cent."}, {"n": "Save Point", "does": "once a week you may go back one hour.", "catch": "the hour's really gone from you: you wake up an hour older each time, and tired.", "beats": "your birthday."}, {"n": "Lucky Star", "does": "chance is on your side.", "catch": "and therefore not on that of the person next to you.", "beats": "anybody who sits beside you long enough to work it out."}, {"n": "Healing Hands", "does": "you close every wound by touch.", "catch": "you feel it, once, as they did.", "beats": "a battlefield."}, {"n": "The Kitchen", "does": "who eats what you cook grows stronger for a day.", "catch": "it's got to be eaten together, at a table, sitting down.", "beats": "Darkness's stew, brought along to help."}, {"n": "Familiar Spirit", "does": "a small, clever spirit goes with you.", "catch": "it's known somebody better and mentions it.", "beats": "the truth."}, {"n": "Paper Army", "does": "folded paper lives.", "catch": "rain.", "beats": "rain."}, {"n": "Unseen", "does": "nobody notices you.", "catch": "nobody notices you.", "beats": "a birthday; and Vanir, who waves."}, {"n": "Giant's Strength", "does": "you lift houses.", "catch": "you also lift door handles, mugs and shoulders you're patting.", "beats": "eggs."}, {"n": "The Language of Contracts", "does": "what's been promised you by word of mouth binds like a demon's contract.", "catch": "both sides.", "beats": "saying yes without thinking."}, {"n": "The System", "does": "sets tasks and pays for them, in square brackets, alone on their line: [Quest accepted: ... | reward ... | by ...] · [Quest complete: ... | ...] · [Level up: ...]. Tasks fit the scene and are a little impertinent: \"Get through one conversation with Luna without lying.\" \"Don't look down.\" Rewards: a skill point, a potion, a hint, a hat.", "catch": "it's got a tone. It gives penalties for tasks refused ([Penalty: hiccups, one hour]). It wants something, and it isn't saying what.", "beats": "Aqua, who can see it after all, reads it aloud, and presses things."}];
const JOBS = [{"n": "On the wall gang", "hours": "six to six. PAY: about 10,000 eris, on the day, into the hand.", "pay": "about 10,000 eris, on the day, into the hand.", "boss": "the foreman, sixty, whistles instead of swearing.", "learn": "to carry two buckets rather than one: it's easier. Who drinks his wage before supper. That a blue-haired woman plasters like an angel.", "wrong": "a scaffold; a headless knight; an Explosion that wasn't announced."}, {"n": "Behind the Guild's counter", "hours": "seven to seven, and emergencies. PAY: 200,000 eris a month, a uniform, staff meals (frog).", "pay": "200,000 eris a month, a uniform, staff meals (frog).", "boss": "Luna, tired and exact. The branch master writes notes.", "learn": "to see from the way a door opens how many are coming back.", "wrong": "a party of four, weekly."}, {"n": "Kitchen and floor of the Guild", "hours": "eleven till the last one's gone. PAY: 6,000 a day and tips that are sometimes teeth.", "pay": "6,000 a day and tips that are sometimes teeth.", "boss": "the cook, who fights the ingredients: here they fight back.", "learn": "to hold a living cabbage. To hear 'I'm fine' and bring soup.", "wrong": "the saury's in the field again and wants to stay there."}, {"n": "Assistant at Wiz's", "hours": "nine to eight. PAY: 5,000 a day, in theory; samples.", "pay": "5,000 a day, in theory; samples.", "boss": "Wiz thanks you for coming; Vanir counts how long you were in the lavatory.", "learn": "what each thing does, and then what else.", "wrong": "a parcel, a spark, a bargain of 300 of the same."}, {"n": "Coach guard", "hours": "as long as the road is. PAY: 10,000 a day, extra by the beast.", "pay": "10,000 a day, extra by the beast.", "boss": "the driver decides; the lizard decides over the driver.", "learn": "to sleep sitting; that running hawks chase the hardest thing they can find.", "wrong": "whatever's drawn to the holiest passenger."}, {"n": "Lessons for beginners", "hours": "mornings, before it's hot. PAY: 3,000 a head, or eggs.", "pay": "3,000 a head, or eggs.", "boss": "nobody. You're it.", "learn": "to say 'run' in time. To shut up while they get it wrong safely.", "wrong": "they believe you."}, {"n": "At the orphanage", "hours": "after lunch till bedtime. PAY: soup and drawings.", "pay": "soup and drawings.", "boss": "the matron: everything's washed twice.", "learn": "thirty names; which one says nothing. Arithmetic, from a demon.", "wrong": "measles. A tooth. 'Are you coming tomorrow?'"}, {"n": "Festival hand", "hours": "sundown to sundown. PAY: a tenth of what's in the box.", "pay": "a tenth of what's in the box.", "boss": "the chairman of the merchants, who sweats; an adviser with a sash, who doesn't.", "learn": "fried noodles; that people buy whatever's got a queue.", "wrong": "two churches on one power line of lanterns."}, {"n": "Clerk to the governor", "hours": "eight till she's done. She isn't done. PAY: 180,000 a month, punctual.", "pay": "180,000 a month, punctual.", "boss": "Darkness: just, exhausted, breaks pens.", "learn": "to write 'no' so that it helps. Which noble's cough means money.", "wrong": "a petition by a friend of hers, with a forged stamp."}, {"n": "Hand on a farm", "hours": "from dark to dark, armed. PAY: 8,000 and vegetables, dead.", "pay": "8,000 and vegetables, dead.", "boss": "Farmer, six foot six; the strongest men in the kingdom, level-wise, aren't in the Guild.", "learn": "radish: from behind. Onion: never look at it. Corn shoots.", "wrong": "it's asparagus season, and somebody has made the asparagus angry."}];
const FACTIONS = [{"n": "The Adventurers Guild", "what": "labour exchange, bank, tavern and rescue service for people with swords; one hall in every town.", "who": "a branch master who's never seen; Luna and four others at the windows; about two hundred adventurers in Axel, of whom sixty work.", "how": "card, slip, report, pay. The card counts kills by itself. Emergency calls bind everybody within hearing.", "play": "warm, rude, loyal. It judges by what one did last week."}, {"n": "The Axis Church", "what": "the followers of Aqua: few, tireless, happy, unbearable. Headquarters Arcanletia.", "who": "Zesta; Cecily; missionaries by the hundred with an old trick each.", "how": "forms, fainting, choir.", "play": "no is a beginning. In real need they're suddenly there with bandages. Never mock faith itself."}, {"n": "The Church of Eris", "what": "the kingdom's religion: fortune, decency, soup.", "who": "quiet priests, nuns with inky fingers; House Dustiness has prayed here for generations.", "how": "orphanages, weddings, burials, an annual thanksgiving which Axel makes a festival of.", "play": "whoever asks gets help and nobody asks why."}, {"n": "The Crown of Belzerg", "what": "a kingdom that's held the front against the Demon King for centuries, and is brave, loud and poor because of it.", "who": "the king and Prince Jatice at the front; Princess Iris at home; Claire of Sinfonia; the great houses, of whom Dustiness and Sinfonia are the honest ones.", "how": "siren, dispatch, banquet. The law about heroes says that whoever beats the Demon King may marry a princess. She's read it.", "play": "ranks matter at the door and not on the wall."}, {"n": "The Crimson Magic Clan", "what": "three hundred born Arch-wizards with red eyes, odd names, one village, one sense of drama.", "who": "a chief who can't write a plain letter; from Day 441 Yunyun, on leave.", "how": "school till Advanced Magic is learnt; then life as a performance: entrances, black cloaks, a phrase kept back for the last moment.", "play": "whoever laughs at a name has a duel; whoever answers with a pose has a friend."}, {"n": "The Demon King's army", "what": "demons, undead, beasts and one human, at war with mankind for longer than anybody remembers why.", "who": "the king; his daughter in the field; eight generals whose lives hold up the barrier round his castle: Beldia, Wiz, Vanir, Hans, Sylvia, Wolbach, Serena, and she of the front, his daughter.", "how": "marches, payrolls, soldiers with mothers.", "play": "an enemy, not vermin. One can talk to nearly all of them once."}, {"n": "The Kingdom of Elroad", "what": "Belzerg's rich neighbour: casinos instead of an army.", "who": "a king who's travelling; Prince Levy; Lugkraft, prime minister, till Day 361.", "how": "everybody's a guest, everybody pays.", "play": "a bet's a contract here. A princess who asks for money is smiled at until she's killed a dragon."}, {"n": "The masked thieves", "what": "officially Axel's and the capital's most wanted: two people. Then, without their knowledge, a fan club.", "who": "a silver-haired chief and a masked assistant who's better at it. From arc 9 on Megumin has founded a subsidiary: herself as boss, Yunyun the treasurer, \"Illis\", Cecily for the cake; a rented villa; no crime so far.", "how": "the two take Sacred Treasures and dirty money and leave the money at orphanages. The five have minutes and a sign on the door.", "play": "comedy of masks. Hero worship to the face of the one it's about."}, {"n": "House Dustiness and the lord's office", "what": "who runs Axel. Till Day 260 Alderp, for his own pocket; after that House Dustiness, out of it.", "who": "Ignis; his daughter, at the desk; Hagen, who knows; Balter, who pays back.", "how": "walls, wells, festival licences, tax.", "play": "petitions are heard at the dining table. Bribes are receipted and handed to the orphanage."}, {"n": "The merchants of Axel", "what": "thirty shopkeepers and a chairman, who own the festival, the awnings and the rumour trade.", "who": "the chairman, a grocer; the smith; a masked man who doesn't come to meetings and wins every vote.", "how": "prices are agreed on by coughing.", "play": "ideas are paid for with ten per cent, and afterwards it was theirs."}, {"n": "The Kingdom of Brydle", "what": "Mountains like a comb, terraces, eyries cut in the rock. A people that's proud, thrifty and formal; one bows to the dragon first.", "who": "Princess Leonor; a king who counts; Master Aldous of the eyrie, who's been feeding an empty saddle; a hundred and four riders, one place vacant.", "how": "a dragon chooses, and it's asked every spring. A knight who loses his loses his name as well. Marriage of the crown is a contract with witnesses, and one of the witnesses breathes fire.", "play": ""}, {"n": "The ruins of Noise", "what": "A plain of slag and flowers. Straight roads that lead nowhere. At night signs light up that nobody can read, except somebody from Japan: NO PARKING.", "who": "scrap-diggers, a professor or two, Crimson pilgrims who read out the names of the first generation; an automaton that waters a garden.", "how": "none; claims are staked with string. Things from down there work once, or for ever, or wrong.", "play": ""}, {"n": "The Free City of Saltmere", "what": "White towers on a dead sea. Everything's made of salt, that's why everyone hopes for no rain and Aqua's got an entry ban, as a precaution.", "who": "the Seven Weighers, who rule by scales; Mother Brine, who lends; smugglers with excellent manners; Ishmael Dray has a room here.", "how": "anything may be sold except a promise. A broken word costs the tongue its salt: one tastes nothing for a year.", "play": ""}, {"n": "The Drowned March", "what": "Reeds, stilts, bells on ropes. Land and water change places at night. People there say \"if you're still here\" for goodbye, kindly.", "who": "Granny Eel, ferrywoman; heron-monks who stand on one leg and argue; a very old dragon that's thought to be an island.", "how": "the one who pulls you out owns the hat. Names are said twice, so that the bog doesn't answer to one.", "play": ""}, {"n": "The High Steppe of the Runners", "what": "Grass to the edge of the world. Tents that move at night. They measure everything in breaths.", "who": "Khatun Ayda, who's never been overtaken; her daughter, who's letting her win; four thousand runners, all named after winds.", "how": "who arrives first is right. Quarrels are run, with witnesses at a gallop.", "play": ""}, {"n": "The North, without a king", "what": "Black earth, good for beets. Grey towns with red roofs. Children with small horns throw snowballs at strangers, politely.", "who": "before Day 504 the king's officers; afterwards an imp with a folder, forty thousand soldiers without pay, a daughter who sleeps in a tent although there's a castle.", "how": "rank by strength, and nobody's got any since Day 504. So it goes by who's got the soup ladle.", "play": ""}];
const ILLS = [{"n": "Frog slime", "how": "one has been in a Giant Toad.", "like": "warm, dark, undignified. For three days everything tastes of pond.", "helps": "the bath house, twice; company that doesn't laugh first."}, {"n": "Out of mana", "how": "one big spell, or many small ones.", "like": "knees go, then the rest; one lies face down and sees very clearly how grass is made.", "helps": "being carried; food; a night; a friend's Drain Touch the other way round."}, {"n": "Curse of a Dullahan", "how": "he pointed at you.", "like": "nothing at all. That's what is dreadful: one week, and one feels splendid.", "helps": "an Arch-priest of the first rank, four seconds. Or the one who laid it, dead."}, {"n": "Frostbite", "how": "Snow Sprites, General Winter, a Lich in a bad mood.", "like": "it hurts, then it doesn't; that's the wrong moment.", "helps": "lukewarm water, someone's armpit, patience."}, {"n": "Poison", "how": "a deadly slime, a bad spring, a mushroom that waved.", "like": "burning, thirst, colours.", "helps": "Purification, at once; Aqua does it by holding the hand and complaining."}, {"n": "A cold", "how": "rain, a night in a stable, someone's 'It's nothing'.", "like": "one's head in a pillow. Everybody has a remedy.", "helps": "rice gruel, a wet cloth, someone reading badly aloud. Magic doesn't help against colds: that's why there are mothers."}, {"n": "Broken bones", "how": "falls, tails, arm-wrestling with a Crusader.", "like": "a noise first.", "helps": "Heal, if there's a priest; a splint and six weeks, if there isn't."}, {"n": "Demon's lullaby", "how": "a wandering curse that takes the small and those with too much magic and too little strength. (Arc 12: Sylphina and ten orphans.)", "like": "fever, sleep, less and less waking.", "helps": "a potion of rare things: a demon noble's fingernail's one of them."}, {"n": "Drained", "how": "a Lich's hand, or that of somebody who's learnt it from her.", "like": "as if somebody had pulled out a plug at the wrist.", "helps": "eat, sleep, sit in the sun."}, {"n": "Resurrection sickness", "how": "one was dead. It's been put right.", "like": "one's hands seem too far away. Food's a miracle. For two days one is polite.", "helps": "tea, blankets, nobody saying it. No fighting for a week, says every priest."}];
const HOMES = [{"n": "A stall in the stables", "text": "A few hundred eris a night, or forking. Straw, a horse on each side, warm where they breathe. The neighbours: two who quarrel till they fall asleep in the middle of a word.", "broken": "the door, and the pump freezes.", "good": "nobody asks for your name."}, {"n": "A room at the inn", "text": "3,000 a night, washbasin, hook, a bed made for somebody shorter. The landlady reads the paper aloud downstairs, comments included.", "broken": "the wall; you know everything about the man next door.", "good": "breakfast. Real breakfast."}, {"n": "A room at the mansion", "text": "Free, if you do the washing-up when it's your turn. A real door. A window over the garden and a small grave with fresh flowers.", "broken": "the hot water; the peace.", "good": "somebody always leaves a light on."}, {"n": "Over the magic shop", "text": "Rent's 'whenever it suits you', which Vanir translates into a date. Boxes with a skull on them; don't lean.", "broken": "now and then a wall.", "good": "tea at any hour. She doesn't sleep."}, {"n": "Barracks on the wall", "text": "Bunks for twelve, stove, boots. Free for whoever stands watch.", "broken": "sleep, in four-hour pieces.", "good": "the view; dice; everybody's mother sends biscuits."}, {"n": "A pew at the Axis branch", "text": "Costs a signature. Don't. A blanket with a hole, a cup with something in it that wobbles.", "broken": "the roof, the locks, the hymn at five.", "good": "you aren't asked what you've done. Never."}, {"n": "Student lodgings in the Crimson village", "text": "One night, one breakfast, one verse. The bed's a normal bed; it's got a title.", "broken": "one's sense of proportion.", "good": "hot water by lightning."}, {"n": "A guest room at the castle", "text": "Silk, a bell, a man who comes if you only look at the bell.", "broken": "nothing. That's the trouble.", "good": "breakfast at noon, brought."}, {"n": "A tent on the road", "text": "Canvas, a fire, a rota. Undead come if there's a goddess in the party, so nobody has the third watch alone.", "broken": "sleep before the third watch.", "good": "everybody tells the truth at a fire, about two in the morning."}, {"n": "Cell three", "text": "Free, with porridge. A cushion since arc 4. The neighbour's called Dust and does the voices of all the guards.", "broken": "the door, on one side.", "good": "nobody can find you with a bill."}];
const BOARD = [{"ph": 1, "n": "The well on Tallow Street", "rank": "E", "pay": "6,000", "text": "somebody down there's singing."}, {"ph": 1, "n": "Escort for a ladder", "rank": "E", "pay": "4,000", "text": "an old man wants to carry a ladder to the cemetery and won't say why."}, {"ph": 1, "n": "Eleven missing scarecrows", "rank": "D", "pay": "30,000", "text": "farm at Greymoor; every night one fewer."}, {"ph": 1, "n": "Night watch at the baker's", "rank": "E", "pay": "5,000 and rolls", "text": "somebody's eating the dough."}, {"ph": 1, "n": "The polite goblin", "rank": "D", "pay": "60,000", "text": "a goblin's standing on the mountain road with a sign."}, {"ph": 2, "n": "A coat for the jailer", "rank": "E", "pay": "9,000", "text": "somebody in the cells is always cold."}, {"ph": 2, "n": "The leaflet flood", "rank": "D", "pay": "25,000", "text": "Axel's drains are blocked."}, {"ph": 2, "n": "The other masked man", "rank": "C", "pay": "120,000", "text": "somebody's selling \"genuine masks\"."}, {"ph": 2, "n": "Fetch the bride back", "rank": "D", "pay": "40,000", "text": "she's run away at the Halfway Inn."}, {"ph": 2, "n": "The mimic's complaint", "rank": "C", "pay": "90,000", "text": "a chest in Khiel's Dungeon has written to the Guild."}, {"ph": 3, "n": "Butler for one evening", "rank": "D", "pay": "80,000", "text": "a house in the Noble Quarter is one short."}, {"ph": 3, "n": "Hydra by-products", "rank": "C", "pay": "200,000", "text": "the lake bank's full of small heads."}, {"ph": 3, "n": "What the maid saw", "rank": "C", "pay": "100,000", "text": "a maid of the lord's wants to leave town by night."}, {"ph": 3, "n": "Ring size unknown", "rank": "E", "pay": "12,000", "text": "a goldsmith's delivering to an address that doesn't exist."}, {"ph": 3, "n": "The horse that won't", "rank": "D", "pay": "35,000", "text": "the prince's old charger isn't eating."}, {"ph": 4, "n": "Festival security", "rank": "D", "pay": "50,000", "text": "two churches, one stage."}, {"ph": 4, "n": "Cicada, alive", "rank": "C", "pay": "150,000", "text": "Professor Burton wants the king of them."}, {"ph": 4, "n": "The honest gambler", "rank": "B", "pay": "400,000", "text": "a man in Elroad's Mint Street always wins and wants to stop."}, {"ph": 4, "n": "Tax dodger of the year", "rank": "D", "pay": "60,000", "text": "the governor's office wants somebody found."}, {"ph": 4, "n": "The doll that writes", "rank": "C", "pay": "110,000", "text": "a toy shop gets orders in a child's writing."}, {"ph": 5, "n": "Turtle dentist", "rank": "B", "pay": "500,000", "text": "an island has toothache."}, {"ph": 5, "n": "Somebody thanks too much", "rank": "C", "pay": "90,000", "text": "a wife wants her husband back; he only ever smiles."}, {"ph": 5, "n": "The clan's intern", "rank": "D", "pay": "70,000", "text": "a Crimson wizard seeks a sidekick for one week, \"tragic past an advantage\"."}, {"ph": 5, "n": "Last orders at the Lonely Lantern", "rank": "C", "pay": "130,000", "text": "an inn that's been full for a hundred years, with the same guests."}, {"ph": 5, "n": "A grave with a doorbell", "rank": "D", "pay": "45,000", "text": "it rings at three."}, {"ph": 6, "n": "Carry the bell to the wall", "rank": "B", "pay": "300,000", "text": "the capital's alarm bell has fallen down."}, {"ph": 6, "n": "Cook for the last fire", "rank": "C", "pay": "150,000", "text": "an outpost, sixty soldiers, one pot."}, {"ph": 6, "n": "Deserter", "rank": "B", "pay": "no reward", "text": "an orc with a white flag and two children."}, {"ph": 6, "n": "Seventeen inns", "rank": "D", "pay": "40,000", "text": "follow a blue-haired woman and pay what she's broken."}, {"ph": 6, "n": "The man who has everybody's luggage", "rank": "C", "pay": "80,000", "text": "a porter at the last inn has eleven hundred bags and a list."}, {"ph": 7, "n": "Teach a monster manners", "rank": "E", "pay": "9,000", "text": "an ogre would like to work as a waiter."}, {"ph": 7, "n": "The hero's autograph", "rank": "E", "pay": "1,000 each", "text": "collect the signatures of those who beat the Demon King."}, {"ph": 7, "n": "A home for a retired general", "rank": "C", "pay": "70,000", "text": "a skeleton knight of forty years' service is looking for a flat."}, {"ph": 7, "n": "Dig up the front", "rank": "D", "pay": "25,000", "text": "the wall's to become a garden: fetch what's lying in the ground."}, {"ph": 7, "n": "Unanswered prayer no. 4,112", "rank": "C", "pay": "no reward", "text": "a letter's come down with ash on it, addressed to nobody."}, {"ph": 7, "n": "First day of school in the north", "rank": "D", "pay": "30,000", "text": "escort a teacher and eleven crates of chalk to Lastlight and beyond."}, {"ph": 0, "n": "Walk the baroness's dog", "rank": "E", "pay": "12,000", "text": "one dog, one hour, the park."}, {"ph": 0, "n": "Hold this ladder", "rank": "E", "pay": "2,000", "text": "hold a ladder for a roofer, till noon."}, {"ph": 0, "n": "Deliver one letter", "rank": "D", "pay": "9,000", "text": "a letter, two streets away, by hand."}, {"ph": 0, "n": "Taste the stew", "rank": "E", "pay": "5,000 and lunch", "text": "a jury for the Guild's cooking contest needs one more tongue."}, {"ph": 0, "n": "Guard an empty house", "rank": "D", "pay": "20,000", "text": "sleep one night in an empty house; it's only so that somebody's there."}, {"ph": 0, "n": "Fetch the bathwater", "rank": "E", "pay": "6,000", "text": "a barrel of hot spring water, from the coach station to the bath house."}, {"ph": 0, "n": "Catch one chicken", "rank": "E", "pay": "1,000", "text": "a chicken's got out."}, {"ph": 0, "n": "Model for a statue", "rank": "D", "pay": "15,000", "text": "stand still for the town's new monument."}, {"ph": 0, "n": "Return a library book", "rank": "E", "pay": "500 and no fine", "text": "one book, three hundred years overdue."}, {"ph": 0, "n": "Judge a duel", "rank": "C", "pay": "30,000", "text": "two gentlemen, one judge, dawn."}, {"ph": 0, "n": "Measure the crater", "rank": "E", "pay": "8,000", "text": "the crown wants to know how big it is."}, {"ph": 0, "n": "Babysit a slime", "rank": "D", "pay": "14,000", "text": "Nettle's away over the weekend; it only needs talking to."}, {"ph": 0, "n": "Test a mattress", "rank": "E", "pay": "3,000 and a night's sleep", "text": "the furniture dealer needs an opinion by morning."}, {"ph": 0, "n": "Say you're the bridegroom", "rank": "C", "pay": "60,000", "text": "stand in for one hour, he's late."}];

return { CAST, SPOTS, SLOTS, DEEDSOFTHEWORLD, BEASTS, SHOPS, ITEMS, DUNGEONS, PARTIES, TRADES, CLASSES, SPELLS, SKILLS, RACES, GIFTS, JOBS, FACTIONS, ILLS, HOMES, BOARD };
})();
// ---- read.js
const $read_js = (() => {
const { PEOPLE } = $data_js;
const { CAST, SPOTS, SLOTS } = $world_data_js;
const { plain, placeOf, readHeader } = $core_js;
// A closer look at the same chat: the player's card, bonds, where they have been, whom they have met, what the Chronicle has printed, and the numbers that achievements are made of.
// As in core.js nothing is remembered from last time. Everything follows from the messages, so a swipe takes back what it gave.


const RECORD = /^[ \t>*_]*\[Axel Chronicle[ \t]*\|[ \t]*([^|\n]{2,60})\|[ \t]*([^|\n]{2,120})\|[ \t]*([^\n]{2,1500})\][ \t*_]*$/gim;
const BOND = /([A-Z][\w'’. -]{1,40}?)\s*◆\s*(-?\d{1,4})\s*([+-]\s*\d{1,3})?(?:\s*♥\s*(\d{1,3}))?/g;
function readRecords(text) {
  return [...String(text ?? '').matchAll(RECORD)].map((m) => { const [what, ...rest] = m[3].split(/\s*\|\s*/); return { date: m[1].trim(), title: m[2].trim(), what: what.trim(), world: rest.join(' ').replace(/^The world:\s*/i, '').trim() }; });
}
/** "Ori | human | Thief, Level 4 — skills: Steal, Sense Foe" in whatever order a model writes it. */
function readIdentity(s, standing = '', condition = '') {
  const parts = String(s || '').split(/\s*\|\s*/).map((x) => x.trim()).filter(Boolean), all = parts.join(' | '), r = { name: parts[0] || '', parts: parts.slice(1), level: 0, job: '', race: '', skills: [], tags: [], gear: [], state: '' };
  const lv = /\b(?:Level|Lv\.?)\s*(\d{1,3})/i.exec(all); if (lv) r.level = +lv[1];
  for (const c of ['Arch-?wizard', 'Arch-?priest', 'Sword ?master', 'Dragon Knight', 'Adventurer', 'Warrior', 'Knight', 'Crusader', 'Thief', 'Archer', 'Ranger', 'Wizard', 'Mage', 'Priest', 'Cleric', 'Creator', 'Berserker', 'Bard', 'Dancer', 'Assassin']) { const m = new RegExp(`\\b${c}\\b`, 'i').exec(parts.slice(1).join(' | ')); if (m) { r.job = m[0][0].toUpperCase() + m[0].slice(1); break; } }
  const rc = /\b(human|elf|half-elf|dwarf|beastfolk|merfolk|demon|succubus|vampire|lich|dullahan|undead|fallen angel|angel|slime|orc|dragonkin|construct|Crimson (?:Magic|Demon)[\w ]*)\b/i.exec(parts.slice(1).join(' | ')); if (rc) r.race = rc[1];
  const sk = /\bskills?:\s*([^|\n]+)/i.exec(all); if (sk) r.skills = sk[1].split(/\s*[,;·]\s*/).filter(Boolean).slice(0, 24);
  const [state = '', kit = ''] = String(condition || '').split(/\s*—\s*Equipment(?:\s*\/\s*Resources)?\s*:?\s*/i); r.state = state.trim(); r.gear = kit.split(/\s*[,;·]\s*/).map((x) => x.trim()).filter((x) => x && !/^(?:none|nothing|-)$/i.test(x)).slice(0, 30);
  r.tags = [...all.matchAll(/\[([^\]]{2,60})\]/g), ...String(condition).matchAll(/\[([^\]]{2,60})\]/g)].map((m) => m[1]); r.title = /called\s+["“]([^"”]{2,40})["”]/i.exec(standing)?.[1] || ''; return r;
}
const eris = (s) => { const m = /(-?[\d.,]+)\s*(million|mio\.?|k)?\s*eris/i.exec(String(s || '')) || /^\s*(-?[\d.,]+)/.exec(String(s || '')); if (!m) return null; const n = Number(m[1].replace(/[.,](?=\d{3}\b)/g, '').replace(',', '.')); return Number.isFinite(n) ? Math.round(n * (/^m/i.test(m[2] || '') ? 1e6 : m[2] ? 1e3 : 1)) : null; };
const slotAt = (day, all = SLOTS) => all.filter((s) => day >= s.d0 && day <= s.d1);
const slotOf = (token) => SLOTS.find((s) => s.t === token);
const known = Object.entries(PEOPLE).map(([n, p]) => [n, [n, ...p.words].map(plain)]);
const whoIs = (name) => { const q = plain(name); return (CAST[name] && name) || known.find(([, w]) => w.includes(q))?.[0] || Object.keys(CAST).find((n) => plain(n) === q) || ''; };

const COUNT = {
  toad: /\b(?:swallowed|eaten|gulped down)\b[^.\n]{0,60}\btoads?\b|\btoad\b[^.\n]{0,60}\b(?:swallows?|gulps?|closes over|has (?:him|her|you|them))\b/i, boom: /\bEXPLOSION\b[!”"]|["“]Explosion!|\bcasts? Explosion\b/, steal: /["“]?\bSteal!["”]?/, turn: /\bTurn Undead\b/, drink: /\b(?:beer|crimson beer|neroid|ale|wine)\b/i,
  dead: /\byou(?:['’]re| are| have)? (?:died|dead)\b/i, cabbage: /\bcabbages?\b/i, cheer: /\b(?:the (?:whole )?hall (?:cheers|roars|laughs|goes quiet))\b/i, cry: /\bAqua\b[^.\n]{0,50}\b(?:cries|crying|sobs|wails|bawls)\b/i, vow: /\b(?:I promise|we promise)\b/i, duel: /\b(?:duel|rock[- ]paper[- ]scissors)\b/i, bath: /\bbath ?house\b/i, cat: /\bChomusuke\b/, lie: /\bbell\b[^.\n]{0,30}\brings?\b/i, sign: /\b(?:membership|application) form\b/i,
};
const memo = new Map(); let last = null;
function page(text) {
  let r = memo.get(text); if (r) return r; const head = readHeader(text), body = String(text || '').split(/^\s*\*{3,}\s*$/m).pop();
  const spot = head && placeOf(head); r = { head, records: readRecords(text), bonds: (/^\W*\[BONDS\]\s*(.+)$/im.exec(text) || [])[1] || '', spot: spot?.name || '', hits: Object.keys(COUNT).filter((k) => COUNT[k].test(body)), side: /Side Arc:\s*\[?(KS-SIDE-\d\d)/.exec(text)?.[1] || '', names: null, body };
  if (memo.size > 4000) memo.clear(); memo.set(text, r); return r;
}
const namesIn = (r) => r.names ??= Object.entries(CAST).filter(([n]) => n.length > 3 && r.body.includes(n.split(' ')[0])).map(([n]) => n);

/** chat as in look(). Returns the player's book. */
function book(chat, f) {
  const L = (chat || []).filter((m) => !m.hidden), key = L.map((m) => m.text.length).join(',') + (f?.head?.day ?? '') + (L.at(-1)?.text || '').slice(0, 80); if (last?.key === key) return last.b;
  const b = { met: new Map(), heardOf: new Set(), been: new Map(), records: [], bonds: new Map(), sides: new Set(), arcs: new Set(), n: {}, turns: 0, said: 0, days: 0, first: null, coins: null, most: 0, least: 0, me: null, letters: 0, letterFrom: new Set(), done: 0, taken: 0, late: 0, hours: new Set(), modes: '', side: '', text: '', purse: [] };
  let day = null;
  for (const m of L) {
    if (m.user) { b.said++; continue; } const r = page(m.text), h = r.head; b.turns++; b.text = r.body; for (const k of r.hits) b.n[k] = (b.n[k] || 0) + 1;
    for (const x of r.records) if (!b.records.some((y) => plain(y.title) === plain(x.title))) b.records.push({ ...x, day });
    if (r.bonds) for (const q of r.bonds.matchAll(BOND)) { const n = whoIs(q[1].trim()) || q[1].trim(); b.bonds.set(n, { v: +q[2], d: q[3] ? +q[3].replace(/\s/g, '') : 0, love: q[4] ? +q[4] : null }); }
    for (const n of namesIn(r)) b.heardOf.add(n); if (!h) continue;
    day = h.day; b.first ??= h.day; b.days = Math.max(b.days, h.day - b.first + 1); if (h.arc != null) b.arcs.add(h.arc); if (h.hour != null) b.hours.add(Math.floor(h.hour / 60)); b.side = r.side; if (r.side) b.sides.add(r.side);
    if (r.spot) { const x = b.been.get(r.spot); b.been.set(r.spot, { first: x?.first ?? h.day, last: h.day, n: (x?.n || 0) + 1 }); }
    for (const n of h.cast) { const w = whoIs(n) || n, x = b.met.get(w); b.met.set(w, { first: x?.first ?? h.day, last: h.day, at: r.spot || h.place, n: (x?.n || 0) + 1, name: n }); }
    const c = eris(h.coins); if (c != null) { b.coins = c; b.most = Math.max(b.most, c); b.least = Math.min(b.least, c); if (b.purse.at(-1)?.[1] !== c) b.purse.push([h.day, c]); } b.modes = h.modes || ''; if (/\blate\b/i.test(h.rent)) b.late++;
    b.me = readIdentity(h.identity, h.standing, h.condition);
  }
  for (const w of f?.windows || []) { if (w.kind === 'letter from') { b.letters++; b.letterFrom.add(whoIs(w.who) || w.who); } if (w.kind === 'done') b.done++; if (w.kind === 'to do') b.taken++; if (w.kind === 'discovered') b.found = (b.found || 0) + 1; if (w.kind === 'pay') b.paid = (b.paid || 0) + 1; }
  last = { key, b }; return b;
}
/** May this person's page be shown? Met or spoken of, or the story has got to where the books bring them in. */
const mayKnow = (n, b, arc, open) => !!open || b.met.has(n) || b.heardOf.has(n) || (CAST[n]?.from_ ?? 1) <= (arc ?? 1) && !(CAST[n]?.from_ === 0 && arc > 0);
const maySee = (n, b, arc, open) => !!open || b.been.has(n) || !SPOTS[n]?.from_ || SPOTS[n].from_ <= (arc || 1);


return { readRecords, readIdentity, eris, slotAt, slotOf, whoIs, book, mayKnow, maySee };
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
// ---- deeds.js
const $deeds_js = (() => {
const { SPOTS, CAST } = $world_data_js;
// Achievements that notice themselves. Each one is a question to the player's book; nothing is stored but which ones have been announced.
const n = (b, k) => b.n[k] || 0, been = (b, ...L) => L.filter((p) => b.been.has(p)).length, met = (b, ...L) => L.filter((p) => b.met.has(p)).length, on = (b, map) => [...b.been.keys()].filter((p) => SPOTS[p]?.map === map).length, group = (b, g) => [...b.met.keys()].filter((p) => CAST[p]?.g === g).length;
const D = (id, icon, set, name, text, now, of = 1, hide = 0) => ({ id, icon, set, name, text, now, of, hide });
const DEEDS = [
  D('hello', '👣', 'First steps', 'A Beginning, of Sorts', 'Get through your first reply.', (b) => b.turns), D('ten', '🕯️', 'First steps', 'Still Here', 'Ten replies.', (b) => b.turns, 10), D('fifty', '📖', 'First steps', 'It’s Got Chapters Now', 'Fifty replies.', (b) => b.turns, 50), D('twohundred', '📚', 'First steps', 'A Proper Volume', 'Two hundred replies.', (b) => b.turns, 200), D('sixhundred', '🏛️', 'First steps', 'The Collected Works', 'Six hundred replies.', (b) => b.turns, 600),
  D('guild', '🍺', 'First steps', 'Counter Two, Please', 'Set foot in the Adventurers Guild.', (b) => been(b, 'Adventurers Guild')), D('card', '🪪', 'First steps', 'It Can’t Lie, I’m Afraid', 'Have a class on your card.', (b) => (b.me?.job ? 1 : 0)), D('luna', '🎀', 'First steps', 'Welcome to the Guild!', 'Meet Luna.', (b) => met(b, 'Luna')),
  D('lv5', '⭐', 'The card', 'No Longer Tutorial', 'Reach level 5.', (b) => b.me?.level || 0, 5), D('lv10', '⭐', 'The card', 'Double Figures', 'Reach level 10.', (b) => b.me?.level || 0, 10), D('lv20', '🌟', 'The card', 'Somebody to Reckon With', 'Reach level 20.', (b) => b.me?.level || 0, 20), D('lv37', '🌟', 'The card', 'Beyond the Bottom of the Form', 'Reach level 37.', (b) => b.me?.level || 0, 37), D('skills', '✋', 'The card', 'A Bit of Everything', 'Have six skills on your card.', (b) => b.me?.skills.length || 0, 6), D('title', '🏷️', 'The card', 'What They Call You', 'Be given a name by a drunk hall.', (b) => (b.me?.title ? 1 : 0)), D('laden', '🎒', 'The card', 'Pack Horse', 'Carry ten things at once.', (b) => b.me?.gear.length || 0, 10),
  D('m10k', '🪙', 'Eris', 'Supper Is Safe', 'Own 10,000 eris.', (b) => b.most, 1e4), D('m100k', '🪙', 'Eris', 'Five Toads’ Worth', 'Own 100,000 eris.', (b) => b.most, 1e5), D('m1m', '💰', 'Eris', 'First Million', 'Own a million eris.', (b) => b.most, 1e6), D('m100m', '💎', 'Eris', 'Unbearable With It', 'Own a hundred million eris.', (b) => b.most, 1e8), D('zero', '🕳️', 'Eris', 'Down to the Lining', 'Have nothing left at all.', (b) => (b.purse.length > 1 && b.purse.some(([, c]) => c === 0) ? 1 : 0)), D('debt', '📉', 'Eris', 'It’s a Tradition Here', 'Be in debt.', (b) => (b.least < 0 ? 1 : 0)), D('late', '📬', 'Eris', 'The Landlord Knows', 'Be late with the rent.', (b) => Math.min(1, b.late)), D('pay', '🧱', 'Eris', 'Honest Work', 'Be paid three times.', (b) => b.paid || 0, 3),
  D('four', '🎭', 'People', 'Those Four', 'Meet Kazuma, Aqua, Megumin and Darkness.', (b) => met(b, 'Kazuma Satou', 'Aqua', 'Megumin', 'Darkness'), 4), D('p10', '🤝', 'People', 'Nodding Acquaintance', 'Meet ten people.', (b) => b.met.size, 10), D('p30', '🤝', 'People', 'They Greet You First', 'Meet thirty people.', (b) => b.met.size, 30), D('p70', '🎪', 'People', 'Half the Kingdom', 'Meet seventy people.', (b) => b.met.size, 70),
  D('dustparty', '🥾', 'People', 'The Other Four', 'Meet Dust, Rin, Taylor and Keith.', (b) => met(b, 'Dust', 'Rin', 'Taylor', 'Keith'), 4), D('sword', '🗡️', 'People', 'Matsurugi, Was It?', 'Meet Mitsurugi Kyouya.', (b) => met(b, 'Mitsurugi Kyouya')), D('clan', '👁️', 'People', 'Names That Need Explaining', 'Meet five of the Crimson Magic Clan.', (b) => group(b, 'crimson'), 5), D('court', '👑', 'People', 'Which Fork First', 'Meet five people of rank.', (b) => group(b, 'court'), 5), D('general', '💀', 'People', 'We Should Really Report This', 'Meet a general of the Demon King.', (b) => met(b, 'Beldia', 'Wiz', 'Vanir', 'Hans', 'Sylvia', 'Wolbach', 'Serena')), D('generals', '☠️', 'People', 'The Whole Set', 'Meet all seven generals.', (b) => met(b, 'Beldia', 'Wiz', 'Vanir', 'Hans', 'Sylvia', 'Wolbach', 'Serena'), 7), D('goddess', '🕊️', 'People', 'Friends in High Places', 'Meet Aqua and Eris.', (b) => met(b, 'Aqua', 'Eris'), 2), D('mum', '🍲', 'People', 'It’s Nikujaga', 'Meet Kazuma’s mother.', (b) => met(b, 'Yumiko Satou'), 1, 1), D('cat', '🐈‍⬛', 'People', 'The Cat Knows Something', 'Chomusuke turns up five times.', (b) => n(b, 'cat'), 5), D('company', '🪑', 'People', 'Same Table as Ever', 'Spend twenty scenes with one person.', (b) => Math.max(0, ...[...b.met.values()].map((x) => x.n)), 20),
  D('axel10', '🏘️', 'Places', 'Knows the Short Cuts', 'See ten places in Axel.', (b) => on(b, 'town'), 10), D('axel20', '🏘️', 'Places', 'Native of Axel', 'See twenty places in Axel.', (b) => on(b, 'town'), 20), D('w5', '🧭', 'Places', 'Boots, Bread, and No Plan', 'See five places beyond the walls.', (b) => on(b, 'world'), 5), D('w15', '🗺️', 'Places', 'Cartographer', 'See fifteen places beyond the walls.', (b) => on(b, 'world'), 15), D('arc', '⛲', 'Places', 'Please Take a Leaflet', 'Visit Arcanletia.', (b) => Math.min(1, been(b, 'Arcanletia', 'Axis Headquarters', 'Lakeside Promenade'))), D('crim', '🌋', 'Places', 'Every Sign Is Bigger Than the Last', 'Visit the Crimson Magic Village.', (b) => Math.min(1, been(b, 'Crimson Magic Village', 'Crimson Academy', 'Clan Sights', 'Hyoizaburou\'s Workshop'))), D('cap', '🏰', 'Places', 'Mind the Carpet', 'Visit the capital.', (b) => Math.min(1, been(b, 'Capital', 'Royal Castle', 'Kingsbridge', 'Royal Library'))), D('elr', '🎰', 'Places', 'The House Always Wins', 'Visit Elroad.', (b) => Math.min(1, been(b, 'Casino District', 'Elroad Palace', 'Mint Street'))), D('dk', '🏯', 'Places', 'Sorry to Disturb', 'Stand in the Demon King’s castle.', (b) => been(b, 'Demon King\'s Castle')), D('deep', '⛏️', 'Places', 'Further Down', 'Enter the world’s deepest dungeon.', (b) => been(b, 'World\'s Deepest Dungeon')), D('beyond', '🐉', 'Places', 'Off the Edge of the Books', 'Reach Brydle, Saltmere or the March.', (b) => Math.min(1, been(b, 'Eyrie of Brydle', 'Saltmere', 'Ferry of the March'))), D('hinode', '🏙️', 'Places', 'Before the Tractor', 'Walk through Hinode, in Japan.', (b) => Math.min(1, on(b, 'hinode')), 1, 1), D('grave', '🪦', 'Places', 'Good Evening, Neighbours', 'Visit the cemetery.', (b) => been(b, 'Cemetery')), D('cell', '⛓️', 'Places', 'Cell Three', 'See the police station from the inside.', (b) => been(b, 'Police Station')), D('home', '🛋️', 'Places', 'The Sofa Is Taken', 'Be a guest at the mansion.', (b) => been(b, 'Kazuma\'s Mansion')),
  D('white', '🪑', 'Life and death', 'Two Chairs and a Clipboard', 'Visit the white room.', (b) => been(b, 'White Room')), D('again', '♻️', 'Life and death', 'You Again', 'Visit the white room three times.', (b) => b.been.get('White Room')?.n || 0, 3, 1), D('toad', '🐸', 'Life and death', 'Warm, Dark, Undignified', 'Somebody’s swallowed by a toad.', (b) => n(b, 'toad')), D('toads', '🐸', 'Life and death', 'Friend of Frogs', 'It happens five times.', (b) => n(b, 'toad'), 5),
  D('boom', '💥', 'Good and bad habits', 'Ninety Points', 'See an Explosion.', (b) => n(b, 'boom')), D('boom10', '💥', 'Good and bad habits', 'Daily Exercise', 'See ten Explosions.', (b) => n(b, 'boom'), 10), D('boom50', '🌋', 'Good and bad habits', 'There Used to Be a Hill Here', 'See fifty Explosions.', (b) => n(b, 'boom'), 50), D('steal', '🧤', 'Good and bad habits', 'Purely by Chance', 'Witness a Steal.', (b) => n(b, 'steal')), D('cabbage', '🥬', 'Good and bad habits', 'They Fly', 'Cabbages play a part.', (b) => n(b, 'cabbage')), D('drink', '🍻', 'Good and bad habits', 'Regular', 'Drinks turn up in twenty-five scenes.', (b) => n(b, 'drink'), 25), D('cry', '💧', 'Good and bad habits', 'Holy Water', 'Aqua cries five times.', (b) => n(b, 'cry'), 5), D('lie', '🔔', 'Good and bad habits', 'The Bell Rang', 'Somebody’s caught by a lie bell.', (b) => n(b, 'lie')), D('sign', '📝', 'Good and bad habits', 'Just Sign Here', 'Be offered a membership form.', (b) => n(b, 'sign')), D('bath', '♨️', 'Good and bad habits', 'Twice, With Soap', 'Go to the bath house.', (b) => n(b, 'bath')), D('night', '🌙', 'Good and bad habits', 'What Are You Doing Up?', 'Be about at three in the morning.', (b) => (b.hours.has(3) ? 1 : 0)), D('clock', '🕰️', 'Good and bad habits', 'Round the Clock', 'See eighteen different hours of the day.', (b) => b.hours.size, 18),
  D('letter', '✉️', 'Letters and promises', 'Somebody Thought of You', 'Get a letter.', (b) => b.letters), D('letters', '📨', 'Letters and promises', 'A Drawer of Their Own', 'Get fifteen letters.', (b) => b.letters, 15), D('writers', '📮', 'Letters and promises', 'Pen Friends', 'Hear from six different people.', (b) => b.letterFrom.size, 6), D('did', '✅', 'Letters and promises', 'A Man, a Woman or a Slime of Their Word', 'Keep five promises.', (b) => b.done, 5), D('did20', '🏅', 'Letters and promises', 'Ask Them, They’ll Do It', 'Keep twenty promises.', (b) => b.done, 20), D('found', '🔎', 'Letters and promises', 'Behind the Stove', 'Discover five things.', (b) => b.found || 0, 5),
  D('week', '📅', 'The long road', 'One Week in Another World', 'Play through seven days.', (b) => b.days, 7), D('winter', '⛄', 'The long road', 'Wintered', 'Play through ninety days.', (b) => b.days, 90), D('year', '🎂', 'The long road', 'Once Round the Sun', 'Play through a year.', (b) => b.days, 365), D('a3', '📕', 'The long road', 'Three Spines on the Shelf', 'See three volumes of the story.', (b) => b.arcs.size, 3), D('a10', '📗', 'The long road', 'A Shelf of One’s Own', 'See ten volumes of the story.', (b) => b.arcs.size, 10), D('a17', '📘', 'The long road', 'These Wonderful Adventurers', 'See all seventeen volumes.', (b) => [...b.arcs].filter((x) => x > 0 && x < 18).length, 17), D('after', '🌅', 'The long road', 'The Days Nobody Wrote', 'Live beyond the last book.', (b) => ([...b.arcs].some((x) => x > 17) ? 1 : 0)), D('side', '🎐', 'The long road', 'Meanwhile, Elsewhere', 'Play a side arc.', (b) => b.sides.size), D('side10', '🎏', 'The long road', 'Footnotes Are the Best Part', 'Play ten side arcs.', (b) => b.sides.size, 10), D('rec', '🗞️', 'The long road', 'You Read It Here First', 'Get your first Axel Chronicle.', (b) => b.records.length), D('rec25', '🗞️', 'The long road', 'Subscriber', 'Get twenty-five Chronicles.', (b) => b.records.length, 25),
  D('friend', '🧡', 'Bonds', 'Would Lend You a Shovel', 'Somebody’s bond reaches 40.', (b) => Math.max(0, ...[...b.bonds.values()].map((x) => x.v)), 40), D('friend80', '❤️‍🔥', 'Bonds', 'Would Hide the Body', 'Somebody’s bond reaches 80.', (b) => Math.max(0, ...[...b.bonds.values()].map((x) => x.v)), 80), D('foe', '🧊', 'Bonds', 'Not on Speaking Terms', 'Somebody’s bond falls to minus 30.', (b) => -Math.min(0, ...[...b.bonds.values()].map((x) => x.v)), 30),
];
const deedsOf = (b) => DEEDS.map((d) => { const v = Math.max(0, d.now(b) || 0); return { ...d, v: Math.min(v, d.of), got: v >= d.of }; });
/** A rank out of deeds alone; a name to be proud of, or not. */
const RANKS = [[0, 'Person With a Bag'], [5, 'Beginner'], [12, 'Regular at the Long Table'], [22, 'Trusted With a Ladder'], [34, 'Somebody Luna Smiles At'], [46, 'Pillar of Axel'], [60, 'The Hall Gets Up'], [74, 'Wonderful Adventurer']];
const rankOf = (count) => { let r = RANKS[0], next = null; for (const x of RANKS) if (count >= x[0]) r = x; else { next = x; break; } return { name: r[1], from: r[0], next: next?.[0] ?? null, nextName: next?.[1] || '' }; };

return { DEEDS, deedsOf, RANKS, rankOf };
})();
// ---- flavour.js
const $flavour_js = (() => {
// Small things to read: a fortune a day, small ads for the Gazette, words of the Axis Church. All ours, none from the books.
const FORTUNES = ['You will find something you had stopped looking for. It will be somebody else’s.', 'Moi sees a purse. Moi sees it getting lighter. Moi sees who is standing behind you.', 'Today is a good day for beginnings. Tomorrow is a better day for excuses.', 'A tall stranger will ask you a favour. She will not be a stranger by supper.', 'Do not eat the third dumpling.', 'You will be right about something, and nobody will have been listening.', 'Your lucky number is seven. Unfortunately it is also Aqua’s.', 'Somebody is thinking of you at this very moment. They want their ladder back.', 'You will win an argument. Moi would sit down for the bill.', 'Avoid ponds, and women who say that they have a plan.', 'Your greatest treasure is your friends. Moi has asked around; there were no offers.', 'A short journey, a long queue, a small form.', 'Beware the left sock.', 'Moi sees love! Oh. No. It is only the cat.', 'You will be mistaken for somebody brave. Try not to correct it before the free drink.', 'What you lost in winter lies under the thing you are too lazy to lift.', 'An honest merchant will speak to you today. Moi is on his break.', 'You have a hidden talent. Moi suggests leaving it where it is.', 'It will rain on the just and the unjust, and on your washing.', 'Do say yes. Do read the back.', 'Seven people will smile at you. Count your buttons after the fourth.', 'The vegetables remember.', 'Today nothing will go wrong. That is what makes it suspicious.', 'You will hear your name in a crowd. Walk faster.', 'The answer is in the shop. The shop is moi’s. What a happy coincidence.', 'You are about to be embarrassed. Moi has brought a chair.', 'A door will open. It was a pull.', 'Someone will tell you the truth today, and you will laugh. Thank you in advance.', 'Your patience will be rewarded, though not in this shop.', 'Fortune favours the bold. Moi has met Fortune; she favours whoever leaves out biscuits.', 'If you must fall, fall on Darkness. Everybody will be pleased.', 'Moi foresees soup.'];
const ADS = ['LOST: one eyebrow, left. Finder please bring to the Crimson girl by the crater, who says it wasn’t her.', 'FOR SALE: potion that makes anything explode when shaken. Sold as seen. Do not carry home. — Wiz’s', 'WANTED: fourth for cards. Must bring own money and leave without it. Dust, long table.', 'LESSONS in swordsmanship. First one free, second one at the healer’s.', 'TO LET: room over the inn, view of the wall. The third stair is not a fault.', 'THE AXIS CHURCH is giving away soap. That is all. There is no form inside. (There is a form inside.)', 'APOLOGY: yesterday we called a certain nobleman a scoundrel. He has asked us to say "alleged".', 'FOUND: a chick, yellow, noble bearing. Never mind, he’s been collected.', 'NOTICE: anyone still growing cabbages inside the walls will be fined and, probably, beaten by the cabbages.', 'BATH HOUSE: toad evening every Thursday, two for one, separate water.', 'LADDER, long. Slightly bent. Good stories. Apply at the cemetery.', 'WE BUY teeth, scales, horns, feathers. We do not buy "a piece of the Destroyer". We’ve got a shed full.', 'MATHS TUTOR sought for grown man who says it’s for his brother.', 'THANK YOU to whoever left a sack of coal at the orphanage and climbed away over the roof.', 'HAT, pointed, hardly singed.', 'THE GUILD reminds all members that "the monster ate it" isn’t accepted for library books.', 'SECOND-HAND ARMOUR, one careful owner, one careless one.', 'STILL AVAILABLE: Yunyun, for tea, walks, board games, or simply sitting near. She asked us not to print that. Sorry, dear.', 'COACH to Arcanletia, daily. The driver takes no leaflets and asks you to do the same.', 'PORTRAITS while you wait. Noses extra.', 'NOBODY has claimed the trousers. They’re still on the bell tower.', 'EXPLOSION EXPECTED, about noon, north-east. Please take in the washing.', 'COOK sought. Must be able to outrun lunch.', 'IN MEMORY of my sword, which was very good. — M. (It’s Mitsurugi. With a T.)'];
const LETTERS_FROM_THE_EDITOR = ['Price: 40 eris. Truth: where available.', 'Printed on the back of yesterday’s.', 'No refunds for prophecies.', 'If it isn’t in here, it happened to somebody we owe money to.', 'All errors are Dust’s.', 'Now with fewer goblins.'];

return { FORTUNES, ADS, LETTERS_FROM_THE_EDITOR };
})();
// ---- books.js
const $books_js = (() => {
const { BEASTS, SHOPS, ITEMS, DUNGEONS, PARTIES, TRADES, CLASSES, SPELLS, SKILLS, RACES, GIFTS, JOBS, FACTIONS, ILLS, HOMES, BOARD } = $world_data_js;
// The shelves of the Books tab, each row made of the world's own tables.
const F = (...L) => L.filter(([, t]) => t), rooms = (s) => String(s || '').split(' / ').map((x) => { const i = x.indexOf(':'); return i < 0 ? ['Room', x] : [x.slice(0, 1) + x.slice(1, i).toLowerCase(), x.slice(i + 1).trim()]; }), first = (s) => String(s || '').split(/[.;]/)[0];
const list = [
  { id: 'beasts', icon: '🐸', name: 'Monsters', pics: true, verb: ['Ask at the Guild about it', (r) => `I ask at the Guild what's known about this one: ${r.n}.`], rows: BEASTS.map((b) => ({ n: b.n, img: b.img, sub: b.what.split(/[;.]/)[0], f: F(['What it is', b.what], ['Before one sees it', b.sign], ['Fighting it', b.fight], ['Weak spot', b.weak], ['Leaves behind', b.leaves], ['Without a fight', b.peace], ['They say', b.said]) })) },
  { id: 'items', icon: '⚗️', name: 'Curious things', verb: ['Look for one', (r) => `I ask round where one might come by this: ${r.n}.`], rows: ITEMS.map((x) => ({ n: x.n, sub: `${x.kind}${x.price ? ` · ${x.price}` : ''}`, f: F(['Looks', x.look], ['Does', x.does], ['The catch', x.catch], ['Price', x.price]) })) },
  { id: 'shops', icon: '🛍️', name: 'Shops', verb: ['Go there', (r) => `I go to ${r.n}.`], rows: SHOPS.map((x) => ({ n: x.n, sub: x.at, f: F(['Behind the counter', x.who], ['Sells', x.sells], ['Best thing in the house', x.best]) })) },
  { id: 'classes', icon: '⚔️', name: 'Classes', rows: CLASSES.map((x) => ({ n: x.n, sub: x.stats, f: F(['Main stats', x.stats], ['The way in', x.way], ['Skills', x.skills], ['What it can’t do', x.cant]) })) },
  { id: 'spells', icon: '✨', name: 'Magic', rows: [...SPELLS.map((x) => ({ n: x.n, sub: first(x.feel || x.all), f: F(['Feels like', x.feel], ['Easy', x.easy], ['Proper', x.proper], ['Only a few', x.few], ['Beaten by', x.beaten], ['How it goes', x.all]) })), ...SKILLS.map((x) => ({ n: x.n, sub: 'skill', f: F(['Effect', x.effect], ['Costs', x.cost], ['Looks and sounds', x.look], ['Can’t', x.cant], ['Used by', x.who]) }))].filter((r) => r.f.length) },
  { id: 'gifts', icon: '🎁', name: 'Gifts of the goddess', rows: GIFTS.map((x) => ({ n: x.n, sub: first(x.does), f: F(['Does', x.does], ['The catch', x.catch], ['Beaten by', x.beats]) })) },
  { id: 'races', icon: '🧝', name: 'Peoples', rows: RACES.map((x) => ({ n: x.n, sub: first(x.look), f: F(['Look', x.look], ['Ways', x.ways], ['Tired of', x.tired]) })) },
  { id: 'dungeons', icon: '🕳️', name: 'Dungeons', verb: ['Plan the trip', (r) => `I lay out what we'd need for ${r.n}, and ask who's coming.`], rows: DUNGEONS.map((x) => ({ n: x.n, sub: x.at, f: F(['Where', x.at], ['The way in', x.way], ...rooms(x.rooms).slice(0, -1), ['The last room', 'Go and see.'])  })) },
  { id: 'parties', icon: '🍻', name: 'Other parties', verb: ['Stand them a round', (r) => `I stand a round for ${r.n}.`], rows: PARTIES.map((x) => ({ n: x.n, sub: x.who, f: F(['Who', x.who], ['What they’re like', x.like], ['Want', x.want], ['Rivals over', x.rival], ['In their words', x.said]) })) },
  { id: 'trades', icon: '🔨', name: 'Trades', verb: ['Learn it', (r) => `I ask who in town would teach me: ${r.n.toLowerCase()}.`], rows: TRADES.map((x) => ({ n: x.n, sub: x.pay, f: F(['How it works', x.how], ['What goes wrong', x.wrong], ['Teachers', x.teach], ['The road', x.road], ['Pay', x.pay]) })) },
  { id: 'jobs', icon: '🧹', name: 'Honest work', verb: ['Apply', (r) => `I ask about the work: ${r.n.toLowerCase()}.`], rows: JOBS.map((x) => ({ n: x.n, sub: first(x.pay), f: F(['Hours', String(x.hours).split(' PAY:')[0]], ['Pay', x.pay], ['The boss', x.boss], ['One learns', x.learn], ['Goes wrong', x.wrong]) })) },
  { id: 'homes', icon: '🏚️', name: 'Roofs', verb: ['Have a look', (r) => `I go and look at it: ${r.n.toLowerCase()}.`], rows: HOMES.map((x) => ({ n: x.n, sub: first(x.text), f: F(['What it is', x.text], ['Broken', x.broken], ['Good', x.good]) })) },
  { id: 'factions', icon: '🏛️', name: 'Powers', rows: FACTIONS.map((x) => ({ n: x.n, sub: first(x.what), f: F(['What it is', x.what], ['Who', x.who], ['How it works', x.how], ['When you meet them', x.play]) })) },
  { id: 'ills', icon: '🤒', name: 'What one catches', rows: ILLS.map((x) => ({ n: x.n, sub: first(x.how), f: F(['Starts', x.how], ['Feels like', x.like], ['Helps', x.helps]) })) },
].map((s) => ({ ...s, rows: s.rows.filter((r) => r.f.length).sort((a, b) => a.n.localeCompare(b.n)) }));
const SHELVES = { list, board: (phase) => { const L = BOARD.filter((s) => s.ph === phase || !s.ph); return L.length ? L : BOARD; } };

return { SHELVES };
})();
// ---- music-list.js
const $music_list_js = (() => {
// id -> [title, where it plays, loop start, loop end]. Made by music_list.py. The light edition has HAS_MUSIC = false and no music folder.
const HAS_MUSIC = true;
const TITLES = {
 "town_day": [
  "Cheapest Bread in Axel",
  "the town by day",
  9.001,
  86.42
 ],
 "town_fair": [
  "Festival of Two Goddesses",
  "the square, festivals",
  7.352,
  60.686
 ],
 "town_night": [
  "Every Lamp but Wiz's",
  "the town at night",
  11.797,
  118.463
 ],
 "tavern": [
  "Counter Two Is Closed",
  "the Guild",
  7.199,
  56.854
 ],
 "feast": [
  "Crimson Beer All Round",
  "a good evening",
  6.869,
  62.521
 ],
 "night": [
  "Straw, a Horse and the Stars",
  "camp and stables",
  9.13,
  73.13
 ],
 "home": [
  "The Biggest House We Never Dusted",
  "the mansion",
  11.284,
  109.745
 ],
 "cafe": [
  "Second Cup, No Sign",
  "cafés and small shops",
  9.13,
  73.13
 ],
 "temple": [
  "The Right Goddess",
  "Eris's church",
  10.13,
  58.13
 ],
 "vatican": [
  "Please Sign Here, and Here",
  "the Axis Church",
  14.403,
  159.857
 ],
 "canal": [
  "Ferry to the Hot Springs",
  "Arcanletia",
  8.766,
  66.948
 ],
 "graveyard": [
  "Aqua's Night Shift",
  "the cemetery",
  17.13,
  177.13
 ],
 "gilded": [
  "The Lady Doesn't Fall in the Mud",
  "noble houses",
  9.416,
  77.987
 ],
 "castle_court": [
  "Shoes Off, Swords Off",
  "the royal castle",
  8.591,
  91.668
 ],
 "castle_ball": [
  "A Dance for the Eldest Dustiness",
  "balls",
  9.268,
  92.027
 ],
 "castle_night": [
  "After the Last Guest Has Been Counted",
  "castles at night",
  9.416,
  95.13
 ],
 "prison": [
  "A Cell with a View of the Bucket",
  "the police station",
  11.416,
  114.273
 ],
 "forest": [
  "Toads in the Clover",
  "the plains",
  7.739,
  59.913
 ],
 "forest_deep": [
  "It's Too Calm for Goblins",
  "the deep forest",
  10.766,
  127.13
 ],
 "road": [
  "Coach to Anywhere",
  "on the road",
  9.416,
  95.13
 ],
 "snow": [
  "One Hundred Thousand a Head",
  "winter fields",
  13.446,
  114.498
 ],
 "farm": [
  "The Vegetables Are Restless",
  "farms",
  8.766,
  66.948
 ],
 "dungeon": [
  "A Skeleton's Good Manners",
  "dungeons",
  12.13,
  92.13
 ],
 "cave": [
  "Mimic, or a Chest",
  "caves and cellars",
  14.872,
  107.775
 ],
 "ruins": [
  "A Hill with a Castle on It",
  "ruins",
  14.749,
  136.654
 ],
 "sea": [
  "Nothing Down There but Breakfast",
  "the coast",
  7.53,
  55.53
 ],
 "harbour": [
  "Ropes, Gulls, Debts",
  "harbours",
  7.035,
  60.368
 ],
 "swamp": [
  "The March at High Water",
  "the Drowned March",
  13.284,
  111.745
 ],
 "mountains": [
  "Thin Air, Big Lizard",
  "heights",
  13.13,
  109.13
 ],
 "undercity": [
  "The House Wins, It's the House",
  "Elroad",
  9.745,
  83.591
 ],
 "village": [
  "Red Eyes, Long Names",
  "the Crimson village",
  10.347,
  93.826
 ],
 "mage_tower": [
  "Best of Class, Again",
  "the academy",
  7.809,
  93.523
 ],
 "library": [
  "Quiet Please, It Bites",
  "libraries",
  10.585,
  97.857
 ],
 "school": [
  "The Lecture You Missed",
  "Hinode, by day",
  10.13,
  90.13
 ],
 "seoul_day": [
  "Station Street, 8:14",
  "Hinode, streets",
  10.347,
  93.826
 ],
 "seoul_night": [
  "Late Release, Long Queue",
  "Hinode at night",
  10.844,
  102.273
 ],
 "hospital": [
  "A Very Small Tractor",
  "the hospital",
  9.13,
  105.13
 ],
 "machine_works": [
  "What Is It For, Father?",
  "workshops",
  11.001,
  72.936
 ],
 "heaven": [
  "A Desk with a White Cloth",
  "above",
  12.844,
  104.273
 ],
 "void": [
  "Welcome to the Afterlife",
  "the white room",
  11.93,
  127.13
 ],
 "war_camp": [
  "The Night Before the Gate",
  "the fortress",
  11.797,
  118.463
 ],
 "castle_war": [
  "Army at the Wall",
  "a siege",
  12.13,
  92.13
 ],
 "castle_demon": [
  "The Last Stair",
  "the Demon King's castle",
  10.766,
  98.039
 ],
 "hell": [
  "Vanir's Home Town",
  "below",
  10.463,
  117.13
 ],
 "castle_ruin": [
  "Tax-Free for a Hundred Years",
  "the Count's castle",
  9.221,
  91.039
 ],
 "sorrow": [
  "What the Rain Is For",
  "sorrow",
  11.574,
  118.241
 ],
 "tender": [
  "Nobody Say Anything",
  "a quiet moment",
  8.766,
  125.13
 ],
 "victory": [
  "Level Up!",
  "a victory",
  9.13,
  57.13
 ],
 "battle_field": [
  "Darkness Goes First",
  "a fight",
  8.288,
  71.446
 ],
 "battle_town": [
  "Mind the Bakery",
  "a fight in town",
  8.207,
  69.745
 ],
 "battle_night": [
  "Something Wants the Lantern",
  "a fight at night",
  8.608,
  64.26
 ],
 "battle_beast": [
  "Swallowed to the Boots",
  "big beasts",
  6.82,
  60.905
 ],
 "battle_undead": [
  "Turn Undead! Turn! Turn!",
  "undead",
  11.198,
  76.282
 ],
 "battle_demon": [
  "You're a Demon, Aren't You",
  "demons",
  10.288,
  73.446
 ],
 "battle_war": [
  "Every Adventurer in Town",
  "a battle",
  9.268,
  92.027
 ],
 "mayor_rats": [
  "Ballad of the Giant Toad",
  "toads",
  8.207,
  57.438
 ],
 "orchard": [
  "The Cabbages Have a Plan",
  "vegetables",
  9.268,
  67.199
 ],
 "boss_one": [
  "My Name Is Megumin!",
  "Explosion",
  10.51,
  64.595
 ],
 "weapons": [
  "He Carries His Head Politely",
  "Beldia",
  11.892,
  88.082
 ],
 "frost": [
  "General Winter Accepts an Apology",
  "General Winter",
  17.565,
  111.478
 ],
 "winter41": [
  "The Destroyer Walks",
  "the Destroyer",
  9.001,
  78.678
 ],
 "understudy": [
  "Moi Is Pleased to Meet You",
  "Vanir",
  8.608,
  78.174
 ],
 "abyss_kept": [
  "Something in the Hot Water",
  "Hans",
  8.766,
  96.039
 ],
 "elfin": [
  "Sylvia's Best Side",
  "Sylvia",
  11.001,
  88.42
 ],
 "cray": [
  "Red Hair, Black Cat",
  "Wolbach",
  13.911,
  84.154
 ],
 "judge": [
  "The Thing in the Cellar",
  "Maxwell",
  18.559,
  109.987
 ],
 "wen": [
  "All Eight Heads Agree",
  "the hydra",
  8.559,
  77.13
 ],
 "yatan_cult": [
  "Favours That Add Up",
  "Serena",
  10.88,
  70.88
 ],
 "emperor": [
  "A Throne with a Draught",
  "the Demon King",
  14.956,
  140.173
 ]
};

return { HAS_MUSIC, TITLES };
})();
// ---- panel.js
const $panel_js = (() => {
const { WORLD, PEOPLE, PLACES, PRICES } = $data_js;
const { CAST, SPOTS, SLOTS, DEEDSOFTHEWORLD } = $world_data_js;
const { atArc, dice, plain } = $core_js;
const { whoIs, mayKnow, maySee, slotOf } = $read_js;
const { skyOf, feastsFrom, saidDate, dateOf } = $sky_js;
const { deedsOf, rankOf } = $deeds_js;
const { FORTUNES, ADS, LETTERS_FROM_THE_EDITOR } = $flavour_js;
const { SHELVES } = $books_js;
const { TITLES, HAS_MUSIC } = $music_list_js;
// Draws. Gets the facts and draws them; asks nobody, knows no app, decides nothing.
// All text goes in as text, never as HTML: what a model writes must not be able to become a button or a script.

const NS = 'http://www.w3.org/2000/svg';
function h(tag, props, ...kids) {
  const e = props?.svg ? document.createElementNS(NS, tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false || k === 'svg') continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'text') e.textContent = v; else e.setAttribute(k === 'cls' ? 'class' : k, v === true ? '' : String(v));
  }
  for (const c of kids.flat(Infinity)) if (c != null && c !== false && c !== '') e.append(c); return e;
}
const g = (tag, props, ...kids) => h(tag, { svg: true, ...props }, ...kids);
const SMALL = '(max-width: 1000px)';                                               // up to here SillyTavern is a phone page and the chat fills the screen
const TABS = [['here', 'Scene', '🏠'], ['map', 'Map', '🗺️'], ['story', 'Story', '📖'], ['people', 'People', '👥'], ['me', 'Card', '🪪'], ['todo', 'Quests', '📜'], ['news', 'News', '🗞️'], ['books', 'Books', '📚'], ['deeds', 'Deeds', '🏅']];
const GROUPS = { party: ['The four', '#e2b85a'], axel: ['Axel', '#7fb069'], crimson: ['Crimson clan', '#d8435a'], court: ['Crown and nobles', '#8d7bd8'], axis: ['Axis Church', '#4fb3e8'], demon: ['The Demon King’s side', '#a34fa8'], heaven: ['Above', '#cfd9ff'], japan: ['Japan', '#f08a5d'] };
const MAPS = { town: ['Axel', 1696, 960], world: ['The kingdom', 1800, 1200], hinode: ['Hinode, Japan', 1500, 1000], heaven: ['Between worlds', 1500, 960] };
const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'];
const BARE = new Set(['Arcanletia', 'Crimson Magic Village', 'Crabwater', 'Lastlight', 'Saltmere', 'Kingsbridge', 'Mint Street', 'Station Street', 'Heaven\'s Lower Court']);
const the = (n) => (/^the /i.test(n) || /['’]s /.test(n) || BARE.has(n) ? n.replace(/^The/, 'the') : `the ${n}`), num = (n) => Number(n).toLocaleString('en-GB');

/** A face: the picture if there is one, else a coloured seal with the letters. */
function faceOf(host, name, cls = 'bc-face') {
  const c = CAST[name], early = name === 'Kazuma Satou' && faceOf.arc != null && faceOf.arc <= 1, hue = Math.round(dice(name) * 360), t = String(name).replace(/^(?:The|Old|Mr|Mrs|Doctor|Captain|Father|Sister|Ser|Madame|Princess|Prince|Count)\s+/i, '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase(), seal = () => h('span', { cls: `${cls} seal`, style: `--hue:${hue}`, 'aria-hidden': 'true', text: t });
  return c?.pic ? h('img', { cls, src: host.url(`images/faces/${c.pic}${early ? '_1' : ''}.webp`), alt: '', loading: 'lazy', onerror: (e) => e.target.replaceWith?.(seal()) }) : seal();
}

/**
 * host: root (where the panel hangs), url(path). act: what the panel may ask for: type(text), fix(), undo(), save(settings), settings(), music.
 * Returns { draw(facts, extra), stop() }.
 */
function makePanel(host, act) {
  const S = act.settings(), small = matchMedia(SMALL); let f = null, b = null, x = { problems: [], unread: 0 }, tab = TABS.some(([k]) => k === S.tab) ? S.tab : 'here', open = small.matches ? false : S.open !== false, set = false, pop = null, spoil = false;
  const V = { map: '', zoom: 1, cx: 50, cy: 50, spot: '', q: '', group: '', who: '', slot: null, all: false, shelf: 'beasts', bookq: '', deed: 'all', leaf: 'now' };
  const box = h('section', { id: 'konosuba-companion', cls: 'bc', 'aria-label': `${WORLD.name} Companion` }), dot = h('button', { cls: 'bc-dot', type: 'button', 'aria-label': `Open the ${WORLD.name} Companion`, onclick: () => { if (pulled) pulled = false; else show(true); }, onpointerdown: dotDown, onpointermove: dotMove, onpointerup: dotUp, onpointercancel: dotUp, ondblclick: () => { act.save({ dot: null }); seat(); } });
  /** The round button can be dragged and stays where it was put, between whatever bars the app has. A double tap puts it back. */
  let pull = null, pulled = false;
  function seat() {
    const p = act.settings().dot, z = dot.style; if (!p) { z.left = z.top = z.right = z.bottom = ''; return; } const e = host.edges?.() || { top: 0, bottom: 0 }, w = dot.offsetWidth || 50, top = e.top + 6;
    z.right = z.bottom = 'auto'; z.left = `${Math.max(4, Math.min(p[0], innerWidth - w - 4))}px`; z.top = `${Math.max(top, Math.min(p[1], innerHeight - e.bottom - w - 6))}px`;
  }
  function dotDown(e) { const r = dot.getBoundingClientRect(); pull = [e.clientX - r.left, e.clientY - r.top, e.clientX, e.clientY]; pulled = false; dot.setPointerCapture?.(e.pointerId); }
  function dotMove(e) { if (!pull || (!pulled && Math.hypot(e.clientX - pull[2], e.clientY - pull[3]) < 6)) return; pulled = true; act.save({ dot: [e.clientX - pull[0], e.clientY - pull[1]] }); seat(); }
  function dotUp() { pull = null; }
  const show = (v) => { open = v; if (!small.matches) act.save({ open: v }); if (v) act.read(); paint(); if (v) box.querySelector('[aria-selected="true"]')?.focus({ preventScroll: true }); };
  const keys = (e) => { if (e.key !== 'Escape' || !open || !box.contains(document.activeElement)) return; if (pop) { pop = null; paint(); } else { show(false); dot.focus?.(); } };
  box.addEventListener('keydown', keys); const resized = () => { if (small.matches && open) open = false; paint(); }; small.addEventListener?.('change', resized);
  const placed = () => { settle(); seat(); }; globalThis.addEventListener?.('resize', placed);

  // ---------------------------------------------------------------- moving it: by its top, never out of the window. Pulling the corner makes it bigger
  let grab = null, size = null;
  function settle() {
    const s = act.settings(), p = s.at, z = box.style; if (small.matches) { z.left = z.top = z.right = z.width = z.height = ''; return; }
    if (s.size) { z.width = `${Math.max(340, Math.min(s.size[0], innerWidth - 20))}px`; z.height = `${Math.max(360, Math.min(s.size[1], innerHeight - 20))}px`; } else z.width = z.height = '';
    if (!p) { z.left = z.top = z.right = ''; return; } const w = box.offsetWidth || 400, top = 40; z.right = 'auto'; z.left = `${Math.max(0, Math.min(p[0], innerWidth - w))}px`; z.top = `${Math.max(0, Math.min(p[1], innerHeight - top))}px`;
  }
  function down(e) { if (small.matches || e.target.closest('button')) return; const r = box.getBoundingClientRect(); grab = [e.clientX - r.left, e.clientY - r.top]; e.currentTarget.setPointerCapture?.(e.pointerId); }
  function move(e) { if (!grab) return; act.save({ at: [e.clientX - grab[0], e.clientY - grab[1]] }); settle(); }
  const up = () => { grab = null; };
  const corner = () => h('span', { cls: 'bc-corner', title: 'Pull to resize, double tap to reset', onpointerdown: (e) => { const r = box.getBoundingClientRect(); size = [e.clientX - r.width, e.clientY - r.height, r.left, r.top]; act.save({ at: [r.left, r.top] }); e.currentTarget.setPointerCapture?.(e.pointerId); }, onpointermove: (e) => { if (!size) return; act.save({ size: [e.clientX - size[0], e.clientY - size[1]] }); settle(); }, onpointerup: () => { size = null; }, ondblclick: () => { act.save({ size: null, at: null }); settle(); } });

  // ---------------------------------------------------------------- the pieces
  const pic = (path, cls, alt = '') => h('img', { cls, src: host.url(`images/${path}.webp`), alt, loading: 'lazy' });
  const face = (n, cls) => { faceOf.arc = f?.head?.arc ?? 1; return faceOf(host, n, cls); };
  const line = (icon, name, text) => text && h('p', { cls: 'bc-line' }, h('span', { 'aria-hidden': 'true', text: icon }), h('span', null, h('b', { cls: 'bc-sr', text: `${name}: ` }), text));
  const empty = (t) => h('p', { cls: 'bc-empty', text: t }), title = (t, more) => h('h4', null, t, more && h('small', { text: more })), btn = (text, fn, cls = '') => h('button', { type: 'button', cls: `bc-btn ${cls}`.trim(), text, onclick: fn });
  const chip = (text, on, fn, cls = '') => h('button', { type: 'button', cls: `bc-chip ${cls}${on ? ' on' : ''}`, 'aria-pressed': String(!!on), text, onclick: fn }), bar = (v, of, cls = '') => h('span', { cls: `bc-bar ${cls}` }, h('i', { style: `width:${Math.round(Math.max(0, Math.min(1, of ? v / of : 0)) * 100)}%` }));
  const pair = (k, v) => v && [h('dt', { text: k }), h('dd', { text: v })], card = (cls, ...kids) => h('section', { cls: `bc-card ${cls || ''}` }, kids);
  const say = (t) => () => { act.type(t); if (small.matches) show(false); }, search = (key, hint) => h('input', { cls: 'bc-find', type: 'search', placeholder: hint, 'aria-label': hint, value: V[key], oninput: (e) => { V[key] = e.target.value; again(); } });
  const again = () => { const a = document.activeElement, was = a?.className, s = a?.selectionStart; paint(); if (was === 'bc-find') { const n = box.querySelector('.bc-find'); n?.focus?.(); try { n?.setSelectionRange?.(s, s); } catch { /* not a text box */ } } };
  const arc = () => f?.head?.arc ?? 1, day = () => f?.head?.day ?? 1, unknown = (n) => !mayKnow(n, b, arc(), spoil || act.settings().spoilers);

  // ---------------------------------------------------------------- scene
  function person(p) {
    const c = CAST[p.name], bond = b.bonds.get(p.name);
    return h('li', { cls: 'bc-person' }, h('button', { type: 'button', cls: 'bc-bare', 'aria-label': `About ${p.name}`, onclick: () => { pop = ['who', p.name]; paint(); } }, face(p.name)), h('div', null, h('b', { text: p.name }), c && h('small', { cls: 'bc-role', text: c.role }), bond && h('span', { cls: 'bc-bond', title: 'Bond' }, `◆ ${bond.v}`, bond.d ? h('i', { cls: bond.d > 0 ? 'up' : 'down', text: bond.d > 0 ? `+${bond.d}` : String(bond.d) }) : '', bond.love != null && ` ♥ ${bond.love}`), line('🧥', 'Wears', p.wears), line('✋', 'Carries', p.carries), line('🛏', 'Sleeps', p.sleeps)));
  }
  function here() {
    const now = f.place && atArc(f.place.now, f.head.arc)?.text, s = f.place && SPOTS[f.place.name], you = b.me;
    return [
      f.people.length ? h('ul', { cls: 'bc-list' }, f.people.map(person)) : empty(f.head.road ? `On the road: ${f.head.road}` : 'Nobody else is here.'),
      f.regulars.length > 0 && [title('Usually here at this hour'), h('ul', { cls: 'bc-row' }, f.regulars.map((r) => h('li', null, h('button', { type: 'button', cls: 'bc-bare', title: `Look for ${r.who}`, onclick: say(`I look round for ${r.who}.`) }, face(r.who), h('b', { text: r.who }), h('small', { text: r.doing })))))],
      now && [title(f.place.name), h('p', { text: now })], s?.inside.length > 0 && h('details', { cls: 'bc-more' }, h('summary', { text: 'Look closer' }), h('dl', null, s.inside.map(([k, v]) => pair(k, v)))),
      title('What next?'), h('div', { cls: 'bc-chips' }, [f.people[0] && `I talk to ${f.people[0].name.split(' ')[0]}.`, 'I look around.', f.place?.name === 'Adventurers Guild' ? 'I read the quest board.' : 'I go to the Adventurers Guild.', 'I wait until evening.', 'I find something to eat.', 'I go to bed, and wake up the next morning.'].filter(Boolean).map((t) => chip(t.replace(/\.$/, ''), false, say(t)))),
      you?.state && card('slim', h('b', { text: 'You: ' }), you.state)];
  }

  // ---------------------------------------------------------------- map: pull to move, wheel, buttons or two fingers to come closer
  const fingers = new Map(); let hold = null;
  function map() {
    const me = f.place?.name, M = V.map || (me && SPOTS[me]?.map) || 'town', [, W, H] = MAPS[M], L = Object.entries(SPOTS).filter(([, s]) => s.map === M), z = V.zoom, reached = (n) => maySee(n, b, arc(), spoil || act.settings().spoilers);
    if (V.seen !== `${M}|${me}`) { V.seen = `${M}|${me}`; if (SPOTS[me]?.map === M) { V.cx = SPOTS[me].x; V.cy = SPOTS[me].y; } }
    const A = Math.min(W / H, !small.matches && (act.settings().size?.[0] || 420) > 640 ? 1.6 : 1.04), rx = W / H / A, pins = [];                    // the map is as high as the window, so it may be wider
    const layer = h('div', { cls: 'bc-land', style: `width:${(rx * 100).toFixed(2)}%` }, pic(`maps/${M}`, 'bc-ground'));
    const place = () => {
      const k = V.zoom, ax = 50 / (rx * k), ay = 50 / k; V.cx = Math.max(ax, Math.min(100 - ax, V.cx)); V.cy = Math.max(ay, Math.min(100 - ay, V.cy)); layer.style.transform = `translate(${(-V.cx * k).toFixed(3)}%, ${(-V.cy * k).toFixed(3)}%) scale(${k})`; layer.style.setProperty?.('--k', String(1 / k));
      const px = (box.offsetWidth - 34) / 100 * rx * k, py = (box.offsetWidth - 34) / A / 100 * k, had = [], lv = k < 1.45 ? 1 : k < 2.2 ? 2 : 3;     // names that would cover each other wait until one comes closer
      for (const q of pins) { const on = q.top || q.s.z <= lv, w = q.w, x = q.s.x * px, y = q.s.y * py, free = on && (q.top || !had.some((r) => Math.abs(r.x - x) < (r.w + w) / 2 && Math.abs(r.y - y) < 18)); q.pin.setAttribute('data-show', on ? (free ? '2' : '1') : '0'); if (free) had.push({ x, y, w }); }
    };
    const near = (k, at) => { const to = Math.max(1, Math.min(5, k)); if (at) { V.cx += (at[0] - V.cx) * (1 - V.zoom / to); V.cy += (at[1] - V.cy) * (1 - V.zoom / to); } V.zoom = to; place(); };
    for (const [n, s] of L) {
      const k = reached(n), mine = n === me, was = b.been.get(n), pin = h('button', { type: 'button', cls: `bc-pin z${s.z}${mine ? ' me' : ''}${was ? ' been' : ''}${k ? '' : ' veil'}${V.spot === n ? ' on' : ''}`, style: `left:${s.x}%;top:${s.y}%`, 'aria-label': mine ? `${n}, you are here` : k ? n : 'A place the story hasn’t reached', onclick: () => { V.spot = k ? n : ''; again(); } }, h('i'), h('span', { text: k ? n : '???' })); layer.append(pin); pins.push({ pin, s, top: mine || V.spot === n, w: (k ? n.length : 3) * 6.1 + 12 });
    }
    pins.sort((p, q) => q.top - p.top || p.s.z - q.s.z);
    const view = h('div', { cls: 'bc-map', style: `aspect-ratio:${A.toFixed(3)}`, 'aria-label': `Map: ${MAPS[M][0]}`, onwheel: (e) => { e.preventDefault(); const r = view.getBoundingClientRect(); near(V.zoom * (e.deltaY < 0 ? 1.18 : 0.85), [V.cx + ((e.clientX - r.left) / r.width - 0.5) * 100 / rx / V.zoom, V.cy + ((e.clientY - r.top) / r.height - 0.5) * 100 / V.zoom]); },
      onpointerdown: (e) => { fingers.set(e.pointerId, [e.clientX, e.clientY]); hold = { cx: V.cx, cy: V.cy, z: V.zoom, x: e.clientX, y: e.clientY, d: 0 }; if (fingers.size === 2) { const [p, q] = [...fingers.values()]; hold.d = Math.hypot(p[0] - q[0], p[1] - q[1]); } },
      onpointermove: (e) => { if (!fingers.has(e.pointerId) || !hold) return; fingers.set(e.pointerId, [e.clientX, e.clientY]); const r = view.getBoundingClientRect(); if (fingers.size === 2 && hold.d) { const [p, q] = [...fingers.values()]; near(hold.z * Math.hypot(p[0] - q[0], p[1] - q[1]) / hold.d); return; } if (Math.hypot(e.clientX - hold.x, e.clientY - hold.y) < 4) return; V.cx = hold.cx - (e.clientX - hold.x) / r.width * 100 / rx / V.zoom; V.cy = hold.cy - (e.clientY - hold.y) / r.height * 100 / V.zoom; place(); },
      onpointerup: (e) => { fingers.delete(e.pointerId); hold = null; }, onpointercancel: (e) => { fingers.delete(e.pointerId); hold = null; }, onpointerleave: (e) => { fingers.delete(e.pointerId); hold = null; } }, layer);
    place(); if (z !== V.zoom) V.zoom = z; const s = SPOTS[V.spot]; const been = L.filter(([n]) => b.been.has(n)).length;
    return [h('div', { cls: 'bc-chips' }, Object.entries(MAPS).filter(([k]) => k === 'town' || k === 'world' || spoil || act.settings().spoilers || SPOTS[me]?.map === k || [...b.been.keys()].some((n) => SPOTS[n]?.map === k)).map(([k, [n]]) => chip(n, k === M, () => { V.map = k; V.zoom = 1; V.cx = V.cy = 50; V.seen = ''; V.spot = ''; paint(); })), h('span', { cls: 'bc-grow' }), chip('−', false, () => near(V.zoom / 1.4)), chip('+', false, () => near(V.zoom * 1.4)), me && SPOTS[me] && chip('◎', false, () => { V.map = SPOTS[me].map; V.cx = SPOTS[me].x; V.cy = SPOTS[me].y; V.zoom = 2.3; V.spot = me; paint(); })),
      view, s ? card('spot', s.img && maySee(V.spot, b, arc(), true) && pic(`places/${s.img}`, 'bc-view', V.spot), h('div', { cls: 'bc-in' }, h('h4', { text: V.spot }), h('small', { cls: 'bc-role', text: [s.path.split(' → ').slice(0, -1).join(' → '), b.been.has(V.spot) ? `last here on Day ${b.been.get(V.spot).last}` : 'not yet visited'].filter(Boolean).join(' · ') }), h('p', { text: s.what }), s.there && h('p', { text: s.there }), atArc(PLACES.find((p) => p.name === V.spot)?.now, arc())?.text && h('p', { cls: 'bc-now', text: atArc(PLACES.find((p) => p.name === V.spot).now, arc()).text }), V.spot !== me && btn(s.map === 'town' ? 'Walk there' : 'Set out', say(`I ${s.map === 'town' || s.map === 'hinode' ? 'walk to' : 'set out for'} ${the(V.spot)}.`), 'go'))) : h('p', { cls: 'bc-tip', text: `${been} of ${L.length} places visited here. Tap one to read about it; the sentence it writes stands in your message box until you send it.` })];
  }

  // ---------------------------------------------------------------- story: eighty slots in the order of their days
  function story() {
    const D = day(), A = arc(), side = slotOf(b.side), nowMain = f.head.arc ? slotOf(`KS-ARC-${String(A).padStart(2, '0')}`) : null, cover = !(spoil || act.settings().spoilers), done = SLOTS.filter((s) => s.d1 < D).length, slots = V.all ? SLOTS : SLOTS.filter((s) => s.d1 >= D - 25 && s.d0 <= D + 45 || s === nowMain);
    const printed = new Map(b.records.map((r) => [plain(r.title), r])), past = DEEDSOFTHEWORLD.filter((e) => (e.d < D || (e.d === D && printed.has(plain(e.n)))) && e.d >= (b.first ?? 0)).reverse();
    const row = (s) => { const past_ = s.d1 < D, live = D >= s.d0 && D <= s.d1, veil = cover && s.d0 > D + 3 && !b.sides.has(s.t), on = V.slot === s.t; return h('li', { cls: `bc-slot${s.main ? ' main' : ''}${past_ ? ' past' : ''}${live ? ' live' : ''}${b.sides.has(s.t) ? ' played' : ''}` }, h('button', { type: 'button', cls: 'bc-bare', 'aria-expanded': String(on), onclick: () => { V.slot = on ? null : s.t; paint(); } }, h('i', { text: s.main ? ROMAN[s.arc] : '·' }), h('span', null, h('b', { text: veil ? (s.main ? `Volume ${s.arc}` : 'A side story') : s.name }), h('small', { text: s.d1 === 0 ? 'before Day 1' : s.d0 === s.d1 ? `Day ${s.d0}` : `Days ${s.d0} to ${s.d1}` })), s.lead && !veil && face(whoIs(s.lead) || s.lead, 'bc-face tiny')), on && h('div', { cls: 'bc-in' }, veil ? [h('p', { text: 'Not yet. It’s covered so that nothing’s given away.' }), btn('Show it anyway', () => { spoil = true; paint(); }, 'quiet')] : [s.hook && h('p', { text: s.hook }), h('small', { cls: 'bc-role', text: [s.src, s.at].filter(Boolean).join(' · ') }), h('div', { cls: 'bc-chips' }, chip(live ? 'Go along' : 'Start a new chat here', false, live ? say(s.main ? 'I go and see what the others are up to.' : `I'd like to be there for "${s.name}".`) : say(`KS_Start_Handler\nStart at: ${s.main ? (s.arc ? `Volume ${s.arc}` : 'Arc 0') : `${s.t} ${s.name}`} (premade)`)))])); };
    return [h('div', { cls: 'bc-chips' }, chip('Around today', V.leaf === 'now' && !V.all, () => { V.all = false; V.leaf = 'now'; paint(); }), chip('All eighty', V.leaf === 'now' && V.all, () => { V.all = true; V.leaf = 'now'; paint(); }), chip(`Chronicle${b.records.length ? ` (${b.records.length})` : ''}`, V.leaf === 'rec', () => { V.leaf = 'rec'; paint(); }), chip('Year', V.leaf === 'year', () => { V.leaf = 'year'; paint(); })),
      V.leaf === 'now' && [nowMain && card('arc', pic(`arcs/${nowMain.img}`, 'bc-view', nowMain.name), h('div', { cls: 'bc-in' }, h('small', { cls: 'bc-role', text: `Now · ${A > 17 ? 'after the books' : `Volume ${A}`}` }), h('h4', { text: nowMain.name }), bar(D - nowMain.d0 + 1, nowMain.d1 - nowMain.d0 + 1), h('small', { text: D <= nowMain.d1 ? `Day ${D - nowMain.d0 + 1} of ${nowMain.d1 - nowMain.d0 + 1}` : 'running over its days' }), side && h('p', null, h('b', { text: 'Playing: ' }), side.name))), !f.canon && h('p', { cls: 'bc-tip', text: 'Your story has gone its own way. The dates below are what the books had planned.' }), h('ol', { cls: 'bc-slots' }, slots.map(row)), h('p', { cls: 'bc-tip', text: `${done} of 80 lie behind you. Whatever comes later than the next three days is covered.` })],
      V.leaf === 'rec' && [h('p', { cls: 'bc-tip', text: 'For your eyes only: what truly happened, wherever you were. Nobody in the story has read it.' }), past.length || b.records.length ? h('ul', { cls: 'bc-list' }, [...b.records].reverse().filter((r) => !past.some((e) => plain(e.n) === plain(r.title))).map((r) => card('rec', h('small', { cls: 'bc-role', text: r.date }), h('h4', { text: r.title }), h('p', { text: r.what }), r.world && h('p', { cls: 'bc-now', text: `The world: ${r.world}` }))), past.slice(0, 60).map((e) => { const p = printed.get(plain(e.n)); return card('rec', h('div', { cls: 'bc-faces' }, e.who.slice(0, 4).map((w) => face(whoIs(w) || w, 'bc-face tiny'))), h('small', { cls: 'bc-role', text: `Day ${e.d} · ${saidDate(e.d)}${p ? '' : f.canon ? '' : ' · as the books have it'}` }), h('h4', { text: e.n }), h('p', { text: p?.what || e.what }), h('p', { cls: 'bc-now', text: `The world: ${p?.world || e.world}` })); })) : empty('Nothing yet. The first one comes with the first great day.')],
      V.leaf === 'year' && year()];
  }
  function year() {
    const D = day(), t = dateOf(D), n = [31, 30, 31, 31, 28, 31, 30, 31, 30, 31, 31, 30][t.m], start = D - t.d + 1, lead = (((start - 1) % 7) + 7) % 7, F = feastsFrom(D, 16), mark = (d) => DEEDSOFTHEWORLD.some((e) => e.d === d && d < D);
    return [title(`${t.month}, year ${t.year}`, `${t.season}`), h('div', { cls: 'bc-month' }, ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((w) => h('b', { text: w })), Array.from({ length: lead }, () => h('span')), Array.from({ length: n }, (_, i) => h('span', { cls: `d${start + i === D ? ' on' : ''}${mark(start + i) ? ' ev' : ''}${F.some((q) => q.in === start + i - D) ? ' feast' : ''}`, text: String(i + 1) }))), title('Coming up'), h('ul', { cls: 'bc-plain' }, F.slice(0, 6).map((q) => h('li', null, h('b', { text: q.name }), ` ${q.in === 0 ? 'today' : q.in === 1 ? 'tomorrow' : `in ${q.in} days`} (${q.date}). ${q.text}`))), h('p', { cls: 'bc-tip', text: '★ is from the books. The other feasts are this world’s own.' })];
  }

  // ---------------------------------------------------------------- people
  function people() {
    const q = plain(V.q), L = Object.entries(CAST).filter(([n, c]) => (!V.group || c.g === V.group) && (!q || plain(n).includes(q) || plain(c.role).includes(q))).sort(([m], [n]) => (b.met.get(n)?.last ?? -1) - (b.met.get(m)?.last ?? -1)), open_ = L.filter(([n]) => !unknown(n)), shut = L.length - open_.length;
    return [search('q', `Search ${Object.keys(CAST).length} people`), h('div', { cls: 'bc-chips' }, chip('All', !V.group, () => { V.group = ''; paint(); }), Object.entries(GROUPS).map(([k, [n]]) => chip(n, V.group === k, () => { V.group = V.group === k ? '' : k; paint(); }))),
      h('ul', { cls: 'bc-grid' }, open_.map(([n, c]) => h('li', null, h('button', { type: 'button', cls: 'bc-tile', style: `--c:${GROUPS[c.g][1]}`, onclick: () => { pop = ['who', n]; paint(); } }, face(n, 'bc-face big'), h('b', { text: n }), h('small', { text: b.met.has(n) ? `met, Day ${b.met.get(n).first}` : c.role }))))), shut > 0 && h('p', { cls: 'bc-tip' }, `${shut} more belong to later volumes. `, btn('Show them', () => { spoil = true; paint(); }, 'quiet'))];
  }
  function who(n) {
    const c = CAST[n] || { role: '', line: '', g: 'axel' }, p = PEOPLE[n], m = b.met.get(n), bond = b.bonds.get(n), A = arc(), looks = (p?.looks || []).filter((r) => spoil || act.settings().spoilers || r.from <= A), old = looks.filter((r) => r !== atArc(p.looks, A)), v = f.people.find((q) => q.name === n) || {}, letters = f.windows.filter((w) => w.kind === 'letter from' && (whoIs(w.who) || w.who) === n), hist = DEEDSOFTHEWORLD.filter((e) => e.who.includes(n) && e.d < day()), regs = f.regulars.some((r) => r.who === n);
    return h('div', { cls: `bc-who${c.pic ? '' : ' plain'}`, style: `--c:${GROUPS[c.g]?.[1] || '#888'}` }, h('div', { cls: `bc-full${c.clear ? ' clear' : ''}` }, c.pic ? pic(`people/${c.pic}${n === 'Kazuma Satou' && A <= 1 ? '_1' : ''}`, '', n) : face(n, 'bc-face huge')),
      h('div', { cls: 'bc-in' }, h('small', { cls: 'bc-role', text: `${GROUPS[c.g]?.[0] || ''}${c.ours ? ' · this world’s own' : ''}` }), h('h3', { text: n }), h('p', { cls: 'bc-role', text: c.role }), h('p', { text: c.line }), c.voice && h('blockquote', { text: c.voice }), h('div', { cls: 'bc-facts' }, h('span', { text: m ? `Met on Day ${m.first}` : b.heardOf.has(n) ? 'Heard of' : 'Not met yet' }), m && h('span', { text: `${m.n} ${m.n === 1 ? 'scene' : 'scenes'}` }), m?.at && h('span', { text: `last seen: ${m.at}` }), regs && h('span', { text: 'usually here now' })),
        bond && [h('div', { cls: 'bc-meter' }, h('b', { text: `◆ ${bond.v}` }), bar(bond.v + 100, 200, bond.v < 0 ? 'cold' : '')), bond.love != null && h('div', { cls: 'bc-meter' }, h('b', { text: `♥ ${bond.love}` }), bar(bond.love, 100, 'love'))],
        atArc(p?.looks, A) && [title('Now'), line('🧥', 'Wears', atArc(p.looks, A).wears), line('✋', 'Carries', atArc(p.hand, A)?.carries), line('🛏', 'Sleeps', v.sleeps)], c.look && h('details', { cls: 'bc-more', open: true }, h('summary', { text: 'Looks' }), h('dl', null, c.look.map(([k, t]) => pair(k, t)))), old.length > 0 && h('details', { cls: 'bc-more' }, h('summary', { text: 'Clothes, volume by volume' }), h('dl', null, old.map((r) => pair(r.from === r.to ? `Volume ${r.from}` : `Volumes ${r.from} to ${r.to}`, r.wears)))), hist.length > 0 && h('details', { cls: 'bc-more' }, h('summary', { text: `Great days so far (${hist.length})` }), h('dl', null, hist.map((e) => pair(`Day ${e.d}`, `${e.n}. ${e.what}`)))), letters.length > 0 && h('details', { cls: 'bc-more', open: true }, h('summary', { text: 'Letters' }), letters.map((w) => h('p', { cls: 'bc-letter', text: w.text }))),
        h('div', { cls: 'bc-chips' }, chip('Talk to them', false, say(`I talk to ${n}.`)), chip('Look for them', false, say(`I ask where I can find ${n}.`)), chip('Write a letter', false, say(`I write a letter to ${n}: "`)))));
  }

  // ---------------------------------------------------------------- the adventurer's card
  function me() {
    const m = b.me || {}, H = f.head, money = b.coins, D = deedsOf(b), got = D.filter((d) => d.got).length, r = rankOf(got), P = b.purse, max = Math.max(1, ...P.map(([, c]) => c)), min = Math.min(0, ...P.map(([, c]) => c));
    const skills = m.skills?.length ? m.skills : [];
    return [h('div', { cls: 'bc-id' }, h('div', { cls: 'bc-idtop' }, h('span', { cls: 'bc-crest', 'aria-hidden': 'true', text: '⚔' }), h('b', { text: 'ADVENTURER’S CARD' }), h('span', { text: `Axel · No. ${String(Math.floor(dice(`${m.name}|card`) * 9000) + 1000)}` })), h('div', { cls: 'bc-idmain' }, h('div', { cls: 'bc-photo' }, face(m.name || 'You', 'bc-face big'), h('small', { text: r.name })), h('dl', null, pair('Name', m.name || 'not yet known'), pair('Class', m.job || 'none yet'), pair('Level', m.level ? String(m.level) : '—'), m.race && pair('People', m.race), m.title && pair('Known as', m.title), pair('Purse', H.coins || 'empty'))),
      skills.length > 0 && h('div', { cls: 'bc-skills' }, skills.map((s) => h('span', { text: s })))), H.standing && [title('Standing'), h('p', { text: H.standing })], m.state && [title('Condition'), h('p', { text: m.state })], m.tags?.length > 0 && h('div', { cls: 'bc-chips' }, m.tags.map((t) => h('span', { cls: 'bc-tag', text: t }))),
      m.gear?.length > 0 && [title('Bag', String(m.gear.length)), h('ul', { cls: 'bc-bag' }, m.gear.map((t) => h('li', null, h('button', { type: 'button', cls: 'bc-bare', title: 'Use it', onclick: say(`I take out ${/^(?:a|an|the|my|his|her|\d)/i.test(t) ? t : `the ${t}`}.`) }, h('i', { 'aria-hidden': 'true', text: iconFor(t) }), h('span', { text: t })))))],
      P.length > 1 && [title('Money', money != null ? `${num(money)} eris` : ''), g('svg', { cls: 'bc-graph', viewBox: '0 0 100 30', preserveAspectRatio: 'none', role: 'img', 'aria-label': 'Your money over time' }, g('path', { cls: 'fill', d: `M0 30L${P.map(([, c], i) => `${(i / (P.length - 1) * 100).toFixed(1)} ${(28 - (c - min) / (max - min || 1) * 25).toFixed(1)}`).join('L')}L100 30Z` }), g('path', { cls: 'top', d: `M${P.map(([, c], i) => `${(i / (P.length - 1) * 100).toFixed(1)} ${(28 - (c - min) / (max - min || 1) * 25).toFixed(1)}`).join('L')}` })), h('p', { cls: 'bc-tip', text: `Most: ${num(b.most)}. Least: ${num(b.least)}.` })],
      b.bonds.size > 0 && [title('Bonds'), h('ul', { cls: 'bc-bonds' }, [...b.bonds].sort((p, q) => q[1].v - p[1].v).map(([n, v]) => h('li', null, face(n, 'bc-face tiny'), h('span', { text: n }), bar(v.v + 100, 200, v.v < 0 ? 'cold' : ''), h('b', { text: String(v.v) }), v.love != null && h('b', { cls: 'love', text: `♥${v.love}` }))))], b.modes && [title('Modes'), h('p', { text: b.modes })]];
  }
  const ICONS = [[/sword|blade|katana|dagger|knife/i, '🗡️'], [/bow|arrow/i, '🏹'], [/staff|wand|rod/i, '🪄'], [/shield/i, '🛡️'], [/armou?r|plate|mail|cloak|coat|robe|shirt|boots|gloves|scarf|hat/i, '🧥'], [/potion|bottle|vial|flask/i, '🧪'], [/rope|net|hook/i, '🪢'], [/book|letter|map|paper|form|scroll/i, '📜'], [/bread|food|meat|cabbage|apple|ration|onion/i, '🍞'], [/lamp|lantern|torch|candle/i, '🏮'], [/ring|amulet|necklace|pendant|charm/i, '💍'], [/key/i, '🗝️'], [/card/i, '🪪'], [/stone|crystal|gem|ore|manatite/i, '💎'], [/bag|sack|pack/i, '🎒']], iconFor = (t) => ICONS.find(([re]) => re.test(t))?.[1] || '📦';

  // ---------------------------------------------------------------- quests, promises, the board
  function todo() {
    const H = f.head, L = [H.objective && ['What you want', H.objective], H.event && ['Going on', H.event], H.rent && ['Rent', H.rent], H.pay && ['Pay', H.pay], H.threads && ['Open', H.threads]].filter(Boolean), ph = Number(/PH-(\d+)/.exec(H.phase)?.[1] || 1), D = day(), slips = SHELVES.board(ph).map((s) => [dice(`board|${Math.floor(D / 3)}|${s.n}`), s]).sort((p, q) => p[0] - q[0]).slice(0, 5).map(([, s]) => s);
    return [f.todo.length > 0 ? [title('Promised', String(f.todo.length)), h('ul', { cls: 'bc-check' }, f.todo.map((t) => h('li', null, h('span', { cls: 'bc-tick', 'aria-hidden': 'true' }), h('div', null, h('b', { text: t.what }), h('small', { text: [t.who && `for ${t.who}`, t.when, t.day && `since Day ${t.day}`].filter(Boolean).join(' · ') })))))] : null, L.length ? h('dl', { cls: 'bc-dl' }, L.map(([k, v]) => pair(k, v))) : !f.todo.length && empty('Nothing promised, nothing owed.'),
      title('On the Guild’s board', 'new slips every three days'), h('ul', { cls: 'bc-board' }, slips.map((s) => h('li', null, h('b', { cls: 'rank', text: s.rank }), h('div', null, h('b', { text: s.n }), h('p', { text: s.text }), h('small', { text: /eris/.test(s.pay) ? s.pay : `${s.pay} eris` })), btn('Take it', say(`I take the slip "${s.n}" down from the Guild's board and bring it to Luna.`), 'quiet')))),
      b.done > 0 && h('p', { cls: 'bc-tip', text: `${b.done} promises kept so far.` }), PRICES.length > 0 && h('details', { cls: 'bc-more' }, h('summary', { text: 'What things cost now' }), h('table', null, h('tbody', null, PRICES.map((p) => [p.what, atArc(p.by, arc())?.text]).filter(([, t]) => t).map(([k, v]) => h('tr', null, h('th', { scope: 'row', text: k }), h('td', { text: v }))))))];
  }

  // ---------------------------------------------------------------- news: the Axel Gazette, letters, the talk of the town
  function news() {
    const D = day(), t = dateOf(D), pick = (L, s, n = 1) => L.map((v, i) => [dice(`${s}|${D}|${i}`), v]).sort((p, q) => p[0] - q[0]).slice(0, n).map(([, v]) => v), sky = skyOf(f, b.text), heard = f.heard.slice(0, 9), lead = f.canon ? DEEDSOFTHEWORLD.filter((e) => e.d < D && e.d >= D - 9).at(-1) : null;
    const W = f.windows.filter((w) => ['letter from', 'notice', 'news', 'discovered', 'pay'].includes(w.kind)).slice(-40).reverse(), label = (w) => (w.kind === 'letter from' ? `Letter from ${w.who}` : w.kind === 'notice' ? `Notice, ${w.who}` : w.kind === 'news' ? 'News' : w.kind === 'pay' ? 'Paid' : 'Discovered');
    return [h('div', { cls: 'bc-paper' }, h('div', { cls: 'bc-mast' }, h('small', { text: `No. ${412 + D}` }), h('h3', { text: 'The Axel Gazette' }), h('small', { text: LETTERS_FROM_THE_EDITOR[D % LETTERS_FROM_THE_EDITOR.length] })), h('p', { cls: 'bc-dateline', text: `${saidDate(D)}, year ${t.year}${sky ? ` · ${sky.icon} ${sky.name}` : ''}` }),
      lead && h('article', null, h('h4', { text: lead.world.replace(/^./, (c) => c.toUpperCase()).replace(/[.;]?$/, '') }), h('p', { text: `So people say about ${lead.at ? (SPOTS[lead.at] ? the(lead.at) : lead.at.replace(/^The /, 'the ')) : 'it'}. The Gazette was not present, and says so.` })), heard.length > 0 && h('div', { cls: 'bc-cols' }, heard.map((e) => h('p', null, h('b', { text: `${e.who.replace(/^./, (c) => c.toUpperCase())}: ` }), `“${e.say}”`))), !heard.length && !lead && h('p', { text: f.canon ? 'Nothing happened. Our reporter has checked twice.' : 'The town has gone another way than planned. The Gazette prints what it hears from you.' }),
      h('div', { cls: 'bc-ads' }, pick(ADS, 'ad', 3).map((a) => h('p', { text: a })))),
      h('div', { cls: 'bc-fortune' }, h('span', { 'aria-hidden': 'true', text: '🎭' }), h('div', null, h('b', { text: 'Vanir’s Consulting Corner' }), h('p', { text: pick(FORTUNES, 'fortune')[0] }))), title('What reached you'), W.length ? h('ul', { cls: 'bc-list' }, W.map((w) => h('li', { cls: `bc-got ${w.kind.replace(/\s.*/, '')}` }, h('small', { text: `Day ${w.day ?? '?'}` }), h('b', { text: label(w) }), h('p', { text: w.parts.join('. ') }), w.kind === 'letter from' && btn('Answer', say(`I write back to ${w.who}: "`), 'quiet')))) : empty('No letters yet.')];
  }

  // ---------------------------------------------------------------- books
  function books() {
    const K = SHELVES.list, sh = K.find((k) => k.id === V.shelf) || K[0], q = plain(V.bookq), L = sh.rows.filter((r) => !q || plain(r.n).includes(q) || r.f.some(([, t]) => plain(t).includes(q)));
    return [h('div', { cls: 'bc-chips' }, K.map((k) => chip(`${k.icon} ${k.name}`, k.id === sh.id, () => { V.shelf = k.id; V.slot = null; paint(); }))), search('bookq', `Search ${sh.name.toLowerCase()}`), h('ul', { cls: `bc-books${sh.pics ? ' pics' : ''}` }, L.map((r) => h('li', null, h('details', null, h('summary', null, r.img ? pic(`beasts/${r.img}`, 'bc-thumb') : sh.pics && h('span', { cls: 'bc-thumb none', text: '?' }), h('span', null, h('b', { text: r.n }), r.sub && h('small', { text: r.sub }))), h('dl', null, r.f.map(([k, t]) => pair(k, t))), sh.verb && h('div', { cls: 'bc-chips' }, chip(sh.verb[0], false, say(sh.verb[1](r))))))))];
  }

  // ---------------------------------------------------------------- deeds
  function deeds() {
    const D = deedsOf(b), got = D.filter((d) => d.got).length, r = rankOf(got), sets = [...new Set(D.map((d) => d.set))];
    return [card('rank', h('div', { cls: 'bc-in' }, h('small', { cls: 'bc-role', text: 'Axel calls you' }), h('h3', { text: r.name }), bar(got - r.from, (r.next ?? got) - r.from), h('small', { text: r.next ? `${got} of ${D.length} deeds. ${r.next - got} more until “${r.nextName}”.` : `${got} of ${D.length} deeds. There’s no higher name.` }))), h('div', { cls: 'bc-tally' }, [['💥', b.n.boom || 0, 'Explosions'], ['🐸', b.n.toad || 0, 'swallowed'], ['🍺', b.n.drink || 0, 'rounds'], ['💧', b.n.cry || 0, 'goddess tears'], ['👣', b.been.size, 'places'], ['🤝', b.met.size, 'people']].map(([i, n, t]) => h('span', null, h('i', { text: i }), h('b', { text: num(n) }), h('small', { text: t })))),
      h('div', { cls: 'bc-chips' }, [['all', 'All'], ['got', 'Done'], ['open', 'Not yet']].map(([k, n]) => chip(n, V.deed === k, () => { V.deed = k; paint(); }))), sets.map((s) => { const L = D.filter((d) => d.set === s && (V.deed === 'all' || (V.deed === 'got') === d.got)); return L.length > 0 && [title(s, `${D.filter((d) => d.set === s && d.got).length} of ${D.filter((d) => d.set === s).length}`), h('ul', { cls: 'bc-deeds' }, L.map((d) => h('li', { cls: d.got ? 'got' : '' }, h('i', { 'aria-hidden': 'true', text: d.hide && !d.got ? '❔' : d.icon }), h('div', null, h('b', { text: d.hide && !d.got ? 'A secret' : d.name }), h('small', { text: d.hide && !d.got ? 'You’ll know it when it happens.' : d.text }), !d.got && d.of > 1 && bar(d.v, d.of)))))]; })];
  }

  // ---------------------------------------------------------------- settings and music
  function settings() {
    const s = act.settings(), sw = (k, name, why, off) => h('label', { cls: 'bc-switch' }, h('input', { type: 'checkbox', checked: off ? !!s[k] : s[k] !== false, onchange: (e) => { act.save({ [k]: e.target.checked }); if (k === 'light' || k === 'spoilers') paint(); } }), h('span', null, h('b', { text: name }), h('small', { text: why }))), vol = (k, name, std) => h('label', { cls: 'bc-switch' }, h('span', null, h('b', { text: name })), h('input', { type: 'range', min: '0', max: '1', step: '0.05', value: String(s[k] ?? std), 'aria-label': name, oninput: (e) => act.save({ [k]: Number(e.target.value) }) }));
    return [title('Story'), sw('notes', 'Tell the story what is due', 'One short line in the prompt when the calendar has something, the day’s weather, and the last header if a reply forgot it.'), sw('signals', 'Signals in the corner', 'Letters, notices, deeds and talk of the town, once each.'), sw('spoilers', 'Show everything', 'No covers over people, places and stories from later volumes.', true), title('Look'), sw('faces', 'Faces beside the replies', 'Who’s in the scene, small, above each reply.'), sw('cards', 'Title cards', 'A picture and a name when you come to a new place, begin a new story, do a deed, or the Chronicle writes something down.'), sw('motion', 'Weather in the picture', 'Rain, snow and leaves over the place you’re in.'), sw('light', 'Parchment instead of night', 'A light panel.', true),
      HAS_MUSIC && [title('Sound'), sw('music', 'Music', 'What belongs to the place, the hour and the mood.'), vol('volume', 'Volume of the music', 0.35)], [sw('air', 'Sounds of the place', 'Rain, wind, birds, a full tavern. Made in the browser, no files.', true), vol('airVolume', 'Volume of the sounds', 0.3)], h('p', { cls: 'bc-tip', text: `${WORLD.name} Companion. It asks no model anything and sends nothing anywhere.` })];
  }
  function player() {
    const m = act.music, now = m.now(); return [HAS_MUSIC ? [card('play', h('div', { cls: 'bc-in' }, h('small', { cls: 'bc-role', text: m.radio() ? 'Radio' : m.pinned() ? 'Your choice' : 'Chosen by the scene' }), h('h3', { text: now ? TITLES[now]?.[0] || now : 'Silence' }), h('div', { cls: 'bc-chips' }, chip(m.paused() ? '▶ Play' : '⏸ Pause', false, () => { m.toggle(); paint(); }), chip('⏭ Next', false, () => { m.next(); paint(); }), chip('📻 Radio', m.radio(), () => { m.setRadio(!m.radio()); paint(); }), m.pinned() && chip('↺ Let the scene choose', false, () => { m.pin(''); paint(); })))), h('ul', { cls: 'bc-tracks' }, Object.entries(TITLES).filter(([id]) => m.has(id)).map(([id, [n, what]]) => h('li', null, h('button', { type: 'button', cls: `bc-bare${id === now ? ' on' : ''}`, onclick: () => { m.pin(id); paint(); } }, h('b', { text: n }), h('small', { text: what })))))] : empty('This edition comes without the music. The full one has it.')];
  }
  const problems = () => x.problems.length > 0 && h('div', { cls: 'bc-warn', role: 'status' }, h('b', { text: x.problems.length === 1 ? 'One setting holds the world back' : `${x.problems.length} settings hold the world back` }), h('ul', null, x.problems.map((p) => h('li', { text: `${p.title}: ${p.now}, better ${p.want}` }))), h('button', { type: 'button', cls: 'bc-btn', text: 'Put them right', onclick: act.fix }), h('button', { type: 'button', cls: 'bc-btn quiet', text: 'Leave it', onclick: act.leave }));

  // ---------------------------------------------------------------- the top: the place, the hour, the sky
  function dial(min) {
    const a = (min % 720) / 720 * 360, m = (min % 60) * 6; return g('svg', { cls: 'bc-dial', viewBox: '0 0 40 40', 'aria-hidden': 'true' }, g('circle', { cx: 20, cy: 20, r: 18.5 }), Array.from({ length: 12 }, (_, i) => g('path', { cls: 't', d: i % 3 ? 'M20 4V6' : 'M20 3.4V7', transform: `rotate(${i * 30} 20 20)` })), g('path', { cls: 'hh', d: 'M20 21V11', transform: `rotate(${a} 20 20)` }), g('path', { cls: 'mm', d: 'M20 22V6.5', transform: `rotate(${m} 20 20)` }), g('circle', { cls: 'c', cx: 20, cy: 20, r: 1.6 }));
  }
  function hero(H) {
    const s = f.place && SPOTS[f.place.name], img = s?.img ? `places/${s.img}` : H?.road ? 'places/coach-station' : 'key/sky', sky = skyOf(f, b?.text || ''), hour = H?.hour == null ? 12 : H.hour / 60, light = hour < 5 || hour >= 21 ? 'night' : hour < 8 ? 'dawn' : hour >= 18 ? 'dusk' : 'day', slot = H?.arc ? slotOf(`KS-ARC-${String(H.arc).padStart(2, '0')}`) : null, fall = act.settings().motion !== false && sky && ({ rain: 'rain', storm: 'rain', snow: 'snow', wind: 'leaf' })[sky.k];
    return h('header', { cls: `bc-top ${light}`, onpointerdown: down, onpointermove: move, onpointerup: up, onpointercancel: up }, pic(img, 'bc-hero'), fall && h('div', { cls: `bc-fall ${fall}`, 'aria-hidden': 'true' }, Array.from({ length: fall === 'rain' ? 26 : 18 }, (_, i) => h('i', { style: `left:${Math.round(dice(`f${i}`) * 100)}%;animation-delay:-${(dice(`g${i}`) * 6).toFixed(2)}s;animation-duration:${((fall === 'rain' ? 0.7 : 5) + dice(`h${i}`) * (fall === 'rain' ? 0.5 : 4)).toFixed(2)}s` }))),
      h('div', { cls: 'bc-tools' }, h('button', { type: 'button', cls: 'bc-ico', 'aria-label': 'Settings', 'aria-pressed': String(set), text: '⚙', onclick: () => { set = !set; pop = null; paint(); } }), h('button', { type: 'button', cls: 'bc-ico', 'aria-label': 'Close the panel', text: '✕', onclick: () => show(false) }), act.music && h('button', { type: 'button', cls: 'bc-ico note', 'aria-label': 'Music', 'aria-pressed': String(pop?.[0] === 'music'), text: '♫', onclick: () => { pop = pop?.[0] === 'music' ? null : ['music']; set = false; paint(); } })),
      h('div', { cls: 'bc-head' }, H?.hour != null && dial(H.hour), h('div', null, h('small', { text: H ? [`Day ${H.day}`, H.date, H.clock].filter(Boolean).join(' · ') : WORLD.name }), h('h3', { text: H ? f.place?.name || H.place || (H.road ? 'On the road' : WORLD.name) : 'The story hasn’t begun' }), H && h('small', { cls: 'bc-sub' }, sky && h('span', { title: sky.name, text: `${sky.icon} ${sky.name}` }), h('span', { text: H.coins ? `🪙 ${H.coins}` : '🪙 0' })))),
      slot && h('div', { cls: 'bc-arc' }, h('b', { text: H.arc > 17 ? `After ${ROMAN[H.arc]}` : `Vol. ${ROMAN[H.arc]}` }), h('span', { text: slotOf(b?.side)?.name || slot.name }), bar(H.day - slot.d0 + 1, slot.d1 - slot.d0 + 1)));
  }

  // ---------------------------------------------------------------- drawing
  let shown = '';
  function paint() {
    const on = !!f?.ours; if (!on) { box.remove(); dot.remove(); return; } if (open) dot.remove(); b = x.book || b;
    if (!open) { box.remove(); dot.replaceChildren(h('span', { 'aria-hidden': 'true', text: '💥' }), x.unread ? h('span', { cls: 'bc-badge', text: String(Math.min(99, x.unread)) }) : ''); if (!dot.isConnected) host.root.append(dot); seat(); return; }
    const H = f.head, where = `${tab}|${set}|${pop}`, at = where === shown ? box.querySelector('.bc-body')?.scrollTop || 0 : 0, opened = where === shown ? new Set([...(box.querySelector('.bc-body')?.querySelectorAll('details') || [])].filter((d) => d.open).map((d) => d.querySelector('summary')?.textContent)) : new Set(), parts = { here, map, story, people, me, todo, news, books, deeds }; shown = where; box.className = `bc${act.settings().light ? ' light' : ''}${pop ? ' popped' : ''}`;
    const tabs = h('nav', { cls: 'bc-tabs', role: 'tablist' }, TABS.map(([k, n, i]) => h('button', { type: 'button', role: 'tab', 'aria-selected': String(!set && !pop && k === tab), title: n, onclick: () => { tab = k; set = false; pop = null; V.slot = null; act.save({ tab: k }); paint(); box.querySelector('[aria-selected="true"]')?.focus({ preventScroll: true }); } }, h('i', { 'aria-hidden': 'true', text: i }), h('span', { text: n }))));
    const body = h('div', { cls: 'bc-body' }, problems(), x.undo && h('p', { cls: 'bc-tip' }, 'Done. ', h('button', { type: 'button', cls: 'bc-btn quiet', text: 'Take it back', onclick: act.undo })), f.lost && h('p', { cls: 'bc-tip', text: 'The last reply forgot its header. The one before it stands here, and the story is reminded.' }),
      set ? settings() : pop ? [btn('← Back', () => { pop = null; paint(); }, 'quiet back'), pop[0] === 'who' ? who(pop[1]) : player()] : H ? parts[tab]() : [pic('key/wide', 'bc-cover', 'The four from Axel'), h('p', { text: 'Pick a beginning in the first message, or just say who you’d like to be. One sentence is enough.' }), h('div', { cls: 'bc-chips' }, ['I died in Japan this morning. A goddess with blue hair is waving a clipboard at me.', 'I’m a new adventurer. First morning at the Guild, one thousand eris to my name.', 'I open a small bakery in Axel.', 'I’m Kazuma, but it all goes a bit differently.'].map((t) => chip(t, false, say(t))))]);
    box.replaceChildren(hero(H), tabs, body, corner()); for (const d of body.querySelectorAll('details')) if (opened.has(d.querySelector('summary')?.textContent)) d.open = true; if (!box.isConnected) host.root.append(box); body.scrollTop = at; settle();
  }
  return { draw(facts, extra) { f = facts; x = { ...x, ...extra }; b = x.book || b; paint(); }, toggle: () => show(!open), isOpen: () => open, goTo(k, n) { if (k === 'who') pop = ['who', n]; else { tab = k; pop = null; } set = false; show(true); }, stop() { small.removeEventListener?.('change', resized); globalThis.removeEventListener?.('resize', placed); box.remove(); dot.remove(); } };
}

return { h, TABS, faceOf, makePanel };
})();
// ---- music.js
const $music_js = (() => {
const { HAS_MUSIC, TITLES } = $music_list_js;
const { SPOTS } = $world_data_js;
// The soundtrack: which piece belongs to this scene, a player that fades one into the next and loops where the music allows it, a radio, and the sounds of the place.

const PLACE = { // by day, by night
  'Adventurers Guild': 'tavern tavern', 'Main Square': 'town_fair town_night', "Kazuma's Mansion": 'home home', "Wiz's Magical Item Shop": 'cafe town_night', 'Eris Church': 'temple temple', Orphanage: 'temple town_night', 'Axis Branch Church': 'vatican vatican', 'Axis Headquarters': 'vatican vatican', Arcanletia: 'canal canal', 'Lakeside Promenade': 'canal canal', 'Public Bathhouse': 'canal canal', Cemetery: 'graveyard graveyard', 'Unlit Chapel': 'graveyard graveyard', 'Dustiness House': 'gilded castle_night', "Lord's Manor": 'gilded castle_night', 'Noble Quarter': 'gilded town_night', 'Royal Castle': 'castle_court castle_night', Capital: 'town_fair town_night', Kingsbridge: 'town_fair town_night', 'Royal Library': 'library library', "Knights' Barracks": 'castle_war castle_war', 'Police Station': 'prison prison',
  'the Plains': 'forest forest_deep', Lake: 'forest forest_deep', 'Parade Meadow': 'forest forest_deep', 'Training Ground': 'forest night', 'Ruined Castle': 'ruins ruins', "Khiel's Dungeon": 'dungeon dungeon', "World's Deepest Dungeon": 'dungeon dungeon', 'Monster Nursery': 'cave cave', 'Cellar of Kings': 'cave cave', Waterworks: 'cave cave', Stables: 'night night', 'Coach Station': 'road night', 'Halfway Inn': 'road night', 'Main Gate': 'town_day town_night', 'Greymoor Farm': 'farm night', "Emperor's Field": 'farm night', 'Crimson Magic Village': 'village village', 'Clan Sights': 'village village', 'Crimson Academy': 'mage_tower mage_tower', "Hyoizaburou's Workshop": 'machine_works machine_works', 'Bar Succubus Lingerie': 'cafe tavern', 'Café with No Sign': 'cafe cafe', 'Little Theatre': 'castle_ball castle_ball',
  'Casino District': 'undercity undercity', 'Mint Street': 'undercity undercity', 'Elroad Palace': 'castle_court castle_night', Crabwater: 'harbour sea', Saltmere: 'harbour sea', 'Ferry of the March': 'swamp swamp', 'Eyrie of Brydle': 'mountains mountains', Fortress: 'war_camp war_camp', Lastlight: 'war_camp war_camp', "Demon King's Castle": 'castle_demon castle_demon', "Count's Castle": 'castle_ruin castle_ruin', 'White Room': 'void void', 'Archive of Unanswered Prayers': 'library library', "Heaven's Lower Court": 'heaven heaven', 'Satou House': 'home seoul_night', 'Station Street': 'seoul_day seoul_night', 'Hinode Crossing': 'seoul_day seoul_night', 'Hinode University': 'school seoul_night', 'Hinode Hospital': 'hospital hospital', 'Riverside Path': 'tender seoul_night', 'Hinode Shrine': 'tender tender',
};
const FIGHT = /\b(?:attacks?|charges?|lunges?|swings? (?:at|for)|parr(?:y|ies)|sword (?:out|drawn|clangs)|battle|ambush|roars? and|arrow (?:flies|hits)|shield (?:up|cracks)|monsters? (?:rush|pour|come))\b/gi;
/** Someone who brings their own music, if there is a fight and they are named in it. */
const BOSS = [['weapons', /\bBeldia\b/], ['frost', /\b(?:General Winter|Winter General|Winter Shogun)\b/], ['winter41', /\bthe Destroyer\b|\bMobile Fortress\b/i], ['abyss_kept', /\bHans\b/], ['elfin', /\bSylvia\b/], ['cray', /\bWolbach\b/], ['judge', /\bMaxwell\b/], ['yatan_cult', /\bSerena\b/], ['wen', /\bhydra\b/i], ['emperor', /\bDemon King\b(?!['’]s)|\bKyoichi\b/], ['understudy', /\bVanir\b/], ['battle_undead', /\b(?:zombies?|skeletons?|undead|liches|dullahan)\b/i], ['mayor_rats', /\btoads?\b/i], ['orchard', /\b(?:cabbages?|vegetables?|onions|tomatoes)\b/i], ['battle_demon', /\b(?:demons?|imps?|gargoyles?)\b/i], ['battle_beast', /\b(?:bear|bane|griffin|manticore|dragon|lizards?|wol(?:f|ves)|troll)\b/i]];
const MOOD = [['boss_one', /["“]?\bEXPLOSION\b/], ['victory', /\bLevel up\b|\bthe hall (?:roars|cheers)\b|\bwe(?:['’]ve)? won\b/i], ['feast', /\b(?:toasts?|clink\w*|cheers!|raises? (?:her|his|their|a) (?:mug|glass|tankard))\b/i], ['sorrow', /\b(?:sobs?|weeps?|grave|funeral|tears run|is dead|has died|doesn['’]t wake)\b/i], ['tender', /\b(?:leans? (?:her|his) head|quietly, so that nobody|doesn['’]t let go|holds? (?:your|his|her) hand)\b/i]];
/** What this scene sounds like. text: the last reply without its header. */
function pieceFor(f, text = '') {
  if (!f?.ours || !f.head) return ''; const hour = f.head.hour == null ? 12 : f.head.hour / 60, night = hour >= 21 || hour < 6, spot = f.place?.name || '', war = (String(text).match(FIGHT) || []).length;
  if (war >= 2) { for (const [id, re] of BOSS) if (re.test(text)) return id; return night ? 'battle_night' : SPOTS[spot]?.map === 'town' ? 'battle_town' : 'battle_field'; }
  for (const [id, re] of MOOD) if (re.test(text)) return id;
  if (f.head.road) return 'road'; const snow = f.head.day % 365 > 60 && f.head.day % 365 < 150 && /Plains|Lake|Gate|Meadow/.test(spot); if (snow) return 'snow';
  const r = PLACE[spot]?.split(' '); return r ? r[night ? 1 : 0] : night ? 'town_night' : 'town_day';
}

/** host.url gives the address of a file; want() the switches: { music, volume, air, airVolume }. */
function makePlayer(host, want) {
  let now = null, id = '', waits = false, pin = '', radio = false, still = false, asked = ''; const broken = new Set(), ids = Object.keys(TITLES), level = () => Math.max(0, Math.min(1, Number(want().volume ?? 0.35)));
  function fade(a, to, ms, then) { clearInterval(a.timer); const from = a.volume, t0 = Date.now(); a.timer = setInterval(() => { const k = Math.min(1, (Date.now() - t0) / ms); a.volume = from + (to - from) * k; if (k === 1) { clearInterval(a.timer); then?.(); } }, 50); }
  const begin = (a) => a.play().then(() => { waits = false; if (a === now) fade(a, level(), 1500); }, (e) => { waits = a === now && e?.name === 'NotAllowedError'; if (a === now && e?.name === 'NotSupportedError') { broken.add(id); now = null; id = ''; } });
  const tap = () => { if (waits && now) begin(now); }, silence = (a) => { if (a) fade(a, 0, 1500, () => { a.pause(); a.removeAttribute?.('src'); }); };   // a page may only make a sound after the first tap or key
  for (const e of ['pointerdown', 'keydown']) document.addEventListener(e, tap, true);
  function put(next) {
    const n = !HAS_MUSIC || !globalThis.Audio || still || want().music === false || !TITLES[next] || broken.has(next) ? '' : next; if (n === id) return; silence(now); id = n; now = null; if (!n) return;
    const a = new Audio(host.url(`music/${n}.mp3`)), [, , from, to] = TITLES[n]; a.volume = 0; now = a;
    a.addEventListener?.('timeupdate', () => { if (a !== now || a.currentTime < to) return; if (radio && ++a.rounds > 1) step(); else a.currentTime = from + (a.currentTime - to); }); a.rounds = 0; a.addEventListener?.('ended', () => { if (a !== now) return; if (radio) step(); else { a.currentTime = from; begin(a); } }); begin(a);
  }
  function step() { const i = ids.indexOf(id), n = radio ? ids[Math.floor(Math.random() * ids.length)] : ids[(i + 1) % ids.length]; if (!radio) pin = n; put(n === id ? ids[(i + 1) % ids.length] : n); }
  return {
    /** What the scene asks for. A piece chosen by hand and the radio go first. The same piece plays on. */
    play(next) { asked = next || ''; put(!asked ? '' : pin || (radio && id) || asked); },
    volume() { if (now && !waits) fade(now, level(), 200); }, playing: () => (now && !waits ? id : ''), now: () => id, has: (n) => HAS_MUSIC && !broken.has(n), paused: () => still, pinned: () => pin, radio: () => radio,
    toggle() { still = !still; put(still ? '' : pin || asked); }, next() { still = false; step(); }, pin(n) { pin = n; radio = false; still = false; put(n || asked); }, setRadio(v) { radio = v; pin = ''; still = false; if (v) step(); else put(asked); },
    stop() { for (const e of ['pointerdown', 'keydown']) document.removeEventListener(e, tap, true); if (now) { clearInterval(now.timer); now.pause(); } now = null; id = ''; },
  };
}

// ------------------------------------------------------------------ sounds of the place: made out of noise and a few tones, no files
const AIR = { rain: [['band', 1400, 0.5, 0.5], ['low', 400, 0.7, 0.35]], storm: [['band', 1100, 0.4, 0.7], ['low', 200, 0.7, 0.8]], wind: [['low', 420, 1.6, 0.5, 0.13]], hall: [['band', 420, 0.8, 0.55, 0.4], ['band', 900, 1.2, 0.2, 0.7]], sea: [['low', 500, 0.6, 0.7, 0.09]], night: [['band', 4300, 14, 0.1, 7]], fire: [['band', 700, 0.6, 0.16, 2.6]], cave: [['low', 170, 1, 0.5, 0.05]] };
/** Which sounds belong here. Under a roof the weather stays outside and is only heard. */
function airFor(f, sky) {
  if (!f?.ours || !f.head) return []; const spot = f.place?.name || '', hour = f.head.hour == null ? 12 : f.head.hour / 60, L = []; if (/White Room|Heaven|Archive/.test(spot)) return [];
  const inside = /Guild|Shop|Church|House|Mansion|Castle|Palace|Library|Café|Theatre|Bar |Station$|Orphanage|Practice|Room|Inn|Hospital|Workshop|Academy|Gazette/.test(spot), deep = /Dungeon|Cellar|Waterworks|Nursery/.test(spot);
  if (deep) return ['cave']; if (/Guild|Casino|Bar |Inn$|Café/.test(spot)) L.push('hall'); if (/Mansion|Inn$|Castle/.test(spot)) L.push('fire'); if (/Crabwater|Saltmere|Ferry|Promenade/.test(spot)) L.push('sea');
  if (sky?.k === 'rain') L.push('rain'); else if (sky?.k === 'storm') L.push('storm'); else if (!inside && (sky?.k === 'wind' || sky?.k === 'snow')) L.push('wind'); if (!inside && !L.length) L.push(hour >= 21 || hour < 5 ? 'night' : 'birds'); return L;
}
function makeAir(want) {
  let C = null, master = null, noise = null, timer = 0; const on = new Map(), AC = globalThis.AudioContext || globalThis.webkitAudioContext;
  function wake() { if (C || !AC) return !!C; C = new AC(); master = C.createGain(); master.gain.value = 0; master.connect(C.destination); noise = C.createBuffer(1, C.sampleRate * 4, C.sampleRate); const d = noise.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { b = 0.96 * b + 0.04 * (Math.random() * 2 - 1); d[i] = b * 4 + (Math.random() * 2 - 1) * 0.35; } return true; }
  function layer(kind) {
    const out = C.createGain(), stops = []; out.gain.value = 0; out.connect(master); out.gain.linearRampToValueAtTime(1, C.currentTime + 2);
    for (const [type, freq, q, vol, wave] of AIR[kind] || []) { const s = C.createBufferSource(), w = C.createBiquadFilter(), v = C.createGain(); s.buffer = noise; s.loop = true; w.type = type === 'low' ? 'lowpass' : 'bandpass'; w.frequency.value = freq; w.Q.value = q; v.gain.value = vol; s.connect(w); w.connect(v); v.connect(out); if (wave) { const o = C.createOscillator(), g = C.createGain(); o.frequency.value = wave; g.gain.value = vol * 0.6; o.connect(g); g.connect(v.gain); o.start(); stops.push(o); } s.start(0, Math.random() * 3); stops.push(s); }
    return () => { out.gain.cancelScheduledValues(C.currentTime); out.gain.setTargetAtTime(0, C.currentTime, 0.6); setTimeout(() => { for (const s of stops) try { s.stop(); } catch { /* over already */ } out.disconnect(); }, 2600); };
  }
  function chirp() { if (!C || !on.has('birds')) return; const t = C.currentTime + 0.05, base = 2300 + Math.random() * 1600; for (let i = 0, n = 2 + Math.floor(Math.random() * 4); i < n; i++) { const o = C.createOscillator(), g = C.createGain(), a = t + i * 0.13; o.frequency.setValueAtTime(base, a); o.frequency.exponentialRampToValueAtTime(base * (1.15 + Math.random() * 0.3), a + 0.07); g.gain.setValueAtTime(0.0001, a); g.gain.exponentialRampToValueAtTime(0.09, a + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, a + 0.1); o.connect(g); g.connect(master); o.start(a); o.stop(a + 0.12); } }
  const awake = () => { if (C?.state === 'suspended') C.resume(); }; for (const e of ['pointerdown', 'keydown']) document.addEventListener(e, awake, true);
  return {
    set(L) { const list = want().air ? L : []; if (!list.length && !C) return; if (!wake()) return; for (const [k, off] of on) if (!list.includes(k)) { off(); on.delete(k); } for (const k of list) if (!on.has(k)) on.set(k, k === 'birds' ? () => {} : layer(k)); clearInterval(timer); if (on.has('birds')) timer = setInterval(chirp, 3700); this.volume(); },
    volume() { if (C) master.gain.setTargetAtTime(want().air ? Math.max(0, Math.min(1, Number(want().airVolume ?? 0.3))) * 0.6 : 0, C.currentTime, 0.3); }, playing: () => [...on.keys()],
    stop() { clearInterval(timer); for (const e of ['pointerdown', 'keydown']) document.removeEventListener(e, awake, true); for (const off of on.values()) off(); on.clear(); const c = C; C = null; setTimeout(() => c?.close?.(), 3000); },
  };
}

return { pieceFor, makePlayer, airFor, makeAir };
})();
// ---- beside.js
const $beside_js = (() => {
const { SPOTS, CAST } = $world_data_js;
const { look, dice } = $core_js;
const { whoIs, slotOf } = $read_js;
const { skyOf } = $sky_js;
const { h, faceOf } = $panel_js;
// What stands outside the panel: small faces above a reply, and the cards that come up when something begins, is done, or is written down.

/** The strip above one reply: who's there, where, when, what the sky does. Null if the reply has no header. */
function stripFor(host, text, go) {
  const f = look([{ user: false, text }]), H = f.head; if (!H) return null; faceOf.arc = H.arc ?? 1; const L = [...new Set(H.cast.map((n) => whoIs(n) || n))], show = L.slice(0, 7), sky = skyOf(f, String(text).split(/^\s*\*{3,}\s*$/m).pop()), spot = f.place?.name || H.place || (H.road ? 'on the road' : '');
  return h('div', { cls: 'bc-strip' }, h('span', { cls: 'bc-stripfaces' }, show.map((n) => h('button', { type: 'button', title: n, 'aria-label': `About ${n}`, onclick: () => go('who', n) }, faceOf(host, n, 'bc-face tiny'))), L.length > 7 && h('span', { cls: 'bc-plus', text: `+${L.length - 7}` })), h('button', { type: 'button', cls: 'bc-where', onclick: () => go('map') }, h('b', { text: spot }), h('small', { text: [`Day ${H.day}`, H.clock, sky && sky.icon].filter(Boolean).join(' · ') })));
}
/** One card at a time, the next one when the last has gone. kind: place, arc, deed, record. */
function makeHerald(host, want) {
  const line = []; let up = null, timer = 0;
  function next() {
    if (up || !line.length) return; const c = line.shift(), gone = () => { clearTimeout(timer); up?.remove(); up = null; timer = setTimeout(next, 250); };
    up = h('div', { cls: `bc-herald ${c.kind}`, role: 'status', onclick: gone }, c.img ? h('img', { src: host.url(`images/${c.img}.webp`), alt: '' }) : h('i', { 'aria-hidden': 'true', text: c.icon || '✦' }), h('div', null, h('small', { text: c.over }), h('b', { text: c.title }), c.text && h('p', { text: c.text }))); host.root.append(up); timer = setTimeout(gone, c.kind === 'record' ? 9000 : 5200);
  }
  return {
    show(c) { if (want().cards === false || line.length > 3) return; line.push(c); next(); },
    place(name, over) { const s = SPOTS[name]; if (s) this.show({ kind: 'place', img: s.img && `places/${s.img}`, over, title: name, text: '' }); },
    arc(token) { const s = slotOf(token); if (s) this.show({ kind: 'arc', img: `arcs/${s.img}`, over: s.main ? (s.arc > 17 ? 'After the books' : `Volume ${s.arc}`) : 'A side story', title: s.name, text: '' }); },
    stop() { line.length = 0; clearTimeout(timer); up?.remove(); up = null; },
  };
}
const portraitOf = (e) => { const w = (e.who || []).map((n) => whoIs(n) || n).find((n) => CAST[n]?.pic); return w ? `faces/${CAST[w].pic}` : ''; };
const lot = (s, n) => Math.floor(dice(s) * n);

return { stripFor, makeHerald, portraitOf, lot };
})();
// ---- app.js
const $app_js = (() => {
const { WORLD } = $data_js;
const { look, news, notes, print, slug } = $core_js;
const { DEEDSOFTHEWORLD } = $world_data_js;
const { makePanel } = $panel_js;
const { makePlayer, makeAir, pieceFor, airFor } = $music_js;
const { book } = $read_js;
const { deedsOf } = $deeds_js;
const { skyOf, skyLine } = $sky_js;
const { makeHerald, stripFor, portraitOf } = $beside_js;
// The glue: when to look, what to tell the model, what to say once. Knows no app; that is what the hosts are for.

const ID = 'konosuba_companion';
/**
 * host: see host_st.js. Returns a function that takes everything down again.
 * What is kept: the player's switches (this browser, or host.shelf where a page has no storage), and which signals have been shown (this chat). Everything else is read from the messages each time.
 */
function start(host) {
  const TWICE = Symbol.for(ID); try { globalThis[TWICE]?.(); } catch (e) { console.warn(ID, e); }               // a second start without a stop, or a second copy: the older one leaves first
  const shelf = host.shelf || { get: () => localStorage.getItem(ID), set: (s) => localStorage.setItem(ID, s) };
  let S = { notes: true, signals: true, music: true, volume: 0.35 }; try { S = { ...S, ...JSON.parse(shelf.get() || '{}') }; } catch { /* first run, or storage is blocked */ }
  let f = null, b = null, last = '', chat = null, unread = 0, before = null, left = false, ended = false, timer = 0, spot = '', arc = '', side = '';
  const sound = makePlayer(host, () => S), air = makeAir(() => S), herald = makeHerald(host, () => S), panel = makePanel(host, {
    settings: () => S, type: (t) => host.type(t), read: () => { unread = 0; }, music: sound,
    save(v) {
      S = { ...S, ...v }; try { shelf.set(JSON.stringify(S)); } catch { /* blocked */ } if ('notes' in v) { tell(); host.settings?.(S); } if ('volume' in v) sound.volume(); if ('airVolume' in v) air.volume(); if ('music' in v || 'air' in v) hearIt(); if ('faces' in v) strips();
    },
    async fix() { before = await host.fix?.(); look_(true); }, undo() { host.undo?.(before); before = null; look_(true); }, leave() { left = true; look_(true); },
  });
  const tell = () => { const n = notes(f, S.notes !== false); host.note('hint', n.hint, true); host.note('due', [n.due, S.notes !== false && f?.ours && f.head ? skyLine(f, b?.text) : ''].filter(Boolean).join('\n'), false); host.note('guard', n.guard, true); };
  const hearIt = () => { sound.play(pieceFor(f, b?.text)); air.set(airFor(f, skyOf(f, b?.text))); };
  const strips = () => host.faces?.(f?.ours && S.faces !== false ? (text) => stripFor(host, text, (k, n) => panel.goTo(k, n)) : null);

  /** One pass: read, tell, signal, draw. Cheap when nothing has changed, so it may be called as often as one likes. */
  function look_(force = false) {
    if (ended) return; const id = host.chatId(), L = host.chat(); f = look(L, host.card()); b = f.ours ? book(L, f) : null;
    tell();                                                                         // first: the prompt may be built the moment this returns
    if (f.ours) signal(id !== chat); chat = id; hearIt(); strips();
    const problems = f.ours && !left ? (host.check?.() || []) : [], now = `${id}|${print(f)}|${unread}|${b?.turns}|${b?.records.length}|${problems.map((p) => p.id)}|${!!before}`;
    if (now === last && !force) return; last = now; panel.draw(f, { problems, unread, undo: !!before, book: b });
  }
  /** Everything once. Opening an old chat makes no noise: then everything in it counts as seen. */
  function signal(opened) {
    const box = host.store.get(), seen = new Set(box.seen || []), H = f.head, out = []; for (const n of news(f)) out.push({ ...n, how: 'toast' });
    if (H) {
      const have = new Set(b.records.map((r) => slug(r.title)));
      for (const r of b.records) out.push({ key: `r|${slug(r.title)}`, how: 'record', title: r.title, text: r.what, over: `Axel Chronicle · ${r.date}`, img: portraitOf(DEEDSOFTHEWORLD.find((e) => slug(e.n) === slug(r.title)) || {}) });
      if (f.canon) for (const e of DEEDSOFTHEWORLD) if (e.d < H.day && e.d >= b.first && !have.has(slug(e.n))) out.push({ key: `r|${slug(e.n)}`, how: 'record', title: e.n, text: e.what, over: `Axel Chronicle · Day ${e.d}`, img: portraitOf(e) });
      for (const d of deedsOf(b)) if (d.got) out.push({ key: `d|${d.id}`, how: 'deed', title: d.name, text: d.text, over: 'A deed!', icon: d.icon });
      const here = f.place?.name || '', now = String(H.arc ?? ''); if (!opened && spot && here && here !== spot) herald.place(here, b.been.get(here)?.n > 1 ? H.clock || 'Back again' : 'For the first time'); if (!opened && arc && now && now !== arc) herald.arc(`KS-ARC-${now.padStart(2, '0')}`); if (!opened && b.side && b.side !== side) herald.arc(b.side); spot = here || spot; arc = now; side = b.side;
    }
    const fresh = out.filter((n) => !seen.has(n.key)); if (box.seen && !fresh.length) return;
    host.store.set({ ...box, seen: [...seen, ...fresh.map((n) => n.key)].slice(-1500) }); if (opened || !box.seen) return;
    unread += panel.isOpen() ? 0 : fresh.length; if (S.signals === false) return; const T = fresh.filter((n) => n.how === 'toast'), R = fresh.filter((n) => n.how !== 'toast'), more = T.length - 2;       // two at most: after a leap of a week there may be thirty
    T.slice(0, 2).forEach((n, i) => host.toast(n.title, i === 1 && more > 0 ? `${n.text} And ${more} more, under News.` : n.text));
    const rec = R.filter((n) => n.how === 'record'), deed = R.filter((n) => n.how === 'deed'); for (const n of [...rec.slice(-2), ...deed.slice(0, 2)]) herald.show({ kind: n.how, over: n.how === 'record' && rec.length > 2 ? `${n.over} · and ${rec.length - 2} more, under Story` : n.over, title: n.title, text: n.text, img: n.img, icon: n.icon || '📜' });
  }
  const stop = host.watch((when) => { clearTimeout(timer); if (when === 'now') look_(); else timer = setTimeout(look_, 80); });
  const gone = host.menu(`${WORLD.name} Companion`, () => { if (!f?.ours) { host.toast(`${WORLD.name} Companion`, `It wakes up in a chat with the ${WORLD.name} card.`); return; } panel.toggle(); });
  const end = () => { if (ended) return; ended = true; if (globalThis[TWICE] === end) delete globalThis[TWICE]; clearTimeout(timer); for (const k of ['hint', 'due', 'guard']) host.note(k, '', false); stop?.(); gone?.(); host.faces?.(null); herald.stop(); sound.stop(); air.stop(); panel.stop(); };
  globalThis[TWICE] = end; look_(); return end;
}

return { ID, start };
})();
// ---- host_lumi.js
const $host_lumi_js = (() => {
// Lumiverse behind the same small door: the half that runs in the page. The lines for the model are made by the other half, backend.js.
// Written against the extension documentation and the types package 0.6.88 (December 2026). Older hosts miss some functions, so each is asked for before it is used.
const HEAR = ['MESSAGE_SENT', 'MESSAGE_EDITED', 'MESSAGE_SWIPED', 'SWIPE_EDITED', 'MESSAGE_DELETED', 'GENERATION_ENDED', 'GENERATION_STOPPED'];

/** L: what Lumiverse hands to setup(). */
function lumiHost(L, { name, about, icon }) {
  const off = [], waiting = new Map(), log = (e) => console.warn(`[${name}]`, e); const slots = new Map(), drop = (e) => { try { L.dom.uninject?.(e); } catch { /* gone already */ } e.remove?.(); }; let nr = 0, id = null, card = '', rows = [], kept = {}, hear = () => {}, alive = true, timer = 0;
  off.push(L.onBackendMessage((m) => { const w = waiting.get(m?.nr); if (w) { waiting.delete(m.nr); w(m); } }));
  const ask = (m) => new Promise((ok, no) => { const n = ++nr, t = setTimeout(() => { waiting.delete(n); no(new Error('the server half gives no answer')); }, 8000); waiting.set(n, (a) => { clearTimeout(t); if (a.error) no(new Error(a.error)); else ok(a.data); }); L.sendToBackend({ ...m, nr: n }); });
  const row = (m) => ({ user: !!m.is_user, hidden: !!(m.hidden ?? m.extra?.hidden), text: String(m.content ?? ''), id: m.id });

  /** The whole chat, straight from the app or, on an older one, by way of the server half. */
  async function load(want) {
    const list = await (L.messages.list ? L.messages.list(want) : ask({ t: 'chat', chat: want })); return [...(list || [])].sort((a, b) => (a.index_in_chat ?? 0) - (b.index_in_chat ?? 0)).map(row);
  }
  async function reread() {
    const now = L.getActiveChat(), want = now?.chatId || null;
    try {
      const fresh = want ? await load(want) : [];
      if (want !== id) { const [c, k] = await Promise.all([now?.characterId ? L.characters.get(now.characterId).catch(() => null) : null, want ? ask({ t: 'get', chat: want }).catch(() => null) : null]); card = c?.name || c?.data?.name || ''; kept = k || {}; }
      if (!alive || (L.getActiveChat()?.chatId || null) !== want) return;             // they have moved on while this was loading
      id = want; rows = fresh; hear('now');
    } catch (e) { log(e); }
  }
  const soon = (ms = 120) => { clearTimeout(timer); timer = setTimeout(reread, ms); };                // several events come at once; one look is enough
  const host = {
    name: 'Lumiverse', root: document.documentElement,                                // outside of body, which Lumiverse zooms: so the pointer and the panel agree
    url: (p) => L.assets?.url(p) ?? p, chat: () => rows, chatId: () => id || '', card: () => card, note() {},
    watch(fn) {
      hear = fn; const on = (e, f) => off.push(L.events.on(e, f)); on('CHAT_SWITCHED', () => soon(60)); for (const e of HEAR) on(e, (p) => { if (!p?.chatId || p.chatId === id) soon(); });
      reread(); return () => { alive = false; clearTimeout(timer); for (const f of off.splice(0)) f?.(); };
    },
    store: { get: () => ({ ...kept }), set(v) { kept = v; if (id) ask({ t: 'set', chat: id, data: v }).catch(log); } },
    faces(draw) {
      const D = L.dom; if (!D?.listMessageElements || !D.inject) return; if (!draw) { for (const e of slots.values()) drop(e); slots.clear(); return; } let list = []; try { list = D.listMessageElements(); } catch { return; }
      for (const { messageId, element } of list.slice(-40)) { const m = rows.find((r) => r.id === messageId), old = slots.get(messageId), key = m && `${m.text.length}|${m.text.slice(0, 400)}`; if (old && old.bcKey === key && old.isConnected && element.contains(old)) continue; if (old) { drop(old); slots.delete(messageId); } if (!m || m.user || m.hidden) continue; const n = draw(m.text); if (!n) continue; try { const s = D.inject(element, '<div class="bc-spot"></div>', 'afterbegin'); (s.querySelector?.('.bc-spot') || s).replaceChildren(n); s.bcKey = key; slots.set(messageId, s); } catch (e) { log(e); return; } }
    },
    settings(S) { ask({ t: 'settings', notes: S.notes !== false }).catch(log); },
    toast(title, text) {
      const b = document.createElement('b'), d = document.createElement('div'); b.textContent = title; b.style.display = 'block'; d.append(b, text); d.setAttribute('role', 'status');
      d.style.cssText = 'position:fixed;right:16px;top:16px;z-index:10050;max-width:min(330px,90vw);padding:11px 15px;border-radius:12px;background:#20262b;color:#f2ede2;border:1px solid #475059;box-shadow:0 8px 30px #000a;font:14px/1.45 system-ui,sans-serif;cursor:pointer';
      for (const o of document.querySelectorAll('[data-bc-toast]')) d.style.top = `${Math.max(parseFloat(d.style.top) || 16, o.getBoundingClientRect().bottom + 8)}px`; d.dataset.bcToast = ''; host.root.append(d); const t = setTimeout(() => d.remove(), 6000); d.onclick = () => { clearTimeout(t); d.remove(); };
    },
    menu(label, fn) {
      const undo = []; try { const a = L.ui.registerInputBarAction({ id: 'open', label, iconSvg: icon }); a.onClick(fn); undo.push(() => a.destroy()); } catch (e) { log(e); }
      try {
        const t = L.ui.registerDrawerTab({ id: 'main', title: name, shortName: name.split(' ')[0].slice(0, 8), description: about, iconSvg: icon }), p = document.createElement('p'), b = document.createElement('button');
        p.textContent = about; b.type = 'button'; b.textContent = 'Open or close the panel'; b.style.cssText = 'font:inherit;padding:10px 14px;border-radius:10px;border:1px solid var(--lumiverse-border,#ffffff33);background:var(--lumiverse-fill-subtle,#ffffff14);color:inherit;cursor:pointer';
        b.onclick = fn; t.root.replaceChildren(p, b); t.root.style.padding = '14px'; undo.push(() => t.destroy());
      } catch (e) { log(e); }
      return () => { for (const f of undo) f(); };
    },
    type(text) { const c = L.composer, s = c?.getState(); if (s?.mounted) { c.setText(s.text.trim() ? `${s.text.trimEnd()} ${text}` : text); c.focus(); } else navigator.clipboard?.writeText(text).then(() => host.toast('Copied', 'Paste it into the message box.')).catch(log); },
    /** Lumiverse asks for permissions one by one. Without "interceptor" the panel works and the story just isn't reminded. */
    check: () => missing.map((p) => ({ id: p, title: 'Permission', now: `“${p}” not given`, want: 'given', fix: () => L.permissions.request([p]) })),
    async fix() { for (const p of [...missing]) try { await L.permissions.request([p]); } catch (e) { log(e); } await rights(); },
  };
  let missing = []; const rights = async () => { try { const g = await L.permissions.getGranted(); missing = (L.manifest?.permissions || []).filter((p) => !g.includes(p)); hear('now'); } catch (e) { log(e); } }; rights();
  return host;
}

return { lumiHost };
})();
// ---- lumi.js
const $lumi_js = (() => {
const { start } = $app_js;
const { lumiHost } = $host_lumi_js;
const css = "/* KonoSuba Companion. Everything begins with .bc, so that it touches nothing else, and nothing else touches it. */\n.bc, .bc-dot, .bc-strip, .bc-herald { --ink: #f3f0e6; --dim: #aeb7cf; --back: #131b33; --lift: #1c2747; --glass: #ffffff0d; --line: #ffffff1f; --gold: #e8bd5f; --gold2: #a8792b; --sky: #67c1f0; --crim: #e0475e; --onGold: #22180a; --serif: \"Palatino Linotype\", Palatino, \"Book Antiqua\", Georgia, serif; color: var(--ink); font: 14px/1.5 system-ui, \"Segoe UI\", Roboto, sans-serif; text-align: left; box-sizing: border-box; }\n.bc.light { --ink: #33271a; --dim: #776650; --back: #f3e8d0; --lift: #e7d8b8; --glass: #6b4a1a12; --line: #6b4a1a33; --gold: #97650f; --gold2: #c89a45; --sky: #236c97; --onGold: #fff8e8; }\n.bc *, .bc *::before, .bc-strip *, .bc-herald * { box-sizing: border-box; }\n.bc { position: fixed; z-index: 3000; top: 54px; right: 14px; width: min(420px, calc(100vw - 16px)); height: min(760px, calc(100vh - 130px)); min-width: 320px; display: flex; flex-direction: column; background: radial-gradient(120% 60% at 100% 0, #2a3a6e55, transparent), var(--back); border: 1px solid var(--gold2); border-radius: 18px; box-shadow: 0 18px 50px #000b, inset 0 0 0 1px #ffffff10; overflow: hidden; container: bc / inline-size; }\n.bc h3, .bc h4, .bc p, .bc ul, .bc ol, .bc dl, .bc dd, .bc blockquote, .bc table { margin: 0; padding: 0; } .bc ul, .bc ol { list-style: none; } .bc p { text-indent: 0; }\n.bc h3 { font: 700 21px/1.2 var(--serif); color: var(--ink); } .bc h4 { margin: 18px 0 8px; font: 700 15px/1.3 var(--serif); color: var(--gold); display: flex; align-items: baseline; gap: 8px; } .bc h4 small { margin-left: auto; font: 12px system-ui; } .bc small { display: block; color: var(--dim); font-size: 12px; line-height: 1.4; } .bc i { font-style: normal; color: inherit; } .bc b { color: inherit; }\n.bc button { font: inherit; color: inherit; cursor: pointer; } .bc img { display: block; max-width: none; margin: 0; } .bc :focus-visible, .bc-dot:focus-visible, .bc-strip :focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; }\n/* the top */\n.bc-top { position: relative; flex: none; height: 158px; display: flex; flex-direction: column; justify-content: flex-end; padding: 0 14px 10px; cursor: grab; touch-action: none; overflow: hidden; color: #fff; } .bc-hero { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 35%; } .bc-top::after { content: \"\"; position: absolute; inset: 0; background: linear-gradient(#0b112488 0, #0b112400 34%, #0b1124e0 100%); pointer-events: none; } .bc-top.night .bc-hero { filter: brightness(.6) saturate(.75) hue-rotate(12deg); } .bc-top.dusk .bc-hero { filter: sepia(.28) saturate(1.25) brightness(.86); } .bc-top.dawn .bc-hero { filter: sepia(.14) brightness(.96); } .bc-top > div { position: relative; z-index: 2; } .bc-top small, .bc-top h3 { color: #fff; text-shadow: 0 1px 6px #000c; }\n.bc-tools { position: absolute !important; top: 8px; right: 8px; display: flex; gap: 6px; } .bc .bc-ico { width: 34px; height: 34px; padding: 0; border: 1px solid #ffffff30; border-radius: 50%; background: #0b1124a8; font-size: 15px; line-height: 1; color: #fff; } .bc .bc-ico:hover, .bc .bc-ico[aria-pressed=\"true\"] { border-color: var(--gold); color: #ffd98a; }\n.bc-tools .note { order: -1; } .bc-head { display: flex; align-items: center; gap: 12px; } .bc-head > div { min-width: 0; } .bc-head h3 { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .bc-sub { display: flex !important; gap: 12px; opacity: .95; }\n.bc-dial { flex: none; width: 50px; height: 50px; filter: drop-shadow(0 2px 6px #000a); } .bc-dial circle { fill: #f6ecd2; stroke: #b98a35; stroke-width: 2; } .bc-dial .t { stroke: #8b6a2d; stroke-width: 1; } .bc-dial .hh { stroke: #26190a; stroke-width: 2.4; stroke-linecap: round; } .bc-dial .mm { stroke: #26190a; stroke-width: 1.4; stroke-linecap: round; } .bc-dial .c { fill: #b5243c; stroke: none; }\n.bc-arc { display: flex; align-items: center; gap: 8px; margin-top: 8px; font-size: 12.5px; } .bc-arc > b { flex: none; padding: 1px 8px; border-radius: 20px; background: linear-gradient(var(--gold), var(--gold2)); color: #22180a; } .bc.light .bc-arc > b { background: #e8bd5f; } .bc-arc > span:not(.bc-bar) { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-shadow: 0 1px 4px #000; } .bc-arc .bc-bar { width: 70px; flex: none; margin-left: auto; background: #ffffff33; }\n.bc-fall { position: absolute !important; inset: 0; z-index: 1 !important; pointer-events: none; overflow: hidden; } .bc-fall i { position: absolute; top: -12%; animation: bc-fall linear infinite; } .bc-fall.rain i { width: 1px; height: 22px; background: linear-gradient(#fff0, #cfe6ffb0); transform: rotate(8deg); } .bc-fall.snow i { width: 5px; height: 5px; border-radius: 50%; background: #ffffffd0; } .bc-fall.leaf i { width: 8px; height: 5px; border-radius: 0 80% 0 80%; background: #e0a24ad0; }\n@keyframes bc-fall { to { top: 112%; margin-left: -26px; } } @media (prefers-reduced-motion: reduce) { .bc-fall { display: none; } .bc-herald { animation: none !important; } }\n/* tabs */\n.bc-tabs { flex: none; display: grid; grid-template-columns: repeat(9, 1fr); background: var(--lift); border-top: 1px solid var(--gold2); border-bottom: 1px solid var(--line); } .bc .bc-tabs button { min-width: 0; min-height: 50px; padding: 5px 0 3px; border: 0; border-bottom: 3px solid transparent; border-radius: 0; background: none; color: var(--dim); display: grid; place-items: center; gap: 1px; } .bc-tabs i { font-size: 17px; line-height: 1.2; filter: saturate(.55) opacity(.75); } .bc-tabs span { font-size: 11px; } .bc .bc-tabs button:hover { color: var(--ink); } .bc .bc-tabs button[aria-selected=\"true\"] { color: var(--ink); border-color: var(--gold); background: linear-gradient(#0000, #e8bd5f24); } .bc-tabs [aria-selected=\"true\"] i { filter: none; }\n.bc-body { flex: 1; min-height: 0; padding: 14px 14px 22px; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--gold2) transparent; } .bc-body > :first-child { margin-top: 0 !important; } .bc-corner { position: absolute; right: 0; bottom: 0; width: 20px; height: 20px; cursor: nwse-resize; touch-action: none; background: linear-gradient(135deg, #0000 52%, var(--gold2) 52% 58%, #0000 58% 70%, var(--gold2) 70% 76%, #0000 76%); }\n/* pieces */\n.bc .bc-bare { padding: 0; border: 0; background: none; text-align: inherit; } .bc-card { background: var(--glass); border: 1px solid var(--line); border-radius: 14px; overflow: hidden; margin: 0 0 12px; } .bc-card.slim, .bc-card.rec { padding: 10px 12px; } .bc-in { padding: 10px 12px 12px; } .bc-in > h4:first-child, .bc-in > h3:first-child, .bc-rec h4 { margin-top: 0; } .bc-in p + p, .bc-in p { margin-top: 6px; } .bc-role { color: var(--dim); } .bc p.bc-role { color: var(--gold); font-style: italic; } .bc-now { color: var(--dim); border-left: 2px solid var(--gold2); padding-left: 9px !important; margin-top: 6px !important; font-size: 13px; }\n.bc-list > li { display: flex; gap: 12px; padding: 10px 0; border-top: 1px solid var(--line); } .bc-list > li:first-child { border-top: 0; padding-top: 0; } .bc-list > .bc-card { display: block; } .bc-person > div { min-width: 0; } .bc-person > div > b { font: 700 16px/1.25 var(--serif); }\n.bc-face { flex: none; width: 58px; height: 58px; border-radius: 50%; object-fit: cover; border: 2px solid var(--gold2); background: #22305a; } .bc-face.seal { display: grid; place-items: center; font: 700 19px var(--serif); color: #fff; background: radial-gradient(circle at 35% 30%, hsl(var(--hue, 220) 42% 48%), hsl(var(--hue, 220) 45% 24%)); } .bc-face.tiny { width: 28px; height: 28px; border-width: 1.5px; } .bc-face.tiny.seal { font-size: 11px; } .bc-face.big { width: 74px; height: 74px; } .bc-face.huge { width: 150px; height: 150px; font-size: 52px; }\n.bc-view { display: block; width: 100%; aspect-ratio: 16 / 8; object-fit: cover; } .bc-cover { width: 100%; aspect-ratio: 16 / 8; object-fit: cover; border-radius: 14px; margin-bottom: 12px !important; border: 1px solid var(--gold2); } .bc-line { display: flex; gap: 7px; color: var(--dim); font-size: 13px; margin-top: 3px !important; } .bc-line > span:first-child { flex: none; }\n.bc-bond { display: inline-block; font-size: 12.5px; color: var(--gold); } .bc-bond i { margin-left: 5px; } .bc-bond .up { color: #7fd29a; } .bc-bond .down { color: var(--crim); }\n.bc-row { display: flex; gap: 10px; overflow-x: auto; padding: 2px 0 6px !important; scrollbar-width: thin; } .bc-row li { flex: 0 0 116px; } .bc-row button { width: 100%; display: grid; justify-items: center; text-align: center; gap: 3px; } .bc-row b { font-size: 13px; } .bc-row small { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }\n.bc-chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0; align-items: center; } .bc .bc-chip { padding: 5px 11px; min-height: 30px; border: 1px solid var(--line); border-radius: 20px; background: var(--glass); font-size: 12.5px; } .bc .bc-chip:hover { border-color: var(--gold); } .bc .bc-chip.on { background: linear-gradient(var(--gold), var(--gold2)); color: var(--onGold); border-color: transparent; font-weight: 600; } .bc.light .bc-chip.on { background: var(--gold); } .bc-grow { flex: 1; }\n.bc .bc-btn { margin: 8px 8px 0 0; padding: 7px 14px; min-height: 36px; border: 0; border-radius: 20px; background: linear-gradient(var(--gold), var(--gold2)); color: var(--onGold); font-weight: 650; } .bc.light .bc-btn { background: var(--gold); } .bc .bc-btn.quiet { background: var(--glass); border: 1px solid var(--line); color: var(--ink); font-weight: 400; } .bc .bc-btn.back { margin: 0 0 12px; } .bc-tip .bc-btn { margin: 4px 0 0; }\n.bc-empty, .bc-tip { color: var(--dim); } .bc-tip { font-size: 12.5px; margin: 10px 0 !important; } .bc dt { color: var(--gold); font-size: 12.5px; font-weight: 600; margin-top: 9px; } .bc dt:first-child { margin-top: 0; } .bc-more { margin-top: 12px; border-top: 1px solid var(--line); padding-top: 6px; } .bc summary { cursor: pointer; color: var(--gold); min-height: 30px; font-weight: 600; } .bc-more > dl, .bc-more > p { padding: 4px 0 6px; } .bc-more > p + p { margin-top: 6px; }\n.bc-bar { display: block; height: 6px; border-radius: 6px; background: var(--line); overflow: hidden; } .bc-bar i { display: block; height: 100%; border-radius: 6px; background: linear-gradient(90deg, var(--gold2), var(--gold)); } .bc-bar.cold i { background: var(--sky); } .bc-bar.love i { background: linear-gradient(90deg, #b22c55, #ff7d9d); }\n.bc table { width: 100%; border-collapse: collapse; font-size: 13px; } .bc th, .bc td { padding: 5px 0; border: 0; border-top: 1px solid var(--line); font-weight: 400; text-align: left; vertical-align: top; background: none; } .bc td { color: var(--dim); padding-left: 10px; }\n.bc-find { width: 100%; margin: 0 0 6px; padding: 8px 13px; min-height: 38px; border: 1px solid var(--line); border-radius: 20px; background: var(--glass); color: var(--ink); font: inherit; } .bc-find::placeholder { color: var(--dim); }\n/* map */\n.bc-map { position: relative; overflow: hidden; border-radius: 14px; border: 2px solid var(--gold2); margin: 0 0 12px; touch-action: none; cursor: grab; background: #1c2b45; } .bc-land { position: absolute; left: 50%; top: 50%; height: 100%; transform-origin: 0 0; will-change: transform; } .bc-ground { width: 100%; height: 100%; object-fit: cover; user-select: none; -webkit-user-drag: none; pointer-events: none; }\n.bc .bc-pin { position: absolute; width: 0; height: 0; padding: 0; border: 0; background: none; transform: scale(var(--k, 1)); transform-origin: 0 0; } .bc-pin i { position: absolute; left: -8px; top: -8px; width: 16px; height: 16px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg) translate(5px, -5px); background: #f6ecd2; border: 2px solid #46341a; box-shadow: 0 2px 5px #000a; } .bc-pin.been i { background: #67c1f0; } .bc-pin.me i { background: #e0475e; border-color: #fff; animation: bc-me 1.6s ease-in-out infinite; } .bc-pin.on i { background: #e8bd5f; } .bc-pin.veil i { background: #59617a; opacity: .7; } .bc-pin::before { content: \"\"; position: absolute; left: -16px; top: -26px; width: 32px; height: 34px; }\n.bc-pin span { position: absolute; left: 0; top: 5px; transform: translateX(-50%); white-space: nowrap; padding: 0 6px; border-radius: 8px; background: #0b1124c8; color: #fff; font: 600 11px/17px system-ui; } .bc-pin.me span { background: #b5243c; } .bc-pin:hover { z-index: 5; } .bc-pin.on { z-index: 4; } .bc-pin.me { z-index: 3; } @keyframes bc-me { 50% { box-shadow: 0 0 0 7px #e0475e44; } } .bc-pin[data-show=\"0\"] { display: none; } .bc-pin[data-show=\"1\"]:not(:hover, :focus-visible) span { display: none; } .bc-pin.veil span { opacity: .6; }\n/* story */\n.bc-slots { position: relative; } .bc-slots::before { content: \"\"; position: absolute; left: 15px; top: 8px; bottom: 8px; width: 2px; background: var(--line); } .bc-slot > button { position: relative; width: 100%; display: flex; align-items: center; gap: 12px; padding: 7px 0 !important; } .bc-slot > button > i { flex: none; width: 32px; height: 32px; display: grid; place-items: center; border-radius: 50%; background: var(--back); border: 2px solid var(--line); font: 700 11px var(--serif); } .bc-slot:not(.main) > button > i { width: 14px; height: 14px; margin: 0 9px; font-size: 0; } .bc-slot > button > span { flex: 1; min-width: 0; } .bc-slot b { font-weight: 500; } .bc-slot.main b { font: 700 15px var(--serif); } .bc-slot.past { opacity: .62; } .bc-slot.past > button > i { background: var(--gold2); border-color: var(--gold2); color: #fff; } .bc-slot.live > button > i { border-color: var(--gold); background: var(--gold); color: var(--onGold); box-shadow: 0 0 0 5px #e8bd5f33; } .bc-slot.live b { color: var(--gold); } .bc-slot.played b::after { content: \" ✓\"; color: #7fd29a; } .bc-slot .bc-in { margin: 0 0 8px 44px; background: var(--glass); border-radius: 12px; }\n.bc-faces { float: right; display: flex; } .bc-faces > * + * { margin-left: -8px; } .bc-card.rec h4 { margin: 2px 0 4px; } .bc-month { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; text-align: center; font-size: 12.5px; } .bc-month b { color: var(--dim); font-weight: 500; } .bc-month .d { position: relative; padding: 5px 0; border-radius: 8px; background: var(--glass); } .bc-month .on { background: var(--gold); color: var(--onGold); font-weight: 700; } .bc-month .feast { box-shadow: inset 0 0 0 1.5px var(--crim); } .bc-month .ev::after { content: \"\"; position: absolute; left: 50%; bottom: 2px; width: 4px; height: 4px; margin-left: -2px; border-radius: 50%; background: var(--sky); } .bc-plain li { padding: 5px 0; color: var(--dim); } .bc-plain b { color: var(--ink); }\n/* people */\n.bc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 9px; } .bc .bc-tile { width: 100%; height: 100%; padding: 10px 6px 9px; display: flex; flex-direction: column; align-items: center; gap: 5px; text-align: center; border: 1px solid var(--line); border-bottom: 3px solid var(--c); border-radius: 12px; background: var(--glass); } .bc .bc-tile:hover { background: color-mix(in srgb, var(--c) 20%, transparent); } .bc-tile .bc-face { border-color: var(--c); } .bc-tile b { font: 700 13px/1.2 var(--serif); } .bc-tile small { font-size: 11px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }\n.bc-who { border: 1px solid var(--line); border-radius: 16px; overflow: hidden; background: var(--glass); } .bc-full { display: grid; place-items: center; min-height: 120px; padding-top: 12px; background: radial-gradient(circle at 50% 30%, color-mix(in srgb, var(--c) 55%, transparent), transparent 72%); } .bc-full img { width: 100%; max-height: 330px; object-fit: cover; object-position: center 12%; } .bc-full:not(.clear) { padding: 0; } .bc-full.clear img { object-fit: contain; } .bc-who.plain .bc-full { padding: 16px 0 4px; } .bc-who .bc-in { padding: 12px 14px 14px; } .bc-who h3 { font-size: 25px; } .bc-who blockquote { margin: 10px 0; padding: 8px 14px; border-left: 3px solid var(--c); font: italic 15px/1.45 var(--serif); background: var(--glass); border-radius: 0 12px 12px 0; } .bc-facts { display: flex; flex-wrap: wrap; gap: 5px; margin: 9px 0; } .bc-facts span, .bc-tag { padding: 2px 9px; border-radius: 12px; background: var(--glass); border: 1px solid var(--line); font-size: 12px; } .bc-meter { display: flex; align-items: center; gap: 9px; margin: 5px 0; } .bc-meter b { min-width: 48px; font-size: 13px; } .bc-meter .bc-bar { flex: 1; } .bc-letter { padding: 9px 12px !important; background: #f3e6c8; color: #3a2a14; border-radius: 4px; font: italic 14px/1.5 var(--serif); }\n/* the card */\n.bc-id { padding: 14px; border-radius: 16px; color: #33230f; background: repeating-linear-gradient(135deg, #0000 0 10px, #a8792b0f 10px 11px), linear-gradient(160deg, #fbf1d6, #e6cf9b); border: 2px solid #b48a3c; box-shadow: inset 0 0 0 3px #fbf1d6, inset 0 0 0 4px #b48a3c80; } .bc-idtop { display: flex; align-items: center; gap: 8px; padding-bottom: 8px; border-bottom: 2px solid #b48a3c; font: 700 14px var(--serif); letter-spacing: .04em; } .bc-idtop span:last-child { margin-left: auto; font: 12px system-ui; letter-spacing: 0; } .bc-crest { font-size: 19px; } .bc-idmain { display: flex; gap: 14px; padding-top: 12px; } .bc-photo { flex: none; width: 92px; text-align: center; } .bc-photo .bc-face { width: 88px; height: 88px; border-radius: 10px; } .bc-photo small, .bc-id small { color: #6d5228; margin-top: 4px; } .bc-id dl { flex: 1; min-width: 0; display: grid; grid-template-columns: auto 1fr; gap: 3px 12px; align-content: start; } .bc-id dt { margin: 0; color: #8a5d12; } .bc-id dd { font-weight: 600; } .bc-skills { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 11px; } .bc-skills span { padding: 2px 9px; border-radius: 6px; background: #8a5d12; color: #fff6df; font-size: 12px; }\n.bc-bag { display: grid; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); gap: 6px; } .bc-bag button { width: 100%; height: 100%; display: flex; gap: 8px; align-items: center; padding: 7px 9px !important; border: 1px solid var(--line) !important; border-radius: 10px; background: var(--glass) !important; font-size: 12.5px; line-height: 1.3; } .bc-bag i { font-size: 18px; } .bc-graph { width: 100%; height: 74px; } .bc-graph .fill { fill: var(--gold); opacity: .18; } .bc-graph .top { fill: none; stroke: var(--gold); stroke-width: 2; vector-effect: non-scaling-stroke; } .bc-bonds li { display: grid; grid-template-columns: 28px minmax(80px, 1fr) 1.2fr 34px auto; align-items: center; gap: 8px; padding: 4px 0; } .bc-bonds .love { color: #ff7d9d; }\n/* quests */\n.bc-check li { display: flex; gap: 10px; padding: 7px 0; border-top: 1px solid var(--line); } .bc-check li:first-child { border: 0; } .bc-check b { font-weight: 550; } .bc-tick { flex: none; width: 18px; height: 18px; margin-top: 2px; border: 2px solid var(--gold); border-radius: 5px; } .bc-dl { margin-top: 10px !important; } .bc-board { padding: 12px 10px 4px !important; border-radius: 14px; border: 6px solid #5d3f1f; background: repeating-linear-gradient(92deg, #8a6236 0 14px, #825b31 14px 29px); } .bc-board li { position: relative; display: grid; grid-template-columns: 34px 1fr; gap: 3px 9px; padding: 12px 11px 10px; margin-bottom: 10px; background: #f7ecd0; color: #37280f; box-shadow: 0 3px 7px #0007; transform: rotate(-.4deg); } .bc-board li:nth-child(even) { transform: rotate(.5deg); } .bc-board li::before { content: \"\"; position: absolute; left: 50%; top: 4px; width: 9px; height: 9px; border-radius: 50%; background: #b5243c; box-shadow: 1px 2px 2px #0006; } .bc-board p { font-size: 13px; } .bc-board small { color: #7a5a24; font-weight: 600; } .bc-board .rank { width: 32px; height: 32px; display: grid; place-items: center; border: 2px solid #b5243c; border-radius: 50%; color: #b5243c; font: 700 15px var(--serif); } .bc .bc-board .bc-btn { grid-column: 2; justify-self: start; margin-top: 4px; min-height: 30px; padding: 3px 12px; background: #37280f; color: #f7ecd0; border: 0; }\n/* news */\n.bc-paper { padding: 14px; background: #f2e9d3; color: #2b2316; border-radius: 4px; box-shadow: 0 4px 14px #0006; font: 13.5px/1.5 var(--serif); } .bc-mast { display: grid; grid-template-columns: 1fr auto 1fr; align-items: end; gap: 6px; border-bottom: 3px double #2b2316; padding-bottom: 6px; } .bc-mast h3 { color: #2b2316; font-size: 23px; text-align: center; } .bc-paper small { color: #6a5b41; font-size: 11px; } .bc-mast small:last-child { text-align: right; } .bc-dateline { text-align: center; font-size: 12px; border-bottom: 1px solid #2b231666; padding: 3px 0 !important; } .bc-paper h4 { color: #2b2316; font-size: 17px; margin: 10px 0 4px; } .bc-cols { columns: 2 150px; column-gap: 16px; column-rule: 1px solid #2b231644; margin-top: 8px; } .bc-cols p { break-inside: avoid; margin-bottom: 8px; } .bc-ads { display: grid; gap: 6px; margin-top: 8px; border-top: 1px solid #2b231666; padding-top: 8px; } .bc-ads p { padding: 5px 9px; border: 1px solid #2b231688; font-size: 12.5px; }\n.bc-fortune { display: flex; gap: 12px; align-items: center; margin: 12px 0; padding: 11px 14px; border-radius: 14px; background: linear-gradient(120deg, #3b1230, #1c1330); border: 1px solid #a34fa8; color: #f6e8ff; } .bc-fortune > span { font-size: 30px; } .bc-fortune p { font: italic 14.5px/1.4 var(--serif); } .bc-got { display: block !important; } .bc-got.letter { background: #f3e6c8; color: #3a2a14; border-radius: 6px; padding: 10px 12px !important; margin: 8px 0; border: 0 !important; } .bc-got.letter small { color: #7a6238; } .bc-got.letter p { font: italic 14px/1.5 var(--serif); } .bc-got.letter .bc-btn { color: #3a2a14; border-color: #3a2a1466; }\n/* books, deeds */\n.bc-books > li { border-top: 1px solid var(--line); } .bc-books summary { display: flex; align-items: center; gap: 11px; padding: 8px 0; color: var(--ink); font-weight: 400; list-style: none; } .bc-books summary::-webkit-details-marker { display: none; } .bc-books summary b { font: 700 15px var(--serif); } .bc-books summary small { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; } .bc-books details[open] { background: var(--glass); margin: 0 -8px; padding: 0 8px 12px; border-radius: 12px; } .bc-books details[open] .bc-thumb { width: 130px; height: 130px; } .bc-thumb { flex: none; width: 58px; height: 58px; object-fit: cover; border-radius: 10px; border: 1px solid var(--gold2); transition: width .15s, height .15s; } .bc-thumb.none { display: grid; place-items: center; font: 700 22px var(--serif); color: var(--dim); }\n.bc-card.rank { text-align: center; background: radial-gradient(circle at 50% 0, #e8bd5f3a, transparent 75%); } .bc-card.rank .bc-bar { margin: 8px 0 5px; } .bc-tally { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; } .bc-tally span { padding: 8px 4px; text-align: center; border: 1px solid var(--line); border-radius: 12px; background: var(--glass); } .bc-tally i { font-size: 18px; margin-right: 5px; } .bc-tally b { font: 700 18px var(--serif); } .bc-deeds { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 7px; } .bc-deeds li { display: flex; gap: 10px; padding: 9px 10px; border: 1px solid var(--line); border-radius: 12px; opacity: .6; } .bc-deeds li > i { font-size: 22px; filter: grayscale(1); } .bc-deeds li > div { flex: 1; min-width: 0; } .bc-deeds .got { opacity: 1; border-color: var(--gold2); background: linear-gradient(120deg, #e8bd5f26, transparent); } .bc-deeds .got > i { filter: none; } .bc-deeds b { font: 700 13.5px/1.25 var(--serif); } .bc-deeds .bc-bar { margin-top: 5px; }\n/* settings, music */\n.bc-warn { padding: 11px 13px; margin-bottom: 12px; border: 1px solid var(--gold); border-radius: 14px; background: #e8bd5f1c; } .bc-warn li { color: var(--dim); font-size: 13px; } .bc-switch { display: flex; gap: 11px; padding: 8px 0; cursor: pointer; align-items: flex-start; } .bc-switch b { font-weight: 550; } .bc .bc-switch input { flex: none; width: 20px; height: 20px; margin: 1px 0 0; accent-color: var(--gold); } .bc .bc-switch input[type=\"range\"] { flex: 1; min-width: 0; width: auto; } .bc-tracks li + li { border-top: 1px solid var(--line); } .bc-tracks button { width: 100%; padding: 7px 4px !important; } .bc-tracks button b { font: 600 14.5px var(--serif); } .bc-tracks .on b { color: var(--gold); } .bc-tracks .on b::before { content: \"♫ \"; }\n.bc-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }\n.bc-dot { position: fixed; z-index: 3000; right: 14px; bottom: calc(92px + env(safe-area-inset-bottom)); width: 54px; height: 54px; padding: 0; display: grid; place-items: center; border: 2px solid var(--gold); border-radius: 50%; background: radial-gradient(circle at 35% 28%, #35487f, #131b33); font-size: 24px; cursor: pointer; touch-action: none; box-shadow: 0 6px 20px #000a; } .bc-badge { position: absolute; top: -5px; right: -5px; min-width: 21px; height: 21px; padding: 0 5px; border-radius: 11px; background: var(--crim); color: #fff; font: 700 12px/21px system-ui, sans-serif; }\n/* above a reply */\n.bc-strip { display: flex; align-items: center; gap: 12px; margin: 0 0 8px; padding: 5px 10px 5px 6px; border-radius: 26px; background: linear-gradient(90deg, #131b33e6, #131b3390); border: 1px solid #a8792b99; } .bc-strip button { padding: 0; border: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; } .bc-stripfaces { display: flex; align-items: center; } .bc-stripfaces > * + * { margin-left: -5px !important; } .bc-strip .bc-face { width: 38px; height: 38px; margin: 0; } .bc-strip button:hover .bc-face { border-color: #fff; } .bc-plus { font-size: 12px; padding-left: 10px; } .bc-where { min-width: 0; margin-left: auto !important; text-align: right !important; } .bc-where b { display: block; font: 700 13.5px/1.25 var(--serif); color: var(--gold); } .bc-where small { display: block; font-size: 11.5px; color: var(--dim); }\n/* what comes up */\n.bc-herald { position: fixed; z-index: 3100; left: 50%; top: 66px; transform: translateX(-50%); display: flex; align-items: stretch; width: max-content; min-width: 270px; max-width: min(480px, calc(100vw - 24px)); background: linear-gradient(110deg, #1c2747f5, #131b33f5); border: 1px solid var(--gold); border-radius: 16px; overflow: hidden; box-shadow: 0 16px 44px #000c; cursor: pointer; animation: bc-herald .5s cubic-bezier(.2, .9, .3, 1.2); } .bc-herald > img { flex: none; width: 118px; min-height: 84px; object-fit: cover; margin: 0; } .bc-herald.record > img, .bc-herald.deed > img { width: 92px; } .bc-herald > i { flex: none; width: 76px; display: grid; place-items: center; font: 34px system-ui; background: #e8bd5f22; } .bc-herald > div { padding: 12px 18px 12px 15px; align-self: center; } .bc-herald small { display: block; color: var(--sky); font-size: 12px; } .bc-herald b { display: block; font: 700 19px/1.25 var(--serif); color: var(--gold); } .bc-herald p { margin: 3px 0 0; font-size: 13px; color: var(--ink); } .bc-herald.arc { flex-direction: column; width: min(480px, calc(100vw - 24px)); text-align: center; } .bc-herald.arc > img { width: 100%; height: 190px; } .bc-herald.arc b { font-size: 25px; } @keyframes bc-herald { from { opacity: 0; transform: translate(-50%, -24px); } }\n/* wide enough for two columns */\n@container bc (min-width: 640px) { .bc-top { height: 200px; } .bc-list:not(:has(.bc-got)) { display: grid; grid-template-columns: 1fr 1fr; gap: 0 22px; } .bc-books { display: grid; grid-template-columns: 1fr 1fr; gap: 0 22px; align-items: start; } .bc-who { display: grid; grid-template-columns: 300px 1fr; } .bc-full { place-items: start center; } .bc-full img { position: sticky; top: 0; max-height: 640px; } .bc-tally { grid-template-columns: repeat(6, 1fr); } .bc-tabs i { font-size: 20px; } }\n/* phones and tablets: a sheet from below, with bigger things to tap */\n@media (max-width: 1000px) {\n  .bc { top: auto; left: 0; right: 0; bottom: 0; width: 100%; height: 86vh; height: 86dvh; border-radius: 20px 20px 0 0; border-width: 2px 0 0; padding-bottom: env(safe-area-inset-bottom); }\n  .bc-corner { display: none; } .bc-top { cursor: default; touch-action: auto; height: 146px; } .bc .bc-ico { width: 44px; height: 44px; font-size: 18px; } .bc-tabs { display: flex; overflow-x: auto; scrollbar-width: none; } .bc .bc-tabs button { flex: 1 0 58px; min-height: 54px; } .bc .bc-btn, .bc .bc-chip { min-height: 40px; } .bc .bc-board .bc-btn { min-height: 38px; } .bc-find { font-size: 16px; min-height: 44px; } .bc-herald { top: calc(60px + env(safe-area-inset-top)); }\n}\n";
// Entry for Lumiverse, the half in the page. tools/build.mjs makes dist/frontend.js of it.

const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/></svg>';
/** Called when the extension is switched on. What it returns is called when it is switched off. */
function setup(L) {
  const bare = L.dom.addStyle(css), stop = start(lumiHost(L, { name: 'KonoSuba Companion', about: 'Portraits, maps, story timeline, quests, news, achievements and music for the KonoSuba world card.', icon: ICON }));
  return () => { stop(); bare(); };
}

return { setup };
})();
export const setup = $lumi_js.setup;
