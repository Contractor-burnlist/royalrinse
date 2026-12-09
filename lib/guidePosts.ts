/**
 * Answer-first guides. Facts are limited to what the site already states:
 * license, hours, packages, coating levels, deionized water, and the team.
 * No prices, no invented jobs, no review counts beyond the published figures.
 */

import type { BlogPost } from "@/lib/blog";
import { allGalleryImages, type GalleryImage } from "@/lib/gallery";

const photo = (file: string): GalleryImage | undefined =>
  allGalleryImages.find((image) => image.src.endsWith(file));

const author = { author: "Andre", authorSlug: "andre", date: "2026-12-09" };

export const guidePosts: BlogPost[] = [
  {
    slug: "how-to-choose-a-mobile-detailer",
    title: "How to Choose a Mobile Detailer in the Inland Empire: 8 Questions to Ask",
    seoTitle: "How to Choose a Mobile Detailer in the Inland Empire | Royal Rinse",
    excerpt:
      "Eight questions to ask before you hand over the keys: license, insurance, water, photos, and who actually does the work.",
    ...author,
    coverImage: photo("mobile-rig-1.jpeg"),
    summary:
      "Ask whether the detailer is DLSE registered, insured, and bonded, whether the van brings its own water and power, and whether you can see real photos of their work before you book.",
    takeaways: [
      "California DLSE registration, insurance, and bonding are three separate things.",
      "A mobile detailer should not need your hose or your outlet.",
      "Deionized water is what keeps a rinse from spotting in hard-water country.",
      "Pricing that depends on the vehicle should be a quote, not a single number for every car.",
    ],
    metaDescription:
      "Eight questions to ask a mobile detailer in the Inland Empire: DLSE license, insurance, deionized water, real photos, and who does the work.",
    faqs: [
      {
        question: "What license should a California detailer be able to show?",
        answer:
          "Ask for a California DLSE car wash registration number. Royal Rinse is registered as CW-LR-1001298512. Registration is not the same thing as insurance.",
      },
      {
        question: "Should a mobile detailer use my water?",
        answer:
          "No. A self-contained van carries its own water and power. You should not have to provide a hose or an outlet.",
      },
    ],
    body: [
      {
        type: "p",
        text: "A driveway detail is only convenient if the person in the driveway is actually set up to do the job. These are the questions worth asking anyone, including us.",
      },
      { type: "h2", text: "1. Are you registered with the California DLSE?" },
      {
        type: "p",
        text: "Car wash businesses in California register with the DLSE. Royal Rinse is licensed, insured, and bonded under CW-LR-1001298512. Ask for the number. A business card that says 'licensed' without a number is not the same thing.",
      },
      { type: "h2", text: "2. Are you insured and bonded, or only one of those?" },
      {
        type: "p",
        text: "Insurance covers damage. A bond is a separate financial protection. We state both, plus the DLSE registration, because they are not interchangeable.",
      },
      { type: "h2", text: "3. Do you bring water and power?" },
      {
        type: "p",
        text: "If the answer is no, you are supplying the wash bay. Our vans are self-contained. You do not need a hose or an outlet.",
      },
      { type: "h2", text: "4. Do you rinse with deionized water?" },
      {
        type: "p",
        text: "Southern California water is hard, and summer panels are hot. Minerals left on the paint dry into spots. We use deionized water so the rinse itself is not what spots the car.",
      },
      { type: "h2", text: "5. Can I see photos of real work?" },
      {
        type: "p",
        text: "Look at a [gallery](/gallery) of vehicles they actually detailed, not a stock photo of a wet car. Ask what you are looking at. We would rather show fewer photos than label a picture as a city it was not taken in.",
      },
      { type: "h2", text: "6. Who does the work?" },
      {
        type: "p",
        text: "Ask whether the company's own technicians do the detail. Ours do. [Andre](/about#andre) and [Luna](/about#luna) both cover every city we serve in Riverside County, San Bernardino County, and San Diego County. Andre is based in Hemet.",
      },
      { type: "h2", text: "7. What does the coating warranty actually cover?" },
      {
        type: "p",
        text: "Our ceramic coatings carry the manufacturer's limited lifetime product warranty and a 1-year workmanship guarantee from us. The product warranty is the manufacturer's. Read the [warranty page](/ceramic-warranty) before you treat 'lifetime' as a promise that the car never needs washing.",
      },
      { type: "h2", text: "8. Is the price a quote for this vehicle?" },
      {
        type: "p",
        text: "A sedan and a work truck are not the same job. We quote from size and condition. If someone gives you one price for 'any car' without seeing it, ask what that price leaves out.",
      },
      {
        type: "p",
        text: "If you want those answers from us directly, call (951) 338-9117 or [book online](/book). We are based in Menifee and we come to you across Riverside, San Bernardino, and San Diego counties.",
      },
    ],
  },
  {
    slug: "mobile-detailing-vs-detail-shop",
    title: "Mobile Detailing vs. a Detail Shop: Which Is Better in Riverside County?",
    seoTitle: "Mobile Detailing vs. a Detail Shop in Riverside County | Royal Rinse",
    excerpt:
      "A shop has a bay. A mobile detail keeps the car at home. Which one fits depends on the job, not on a slogan.",
    ...author,
    coverImage: photo("royal-truck-1.jpeg"),
    summary:
      "Mobile detailing is the better fit when the car should stay at home or at work. A shop bay is the better fit when a job needs to stay indoors for a long restoration. Royal Rinse is the mobile option.",
    takeaways: [
      "Mobile means no drop-off and no shuttle. The vehicle stays where it is parked.",
      "The van has to bring water and power, or the customer is providing the shop.",
      "A coating or a correction can take most of a day in the driveway. That is still one location, not a week in a bay.",
      "Neither option is automatically better. The job decides.",
    ],
    metaDescription:
      "Mobile detailing vs. a shop in Riverside County: when keeping the car at home wins, and when a bay is the better place for the work.",
    faqs: [
      {
        question: "Do I have to drop my car off for a Royal Rinse detail?",
        answer:
          "No. We come to your home or office. The van is self-contained, so there is no waiting room and no shuttle.",
      },
      {
        question: "Can a driveway visit include paint correction?",
        answer:
          "Yes. Paint correction and ceramic coating are done at your home or office. A coating visit can take most of a day.",
      },
    ],
    body: [
      {
        type: "p",
        text: "People ask which is better as if one answer covers every car. It does not. Here is the honest split.",
      },
      { type: "h2", text: "When mobile is the better fit" },
      {
        type: "p",
        text: "Choose mobile when losing the car for the day is the problem. Commuters in Riverside, Corona, and Moreno Valley, families in Menifee and Hemet, and anyone who cannot do a drop-off and a pickup. We arrive with water and power. You hand over the keys where the car already is.",
      },
      {
        type: "ul",
        items: [
          "No shuttle and no ride home.",
          "The car is not driven across town, so it does not pick up a fresh layer of road film on the way back.",
          "Fleet vehicles can stay at the lot. See [fleet detailing](/fleet).",
        ],
      },
      { type: "h2", text: "When a shop bay is the better fit" },
      {
        type: "p",
        text: "A controlled indoor bay is the better place for a restoration that has to stay inside for days, or for bodywork. We are not a body shop. We wash, detail, correct paint, and coat it in your driveway. If the panel needs paint, that is a different trade.",
      },
      { type: "h2", text: "What does not change between the two" },
      {
        type: "p",
        text: "The chemistry and the time still have to match the vehicle. A [Bronze wash](/services/bronze) is not a [Diamond reset](/services/diamond), whether it happens in a bay or on a driveway. Deionized water matters in both places because the water is what dries on the paint.",
      },
      {
        type: "p",
        text: "If the driveway is the right place, [book a visit](/book) or call (951) 338-9117. We are based in Menifee and we cover Riverside, San Bernardino, and San Diego counties.",
      },
    ],
  },
  {
    slug: "is-ceramic-coating-worth-it-inland-empire",
    title: "Is Ceramic Coating Worth It in Inland Empire Heat?",
    seoTitle: "Is Ceramic Coating Worth It in Inland Empire Heat? | Royal Rinse",
    excerpt:
      "Inland heat and dust are why people ask. A coating helps with UV and washing. It does not stop rock chips, and it is not worth it for every car.",
    ...author,
    coverImage: photo("ferrari-hero-3.jpeg"),
    summary:
      "Ceramic coating is worth considering in Inland Empire heat if you will keep the car and you want gloss, easier washing, and UV resistance for years. It is not worth it if you wanted a one-time wash, and it does not stop rock chips.",
    takeaways: [
      "A coating bonds to the clear coat. Wax sits on top and lasts weeks to a couple of months.",
      "Our levels run from a 1-year ceramic wax polish to coatings rated 3 to 5 years and 5 years.",
      "Most of the visit is prep: decontamination, and correction when the level includes it.",
      "The product warranty is the manufacturer's limited lifetime warranty, plus our 1-year workmanship guarantee.",
    ],
    metaDescription:
      "Is ceramic coating worth it in Inland Empire heat? What it does, what it does not do, and which Royal Rinse level includes paint correction.",
    faqs: [
      {
        question: "Does ceramic coating stop rock chips?",
        answer:
          "No. A coating resists UV and makes the paint easier to wash. It does not stop rock chips or deep scratches.",
      },
      {
        question: "How long do your coatings last?",
        answer:
          "The 1-year ceramic wax polish is rated for up to 12 months. Level 1 is a 3 to 5 year coating. Level 2 is a 5-year coating with paint correction. Level 3 adds a 2-step correction. Real-world life also depends on how the car is kept.",
      },
    ],
    body: [
      {
        type: "p",
        text: "Heat in Hemet, Menifee, Temecula, and the rest of the inland valleys bakes unprotected paint and dries water into spots. That is a real reason to ask about a coating. It is not a reason to buy one for every car.",
      },
      { type: "h2", text: "What a coating actually does here" },
      {
        type: "p",
        text: "A ceramic coating is a liquid polymer that bonds to the clear coat. It adds gloss, sheds water, resists UV, and makes the next wash easier. Dust sits on top instead of bonding to bare clear coat. You still have to wash the car. A coating is not a force field.",
      },
      { type: "h2", text: "When it is the wrong spend" },
      {
        type: "p",
        text: "If you want the car clean this month, book a package or a [maintenance plan](/services/maintenance-plans). Silver and Gold already include a ceramic spray wax, up to 4 months on Gold. That is a different product from a multi-year coating, and it is the right size of protection for a lot of daily drivers.",
      },
      { type: "h2", text: "Prep is the job" },
      {
        type: "p",
        text: "We wash, remove iron, clay, and take water spots off before a coating goes on. Level 2 includes paint correction. Level 3 includes a 2-step correction. Skipping that prep to 'just coat it' locks in the defects. Read the [coating page](/services/ceramic-coating) and the longer explanation of [what ceramic coating is](/blog/what-is-ceramic-coating).",
      },
      {
        type: "p",
        text: "Worth it is a question about how long you will keep the car and whether it lives outside. We will tell you which level fits when we see the paint. Call (951) 338-9117.",
      },
    ],
  },
  {
    slug: "paint-correction-vs-polish-vs-ceramic-coating",
    title: "Paint Correction vs. Polish vs. Ceramic Coating: What Your Car Actually Needs",
    seoTitle: "Paint Correction vs. Polish vs. Ceramic Coating | Royal Rinse",
    excerpt:
      "Correction removes defects. A wax or sealant sits on top. A coating protects what is left. Most cars need a clear answer, not all three slogans.",
    ...author,
    coverImage: photo("white-porsche-1.jpeg"),
    summary:
      "Paint correction polishes defects out of the clear coat. A wax or ceramic spray sits on top for weeks or months. A ceramic coating bonds for years and does not remove swirls by itself.",
    takeaways: [
      "The 1-year ceramic wax polish is a wax, not a correction.",
      "Level 2 coating includes paint correction. Level 3 includes a 2-step correction.",
      "Correction can be booked without a coating.",
      "Nothing in this lineup fills rock chips or repaints a panel.",
    ],
    metaDescription:
      "Paint correction, polish, and ceramic coating do different jobs. How Royal Rinse levels line up, with no prices and no miracle claims.",
    faqs: [
      {
        question: "Will a ceramic coating remove swirls?",
        answer:
          "No. The coating protects the paint after it is cleaned. Swirls come out during paint correction, which is included on Level 2 and Level 3 and available on its own.",
      },
      {
        question: "Is the 1-year ceramic wax polish a coating?",
        answer:
          "It is a machine-applied ceramic wax with decontamination and trim restoration, rated up to 12 months. It is not the multi-year coating and it is not paint correction.",
      },
    ],
    body: [
      {
        type: "p",
        text: "These three words get used as if they were one service. They are not. Here is what we actually sell.",
      },
      { type: "h2", text: "Polish and correction: they change the paint" },
      {
        type: "p",
        text: "[Paint correction](/services/paint-correction) reduces swirls and other defects in the clear coat by polishing. Level 2 of our coating includes that step. Level 3 is a 2-step correction. Correction can also be booked on its own. It cannot put back paint that is gone, and it will not hide a chip down to primer.",
      },
      { type: "h2", text: "Wax and sealant: they sit on the paint" },
      {
        type: "p",
        text: "Bronze is a clean. Silver finishes with a ceramic spray wax. Gold's spray wax is rated up to 4 months. Platinum's sealant is rated up to 6 months. Diamond includes a 1-year ceramic sealant. The 1-year ceramic wax polish on the coating menu is the machine-applied wax, with decontamination and trim restoration.",
      },
      { type: "h2", text: "Ceramic coating: it stays, after the paint is ready" },
      {
        type: "p",
        text: "A multi-year coating bonds to clear coat that has already been washed and decontaminated. If the paint is swirled and you coat it anyway, you keep the swirls. That is why correction comes first on Level 2 and Level 3. The manufacturer's limited lifetime product warranty and our 1-year workmanship guarantee are explained on the [warranty page](/ceramic-warranty).",
      },
      {
        type: "p",
        text: "Tell us what you see in the sun: dust, dullness, or actual swirls. Those are three different bookings. Call (951) 338-9117 or start from the [packages](/packages).",
      },
    ],
  },
  {
    slug: "how-to-prepare-for-a-mobile-detail",
    title: "How to Prepare for a Mobile Detail at Home",
    seoTitle: "How to Prepare for a Mobile Detail at Home | Royal Rinse",
    excerpt:
      "You do not need a hose or an outlet. You do need a place to park, a way in if the community is gated, and a car that is not full of loose belongings.",
    ...author,
    coverImage: photo("mobile-rig-1.jpeg"),
    coverAlt: "Royal Rinse mobile detailing van stocked and open at a customer's home",
    summary:
      "Park the vehicle where the van can pull up beside it, move loose items out of the cabin, and arrange guest entry if you live behind a gate. You do not need to provide water or power.",
    takeaways: [
      "No hose and no outlet. The van is self-contained.",
      "Gated communities, including Canyon Lake, need you to arrange entry.",
      "Shade helps on a hot day. An open driveway is still workable.",
      "Pet hair removal and ozone treatment have to be requested. They are add-ons.",
    ],
    metaDescription:
      "What to do before a mobile detail: parking, gates, shade, and what you do not need to provide. Royal Rinse brings the water and the power.",
    faqs: [
      {
        question: "Do I need to wash the car before you arrive?",
        answer:
          "No. Washing is part of the service. Move loose items out of the way so we can reach the surfaces the package includes.",
      },
      {
        question: "What if my HOA restricts vendors?",
        answer:
          "Tell us when you book. If a complex does not allow the van, we would rather reschedule than arrive and get turned around.",
      },
    ],
    body: [
      {
        type: "p",
        text: "Preparation is short because the rig carries the shop. A few things on your side still decide whether the visit goes smoothly.",
      },
      { type: "h2", text: "Parking" },
      {
        type: "p",
        text: "Leave the vehicle where we can park the van beside it and open the doors. A tight garage with no room to work is a worse spot than a driveway. On a rural lot in Fallbrook or a hillside driveway in Poway, mention gates, soft ground, or a steep approach when you book.",
      },
      { type: "h2", text: "Gates and HOAs" },
      {
        type: "p",
        text: "[Canyon Lake](/service-area/canyon-lake) is gated. You arrange guest entry. We do not have a code. The same rule applies to any apartment or HOA that checks vendors. Put the instructions in the booking.",
      },
      { type: "h2", text: "Shade, heat, and water" },
      {
        type: "p",
        text: "Shade is helpful in Hemet, Menifee, and the rest of the inland summer. We can still work in an open driveway. You do not run a hose for us, and you do not need an outlet. We rinse with deionized water so the finish does not spot when the panel is hot.",
      },
      { type: "h2", text: "The cabin" },
      {
        type: "p",
        text: "Take out valuables, child seats you do not want removed, and anything you need that day. If pet hair or odor is part of the job, ask for the [pet hair](/services/interior-detailing) or ozone add-on. They are not silently included in every package.",
      },
      {
        type: "p",
        text: "Hours are 8:00 AM to 8:00 PM, seven days. [Book online](/book) or call (951) 338-9117.",
      },
    ],
  },
  {
    slug: "hemet-san-jacinto-summer-car-care",
    title: "Hemet and San Jacinto Summer Car Care: Dust, Heat, and Interior UV",
    seoTitle: "Hemet and San Jacinto Summer Car Care | Royal Rinse",
    excerpt:
      "Valley heat and dust show up on paint, trim, and interiors. What actually helps, and what a wash cannot do.",
    ...author,
    coverImage: photo("exterior-2.jpg"),
    summary:
      "Hemet and San Jacinto summers are hot and dusty. A deionized wash keeps minerals from spotting on hot paint, and an interior detail has to lift dust out of the cabin instead of wiping it around.",
    takeaways: [
      "Hot panels plus hard water spot the paint. We rinse with deionized water.",
      "Dust in the cabin is an interior job. Steam and extraction are on the higher packages.",
      "UV protection for exterior trim is part of the Gold package.",
      "A coating is multi-year protection. It is not a substitute for washing.",
    ],
    metaDescription:
      "Summer car care for Hemet and San Jacinto: valley heat, dust, interior UV, and what a mobile detail actually fixes.",
    faqs: [
      {
        question: "Do you come to both Hemet and San Jacinto?",
        answer:
          "Yes. Both cities are in our Riverside County service area. Hemet and San Jacinto each have their own page because the neighborhoods are not the same.",
      },
      {
        question: "Will a wash stop the dashboard from fading?",
        answer:
          "No. A wash does not block UV inside the cabin. Interior work cleans the surfaces. Fading that has already happened is not something a wipe-down reverses.",
      },
    ],
    body: [
      {
        type: "p",
        text: "The San Jacinto Valley runs hot, and the dust is fine. Cars in [Hemet](/service-area/hemet) and [San Jacinto](/service-area/san-jacinto) that live outside show it on the paint and in the cabin. Here is what that means for a detail, without a made-up job story.",
      },
      { type: "h2", text: "Dust on the paint" },
      {
        type: "p",
        text: "Dry-wiping a dusty car scratches the clear coat. The dust has to be washed off. We do that by hand and rinse with deionized water so the water you see drying is not full of minerals. That matters more on a hot afternoon than it does on a cool morning.",
      },
      { type: "h2", text: "Dust in the cabin" },
      {
        type: "p",
        text: "The same dust settles into carpets, vents, and along the console. Bronze includes a thorough vacuum and a wipe-down. If the dust is ground in, Platinum and Diamond add steam and extraction. Say which of those you want. We will not assume.",
      },
      { type: "h2", text: "UV on trim and dashes" },
      {
        type: "p",
        text: "Gold includes UV protection on exterior plastic trim. Interior surfaces that have already faded are cleaned, not restored to new. A ceramic coating on the paint is about the outside: gloss, water behavior, and UV on the clear coat. It does not shade the dashboard.",
      },
      { type: "h2", text: "A schedule beats a rescue" },
      {
        type: "p",
        text: "A [maintenance plan](/services/maintenance-plans) on a weekly, bi-weekly, or monthly visit keeps valley dust from becoming a once-a-year rescue. We are based in Menifee, next door. Call (951) 338-9117 and we will quote the vehicle you actually park there.",
      },
    ],
  },
  {
    slug: "california-dlse-car-wash-license",
    title: "What the California DLSE Car Wash Registration Is, and Why It Matters",
    seoTitle: "California DLSE Car Wash Registration, Explained | Royal Rinse",
    excerpt:
      "The DLSE number is the state's car wash registration. It is not insurance, and it is not a review score. Here is what to ask for.",
    ...author,
    coverImage: photo("royal-truck-1.jpeg"),
    summary:
      "A California DLSE car wash registration is the state's registration for a car wash business. Royal Rinse is registered as CW-LR-1001298512. Ask any detailer for their number, and ask separately whether they are insured and bonded.",
    takeaways: [
      "Royal Rinse's registration number is CW-LR-1001298512.",
      "Licensed, insured, and bonded are three different statements.",
      "The number belongs on the site in plain text so you do not have to hunt for it.",
      "Registration does not set the price. Our work is still quoted per vehicle.",
    ],
    metaDescription:
      "What a California DLSE car wash registration is, Royal Rinse's number, and why insurance and bonding are separate questions.",
    faqs: [
      {
        question: "What is Royal Rinse's DLSE number?",
        answer:
          "CW-LR-1001298512. Royal Rinse Mobile Detailing is licensed, insured, and bonded under that registration.",
      },
      {
        question: "Does a DLSE number mean the business is insured?",
        answer:
          "No. Registration, insurance, and bonding are separate. Ask for each one.",
      },
    ],
    body: [
      {
        type: "p",
        text: "If you are hiring someone to wash and detail a car at your house, the registration is one of the few facts you can check without taking their word for the quality of the wax.",
      },
      { type: "h2", text: "What the registration is" },
      {
        type: "p",
        text: "California's Division of Labor Standards Enforcement registers car wash businesses. Royal Rinse holds registration CW-LR-1001298512. We print that number on the site because 'licensed' with no number is not something you can verify.",
      },
      { type: "h2", text: "What it is not" },
      {
        type: "p",
        text: "It is not a star rating, not a promise about paint correction, and not proof of insurance. We are also insured and bonded. Those are additional statements, and a careful customer should want all three. The registration also does not set a price. We still quote from the vehicle's size and condition.",
      },
      { type: "h2", text: "What to ask the next detailer" },
      {
        type: "ul",
        items: [
          "What is your DLSE registration number?",
          "Are you insured, and are you bonded?",
          "Do you bring your own water and power?",
          "Who on your team does the work?",
        ],
      },
      {
        type: "p",
        text: "Our answers are on the [about page](/about) and in the footer of every page. To book, call (951) 338-9117. We are open 8:00 AM to 8:00 PM, seven days, and we are based in Menifee.",
      },
    ],
  },
  {
    slug: "fleet-washing-schedules",
    title: "Fleet Washing Schedules for Small Business Vans and Trucks",
    seoTitle: "Fleet Washing Schedules for Vans and Trucks | Royal Rinse",
    excerpt:
      "Weekly, bi-weekly, or monthly. The right cadence depends on how the vehicles are used, and the price is a quote for the fleet.",
    ...author,
    coverImage: photo("sprinter-van-1.jpeg"),
    summary:
      "Royal Rinse washes fleets on site on a weekly, bi-weekly, or monthly schedule. A maintenance wash is quicker than a full detail. The quote depends on how many vehicles you have, how big they are, and which service you want.",
    takeaways: [
      "Fleet visits happen at your lot, office, or job site.",
      "Schedules are weekly, bi-weekly, or monthly.",
      "Vehicles stay in service. Nobody drives them to a shop and back.",
      "There is no published per-vehicle price. Fleets are quoted.",
    ],
    metaDescription:
      "How to schedule fleet washing for vans and trucks in Riverside, San Bernardino, and San Diego counties. On site, quote-based, weekly to monthly.",
    faqs: [
      {
        question: "How often should a work van be washed?",
        answer:
          "It depends on how the van is used. We set fleets up weekly, bi-weekly, or monthly. A vehicle that lives on jobsites usually needs a shorter gap than one that stays on a clean lot.",
      },
      {
        question: "Do the vehicles have to come to you?",
        answer:
          "No. We come to the lot, office, or job site. The rig brings its own water and power.",
      },
    ],
    body: [
      {
        type: "p",
        text: "A small fleet does not need a complicated program. It needs a cadence you will actually keep, and a crew that comes to the vehicles instead of taking them out of service.",
      },
      { type: "h2", text: "Pick the visit, then the gap" },
      {
        type: "p",
        text: "A maintenance wash is a hand wash with wax, wheels, a light interior, and glass. A full detail takes several hours per vehicle and is the wrong default for a Tuesday morning route. Ceramic coating is for vehicles you want protected longer, and it is a longer appointment. Most fleets start with the wash and add interiors when a specific van needs it.",
      },
      { type: "h2", text: "Weekly, bi-weekly, or monthly" },
      {
        type: "p",
        text: "Those are the three schedules we already offer on [maintenance plans](/services/maintenance-plans) and on [fleet service](/fleet). Dirty jobsites and summer dust in Riverside County push people toward the shorter gap. A cleaner route can live on monthly. We will not invent a mileage rule. Tell us how the vehicles are used.",
      },
      { type: "h2", text: "What the quote is based on" },
      {
        type: "p",
        text: "Vehicle count, vehicle size, and service level. One invoice, one point of contact. We work 8:00 AM to 8:00 PM, seven days, so a visit can start early or run into the evening around your hours. The area is Riverside County, San Bernardino County, and San Diego County, from a Menifee base.",
      },
      {
        type: "p",
        text: "Call (951) 338-9117 and ask for a fleet quote. Phone is the better path for a multi-vehicle visit than the single-car booking form.",
      },
    ],
  },
];
