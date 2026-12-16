(function (App) {
  'use strict';

  App.ITEMS = [
  {
    "id": "house-espresso",
    "name": "House Espresso",
    "category": "Dark",
    "price": 18,
    "unit": "12 oz bag",
    "badge": "House blend",
    "short": "A chocolatey everyday espresso with a soft caramel finish.",
    "description": "Our house blend pulls sweet and sturdy on any machine, with enough body for milk and enough clarity for a short black.",
    "notes": "Cocoa nib, caramel, toasted almond",
    "story": "Built from a washed Brazilian base and a small washed Peruvian lot that we roast into the second crack edge.",
    "fields": [
      "Brazil + Peru",
      "Dark",
      "Washed + natural",
      "Espresso"
    ],
    "tint": "#f3e6d2",
    "image": "assets/images/items/house-espresso.png",
    "facts": [
      [
        "Origin",
        "Brazil + Peru"
      ],
      [
        "Roast",
        "Dark"
      ],
      [
        "Process",
        "Washed + natural"
      ],
      [
        "Best brewed",
        "Espresso"
      ]
    ],
    "sections": [
      {
        "title": "Origin and process",
        "body": "Built from a washed Brazilian base and a small washed Peruvian lot that we roast into the second crack edge."
      },
      {
        "title": "Roast and tasting profile",
        "body": "Roasted to a dark profile, House Espresso keeps cocoa nib, caramel, toasted almond at the front and finishes clean. We cup every batch before it reaches the shelf."
      },
      {
        "title": "Brewing notes",
        "body": "Best brewed as espresso. The washed + natural process gives the cup clarity and sweetness; start with filtered water and adjust grind one step at a time."
      }
    ],
    "searchText": "house espresso dark a chocolatey everyday espresso with a soft caramel finish. our house blend pulls sweet and sturdy on any machine, with enough body for milk and enough clarity for a short black. cocoa nib, caramel, toasted almond built from a washed brazilian base and a small washed peruvian lot that we roast into the second crack edge. house blend 12 oz bag brazil + peru dark washed + natural espresso",
    "model": {
      "kind": "bag",
      "color": "#8b5e3c"
    }
  },
  {
    "id": "morning-filter",
    "name": "Morning Filter",
    "category": "Medium",
    "price": 19,
    "unit": "12 oz bag",
    "badge": "Filter roast",
    "short": "A bright breakfast cup with citrus lift and a clean finish.",
    "description": "Roasted lighter for pour-over and batch brew, Morning Filter keeps the cup juicy without tipping into sour.",
    "notes": "Orange peel, honey, black tea",
    "story": "A rotating washed Ethiopian and Colombian blend selected for a round body and gentle acidity.",
    "fields": [
      "Ethiopia + Colombia",
      "Medium",
      "Washed",
      "Pour-over + batch"
    ],
    "tint": "#f5ead8",
    "image": "assets/images/items/morning-filter.png",
    "facts": [
      [
        "Origin",
        "Ethiopia + Colombia"
      ],
      [
        "Roast",
        "Medium"
      ],
      [
        "Process",
        "Washed"
      ],
      [
        "Best brewed",
        "Pour-over + batch"
      ]
    ],
    "sections": [
      {
        "title": "Origin and process",
        "body": "A rotating washed Ethiopian and Colombian blend selected for a round body and gentle acidity."
      },
      {
        "title": "Roast and tasting profile",
        "body": "Roasted to a medium profile, Morning Filter keeps orange peel, honey, black tea at the front and finishes clean. We cup every batch before it reaches the shelf."
      },
      {
        "title": "Brewing notes",
        "body": "Best brewed as pour-over + batch. The washed process gives the cup clarity and sweetness; start with filtered water and adjust grind one step at a time."
      }
    ],
    "searchText": "morning filter medium a bright breakfast cup with citrus lift and a clean finish. roasted lighter for pour-over and batch brew, morning filter keeps the cup juicy without tipping into sour. orange peel, honey, black tea a rotating washed ethiopian and colombian blend selected for a round body and gentle acidity. filter roast 12 oz bag ethiopia + colombia medium washed pour-over + batch",
    "model": {
      "kind": "coffeeMug",
      "color": "#c98f5a"
    }
  },
  {
    "id": "yirgacheffe",
    "name": "Yirgacheffe Lot 14",
    "category": "Light",
    "price": 22,
    "unit": "10 oz bag",
    "badge": "Single origin",
    "short": "Floral and tea-like with a lifted bergamot finish.",
    "description": "A small washed lot from Yirgacheffe that shines as a slow pour-over or a lightly iced filter.",
    "notes": "Jasmine, bergamot, white peach",
    "story": "Grown by smallholders around Gedeb and fully washed before drying on raised beds.",
    "fields": [
      "Ethiopia",
      "Light",
      "Washed",
      "Pour-over"
    ],
    "tint": "#f6ecd7",
    "image": "assets/images/items/yirgacheffe.png",
    "facts": [
      [
        "Origin",
        "Ethiopia"
      ],
      [
        "Roast",
        "Light"
      ],
      [
        "Process",
        "Washed"
      ],
      [
        "Best brewed",
        "Pour-over"
      ]
    ],
    "sections": [
      {
        "title": "Origin and process",
        "body": "Grown by smallholders around Gedeb and fully washed before drying on raised beds."
      },
      {
        "title": "Roast and tasting profile",
        "body": "Roasted to a light profile, Yirgacheffe Lot 14 keeps jasmine, bergamot, white peach at the front and finishes clean. We cup every batch before it reaches the shelf."
      },
      {
        "title": "Brewing notes",
        "body": "Best brewed as pour-over. The washed process gives the cup clarity and sweetness; start with filtered water and adjust grind one step at a time."
      }
    ],
    "searchText": "yirgacheffe lot 14 light floral and tea-like with a lifted bergamot finish. a small washed lot from yirgacheffe that shines as a slow pour-over or a lightly iced filter. jasmine, bergamot, white peach grown by smallholders around gedeb and fully washed before drying on raised beds. single origin 10 oz bag ethiopia light washed pour-over",
    "model": {
      "kind": "beans",
      "color": "#7a4a2e"
    }
  },
  {
    "id": "huila",
    "name": "Huila Reserve",
    "category": "Medium",
    "price": 21,
    "unit": "12 oz bag",
    "badge": "Single origin",
    "short": "Balanced and sweet with red apple and cocoa.",
    "description": "A dependable washed Colombian lot that works across filter and espresso without much dialing in.",
    "notes": "Red apple, cocoa, brown sugar",
    "story": "Sourced from a grower group in Huila and roasted to keep the fruit sweet and the finish round.",
    "fields": [
      "Colombia",
      "Medium",
      "Washed",
      "Filter + espresso"
    ],
    "tint": "#f2e4d5",
    "image": "assets/images/items/huila.png",
    "facts": [
      [
        "Origin",
        "Colombia"
      ],
      [
        "Roast",
        "Medium"
      ],
      [
        "Process",
        "Washed"
      ],
      [
        "Best brewed",
        "Filter + espresso"
      ]
    ],
    "sections": [
      {
        "title": "Origin and process",
        "body": "Sourced from a grower group in Huila and roasted to keep the fruit sweet and the finish round."
      },
      {
        "title": "Roast and tasting profile",
        "body": "Roasted to a medium profile, Huila Reserve keeps red apple, cocoa, brown sugar at the front and finishes clean. We cup every batch before it reaches the shelf."
      },
      {
        "title": "Brewing notes",
        "body": "Best brewed as filter + espresso. The washed process gives the cup clarity and sweetness; start with filtered water and adjust grind one step at a time."
      }
    ],
    "searchText": "huila reserve medium balanced and sweet with red apple and cocoa. a dependable washed colombian lot that works across filter and espresso without much dialing in. red apple, cocoa, brown sugar sourced from a grower group in huila and roasted to keep the fruit sweet and the finish round. single origin 12 oz bag colombia medium washed filter + espresso",
    "model": {
      "kind": "coffeeDripper",
      "color": "#a36a3e"
    }
  },
  {
    "id": "sumatra-night",
    "name": "Sumatra Night",
    "category": "Dark",
    "price": 20,
    "unit": "12 oz bag",
    "badge": "Deep roast",
    "short": "Earthy and syrupy with cedar and dark cocoa.",
    "description": "A wet-hulled Sumatran lot for anyone who wants a heavy, low-acid cup with a long finish.",
    "notes": "Dark cocoa, cedar, molasses",
    "story": "Wet-hulled in small batches then roasted slower and darker to build body and sweetness.",
    "fields": [
      "Indonesia",
      "Dark",
      "Wet-hulled",
      "French press + espresso"
    ],
    "tint": "#efe1cf",
    "image": "assets/images/items/sumatra-night.png",
    "facts": [
      [
        "Origin",
        "Indonesia"
      ],
      [
        "Roast",
        "Dark"
      ],
      [
        "Process",
        "Wet-hulled"
      ],
      [
        "Best brewed",
        "French press + espresso"
      ]
    ],
    "sections": [
      {
        "title": "Origin and process",
        "body": "Wet-hulled in small batches then roasted slower and darker to build body and sweetness."
      },
      {
        "title": "Roast and tasting profile",
        "body": "Roasted to a dark profile, Sumatra Night keeps dark cocoa, cedar, molasses at the front and finishes clean. We cup every batch before it reaches the shelf."
      },
      {
        "title": "Brewing notes",
        "body": "Best brewed as french press + espresso. The wet-hulled process gives the cup clarity and sweetness; start with filtered water and adjust grind one step at a time."
      }
    ],
    "searchText": "sumatra night dark earthy and syrupy with cedar and dark cocoa. a wet-hulled sumatran lot for anyone who wants a heavy, low-acid cup with a long finish. dark cocoa, cedar, molasses wet-hulled in small batches then roasted slower and darker to build body and sweetness. deep roast 12 oz bag indonesia dark wet-hulled french press + espresso",
    "model": {
      "kind": "canister",
      "color": "#4d3524"
    }
  },
  {
    "id": "december-blend",
    "name": "December Blend",
    "category": "Medium",
    "price": 21,
    "unit": "12 oz bag",
    "badge": "Seasonal",
    "short": "Spiced and cozy with baked pear and clove.",
    "description": "Our cold-weather blend brings a soft spice note to filter and milk drinks alike.",
    "notes": "Baked pear, clove, toffee",
    "story": "A seasonal blend of washed Central American lots roasted slightly deeper for winter cups.",
    "fields": [
      "Guatemala + Honduras",
      "Medium",
      "Washed",
      "Filter + milk drinks"
    ],
    "tint": "#f4e6d1",
    "image": "assets/images/items/december-blend.png",
    "facts": [
      [
        "Origin",
        "Guatemala + Honduras"
      ],
      [
        "Roast",
        "Medium"
      ],
      [
        "Process",
        "Washed"
      ],
      [
        "Best brewed",
        "Filter + milk drinks"
      ]
    ],
    "sections": [
      {
        "title": "Origin and process",
        "body": "A seasonal blend of washed Central American lots roasted slightly deeper for winter cups."
      },
      {
        "title": "Roast and tasting profile",
        "body": "Roasted to a medium profile, December Blend keeps baked pear, clove, toffee at the front and finishes clean. We cup every batch before it reaches the shelf."
      },
      {
        "title": "Brewing notes",
        "body": "Best brewed as filter + milk drinks. The washed process gives the cup clarity and sweetness; start with filtered water and adjust grind one step at a time."
      }
    ],
    "searchText": "december blend medium spiced and cozy with baked pear and clove. our cold-weather blend brings a soft spice note to filter and milk drinks alike. baked pear, clove, toffee a seasonal blend of washed central american lots roasted slightly deeper for winter cups. seasonal 12 oz bag guatemala + honduras medium washed filter + milk drinks",
    "model": {
      "kind": "cup",
      "color": "#c09a6a"
    }
  },
  {
    "id": "decaf-fig",
    "name": "Decaf Fig",
    "category": "Medium",
    "price": 20,
    "unit": "12 oz bag",
    "badge": "Swiss water",
    "short": "Sweet and mellow with dried fig and milk chocolate.",
    "description": "A chemical-free decaf that tastes like a real cup, not a compromise.",
    "notes": "Dried fig, milk chocolate, almond",
    "story": "Sugarcane decaf lots from Colombia rested before roasting to keep the finish sweet.",
    "fields": [
      "Colombia",
      "Medium",
      "Sugarcane decaf",
      "Filter + espresso"
    ],
    "tint": "#f3e8d8",
    "image": "assets/images/items/decaf-fig.png",
    "facts": [
      [
        "Origin",
        "Colombia"
      ],
      [
        "Roast",
        "Medium"
      ],
      [
        "Process",
        "Sugarcane decaf"
      ],
      [
        "Best brewed",
        "Filter + espresso"
      ]
    ],
    "sections": [
      {
        "title": "Origin and process",
        "body": "Sugarcane decaf lots from Colombia rested before roasting to keep the finish sweet."
      },
      {
        "title": "Roast and tasting profile",
        "body": "Roasted to a medium profile, Decaf Fig keeps dried fig, milk chocolate, almond at the front and finishes clean. We cup every batch before it reaches the shelf."
      },
      {
        "title": "Brewing notes",
        "body": "Best brewed as filter + espresso. The sugarcane decaf process gives the cup clarity and sweetness; start with filtered water and adjust grind one step at a time."
      }
    ],
    "searchText": "decaf fig medium sweet and mellow with dried fig and milk chocolate. a chemical-free decaf that tastes like a real cup, not a compromise. dried fig, milk chocolate, almond sugarcane decaf lots from colombia rested before roasting to keep the finish sweet. swiss water 12 oz bag colombia medium sugarcane decaf filter + espresso",
    "model": {
      "kind": "tin",
      "color": "#9c6b45"
    }
  },
  {
    "id": "cold-brew-kit",
    "name": "Cold Brew Kit",
    "category": "Dark",
    "price": 24,
    "unit": "2 x 8 oz bags",
    "badge": "Coarse ground",
    "short": "Two dark-roast bags ground for overnight cold brew.",
    "description": "A ready-to-steep pair ground coarse for a smooth, low-acid concentrate at home.",
    "notes": "Cocoa, raisin, caramel",
    "story": "Blended from our house espresso and Sumatra Night profiles, ground coarse for slow extraction.",
    "fields": [
      "Brazil + Indonesia",
      "Dark",
      "Washed + wet-hulled",
      "Cold brew"
    ],
    "tint": "#f1e3d0",
    "image": "assets/images/items/cold-brew-kit.png",
    "facts": [
      [
        "Origin",
        "Brazil + Indonesia"
      ],
      [
        "Roast",
        "Dark"
      ],
      [
        "Process",
        "Washed + wet-hulled"
      ],
      [
        "Best brewed",
        "Cold brew"
      ]
    ],
    "sections": [
      {
        "title": "Origin and process",
        "body": "Blended from our house espresso and Sumatra Night profiles, ground coarse for slow extraction."
      },
      {
        "title": "Roast and tasting profile",
        "body": "Roasted to a dark profile, Cold Brew Kit keeps cocoa, raisin, caramel at the front and finishes clean. We cup every batch before it reaches the shelf."
      },
      {
        "title": "Brewing notes",
        "body": "Best brewed as cold brew. The washed + wet-hulled process gives the cup clarity and sweetness; start with filtered water and adjust grind one step at a time."
      }
    ],
    "searchText": "cold brew kit dark two dark-roast bags ground for overnight cold brew. a ready-to-steep pair ground coarse for a smooth, low-acid concentrate at home. cocoa, raisin, caramel blended from our house espresso and sumatra night profiles, ground coarse for slow extraction. coarse ground 2 x 8 oz bags brazil + indonesia dark washed + wet-hulled cold brew",
    "model": {
      "kind": "coldbrew",
      "color": "#5f4632"
    }
  }
];
})(window.EmberOakApp = window.EmberOakApp || {});
