import type { Faq } from "@/lib/faqs"
import type { EquipmentKey } from "@/lib/equipment"

/**
 * Sohar is the yard's home city and the one place where the equipment × city
 * pages rank (Search Console, Oct–Nov 2026: Boom Loader Rental Sohar at 2.5,
 * JCB Rental Sohar at 4.1, Crane Rental Sohar at 4.6). The other cities' grid
 * pages stay noindexed; the Sohar ones are indexed and carry this extra,
 * Sohar-only copy so they are not near-copies of each other or of other cities.
 *
 * Each entry names where in Sohar the machine is used, so the page also links
 * to the Sohar neighbourhood pages in lib/areas.ts.
 */
export type SoharFocus = {
  /** Shown under "Where in Sohar" on the service page. */
  paragraphs: string[]
  /** Sohar area slugs (under /locations) most relevant to this machine. */
  areaSlugs: string[]
  faqs: Faq[]
  metaDescription: string
}

/** Every Sohar neighbourhood and industrial-area page, nearest the yard first. */
export const soharAreaSlugs = [
  "sohar-industrial-estate",
  "falaj-al-qabail",
  "sohar-city-centre",
  "al-hambar",
  "al-tareef",
  "majis",
  "sohar-freezone",
] as const

export const soharFocus: Record<EquipmentKey, SoharFocus> = {
  crane: {
    paragraphs: [
      "Most crane jobs in Sohar are industrial: installing machinery in Sohar Industrial Estate, lifts at plants and warehouses in Majis and the Freezone, and offloading heavy deliveries from trailers. In the city centre and residential areas such as Al Hambar and Al Tareef, the work is lighter but tighter — water tanks, rooftop units, precast stairs, and steel for villas and shops, often set up in a narrow street.",
      "Because the yard is in Sohar Industrial Estate, a 25 or 50 ton crane for a Sohar job usually travels a few kilometres. Same-day lifts are often possible when a crane is free, and short lifts that would not pay for a long trip still make sense here.",
    ],
    areaSlugs: ["sohar-industrial-estate", "majis", "sohar-freezone", "sohar-city-centre"],
    faqs: [
      {
        question: "Can I hire a crane for a single lift in Sohar?",
        answer:
          "Yes. Our yard is in Sohar, so short and single-lift hires are practical for Sohar sites. Send the weight, radius, and a photo of the set-up area.",
      },
      {
        question: "Which crane sizes are available in Sohar?",
        answer: "25 ton and 50 ton mobile cranes, both supplied with an operator.",
      },
    ],
    metaDescription:
      "25 & 50 ton crane rental in Sohar with operator — Industrial Estate, Majis, Freezone, city centre & Al Hambar. Same-day lifts from our Sohar yard.",
  },
  tipper: {
    paragraphs: [
      "Tippers in Sohar haul soil off new plots in Al Hambar, Al Tareef, and Falaj Al Qabail, and bring sand and aggregate in from the crushers and quarries inland. On industrial sites in the estate and the Freezone they move fill for new plots and take away site waste to the approved disposal point.",
      "Tell us whether the truck carries soil out or material in, the expected loads per day, and the haul route. Short runs inside Sohar let one tipper make many trips a day, so fewer trucks are often enough.",
    ],
    areaSlugs: ["falaj-al-qabail", "al-hambar", "al-tareef", "sohar-industrial-estate"],
    faqs: [
      {
        question: "Do tippers come with a driver in Sohar?",
        answer: "Yes. Every tipper is supplied with a driver.",
      },
      {
        question: "Can I hire a tipper for one day in Sohar?",
        answer: "Yes. Daily tipper hire is practical inside Sohar because the trucks start from our yard in the city.",
      },
    ],
    metaDescription:
      "Tipper truck rental in Sohar with driver for soil removal, sand & aggregate delivery — Al Hambar, Al Tareef, Falaj Al Qabail & industrial sites.",
  },
  "boom-loader": {
    paragraphs: [
      "Boom loaders are the most-hired machine on Sohar's villa and low-rise sites in Al Hambar, Al Tareef, and Falaj Al Qabail, lifting pallets of blocks and cement to upper floors and roofs without a crane. On factory sheds in the industrial estate they place cladding and roof sheets.",
      "A boom loader can usually be on a Sohar site the same day it is booked, and daily hire works well for one floor's block delivery at a time.",
    ],
    areaSlugs: ["al-hambar", "al-tareef", "falaj-al-qabail", "sohar-industrial-estate"],
    faqs: [
      {
        question: "Is a boom loader the same as a telehandler?",
        answer:
          "Yes. A boom loader is a telehandler: a rough-terrain machine with a telescopic arm that lifts materials on forks to height.",
      },
      {
        question: "Can I hire a boom loader for one day in Sohar?",
        answer: "Yes. Daily boom loader hire with an operator is available across Sohar.",
      },
    ],
    metaDescription:
      "Boom loader (telehandler) rental in Sohar with operator — blocks & materials to upper floors in Al Hambar, Al Tareef, Falaj Al Qabail. Same-day.",
  },
  forklift: {
    paragraphs: [
      "Forklifts from 3 to 18 ton work across Sohar's industrial areas: factories in Sohar Industrial Estate, warehouses in the Freezone, and yards in Majis. In the city centre, smaller forklifts unload containers for shops, showrooms, and building-material suppliers.",
      "From our yard on the estate, a forklift for a Sohar factory or warehouse can often arrive within hours. Monthly hire is common for warehouses; daily hire covers a breakdown or a single container.",
    ],
    areaSlugs: ["sohar-industrial-estate", "sohar-freezone", "majis", "sohar-city-centre"],
    faqs: [
      {
        question: "Which forklift sizes can I rent in Sohar?",
        answer: "Forklifts from 3 ton up to 18 ton, with or without an operator.",
      },
      {
        question: "Do you rent forklifts monthly in Sohar?",
        answer: "Yes. Monthly forklift hire is common for Sohar warehouses and factories.",
      },
    ],
    metaDescription:
      "Forklift rental in Sohar from 3 to 18 ton — factories, Freezone warehouses, Majis & city shops. Daily or monthly, with operator. Call +968 7928 8727.",
  },
  excavator: {
    paragraphs: [
      "Excavators in Sohar dig factory foundations and machine bases in Sohar Industrial Estate, basements and footings in Al Hambar and Falaj Al Qabail, and utility trenches across the city. Near the sea in Al Tareef and the Corniche, groundwater can be shallow, so deep digs may need dewatering.",
      "Tell us the dig depth, the area, and where the soil goes. We can send tippers with the excavator so spoil leaves the plot as it is dug.",
    ],
    areaSlugs: ["sohar-industrial-estate", "al-hambar", "falaj-al-qabail", "al-tareef"],
    faqs: [
      {
        question: "Can you supply tippers with an excavator in Sohar?",
        answer: "Yes. Excavators and tippers can be booked together so soil is removed as it is dug.",
      },
      {
        question: "Is groundwater a problem when digging in Sohar?",
        answer:
          "Near the coast it can be. Tell us the dig depth and location; your engineer decides whether dewatering is needed.",
      },
    ],
    metaDescription:
      "Excavator rental in Sohar with operator — foundations, basements & trenches in the Industrial Estate, Al Hambar, Falaj Al Qabail & Al Tareef.",
  },
  jcb: {
    paragraphs: [
      "The JCB backhoe loader is the everyday machine on Sohar villa plots in Al Hambar, Al Tareef, and Falaj Al Qabail: footings, backfill, levelling, and the trench for the water or power connection. In the city centre it handles small utility repairs where a bigger excavator would not fit.",
      "Most JCB jobs in Sohar are a day or a few days, and because the machine starts from our yard in the city, daily hire is practical.",
    ],
    areaSlugs: ["al-hambar", "al-tareef", "falaj-al-qabail", "sohar-city-centre"],
    faqs: [
      {
        question: "Can I hire a JCB for one day in Sohar?",
        answer: "Yes. Daily JCB hire with an operator is available across Sohar.",
      },
      {
        question: "Is a JCB enough for a villa plot in Sohar?",
        answer:
          "For most villa footings, backfill, and levelling, yes. Deep basements or rock may need an excavator.",
      },
    ],
    metaDescription:
      "JCB backhoe loader rental in Sohar with operator — villa plots in Al Hambar, Al Tareef & Falaj Al Qabail, trenches & levelling. Hire by the day.",
  },
  "wheel-loader": {
    paragraphs: [
      "Wheel loaders in Sohar load tippers on earthworks, spread fill on new plots in the industrial estate and Freezone, and keep stockpiles moving at block factories, batching plants, and material yards around the city.",
      "For a stockpile or yard job, tell us the material and the loads per day; for earthworks, the volume and the number of tippers so the loader is sized to keep them busy.",
    ],
    areaSlugs: ["sohar-industrial-estate", "sohar-freezone", "falaj-al-qabail", "majis"],
    faqs: [
      {
        question: "Do you supply wheel loaders with tippers in Sohar?",
        answer: "Yes. Wheel loaders and tippers can be booked together for earthworks and stockpile jobs.",
      },
      {
        question: "Can a wheel loader work at a material yard monthly?",
        answer: "Yes. Monthly wheel loader hire with an operator suits yards and plants in Sohar.",
      },
    ],
    metaDescription:
      "Wheel loader (shovel) rental in Sohar with operator — loading tippers, stockpiles & plot levelling in the Industrial Estate, Freezone & yards.",
  },
  "boom-lift": {
    paragraphs: [
      "Boom lifts in Sohar are used for facade and signage work on shops and showrooms in the city centre, cladding and steel on factory sheds in Sohar Industrial Estate, and maintenance at height in plants in Majis and the Freezone.",
      "Tell us the working height and how far out the work is from where the machine can stand, and whether it is on paved ground or site sand.",
      "The reason to choose a boom lift over a scissor lift is outreach. On a city-centre shop front the machine often has to stand at the kerb and reach over a canopy or a parked car; on a factory shed it may need to reach over pipework or a lower roof. A boom lift's arm goes up and out, so it can reach the work from where it is allowed to stand.",
      "Outdoor work in Sohar also means wind and heat. Boom lifts have a wind limit for the platform, so facade and signage work is best planned for calmer, cooler parts of the day, especially near the coast.",
    ],
    areaSlugs: ["sohar-city-centre", "sohar-industrial-estate", "majis", "sohar-freezone"],
    faqs: [
      {
        question: "Do you rent man lifts in Sohar?",
        answer: "Yes. Boom lifts (man lifts) are available for work at height across Sohar.",
      },
      {
        question: "Boom lift or boom loader for my Sohar job?",
        answer: "A boom lift lifts people to work at height; a boom loader lifts materials. Tell us the job and we will confirm.",
      },
      {
        question: "When do I need a boom lift instead of a scissor lift in Sohar?",
        answer:
          "When the machine cannot stand directly under the work, for example at a shop front with a canopy, over a lower roof, or across pipework. A scissor lift only goes straight up.",
      },
    ],
    metaDescription:
      "Boom lift (man lift) rental in Sohar for facades, signage, factory cladding & plant maintenance — city centre, Industrial Estate, Majis. +968 7928 8727.",
  },
  "scissor-lift": {
    paragraphs: [
      "Scissor lifts in Sohar work inside: ceilings, lighting, and ducts in shops and malls in the city centre, racking and roof work in Freezone warehouses, and MEP fit-out in new buildings in Al Hambar and Falaj Al Qabail.",
      "Tell us the working height, the floor type, and the door width on the way in, so the right size of platform is sent.",
      "A scissor lift is the right machine when the platform can stand directly under the work on a firm, level floor. Its wide deck holds two or three workers with tools and materials, so ceiling grids, cable trays and light fittings can be done in long runs without climbing down, which is why it is the usual choice in malls, showrooms and warehouse aisles.",
      "Electric models are quiet and produce no exhaust, so they can work inside occupied shops and offices. Check the floor can take the machine's weight on finished or raised floors, and that it fits through the doors and lifts on the way in.",
    ],
    areaSlugs: ["sohar-city-centre", "sohar-freezone", "al-hambar", "falaj-al-qabail"],
    faqs: [
      {
        question: "Can I rent a scissor lift for indoor fit-out in Sohar?",
        answer: "Yes. Scissor lifts are available for ceilings, MEP, and fit-out work in Sohar.",
      },
      {
        question: "Do scissor lifts work outdoors in Sohar?",
        answer: "Rough-terrain scissor lifts work outdoors; indoor electric models need level floors.",
      },
      {
        question: "How many people can work on a scissor lift platform?",
        answer:
          "Usually two or three, depending on the model and its rated platform load, which includes people, tools and materials together. Tell us your crew size and what they carry.",
      },
    ],
    metaDescription:
      "Scissor lift rental in Sohar for ceilings, MEP, fit-out & warehouse racking — city centre, Freezone, Al Hambar & Falaj Al Qabail. Call +968 7928 8727.",
  },
  bulldozer: {
    paragraphs: [
      "Bulldozers in Sohar clear and level large plots in the newer phases of the industrial estate and the Freezone, push fill on road and platform jobs, and clear farm land on the edges of the wilayat.",
      "Tell us the area, the material, and whether ripping is needed. Large earthworks usually pair the dozer with a wheel loader and tippers.",
    ],
    areaSlugs: ["sohar-industrial-estate", "sohar-freezone", "falaj-al-qabail"],
    faqs: [
      {
        question: "Do you rent bulldozers with an operator in Sohar?",
        answer: "Yes. Bulldozers are supplied with an experienced operator.",
      },
      {
        question: "Can I hire a bulldozer weekly in Sohar?",
        answer: "Yes. Weekly and monthly bulldozer hire suits plot clearing and earthworks projects.",
      },
    ],
    metaDescription:
      "Bulldozer rental in Sohar with operator for plot clearing, fill spreading & earthworks — Industrial Estate, Freezone & farm land. Call +968 7928 8727.",
  },
  "motor-grader": {
    paragraphs: [
      "Motor graders in Sohar grade new estate roads and plot platforms in the industrial estate and Freezone, finish sub-base layers on road jobs, and maintain graded tracks to farms and sites around the wilayat.",
      "Tell us the length and width to grade and the layer type, and whether rollers and water bowsers are already on site.",
    ],
    areaSlugs: ["sohar-industrial-estate", "sohar-freezone", "falaj-al-qabail"],
    faqs: [
      {
        question: "Do you rent motor graders in Sohar?",
        answer: "Yes. Motor graders with operators are available for road and platform grading in Sohar.",
      },
      {
        question: "Grader or bulldozer for my Sohar plot?",
        answer: "A bulldozer moves and roughly spreads material; a grader finishes it to an accurate level.",
      },
    ],
    metaDescription:
      "Motor grader rental in Sohar with operator for road formation, plot platforms & graded tracks — Industrial Estate, Freezone & beyond. +968 7928 8727.",
  },
  "hiab-truck": {
    paragraphs: [
      "Hiab trucks in Sohar move block pallets, steel, and pipes from suppliers to villa plots and workshops, and shift generators, tanks, and cabins between yards in the industrial estate.",
      "They suit sites with no forklift, because the truck offloads itself. The limits are weight and reach: heavy plant items, long reaches, and high lifts at the port or a factory still need a mobile crane.",
      "Before you book, check for overhead cables along the street and make sure there is firm ground for the truck's stabiliser legs. Send a photo of the drop-off point and the item's weight.",
    ],
    areaSlugs: ["sohar-industrial-estate", "sohar-city-centre", "sohar-freezone"],
    faqs: [
      { question: "Can a Hiab deliver blocks to a villa plot in Sohar?", answer: "Yes, if the truck can stand on firm ground close to the drop point and no cables cross the lifting area." },
      { question: "Can I book a Hiab in Sohar for one trip?", answer: "Yes. Short moves around Sohar can be booked per trip or per day, subject to availability." },
    ],
    metaDescription:
      "Hiab truck rental in Sohar with operator to load, carry & offload blocks, steel, generators & cabins — Industrial Estate, Freezone & city. +968 7928 8727.",
  },
  "water-tanker": {
    paragraphs: [
      "Water tankers in Sohar work on road and platform jobs in the industrial estate and Freezone, where fill has to be wetted before the roller, and on open plots where the coastal wind lifts dust.",
      "For compaction, the tanker, grader, and roller work as one team, so book them on the same schedule. Too little water leaves fill loose, and too much turns it to mud; the site engineer sets the moisture needed.",
      "Tell us where the tanker will fill up. The distance to the filling point decides how many trips it can make in a day.",
    ],
    areaSlugs: ["sohar-industrial-estate", "sohar-freezone", "falaj-al-qabail"],
    faqs: [
      { question: "Can I hire a water tanker for dust control in Sohar?", answer: "Yes. Tankers with drivers can be hired by the day, week, or month for haul roads and open plots." },
      { question: "Can the tanker be booked with a grader and roller?", answer: "Yes. Booking all three together keeps road and platform work on one schedule." },
    ],
    metaDescription:
      "Water tanker rental in Sohar with driver for dust control, compaction & construction water — Industrial Estate, Freezone & road jobs. Call +968 7928 8727.",
  },
  "bobcat": {
    paragraphs: [
      "Bobcats in Sohar work where bigger loaders do not fit: side passages of villas in Al Hambar and Falaj Al Qabail, courtyards in the city centre, and factory yards crowded with stock.",
      "Typical jobs are spreading sand before interlock paving, clearing blocks and debris at the end of a build, and moving material from the street to the back of a plot.",
      "Measure the narrowest gate before you book. If the soil has to leave the site, add a tipper so the two machines work together.",
    ],
    areaSlugs: ["al-hambar", "falaj-al-qabail", "sohar-city-centre", "sohar-industrial-estate"],
    faqs: [
      { question: "Can I rent a Bobcat for one day in Sohar?", answer: "Yes. Sohar is close to our yard, so daily hire suits small clearing and levelling jobs." },
      { question: "Will a Bobcat fit through my villa gate?", answer: "Send us the gate width and we will check it against the machine that is available." },
    ],
    metaDescription:
      "Bobcat (skid steer) rental in Sohar with operator for villa plots, clean-up, levelling & paving — Al Hambar, Falaj Al Qabail & city. +968 7928 8727.",
  },
  "roller-compactor": {
    paragraphs: [
      "Rollers in Sohar compact plot platforms and estate roads in the industrial estate and Freezone, and prepare ground for paving at villas and shops across the city.",
      "Much of the coastal strip is loose sand, which needs moisture and thin layers to compact well. Plan a grader to level, a water tanker to wet, and the roller to finish.",
      "Ask your engineer about the layer thickness and the density test before work starts, so that a finished layer does not have to be opened up again.",
    ],
    areaSlugs: ["sohar-industrial-estate", "sohar-freezone", "falaj-al-qabail"],
    faqs: [
      { question: "Do you rent road rollers in Sohar?", answer: "Yes. Roller compactors with operators can be hired for platforms, roads, and yards in Sohar." },
      { question: "Which machines should I book with a roller?", answer: "Usually a motor grader to level each layer and a water tanker to wet it. Tippers bring in the fill." },
    ],
    metaDescription:
      "Roller compactor rental in Sohar with operator for plot platforms, roads, yards & paving — Industrial Estate, Freezone & city. Call +968 7928 8727.",
  },
  "concrete-pump": {
    paragraphs: [
      "Concrete pumps in Sohar pour factory floors and foundations in the industrial estate and Freezone, and floor and roof slabs on villas and apartment buildings across the city.",
      "Timing matters more than anything else. Mixer trucks should arrive one after another, because a long gap can leave concrete setting in the pipe and a visible joint in the slab.",
      "In summer, plan an early start. Heat shortens the time you have to place and finish the concrete, and the midday work ban stops outdoor work in the afternoon.",
    ],
    areaSlugs: ["sohar-industrial-estate", "sohar-freezone", "al-hambar", "falaj-al-qabail"],
    faqs: [
      { question: "Can I hire a concrete pump for a villa slab in Sohar?", answer: "Yes. Send the slab area and thickness, the floor height, and a photo of the street, and we will confirm the pump and timing." },
      { question: "Does the pump come with ready-mix concrete?", answer: "No. You order the concrete from a ready-mix supplier, and we agree the pump timing with you." },
    ],
    metaDescription:
      "Concrete pump rental in Sohar with operator for villa slabs, factory floors & foundations — Industrial Estate, Freezone & city. Call +968 7928 8727.",
  },
}
