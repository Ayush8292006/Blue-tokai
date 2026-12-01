import { PHOTOGRAPHY } from './media';

export const FARMS = [
  {
    id: 'attikan',
    name: 'Attikan Estate',
    region: 'Biligirirangana Hills',
    state: 'Karnataka',
    altitude: '1,450–1,650 m',
    process: 'Washed',
    varietals: 'S.795 · Selection 9',
    notes: ['Dark Chocolate', 'Figs', 'Roasted Almonds'],
    mapPos: { x: 48, y: 55 },
    image: PHOTOGRAPHY.farmCanopy,
    summary:
      'Located along the forested hills of southern Karnataka bordering the BRT Wildlife Sanctuary, where wild peacocks and silver oak canopy shelter slow-ripening Arabica cherries.',
    story:
      'Attikan Estate is one of our longest-standing farm relationships. The high elevation and cool night temperatures slow cherry maturation, yielding dense beans with trademark dark-chocolate structure and dried fig sweetness.',
  },
  {
    id: 'kalledeverapura',
    name: 'Kalledeverapura Estate',
    region: 'Chikmagalur',
    state: 'Karnataka',
    altitude: '1,200–1,350 m',
    process: 'Pulp Sun Dried',
    varietals: 'S.795 · Chandragiri',
    notes: ['Milk Chocolate', 'Ripe Plum', 'Jaggery'],
    mapPos: { x: 37, y: 34 },
    image: PHOTOGRAPHY.harvestCherries,
    summary:
      'Set in the heart of Chikmagalur, Kalledeverapura specializes in meticulous pulp sun-dried micro-lots dried slowly on raised beds.',
    story:
      'Working directly with the estate team on fermentation timing and drying-table protocols, Kalledeverapura lots anchor both our single-estate pour-overs and our signature cold brew bags.',
  },
  {
    id: 'ratnagiri',
    name: 'Ratnagiri Estate',
    region: 'Bababudangiri, Chikmagalur',
    state: 'Karnataka',
    altitude: '1,350–1,450 m',
    process: 'Honey & Experimental Naturals',
    varietals: 'Catuai · Selection 5B',
    notes: ['Stone Fruit', 'Cacao Nib', 'Brown Sugar'],
    mapPos: { x: 34, y: 28 },
    image: PHOTOGRAPHY.processBeans,
    summary:
      'A pioneering farm in experimental processing, pushing Indian specialty coffee through controlled fermentation, raised-bed drying, and refractometer Brix tracking.',
    story:
      'Ratnagiri embodies our shared belief that constant learning pushes coffee forward — measuring cherry sugar content at harvest and running side-by-side processing trials every season.',
  },
  {
    id: 'wayanad-highlands',
    name: 'Wayanad Partner Estates',
    region: 'Wayanad',
    state: 'Kerala',
    altitude: '1,000–1,300 m',
    process: 'Washed & Natural',
    varietals: 'Selection 9 · Kent',
    notes: ['Spiced Cocoa', 'Sweet Citrus', 'Cardamom'],
    mapPos: { x: 38, y: 61 },
    image: PHOTOGRAPHY.estateHills,
    summary:
      'Intercropped with black pepper, cardamom, and native shade trees in northern Kerala’s Western Ghats biosphere.',
    story:
      'The lush biodiversity of Wayanad’s shade-grown estates gives these coffees a distinct aromatic warmth and clean herbal finish that reflects the Malabar terroir where the word "Tokai" originates.',
  },
  {
    id: 'riverdale',
    name: 'Riverdale Estate',
    region: 'Shevaroy Hills, Yercaud',
    state: 'Tamil Nadu',
    altitude: '1,350–1,550 m',
    process: 'Washed · Natural',
    varietals: 'S.795 · Cauvery',
    notes: ['Red Berry', 'Caramel', 'Toasted Hazelnut'],
    mapPos: { x: 59, y: 58 },
    image: PHOTOGRAPHY.roastClose,
    summary:
      'High in the Eastern Ghats of Tamil Nadu, Riverdale produces vibrant, fruit-forward Arabica harvested strictly by hand.',
    story:
      'Cool winds across the Shevaroy plateau allow extended cherry development. Every harvest lot is sample-roasted and cupped with our Director of Coffee to dial in its clearest profile.',
  },
  {
    id: 'nilgiris-estates',
    name: 'Nilgiris High-Grown Lots',
    region: 'Nilgiri Mountains',
    state: 'Tamil Nadu',
    altitude: '1,500–1,800 m',
    process: 'Washed',
    varietals: 'Kent · Selection 9',
    notes: ['Bergamot', 'Orange Blossom', 'Honey'],
    mapPos: { x: 44, y: 67 },
    image: PHOTOGRAPHY.cuppingTable,
    summary:
      'Some of South India’s highest-elevation Arabica plots, producing delicate floral aromatics and sparkling acidity.',
    story:
      'Mist-covered slopes in the Nilgiris produce small, prized washed harvests ideal for light roasts and manual V60 pour-over brewing.',
  },
];

export const FARM_REGIONS = ['All Regions', 'Karnataka', 'Kerala', 'Tamil Nadu'];
