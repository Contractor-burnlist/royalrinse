/**
 * Unique city-page copy for markets that used to share one template, plus
 * extra local sections for the pages that were already written by hand.
 *
 * Nothing here is a job story. We do not have a verified photo or review tied
 * to a specific city, so those sections are left for the owner.
 */

import type { CityPage } from "@/lib/cityPages";

const phone = "(951) 338-9117";

export const localCityPages: CityPage[] = [
  {
    slug: "hemet",
    subhead:
      "Valley heat, orchard dust, and long sunny afternoons. Hemet paint needs a wash that does not spot, and an interior that gets the grit out.",
    coverFile: "exterior-2.jpg",
    answer: `Yes. Royal Rinse Mobile Detailing comes to your home or office in Hemet with a self-contained van that carries its own water and power. We offer interior, exterior, and full details, ceramic coating, and paint correction. Call or text ${phone} for a quote.`,
    intro: [
      "Hemet sits in the San Jacinto Valley, east of our Menifee base, along State Route 74. Summers run hot, and the valley picks up fine dust from open ground, orchards, and the roads out toward Diamond Valley Lake. That combination shows up on paint as a dull film and on interiors as grit in the carpet and vents.",
      "We detail across the city: the hills of Seven Hills, East Hemet, Valle Vista, the west side toward Diamond Valley Lake, and the Florida Avenue corridor through downtown. The van parks at your house or work. You do not drive the car to a bay in Menifee.",
    ],
    angleHeading: "What Hemet heat and dust do to a finish",
    angleBody:
      "Hot panels and mineral-heavy water are a bad pair. Water left on a hot hood dries into spots. We rinse with deionized water and air dry so the minerals are not there to bake on. Dust that sits on the paint should come off with a proper wash, not a dry wipe. Inside, the same dust works into seats and carpets, which is why a vacuum alone is not always enough and higher packages add steam and extraction.",
    neighborhoods: [
      "Seven Hills",
      "East Hemet and Valle Vista",
      "Downtown along Harvard Street and Florida Avenue (State Route 74)",
      "West Hemet toward Diamond Valley Lake",
    ],
    conditions:
      "Hemet's valley heat and dust are the local conditions that change the work. Protection such as the ceramic spray wax on Silver and Gold, or a longer coating, is what we talk about when a vehicle lives outside. We do not claim a same-day window. Call and we will tell you the next opening.",
    servicesIntro:
      "Bronze through Diamond, ceramic coating, paint correction, and engine bay cleaning are all available in Hemet. The package still depends on the vehicle, not on the city.",
    ctaLine:
      "We come to Hemet, from Seven Hills to Valle Vista and the Florida Avenue corridor.",
    metaDescription:
      "Mobile car detailing in Hemet, CA. Royal Rinse comes to your driveway with deionized water, interior detailing, ceramic coating, and paint correction. Call (951) 338-9117.",
    neighbors: ["san-jacinto", "menifee", "perris"],
    faqs: [
      {
        question: "Do you come to homes in Hemet?",
        answer: `Yes. Royal Rinse details vehicles at your home or office in Hemet. The van carries its own water and power. Call or text ${phone} to schedule.`,
      },
      {
        question: "Which technician covers Hemet?",
        answer:
          "Hemet is a core service city next to our Menifee base. The technician on a given day is whoever is on that route. We do not publish a standing Hemet assignment on this page.",
      },
      {
        question: "Do I need a hose for a detail in Hemet?",
        answer:
          "No. You do not need a hose or an outlet. Hot Hemet afternoons are exactly why we bring deionized water and dry the car ourselves.",
      },
    ],
  },
  {
    slug: "san-jacinto",
    subhead:
      "The same valley heat as Hemet, a few minutes east, with mountain wind and dust that settle on anything parked outside.",
    coverFile: "exterior-3.jpg",
    answer: `Yes. Royal Rinse Mobile Detailing comes to your home or office in San Jacinto. The van is self-contained, with its own water and power, and we rinse with deionized water. Interior, exterior, ceramic coating, and paint correction are available. Call or text ${phone} for a quote.`,
    intro: [
      "San Jacinto shares the valley with Hemet and sits closer to the San Jacinto Mountains. The Ramona Expressway and State Street are the ways most people move through town. Vehicles parked outside pick up dust, and summer sun is hard on dashes, trim, and unprotected paint.",
      "We come to downtown San Jacinto, the neighborhoods along State Street, and homes on the valley floor toward the mountains. If you are near Soboba Road, call and we will confirm we can reach the address. We do not list a job there because we are not going to invent one.",
    ],
    angleHeading: "Valley sun, mountain dust",
    angleBody:
      "San Jacinto cars often live outside. UV fades trim and bakes dust onto paint. A deionized rinse matters here for the same reason it matters in Hemet: hard water on a hot panel spots. Interiors collect fine dust in the carpet and along the console, so tell us if you want steam and extraction rather than a wipe-down.",
    neighborhoods: [
      "Downtown San Jacinto",
      "State Street corridor",
      "Ramona Expressway",
      "Valley neighborhoods toward the San Jacinto Mountains",
    ],
    conditions:
      "San Jacinto is in the same hot, dusty valley as Hemet. We treat it as its own city, with its own roads and its own driveways, not as a renamed Hemet page.",
    servicesIntro:
      "Every package from Bronze through Diamond is available in San Jacinto, along with ceramic coating, paint correction, and engine bay cleaning.",
    ctaLine:
      "We come to San Jacinto, downtown, State Street, and the valley floor toward the mountains.",
    metaDescription:
      "Mobile car detailing in San Jacinto, CA. Royal Rinse comes to you in the San Jacinto Valley with a self-contained van, deionized water, and quote-based pricing.",
    neighbors: ["hemet", "menifee", "perris"],
    faqs: [
      {
        question: "Is San Jacinto on your route?",
        answer: `Yes. San Jacinto is in our Riverside County service area, next to Hemet. Call or text ${phone} and we will schedule the address.`,
      },
      {
        question: "Do you publish prices for San Jacinto?",
        answer:
          "No. Pricing is quote-based everywhere we work, because it depends on the vehicle's size and condition, not on the city name.",
      },
      {
        question: "How is this different from a Hemet detail?",
        answer:
          "The packages are the same. The place is not. San Jacinto driveways sit closer to the mountains, and dust plus valley sun are the conditions we plan for when we get there.",
      },
    ],
  },
  {
    slug: "perris",
    subhead:
      "A 215-corridor city of trucks, family SUVs, and windblown dust, between our Menifee base and Moreno Valley.",
    coverFile: "ford-bronco-1.jpeg",
    answer: `Yes. Royal Rinse Mobile Detailing comes to Perris. Andre, our Founding Technician, covers Perris along with Riverside, Corona, and Moreno Valley. The van brings its own water and power. Call or text ${phone} for a quote.`,
    intro: [
      "Perris sits on the I-215 between Menifee and Moreno Valley, with Lake Perris to the east and March Air Reserve Base nearby. A lot of what we see in this part of the county is work trucks and family SUVs that stay outside and pick up dust off the valley floor.",
      "We come to downtown Perris, May Ranch, the 215 corridor, and homes toward Lake Perris. You do not need to meet us at a shop. Andre's route already includes Perris, which is why this page names him and the Hemet page does not.",
    ],
    angleHeading: "Trucks, dust, and the 215",
    angleBody:
      "Dust on a truck is not the same job as dust on a garage-kept coupe. Wheels and lower panels take the worst of it, and the interior of a work truck often needs more than a light wipe-down. Silver and Gold are offered specifically for SUVs and trucks. If the bed or the bay is part of what you want cleaned, say so when you book. Engine bay cleaning is available. We will not pretend a photo on this page is a Perris job.",
    neighborhoods: [
      "Downtown Perris",
      "May Ranch",
      "I-215 corridor",
      "Toward Lake Perris State Recreation Area",
    ],
    conditions:
      "Perris gets the inland combination of sun, wind, and dust. Deionized water keeps the rinse from spotting, and a regular maintenance plan is the practical way to keep a daily-driven truck from falling behind.",
    technicianSlug: "andre",
    technicianNote:
      "Andre, our Founding Technician, covers Perris, Riverside, Corona, and Moreno Valley.",
    servicesIntro:
      "Perris bookings can be a maintenance wash, a full truck detail, paint correction, or a coating. The lineup is the same five packages, quoted to the vehicle.",
    ctaLine:
      "We come to Perris, from downtown and May Ranch to the 215 and out toward Lake Perris.",
    metaDescription:
      "Mobile car detailing in Perris, CA. Andre covers Perris for Royal Rinse. Trucks, SUVs, and family vehicles detailed at your home or work. Call (951) 338-9117.",
    neighbors: ["menifee", "moreno-valley", "hemet"],
    faqs: [
      {
        question: "Who details cars in Perris?",
        answer:
          "Andre, Founding Technician, covers Perris along with Riverside, Corona, and Moreno Valley. He is on our team page.",
      },
      {
        question: "Do you detail work trucks in Perris?",
        answer:
          "Yes. Silver and Gold include an SUV and truck option, and every package is quoted from the vehicle's size and condition.",
      },
      {
        question: "Do you come to the Lake Perris side of town?",
        answer: `Yes. We come to addresses toward Lake Perris as well as downtown and May Ranch. Call or text ${phone} if you want the next opening.`,
      },
    ],
  },
  {
    slug: "moreno-valley",
    subhead:
      "A 60-freeway city of commuters, east of Riverside and north of Perris. Road film on the weekdays, sun on the weekends.",
    coverFile: "suv-exterior-1.jpeg",
    answer: `Yes. Royal Rinse Mobile Detailing comes to Moreno Valley. Andre covers Moreno Valley together with Riverside, Corona, and Perris. We bring water, power, and a deionized rinse to your driveway or work lot. Call or text ${phone} for a quote.`,
    intro: [
      "Moreno Valley stretches along the 60, from the Box Springs grade on the west to the Badlands on the east. Sunnymead and the mall area along the freeway are the center of a city that commutes. Brake dust and road film build up on cars that sit in traffic, then the sun works on whatever is left unprotected.",
      "We detail at homes and at workplaces. You do not shuttle the car to Riverside or Menifee. If the vehicle is a company van or a small fleet at one lot, that is a fleet visit, not a one-car package, and we quote it that way.",
    ],
    angleHeading: "Commuter film on the 60",
    angleBody:
      "Moreno Valley cars often do two things: they sit in freeway traffic, and they park outside. Traffic puts film and brake dust on the paint and wheels. Sun fades trim. A maintenance wash handles the weekly film. Platinum's iron removal and clay are for the car that has gone longer. Ceramic coating is the longer protection, after the paint is actually clean.",
    neighborhoods: [
      "Sunnymead",
      "Moreno Valley Mall area along the 60",
      "Box Springs",
      "East side toward the Badlands",
    ],
    conditions:
      "The 60 commute and uncovered parking are the local conditions. We do not have a Moreno Valley before-and-after on this page yet. The gallery shows the kind of work. It is not labeled as a Moreno Valley job.",
    technicianSlug: "andre",
    technicianNote:
      "Andre, our Founding Technician, covers Moreno Valley, Riverside, Corona, and Perris.",
    servicesIntro:
      "Moreno Valley gets the full lineup: Bronze through Diamond, maintenance plans for commuter cars, ceramic coating, and fleet visits when several vehicles are at one address.",
    ctaLine:
      "We come to Moreno Valley, Sunnymead, the 60 corridor, Box Springs, and the east side.",
    metaDescription:
      "Mobile car detailing in Moreno Valley, CA. Andre covers MoVal for Royal Rinse. Commuter cars and SUVs detailed at your home or office. Call (951) 338-9117.",
    neighbors: ["riverside", "perris", "corona"],
    faqs: [
      {
        question: "Do you service Moreno Valley?",
        answer:
          "Yes. Moreno Valley is one of the cities Andre covers, along with Riverside, Corona, and Perris.",
      },
      {
        question: "Can you detail a car at my office near the 60?",
        answer:
          "Yes. We come to homes and to offices. The van is self-contained, so we need access to the vehicle, not your hose.",
      },
      {
        question: "Do you wash fleets in Moreno Valley?",
        answer:
          "Yes. Fleet detailing is a separate service for several vehicles at one lot, office, or job site. It is quoted per fleet.",
      },
    ],
  },
  {
    slug: "lake-elsinore",
    subhead:
      "A lake town on the 15, with weekend boats, hillside homes, and summer heat that is harder than the coast an hour west.",
    coverFile: "vehicle-2-ext-2.jpg",
    answer: `Yes. Royal Rinse Mobile Detailing comes to Lake Elsinore. We are based in Menifee, up the 15, and we detail at your home or office with our own water and power. Call or text ${phone} for a quote.`,
    intro: [
      "Lake Elsinore wraps around the lake on the I-15, with downtown on the north shore, Summerly on the south, and Alberhill along the freeway. People here tow, commute, and park on grades. Dust from the surrounding hills and heat off the pavement both land on the paint.",
      "We come to the lakefront, Summerly, Alberhill, and the Ortega Highway side of town. A boat trailer in the driveway does not change the rule: we detail the vehicle you book, where it sits, and we quote from its size and condition.",
    ],
    angleHeading: "Lake air, hillside dust, inland heat",
    angleBody:
      "Lake Elsinore is not the coast, and it is not Menifee either. The lake is there, the summers are hot, and a lot of vehicles share a driveway with toys that shed dust. Wheels and lower panels need real cleaning. Interiors pick up sand. Deionized water still matters because the rinse is what dries on the panel, lake town or not.",
    neighborhoods: [
      "Downtown and the north shore",
      "Summerly",
      "Alberhill and the I-15",
      "Toward Ortega Highway",
    ],
    conditions:
      "Heat plus dust from the surrounding hills is the condition we plan for. We have not assigned a named technician to Lake Elsinore on the team page, so this page does not invent one.",
    servicesIntro:
      "Lake Elsinore can book any package, a maintenance plan, or ceramic coating. Truck and SUV sizing is quoted, not assumed from a sedan price.",
    ctaLine:
      "We come to Lake Elsinore, the lakefront, Summerly, Alberhill, and the 15.",
    metaDescription:
      "Mobile car detailing in Lake Elsinore, CA. Royal Rinse comes from Menifee to your driveway for hand washes, interiors, and ceramic coating. Call (951) 338-9117.",
    neighbors: ["wildomar", "canyon-lake", "menifee"],
    faqs: [
      {
        question: "How far is Lake Elsinore from your base?",
        answer:
          "Lake Elsinore is south of Menifee on the I-15. We come to you. We do not publish a drive-time promise on this page.",
      },
      {
        question: "Do you detail cars near the lake?",
        answer:
          "Yes. We come to lakefront addresses, downtown, Summerly, and Alberhill.",
      },
      {
        question: "Can you wash a truck that tows on the weekends?",
        answer:
          "Yes. Trucks are quoted as trucks. Tell us about the size and how dirty it is when you book so the quote matches the job.",
      },
    ],
  },
  {
    slug: "wildomar",
    subhead:
      "A small 15-freeway city between Lake Elsinore and Murrieta, with Bundy Canyon hills and a lot of vehicles that commute both directions.",
    coverFile: "vehicle-1-ext-1.jpg",
    answer: `Yes. Royal Rinse Mobile Detailing comes to Wildomar. The city sits between Lake Elsinore and Murrieta, close to our Menifee base. We bring the van to your driveway. Call or text ${phone} for a quote.`,
    intro: [
      "Wildomar is easy to drive past on the 15 and easy to underestimate. Bundy Canyon climbs into the hills, Palomar Street runs through the middle of town, and a lot of residents commute south to Temecula or north toward Menifee and Perris. The cars are a mix of family SUVs and trucks that live outside.",
      "We treat Wildomar as its own stop, not as a footnote on the Lake Elsinore or Murrieta page. The packages do not change. The driveways and the freeway dust do.",
    ],
    angleHeading: "Freeway dust between two bigger cities",
    angleBody:
      "Wildomar vehicles pick up the same inland dust and sun as the rest of southwest Riverside County, plus road film from the 15. A maintenance plan fits a car that is always in that rotation. If the paint has gone dull, paint correction and a coating are a different conversation from a wash, and we will say so instead of selling the wash as if it were correction.",
    neighborhoods: [
      "I-15 corridor",
      "Bundy Canyon",
      "Palomar Street",
      "Neighborhoods between Lake Elsinore and Murrieta",
    ],
    conditions:
      "Wildomar is inland, hot in summer, and dusty. No technician is listed for Wildomar specifically. Luna covers Murrieta and Menifee on either side. She is not listed for Wildomar, so we do not put her name on this page.",
    servicesIntro:
      "Wildomar gets Bronze through Diamond, maintenance plans, ceramic coating, and paint correction, quoted to the car in the driveway.",
    ctaLine: "We come to Wildomar, Bundy Canyon, Palomar Street, and the 15.",
    metaDescription:
      "Mobile car detailing in Wildomar, CA. Royal Rinse comes to your driveway between Lake Elsinore and Murrieta. Deionized water, full details, ceramic coating.",
    neighbors: ["lake-elsinore", "murrieta", "menifee"],
    faqs: [
      {
        question: "Do you serve Wildomar or only Lake Elsinore and Murrieta?",
        answer:
          "We serve Wildomar itself. It has its own page because it is its own city, between Lake Elsinore and Murrieta on the 15.",
      },
      {
        question: "Is a maintenance plan available in Wildomar?",
        answer:
          "Yes. Maintenance plans run weekly, bi-weekly, or monthly, and include a hand wash with wax, wheels, a light interior, and glass.",
      },
      {
        question: "Do you need my driveway to have a hose?",
        answer: "No. The van brings water and power. You need a place to park the vehicle.",
      },
    ],
  },
  {
    slug: "canyon-lake",
    subhead:
      "A gated city around the reservoir. We detail at the house once you have arranged entry for the van.",
    coverFile: "white-porsche-1.jpeg",
    answer: `Yes. Royal Rinse Mobile Detailing comes to Canyon Lake. You arrange guest entry for the van. We bring water and power, so the community does not need to provide a hose. Call or text ${phone} and tell us the gate process for your address.`,
    intro: [
      "Canyon Lake is a gated city built around the reservoir, reached from Railroad Canyon Road. Most of the vehicles we would see here are parked at the house, not on a street. That is convenient for a mobile detail and it adds one step a Menifee driveway does not have: someone has to let the van in.",
      "We cover homes on both sides of the lake, including the country club area. We do not have a gate code, and we will not guess your community's rules. When you book, tell us how guest entry works and where the vehicle will be parked.",
    ],
    angleHeading: "Gated entry, outside parking, reservoir sun",
    angleBody:
      "Cars in Canyon Lake still sit in inland sun. A coating or a sealant is about the paint, not about the gate. The practical difference is scheduling: build in the time it takes to get the van through. Shade is helpful when you have it. We can work in an open driveway. We cannot work if the van is turned around at the gate.",
    neighborhoods: [
      "Railroad Canyon Road entry",
      "East and west sides of the lake",
      "Canyon Lake Golf and Country Club area",
      "Residential streets inside the gates",
    ],
    conditions:
      "Canyon Lake is gated. Entry is the customer's to arrange. Heat and sun are the paint conditions, same as the rest of this part of Riverside County. We do not name a technician for Canyon Lake because none is assigned on the team page.",
    servicesIntro:
      "Inside the gates, the services are the same: Bronze through Diamond, ceramic coating, paint correction, and maintenance plans.",
    ctaLine:
      "We come to Canyon Lake once the van is cleared in. Tell us the gate process when you book.",
    metaDescription:
      "Mobile car detailing in Canyon Lake, CA. Royal Rinse comes to your house inside the gates. You arrange entry. We bring water, power, and deionized rinse.",
    neighbors: ["lake-elsinore", "menifee", "wildomar"],
    faqs: [
      {
        question: "Can you get into Canyon Lake?",
        answer:
          "You arrange guest entry for the van. We do not have a standing code. Put the gate instructions in the booking notes or tell us by phone.",
      },
      {
        question: "Do you need a hose bib at the house?",
        answer:
          "No. The van carries its own water and power. Access to the vehicle is what we need after we are through the gate.",
      },
      {
        question: "Do you detail boats?",
        answer:
          "No. This page is for cars, trucks, and SUVs at Canyon Lake homes. RV exterior care is a separate service if the vehicle is an RV.",
      },
    ],
  },
  {
    slug: "corona",
    subhead:
      "91-freeway traffic, South Corona neighborhoods, and Dos Lagos. Commuter film is the job we see most.",
    coverFile: "corvette-c2-1.jpeg",
    answer: `Yes. Royal Rinse Mobile Detailing comes to Corona. Andre covers Corona along with Riverside, Moreno Valley, and Perris. We detail at your home or office and bring our own water and power. Call or text ${phone} for a quote.`,
    intro: [
      "Corona sits on the 91, and the cars show it. Brake dust, road film, and long days in uncovered parking are the usual story from South Corona to Sierra Del Oro and around Dos Lagos. The city is far enough north of Menifee that we do not pretend it is a five-minute hop. It is still a city Andre covers.",
      "We come to the driveway or the office. A commuter who cannot give up the car for a day at a shop is the reason mobile work fits Corona. The car stays put. We work where it is parked.",
    ],
    angleHeading: "The 91 leaves a film",
    angleBody:
      "Weekly driving on the 91 puts a gray film on paint and dust on wheels. A maintenance wash is the right tool for that rhythm. If the car has gone months, Platinum's decontamination is the step that removes what a quick wash smears. Classics in older Corona neighborhoods get the same careful wash we talk about on the Riverside page: paint-safe methods, no rushing the trim.",
    neighborhoods: [
      "South Corona",
      "Dos Lagos",
      "Sierra Del Oro",
      "The 91 corridor",
    ],
    conditions:
      "Freeway film and sun are the Corona conditions. Andre is the technician assigned to Corona. Timing depends on his route that week, not on a published same-day promise.",
    technicianSlug: "andre",
    technicianNote:
      "Andre, our Founding Technician, covers Corona, Riverside, Moreno Valley, and Perris.",
    servicesIntro:
      "Corona can book any of the five packages, a maintenance plan for a commuter, or ceramic coating when you want protection that outlasts a spray wax.",
    ctaLine: "We come to Corona, South Corona, Dos Lagos, Sierra Del Oro, and the 91.",
    metaDescription:
      "Mobile car detailing in Corona, CA. Andre covers Corona for Royal Rinse. Commuter washes, full details, and ceramic coating at your home or office.",
    neighbors: ["riverside", "moreno-valley", "perris"],
    faqs: [
      {
        question: "Does Andre come to Corona?",
        answer:
          "Yes. Corona is one of the four cities listed on Andre's coverage: Riverside, Corona, Moreno Valley, and Perris.",
      },
      {
        question: "Can you keep a commuter car on a schedule?",
        answer:
          "Yes. Maintenance plans are weekly, bi-weekly, or monthly, with a hand wash, wax, wheels, a light interior, and glass.",
      },
      {
        question: "Do you detail cars at offices in Corona?",
        answer:
          "Yes. Home or office. We need access to the vehicle and a place to work beside it.",
      },
    ],
  },
  {
    slug: "vista",
    subhead:
      "Inland North County on the 78. Hotter than the beach, with Shadowridge, downtown, and a lot of daily drivers.",
    coverFile: "vehicle-1-ext-2.jpg",
    answer: `Yes. Royal Rinse Mobile Detailing comes to Vista in North San Diego County. We bring a self-contained van and deionized water to your home or office. Call or text ${phone} for a quote.`,
    intro: [
      "Vista sits inland along Highway 78, between Oceanside and San Marcos. It is warmer and drier than the beach cities to the west. Shadowridge, downtown Vista, and the neighborhoods off the 78 are where the cars actually are: family vehicles, trucks, and commuters that park outside.",
      "Coastal salt is a San Diego and Oceanside problem. Vista's problem is closer to Escondido's: sun and dust. We do not copy the coastal page and swap the name. Protection here is about UV and grit, and interiors need the dust pulled out, not wiped around.",
    ],
    angleHeading: "Inland North County, not the beach",
    angleBody:
      "A Vista driveway in July is hot. Washing with ordinary hard water and letting it dry on the panel spots the paint. Deionized water is the difference. If the clear coat is swirled, a wash will not fix it. That is paint correction, and it is a separate service from the wash.",
    neighborhoods: [
      "Downtown Vista",
      "Shadowridge",
      "Highway 78 corridor",
      "Toward Guajome",
    ],
    conditions:
      "Vista is inland North County: more heat and dust than salt air. No technician on our team page lists Vista by name. Luna's coverage includes Fallbrook, which is nearby, and her bio mentions North San Diego County. We still do not assign Vista to her on this page.",
    servicesIntro:
      "Vista gets the full package list, ceramic coating, paint correction, and interior work from a simple vacuum up to steam and extraction.",
    ctaLine: "We come to Vista, downtown, Shadowridge, and the 78.",
    metaDescription:
      "Mobile car detailing in Vista, CA. Inland North County service from Royal Rinse: deionized washes, interiors, and ceramic coating at your driveway.",
    neighbors: ["san-marcos", "escondido", "oceanside"],
    faqs: [
      {
        question: "Do you come to Vista from Menifee?",
        answer: `Yes. Vista is in our San Diego County service area. Call or text ${phone} to book. We will confirm the appointment rather than promise a drive time.`,
      },
      {
        question: "Is Vista priced like a coastal detail?",
        answer:
          "There is no coastal upcharge and no inland discount on the site. Every vehicle is quoted from its size and condition.",
      },
      {
        question: "Do you work in Shadowridge?",
        answer: "Yes. Shadowridge, downtown Vista, and the 78 corridor are all places we come to.",
      },
    ],
  },
  {
    slug: "san-marcos",
    subhead:
      "A 78-corridor city between Escondido and Vista, with the university, Discovery Hills, and a lot of cars that never see a garage.",
    coverFile: "vehicle-2-ext-3.jpg",
    answer: `Yes. Royal Rinse Mobile Detailing comes to San Marcos. We detail at your home or office with our own water and power and a deionized rinse. Call or text ${phone} for a quote.`,
    intro: [
      "San Marcos runs along Highway 78 between Vista and Escondido. California State University San Marcos, Discovery Hills, and the San Marcos Boulevard corridor are different parts of the same city: students, families, and commuters, mostly parking outside.",
      "The climate matches inland North County. Sun and dust, not marine layer. We come to the car. You do not drop it in Escondido and wait.",
    ],
    angleHeading: "University traffic and uncovered parking",
    angleBody:
      "San Marcos cars collect everyday film and interior dust. A Bronze or maintenance visit keeps that in check. Vehicles you plan to keep, especially anything parked in full sun near the 78, are the ones we talk about ceramic coating for. The coating still needs clean paint underneath. Correction comes first if the finish is swirled.",
    neighborhoods: [
      "San Marcos Boulevard",
      "Discovery Hills",
      "California State University San Marcos area",
      "Highway 78 corridor",
    ],
    conditions:
      "San Marcos is inland, sunny, and dusty compared with Carlsbad or Oceanside. We do not list a named technician for San Marcos.",
    servicesIntro:
      "San Marcos bookings can be any package, a maintenance plan, interior extraction, or a coating. Tell us the vehicle and where it parks.",
    ctaLine:
      "We come to San Marcos, Discovery Hills, the university area, and San Marcos Boulevard.",
    metaDescription:
      "Mobile car detailing in San Marcos, CA. Royal Rinse comes to your driveway along the 78 for washes, interiors, paint correction, and ceramic coating.",
    neighbors: ["escondido", "vista", "carlsbad"],
    faqs: [
      {
        question: "Do you detail cars at apartments or the university area?",
        answer:
          "We come to the vehicle if there is a place to work beside it. If a complex restricts vendors, tell us when you book so we do not schedule a visit we cannot complete.",
      },
      {
        question: "How do I choose between a wash and a coating in San Marcos?",
        answer:
          "A wash or maintenance plan cleans the car on a schedule. A ceramic coating is multi-year protection applied after the paint is decontaminated. They solve different problems.",
      },
      {
        question: "Are you based in San Marcos?",
        answer:
          "No. Royal Rinse is based in Menifee. San Marcos is part of the San Diego County area we come to.",
      },
    ],
  },
  {
    slug: "carlsbad",
    subhead:
      "Coastal North County. Salt air in the Village and along the 5, and a different kind of wear than the inland valleys.",
    coverFile: "ferrari-exterior-1.jpeg",
    answer: `Yes. Royal Rinse Mobile Detailing comes to Carlsbad, from the Village to La Costa and the I-5. Salt air is the local problem. We bring deionized water and our own power. Call or text ${phone} for a quote.`,
    intro: [
      "Carlsbad's coast puts salt and moisture on paint and trim in a way Hemet never does. The Village, the beaches, and the I-5 corridor stay damp longer in the morning. La Costa sits a little inland and a little higher, and the cars there still live close enough to the water that unprotected finishes dull.",
      "We come to the driveway or the building's lot. We do not ask you to fight the 5 to drop the car inland. If the property needs a visitor pass, arrange it before we arrive.",
    ],
    angleHeading: "Salt air is the whole point of protection here",
    angleBody:
      "On the coast, a wash removes salt. It does not keep the next week of salt off. That is the conversation for a sealant or a ceramic coating: a layer that sheds moisture after the paint is clean. Correction is only useful if the finish is already swirled. We will not tell you a coastal car needs correction just because it is in Carlsbad.",
    neighborhoods: ["The Village", "La Costa", "I-5 corridor", "Coastal lots and driveways"],
    conditions:
      "Salt air and morning moisture are the Carlsbad conditions. Sun still matters. We do not assign a named technician to Carlsbad on the team page.",
    servicesIntro:
      "Carlsbad clients book the same five packages and the same coating levels. The reason for a coating is the coast, not a different menu.",
    ctaLine: "We come to Carlsbad, the Village, La Costa, and the 5.",
    metaDescription:
      "Mobile car detailing in Carlsbad, CA. Coastal salt-air washes and ceramic coating at your home. Royal Rinse brings the van, the water, and the power.",
    neighbors: ["oceanside", "san-marcos", "san-diego"],
    faqs: [
      {
        question: "Do you detail cars near the Carlsbad coast?",
        answer:
          "Yes. We come to the Village, La Costa, and addresses along the I-5. You arrange any building or guest access.",
      },
      {
        question: "Why do coastal cars come up in coating conversations?",
        answer:
          "Salt air and moisture work on unprotected paint and trim. A coating sheds water after the paint is washed and decontaminated. It is not a substitute for washing.",
      },
      {
        question: "Do you need electricity at the house?",
        answer: "No. The van carries its own power and water.",
      },
    ],
  },
  {
    slug: "oceanside",
    subhead:
      "Harbor air, the pier district, and Fire Mountain. Salt on the paint, sand in the cabin.",
    coverFile: "ferrari-hero-3.jpeg",
    answer: `Yes. Royal Rinse Mobile Detailing comes to Oceanside. We work at your home or office with a self-contained van. Coastal salt and interior sand are the local issues. Call or text ${phone} for a quote.`,
    intro: [
      "Oceanside is the north end of coastal San Diego County, where the 5 meets the 78. Downtown and the pier, the harbor, and Fire Mountain do not live the same way, but the air is still marine. Paint pits and trim dull if salt sits. Sand ends up in floor mats and seat rails.",
      "An interior here is often a sand problem, not only a dust problem. Tell us if kids or beach days are why you are booking, so we quote the interior you actually have. We do not invent a beach job to decorate the page.",
    ],
    angleHeading: "Salt outside, sand inside",
    angleBody:
      "Exterior work in Oceanside starts with a real wash and a deionized rinse so salt is not dried onto the panel. Interior work starts with a thorough vacuum. Steam and extraction, on Platinum and Diamond, are for sand and soil that vacuuming leaves behind. A coating is optional protection after the paint is clean, and it is a longer appointment.",
    neighborhoods: [
      "Downtown and the pier area",
      "The harbor",
      "Fire Mountain",
      "The 78 and 5 junction",
    ],
    conditions:
      "Salt air and sand are the Oceanside conditions. They are not the same as Vista's inland dust, a few miles east on the 78. No named technician is assigned to Oceanside on our team page.",
    servicesIntro:
      "Oceanside can book interior, exterior, or full details, plus ceramic coating if you want the paint protected after the salt is washed off.",
    ctaLine: "We come to Oceanside, downtown, the harbor, Fire Mountain, and the 78/5.",
    metaDescription:
      "Mobile car detailing in Oceanside, CA. Royal Rinse comes to you for salt-air washes, sandy interiors, and ceramic coating. The van brings water and power.",
    neighbors: ["vista", "carlsbad", "san-diego"],
    faqs: [
      {
        question: "Can you get sand out of a car in Oceanside?",
        answer:
          "We vacuum every interior we book. Steam and extraction are part of Platinum and Diamond, and they are the right step when sand is ground into carpet. Pet hair is a separate add-on.",
      },
      {
        question: "Do you work near the harbor?",
        answer:
          "Yes. Downtown, the harbor, and Fire Mountain are all areas we come to, as long as we can park at the vehicle.",
      },
      {
        question: "Is Oceanside the same page as Vista?",
        answer:
          "No. Oceanside is coastal. Vista is inland on the 78. The packages match. The conditions do not.",
      },
    ],
  },
  {
    slug: "poway",
    subhead:
      "Inland, hilly, and sunny. Old Poway and the 67 corridor, with trucks and family SUVs parked on grades.",
    coverFile: "exterior-1.jpg",
    answer: `Yes. Royal Rinse Mobile Detailing comes to Poway. We are a Menifee company that travels into inland North County, and we bring water and power with us. Call or text ${phone} for a quote.`,
    intro: [
      "Poway sits inland of the coast and south of Escondido, along Highway 67. Old Poway, the garden-road neighborhoods, and the hills toward Espola are residential, and a lot of the vehicles are trucks and SUVs that live in the driveway rather than a shop.",
      "The weather is closer to Escondido than to La Jolla: hotter, drier, and hard on trim. We come to the house. The grade of the driveway is fine as long as the van can park safely beside the vehicle.",
    ],
    angleHeading: "Inland hills, uncovered driveways",
    angleBody:
      "Poway sun fades exterior trim and heats interiors. UV protection on trim is part of the Gold package. A maintenance plan is the simple way to keep a daily driver from going dull between bigger details. If you want multi-year protection, that is ceramic coating, after the paint is washed and decontaminated.",
    neighborhoods: [
      "Old Poway",
      "Highway 67 corridor",
      "Garden Road and Espola areas",
      "Hillside driveways",
    ],
    conditions:
      "Poway is inland North County: sun, dry air, and driveway parking. We do not have a named technician assigned to Poway.",
    servicesIntro:
      "Poway gets every package, truck and SUV sizing, ceramic coating, and paint correction when the finish needs it.",
    ctaLine: "We come to Poway, Old Poway, the 67, and the hillside neighborhoods.",
    metaDescription:
      "Mobile car detailing in Poway, CA. Royal Rinse comes to inland North County driveways for hand washes, interiors, and ceramic coating. Call (951) 338-9117.",
    neighbors: ["escondido", "san-diego", "san-marcos"],
    faqs: [
      {
        question: "Do you come up into the Poway hills?",
        answer:
          "Yes, when the van can park safely at the vehicle. Tell us about a steep or tight driveway when you book.",
      },
      {
        question: "Do you detail trucks in Poway?",
        answer:
          "Yes. SUV and truck details are quoted from size and condition. Silver and Gold list that option explicitly.",
      },
      {
        question: "Are you a Poway shop?",
        answer:
          "No. We are mobile, based in Menifee, and we come to Poway. There is no storefront to drop the car at.",
      },
    ],
  },
  {
    slug: "fallbrook",
    subhead:
      "Avocado country and rural lots, with Luna on this route. Dust, sun, and driveways that are not suburban cul-de-sacs.",
    coverFile: "royal-truck-tire-1.jpeg",
    answer: `Yes. Royal Rinse Mobile Detailing comes to Fallbrook. Luna, our Detail Technician, covers Fallbrook along with Temecula, Murrieta, and Menifee. The van brings its own water and power. Call or text ${phone} for a quote.`,
    intro: [
      "Fallbrook is rural North County: groves, larger lots, and Main Avenue downtown, with Mission Road running out toward the 15. Dust from the roads and sun on vehicles parked in the open are the usual conditions. De Luz sits to the east, toward the Temecula side of the hills.",
      "Luna already lists Fallbrook on her coverage, which is why this city has a page and a named technician. The work is still a normal detail: we do not have a published Fallbrook job story, and we are not going to write one.",
    ],
    angleHeading: "Rural lots, grove dust, and sun",
    angleBody:
      "A Fallbrook driveway may be longer than a tract-home driveway. We need a place to park the van next to the vehicle and room to work. Dust on a truck that has been on dirt roads is a bigger wash than a garage-kept sedan, and the quote should say so. Interiors in open country pick up fine dust. Say if you want extraction, not only a vacuum.",
    neighborhoods: [
      "Downtown Fallbrook along Main Avenue",
      "Mission Road toward the I-15",
      "Rural lots and groves",
      "Toward De Luz",
    ],
    conditions:
      "Fallbrook is agricultural and sunny. Dust and open-air parking are the conditions. Luna covers it. We still need a real local photo before this page can show a Fallbrook vehicle.",
    technicianSlug: "luna",
    technicianNote:
      "Luna, our Detail Technician, covers Fallbrook, Temecula, Murrieta, and Menifee.",
    servicesIntro:
      "Fallbrook can book any package, a truck detail, engine bay cleaning, or a coating. Luna's route includes the town. The quote still depends on the vehicle.",
    ctaLine:
      "We come to Fallbrook, Main Avenue, Mission Road, and the rural lots toward De Luz.",
    metaDescription:
      "Mobile car detailing in Fallbrook, CA. Luna covers Fallbrook for Royal Rinse. Rural driveways, trucks, and family vehicles detailed on site. Call (951) 338-9117.",
    neighbors: ["temecula", "escondido", "san-marcos"],
    faqs: [
      {
        question: "Does Luna come to Fallbrook?",
        answer:
          "Yes. Fallbrook is on Luna's coverage list, with Temecula, Murrieta, and Menifee.",
      },
      {
        question: "Can you get the van down a rural driveway?",
        answer:
          "Usually, if there is room to park beside the vehicle and a way back out. Tell us about gates, soft ground, or a tight approach when you book.",
      },
      {
        question: "Do you detail trucks that have been on dirt roads?",
        answer:
          "Yes. Tell us how dirty the truck is so the quote matches the work. Engine bay cleaning can be added.",
      },
    ],
  },
];

/** Extra local sections for the seven pages that were already unique. */
export const cityEnrichment: Record<string, Partial<CityPage>> = {
  menifee: {
    answer: `Yes. Royal Rinse Mobile Detailing is based in Menifee and comes to your home or office here. Luna covers Menifee, along with Temecula, Murrieta, and Fallbrook. The van brings its own water and power. Call or text ${phone} for a quote.`,
    neighborhoods: [
      "Sun City",
      "Audie Murphy Ranch",
      "Menifee Lakes and Heritage Lake",
      "Newport Road and Scott Road",
      "The 215 corridor",
    ],
    conditions:
      "Menifee is our base, so trips are short. Hard water and summer sun are why the deionized rinse is standard, including at home.",
    technicianSlug: "luna",
    technicianNote:
      "Luna, our Detail Technician, covers Menifee, Temecula, Murrieta, and Fallbrook. Andre covers Riverside, Corona, Moreno Valley, and Perris.",
    neighbors: ["hemet", "murrieta", "perris"],
    faqs: [
      {
        question: "Is Menifee your home base?",
        answer:
          "Yes. Royal Rinse Mobile Detailing is based in Menifee, California. Hemet is a core service city, not a second headquarters.",
      },
      {
        question: "Who covers Menifee?",
        answer:
          "Luna covers Menifee, Temecula, Murrieta, and Fallbrook.",
      },
      {
        question: "Do you need my hose in Menifee?",
        answer: "No. The van carries its own water and power, including in our own city.",
      },
    ],
  },
  temecula: {
    answer: `Yes. Royal Rinse Mobile Detailing comes to Temecula, from Old Town to the wine-country hills. We are based in Menifee, and Luna covers Temecula. Same-week appointments are common. Call or text ${phone} for a quote.`,
    neighborhoods: [
      "Old Town",
      "Redhawk and Morgan Hill Estates",
      "De Luz",
      "French Valley",
      "Pechanga Parkway and Rancho California Road",
    ],
    conditions:
      "Temecula's summer heat and fine valley dust are the local problem, plus weekend miles. Same-week scheduling is already how this route works.",
    technicianSlug: "luna",
    technicianNote: "Luna covers Temecula, Murrieta, Menifee, and Fallbrook.",
    neighbors: ["murrieta", "menifee", "fallbrook"],
    faqs: [
      {
        question: "How fast can you get to Temecula?",
        answer:
          "Temecula is close to our Menifee base, and same-week appointments are common. Call for the next opening rather than assuming a specific day.",
      },
      {
        question: "Do you come to wine-country homes?",
        answer:
          "Yes. We detail out toward the wine-country hills, De Luz, and French Valley, as well as Old Town and Redhawk.",
      },
      {
        question: "Does ceramic coating make sense in Temecula heat?",
        answer:
          "Heat and dust are why owners here ask about it. A coating sheds dust and blocks UV after the paint is cleaned. It does not stop rock chips. Levels and warranties are on the ceramic coating page.",
      },
    ],
  },
  murrieta: {
    answer: `Yes. Royal Rinse Mobile Detailing comes to Murrieta homes and offices. The city sits between our Menifee base and Temecula, and Luna covers it. Same-week appointments are common. Call or text ${phone} for a quote.`,
    neighborhoods: [
      "Historic Downtown Murrieta",
      "Alta Murrieta",
      "Murrieta Hot Springs Road",
      "Greer Ranch and Bear Creek",
      "Santa Rosa Plateau",
    ],
    conditions:
      "Murrieta summers are long, hot, and dry. UV, dust, and water spots on hot panels are why we use deionized water and talk about sealants and coatings.",
    technicianSlug: "luna",
    technicianNote: "Luna covers Murrieta, Temecula, Menifee, and Fallbrook.",
    neighbors: ["temecula", "menifee", "wildomar"],
    faqs: [
      {
        question: "Who is the Murrieta technician?",
        answer: "Luna covers Murrieta, along with Temecula, Menifee, and Fallbrook.",
      },
      {
        question: "Do you come to Greer Ranch and the Santa Rosa Plateau?",
        answer:
          "Yes. We detail from Historic Downtown to Alta Murrieta, the Hot Springs Road corridor, Greer Ranch, Bear Creek, and the Santa Rosa Plateau.",
      },
      {
        question: "How soon can you schedule Murrieta?",
        answer:
          "Murrieta is between Menifee and Temecula, and same-week appointments are common. We confirm the day when you call or book.",
      },
    ],
  },
  riverside: {
    answer: `Yes. Royal Rinse Mobile Detailing comes to Riverside, from the Mission Inn district to Orangecrest. Andre covers Riverside, along with Corona, Moreno Valley, and Perris. Call or text ${phone} for a quote.`,
    neighborhoods: [
      "Downtown and the Mission Inn district",
      "Wood Streets and Victoria",
      "Orangecrest",
      "The 91 and 60 commute",
    ],
    conditions:
      "Riverside cars collect commuter film, brake dust, and spring pollen. Older neighborhoods also have classics, which we wash with paint-safe methods.",
    technicianSlug: "andre",
    technicianNote:
      "Andre covers Riverside, Corona, Moreno Valley, and Perris.",
    neighbors: ["corona", "moreno-valley", "perris"],
    faqs: [
      {
        question: "Does Andre detail cars in Riverside?",
        answer:
          "Yes. Riverside is on Andre's coverage list, with Corona, Moreno Valley, and Perris.",
      },
      {
        question: "Do you come to the Wood Streets?",
        answer:
          "Yes. We detail downtown, the Wood Streets, Victoria, and out toward Orangecrest.",
      },
      {
        question: "Can you work on a classic in Riverside?",
        answer:
          "Yes. We detail classics and we use paint-safe wash methods. Original paint and delicate trim get a slower approach. We do not promise to restore a car that needs bodywork.",
      },
    ],
  },
  "san-diego": {
    answer: `Yes. Royal Rinse Mobile Detailing comes to San Diego, from coastal neighborhoods to inland valleys. Salt air and the marine layer are the reason protection matters here. The van brings its own water and power. Call or text ${phone} for a quote.`,
    neighborhoods: [
      "Coastal neighborhoods",
      "Inland valleys inside the city",
      "Home driveways and building lots",
    ],
    conditions:
      "Salt air, moisture from the marine layer, and UV are the San Diego conditions. We do not list a single technician for the whole city.",
    neighbors: ["la-jolla", "poway", "carlsbad"],
    faqs: [
      {
        question: "Do you come into the city of San Diego?",
        answer:
          "Yes. San Diego is part of our service area. We come to the vehicle. We are based in Menifee, not in a San Diego shop.",
      },
      {
        question: "Why do you talk about ceramic coating in San Diego?",
        answer:
          "Salt air and the marine layer keep moisture on paint and trim. A coating sheds that moisture after the paint is decontaminated. It is popular here for that reason, and it is still a quote, not a requirement.",
      },
      {
        question: "Do you cover every San Diego neighborhood?",
        answer: `We come to addresses across the city and we will tell you if a specific location is outside the trip we can make. Call or text ${phone}.`,
      },
    ],
  },
  "la-jolla": {
    answer: `Yes. Royal Rinse Mobile Detailing comes to La Jolla, including the Village, the Shores, and the Muirlands. Coastal salt and sun are hard on paint. We bring the van to your driveway. Call or text ${phone} for a quote.`,
    neighborhoods: ["The Village", "La Jolla Shores", "The Muirlands"],
    conditions:
      "Salt air and reflected sun are the La Jolla conditions. Paint correction and multi-year coatings are what owners of luxury and exotic cars usually ask about. We still quote the car in front of us.",
    neighbors: ["san-diego", "carlsbad"],
    faqs: [
      {
        question: "Do you detail exotic cars in La Jolla?",
        answer:
          "Yes. We specialize in luxury, exotic, and classic vehicles, and we do that work at your home rather than in a shop.",
      },
      {
        question: "Do I have to take the car to a studio?",
        answer:
          "No. We come to the house, including above the Village, by the Shores, and in the Muirlands.",
      },
      {
        question: "Will you list a price for a La Jolla detail?",
        answer:
          "No. Pricing is quote-based on size and condition everywhere, including La Jolla.",
      },
    ],
  },
  escondido: {
    answer: `Yes. Royal Rinse Mobile Detailing comes to Escondido in inland North County. Heat and dust are the local conditions, and we bring deionized water plus our own power. Call or text ${phone} for a quote.`,
    neighborhoods: [
      "Grand Avenue and downtown",
      "Older neighborhoods near downtown",
      "Newer developments toward the hills",
    ],
    conditions:
      "Escondido is hotter and drier than the coast. Sun on the paint and dust in the cabin are what the work is built around.",
    neighbors: ["san-marcos", "vista", "poway"],
    faqs: [
      {
        question: "Is Escondido inland or coastal?",
        answer:
          "Inland. It is hotter and drier than Carlsbad or Oceanside, which is why dust and UV are the focus here.",
      },
      {
        question: "Do you come to downtown Escondido?",
        answer:
          "Yes. We detail from the older neighborhoods near Grand Avenue to the newer areas toward the hills.",
      },
      {
        question: "Do you need a power outlet?",
        answer: "No. The van is self-contained. You do not need a hose or an outlet.",
      },
    ],
  },
};
