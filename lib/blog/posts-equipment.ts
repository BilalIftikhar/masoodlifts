import type { BlogPostInput } from "@/lib/blog/types"

/**
 * Guides chosen from the Oman keyword database (Semrush, December 2026):
 * "low bed trailer" (210/mo), "lowbed" (140), "flatbed trailer" (110), "heavy
 * equipment" (90) with its names/types variants, and "excavation method
 * statement" (40) with the excavation risk-assessment and safety variants.
 *
 * The trailer guide is informational: the yard does not hire out trailers on
 * their own, and the guide says so. No axle weights or deck sizes are quoted,
 * because they differ by trailer and a wrong figure could cause an accident.
 */
export const equipmentPosts: BlogPostInput[] = [
  {
    slug: "low-bed-vs-flatbed-trailer-vs-tipper",
    title: "Low-Bed, Flatbed or Tipper? Choosing the Right Truck for Your Load",
    seoTitle: "Low-Bed vs Flatbed Trailer vs Tipper: Which to Use",
    description:
      "Low-bed trailers carry tall, heavy machines, flatbeds carry steel and pallets, and tippers carry loose material. How to choose, and what to measure first.",
    category: "Transport",
    equipment: ["tipper", "hiab-truck", "excavator", "crane", "forklift"],
    datePublished: "2026-12-24",
    places: ["Oman", "Sohar"],
    heroImage: "/images/fleet/excavator-transport.jpg",
    heroImageAlt: "Compact excavator loaded on a trailer ready for delivery",
    content: [
      {
        type: "paragraph",
        text: "Short answer: use a low-bed trailer for tall or heavy machines such as excavators, a flatbed trailer for steel, pipes, pallets, and precast that can be lifted on and off, and a tipper for loose material such as sand, gravel, and excavated soil. The load decides the truck: how tall it is, how heavy it is, and how it gets on and off.",
      },
      {
        type: "table",
        caption: "Low-bed, flatbed, and tipper compared",
        headers: ["", "Low-bed trailer", "Flatbed trailer", "Tipper truck"],
        rows: [
          ["Best for", "Excavators, bulldozers, heavy forklifts, tall plant", "Steel, pipes, pallets, crated goods, precast", "Sand, aggregate, soil, demolition debris"],
          ["Deck", "Low, to keep tall loads under bridges and cables", "Flat and higher, open on all sides", "Enclosed body that tips to empty"],
          ["Loading", "Machine drives up ramps, or is lifted on", "Forklift from the side, or crane from above", "Excavator or wheel loader from above"],
          ["Unloading", "Machine drives off", "Forklift or crane needed at the site", "Tips its own load"],
          ["Also called", "Lowbed, low loader, لوبد", "Flat trailer, تريلة", "Dump truck, dumper, قلاب"],
        ],
      },
      { type: "heading", level: 2, text: "When You Need a Low-Bed Trailer" },
      {
        type: "paragraph",
        text: "Tracked machines such as excavators and bulldozers are not driven between sites on public roads, so they travel on a trailer. The low deck matters because height is the usual limit: an excavator that fits under a bridge on a low-bed may not fit on a standard flatbed. Heavy forklifts go the same way. A JCB backhoe loader or a mobile crane runs on road wheels and can often drive itself between nearby sites.",
      },
      { type: "heading", level: 2, text: "When a Flatbed Is Enough" },
      {
        type: "paragraph",
        text: "Steel sections, pipes, block pallets, and crated machinery suit a flatbed because the open sides let a forklift reach in and a crane lift from above. Plan the unloading as well as the trip. A flatbed that arrives at a site with no forklift or crane waits while you find one.",
      },
      { type: "heading", level: 2, text: "When to Use a Tipper" },
      {
        type: "paragraph",
        text: "Anything loose that can be loaded by bucket and dropped in a heap belongs in a tipper. Watch the weight, not only the volume: wet sand and rock can reach the truck's legal weight limit before the body looks full. For the number of trucks, work from the cycle time between the loading point and the tipping site.",
      },
      { type: "heading", level: 2, text: "What to Measure Before You Book" },
      {
        type: "list",
        items: [
          "Weight, from the machine's data plate or the supplier's packing list, not a guess.",
          "Length, width, and height, including parts that stick out such as a boom, bucket, or cab light.",
          "Pickup and drop-off points, sent as map locations.",
          "The last stretch of road: narrow lanes, soft sand, low cables, tight gates, and turning space.",
          "How the load goes on and comes off at each end.",
        ],
      },
      {
        type: "paragraph",
        text: "Loads that are wider, taller, or heavier than the normal road limits can need a permit, an escort, or set travel times. Ask the transporter to confirm the current rules with the authorities before fixing a date.",
      },
      { type: "heading", level: 2, text: "What Abdul Masood Trading Can Do" },
      {
        type: "paragraph",
        text: "We hire out tipper trucks with drivers and Hiab trucks that load themselves, and we arrange low-bed delivery for the excavators, forklifts, and other machines you rent from us. We also supply mobile cranes and forklifts to unload cargo arriving on another company's trailer. We do not list flatbed trailers for hire on their own, so check with us before planning around one.",
      },
    ],
    relatedLinks: [
      { title: "Heavy Transport Services in Oman", href: "/services/transport-services-oman" },
      { title: "Tipper & Dump Truck Rental", href: "/equipment/tipper" },
      { title: "How Many Tippers Do You Need?", href: "/blog/how-many-tippers-do-i-need" },
      { title: "Unloading a Shipping Container", href: "/blog/container-unloading-forklift-or-crane" },
    ],
    faqs: [
      {
        question: "What is a low-bed trailer used for?",
        answer:
          "Moving tall or heavy machines such as excavators, bulldozers, and large forklifts by road. Its deck sits lower than a flatbed's, which keeps the total height down.",
      },
      {
        question: "What is the difference between a low-bed and a flatbed trailer?",
        answer:
          "A low-bed has a lowered deck for tall machines that drive on by ramp. A flatbed has a higher, flat, open deck for steel, pallets, and crated goods loaded by forklift or crane.",
      },
      {
        question: "Can an excavator be carried on a flatbed?",
        answer:
          "Small excavators sometimes can. For larger ones, the height on a flatbed and the trailer's weight limit are usually the problem, so a low-bed is the normal choice. The transporter must check the weight and height first.",
      },
    ],
  },
  {
    slug: "heavy-equipment-names-types-uses",
    title: "Heavy Equipment Names, Types and Uses: An English–Arabic Guide for Oman Sites",
    seoTitle: "Heavy Equipment Names & Types in English and Arabic",
    description:
      "The main construction machines used in Oman, with English names, local Arabic names, and what each one does: excavator, JCB, shovel, tipper, crane and more.",
    category: "Equipment Guides",
    equipment: ["excavator", "jcb", "wheel-loader", "bulldozer", "motor-grader", "tipper", "boom-loader", "bobcat", "roller-compactor", "water-tanker", "hiab-truck", "concrete-pump"],
    datePublished: "2026-12-24",
    places: ["Oman"],
    heroImage: "/images/fleet/telehandler-jcb.jpg",
    heroImageAlt: "Yellow telescopic boom loader with pallet forks on a site at sunset",
    content: [
      {
        type: "paragraph",
        text: "Short answer: construction machines fall into four main groups. Earthmoving machines dig, push, and load (excavator, JCB, wheel loader, Bobcat, bulldozer, motor grader). Trucks carry material and water (tipper, Hiab, water tanker). Lifting machines raise materials (crane, forklift, boom loader). Access machines raise people (boom lift, scissor lift). The same machine often has two or three names on site, so the table below lists them side by side.",
      },
      {
        type: "table",
        caption: "Heavy equipment names in English and Arabic",
        headers: ["Machine", "Other names", "Arabic", "Main use"],
        rows: [
          ["Excavator", "Digger, Poclain", "حفارة، بوكلين", "Digging foundations and trenches, loading trucks"],
          ["Backhoe loader", "JCB", "جي سي بي", "Digging and loading on smaller sites"],
          ["Wheel loader", "Shovel, loader", "شيول، لودر", "Loading tippers from stockpiles"],
          ["Bulldozer", "Dozer", "بلدوزر", "Pushing and spreading earth, land clearing"],
          ["Motor grader", "Grader", "جريدر", "Finishing roads and platforms to level"],
          ["Tipper", "Dump truck, dumper", "قلاب", "Hauling sand, aggregate, soil, and debris"],
          ["Skid steer loader", "Bobcat", "بوبكات", "Loading and levelling in tight spaces"],
          ["Roller compactor", "Road roller", "رولر، مدحلة", "Compacting soil and road layers"],
          ["Water tanker", "Water bowser", "تنكر ماء", "Dust control and construction water"],
          ["Hiab truck", "Crane truck, boom truck", "هياب", "Loading, carrying, and offloading in one trip"],
          ["Concrete pump", "Boom pump, line pump", "مضخة خرسانة", "Placing concrete in slabs and foundations"],
          ["Mobile crane", "Truck crane", "رافعة، كرين", "Lifting steel, precast, and machinery"],
          ["Forklift", "Fork lift truck", "رافعة شوكية، فوركلفت", "Moving pallets and unloading containers"],
          ["Boom loader", "Telehandler, telescopic handler", "بوم لودر، رافعة تلسكوبية", "Placing materials on upper floors"],
          ["Boom lift", "Man lift, cherry picker", "رافعة سلة، مان لفت", "Raising workers up and out to the work"],
          ["Scissor lift", "Scissor platform", "رافعة مقصية، سيزر لفت", "Raising a crew straight up on a wide deck"],
        ],
      },
      { type: "heading", level: 2, text: "Earthmoving Equipment" },
      {
        type: "paragraph",
        text: "An excavator is the main digging machine. A JCB backhoe loader digs less but also loads, levels, and drives between nearby plots, so it suits villas and utility work. A wheel loader does not dig foundations; it scoops from a pile and fills trucks quickly. A bulldozer pushes large volumes over a distance, and a motor grader comes after it to bring the surface to an accurate level.",
      },
      { type: "heading", level: 2, text: "Lifting and Access Equipment" },
      {
        type: "paragraph",
        text: "Cranes lift heavy single items and place them at a distance. Forklifts move palletised goods on firm ground. Boom loaders carry pallets over rough ground and up to a floor slab. Boom lifts and scissor lifts are different: they carry people, not loads.",
      },
      { type: "heading", level: 2, text: "Names That Cause Mistakes on the Phone" },
      {
        type: "list",
        items: [
          "Boom loader and boom lift: the first carries materials on forks, the second carries people in a basket.",
          "Shovel: in Oman and the Gulf this usually means a wheel loader (شيول), not a hand tool or a mining shovel.",
          "JCB: a brand name, used locally for any backhoe loader. The brand also makes other machines, so describe the job as well.",
          "رافعة on its own can mean a crane, a forklift, or a lift platform. Add شوكية for a forklift or كرين for a crane.",
        ],
      },
      { type: "heading", level: 2, text: "Not Sure Which One You Need?" },
      {
        type: "paragraph",
        text: "Describe the job instead of the machine: what has to be dug, moved, or lifted, how much of it, how high or how far, and where the site is. A photo helps more than a machine name. Abdul Masood Trading rents every machine in this table from Sohar, and we will suggest the one that fits.",
      },
    ],
    relatedLinks: [
      { title: "All Equipment for Rent", href: "/equipment" },
      { title: "Excavator, JCB or Wheel Loader?", href: "/blog/excavator-vs-jcb-vs-wheel-loader" },
      { title: "Boom Lift vs Scissor Lift vs Boom Loader", href: "/blog/boom-lift-vs-scissor-lift-vs-boom-loader" },
      { title: "Types of Cranes", href: "/blog/types-of-cranes" },
    ],
    faqs: [
      {
        question: "What is a shovel machine called in English?",
        answer:
          "In Oman and the Gulf, \"shovel\" or شيول normally means a wheel loader: a machine on four large tyres with a front bucket, used to load trucks from a stockpile.",
      },
      {
        question: "Is a tipper the same as a dump truck?",
        answer:
          "In everyday use, yes. Both names describe a truck whose body tips up to empty loose material such as sand or soil. \"Tipper\" and قلاب are the common names in Oman.",
      },
      {
        question: "What are the main types of heavy equipment?",
        answer:
          "Earthmoving machines (excavator, backhoe loader, wheel loader, bulldozer, grader), trucks (tipper, Hiab, water tanker), lifting machines (crane, forklift, boom loader), and access platforms (boom lift, scissor lift).",
      },
    ],
  },
  {
    slug: "excavation-method-statement-risk-assessment",
    title: "Excavation Method Statement and Risk Assessment: What to Include",
    seoTitle: "Excavation Method Statement & Risk Assessment Guide",
    description:
      "What an excavation method statement should cover, a table of common excavation hazards and controls, and a daily checklist before anyone enters a trench.",
    category: "Site Safety",
    equipment: ["excavator", "jcb"],
    datePublished: "2026-12-24",
    places: ["Oman"],
    heroImage: "/images/fleet/excavator-transport.jpg",
    heroImageAlt: "Compact excavator loaded on a trailer ready for delivery",
    content: [
      {
        type: "paragraph",
        text: "Short answer: an excavation method statement explains, step by step, how the digging will be done safely: the location and depth, the machines, how buried services will be found, how the sides will be supported, how people get in and out, and what happens in an emergency. The risk assessment that goes with it lists each hazard and its control. Both must be written for the actual site and approved by the responsible engineer or safety officer before digging starts.",
      },
      { type: "heading", level: 2, text: "What to Put in the Method Statement" },
      {
        type: "list",
        items: [
          "Scope: what is being dug, where, how deep, how wide, and for how long.",
          "Ground: soil type, water level, and any made-up or previously dug ground.",
          "Services: drawings checked, a detection survey done, and trial pits dug by hand where cables or pipes are expected.",
          "Permits: the main contractor's permit to dig and any municipality or utility approvals the site needs.",
          "Machines: excavator or JCB, bucket type, tippers, and where each one will stand.",
          "Side protection: sloping, benching, shoring, or a trench box, chosen by a competent person.",
          "Access: ladders, edge barriers, walkways, lighting, and signs.",
          "Spoil: where it is stockpiled and where it goes.",
          "People: supervisor, operator, banksman, and their certificates.",
          "Emergency plan: contacts, rescue method, and nearest hospital.",
        ],
      },
      { type: "heading", level: 2, text: "Excavation Hazards and Controls" },
      {
        type: "table",
        caption: "Common excavation hazards and control measures",
        headers: ["Hazard", "What can happen", "Typical controls"],
        rows: [
          ["Side collapse", "People buried or crushed", "Slope, bench, shore, or use a trench box; nobody enters an unprotected trench"],
          ["Buried cables and pipes", "Electric shock, gas release, flooding", "Drawings, detection survey, hand-dug trial pits, permit to dig"],
          ["Falling in", "Serious injury to workers or the public", "Barriers, signs, lighting, covered or fenced openings"],
          ["Machine striking people", "Crushing by the bucket, tracks, or swing", "Exclusion zone, banksman, no one inside the swing area"],
          ["Machine or truck too near the edge", "Edge gives way, machine overturns", "Stop blocks, marked standing positions, spoil and vehicles kept back"],
          ["Water", "Softened sides, flooding, drowning", "Dewatering, re-inspection after rain, no work in wadis when rain is forecast"],
          ["Heat", "Heat exhaustion", "Water, shade, breaks, and work outside the summer midday ban hours"],
        ],
      },
      { type: "heading", level: 2, text: "How Deep Before Support Is Needed?" },
      {
        type: "paragraph",
        text: "There is no depth that is automatically safe, because loose sand can collapse in a shallow trench. As a widely used reference, the United States safety regulator OSHA calls for a protective system in trenches 5 feet (about 1.5 metres) deep or more unless the dig is entirely in stable rock, and for spoil to be kept at least 2 feet (about 0.6 metres) from the edge. Your project may set stricter limits, so follow the site's own rules and Omani requirements.",
      },
      { type: "heading", level: 2, text: "Daily Checklist Before Anyone Enters" },
      {
        type: "list",
        items: [
          "A competent person has inspected the excavation today, and again after rain or any change.",
          "No cracks along the edge, bulging sides, or fallen soil.",
          "Support is in place and undamaged.",
          "Spoil, materials, and vehicles are back from the edge.",
          "Ladder is secured and close to where people are working.",
          "Barriers, signs, and lights are in place.",
          "No standing water.",
          "The machine has been checked, and the operator and banksman have agreed signals.",
        ],
      },
      { type: "heading", level: 2, text: "What Your Equipment Supplier Should Give You" },
      {
        type: "paragraph",
        text: "Safety officers usually ask for the machine's documents and the operator's card before the machine enters the site. Request them when you book, not on delivery day. Tell the supplier the dig depth, the ground, and the space available, because these decide whether a JCB is enough or an excavator is needed. This guide is general information, not a finished method statement for your site.",
      },
    ],
    relatedLinks: [
      { title: "Excavator Rental in Oman", href: "/equipment/excavator" },
      { title: "JCB Rental in Oman", href: "/equipment/jcb-backhoe-loader" },
      { title: "Crane and Forklift Paperwork on Oman Sites", href: "/blog/crane-forklift-site-documents-oman" },
      { title: "Oman's Summer Midday Work Ban", href: "/blog/oman-midday-work-ban-equipment-hire" },
    ],
    faqs: [
      {
        question: "What is an excavation method statement?",
        answer:
          "A document that describes step by step how an excavation will be carried out safely, including the depth, machines, buried services, side protection, access, and emergency plan. It is submitted with a risk assessment for approval before digging starts.",
      },
      {
        question: "What are the main hazards of excavation?",
        answer:
          "Collapse of the sides, striking buried cables or pipes, people falling in, being hit by the machine, vehicles too close to the edge, water, and heat.",
      },
      {
        question: "How often should an excavation be inspected?",
        answer:
          "By a competent person before each shift, and again after rain or any event that could affect the ground. The project's safety plan may ask for more.",
      },
    ],
  },
]
