import type { Faq } from "@/lib/faqs"

/**
 * The seven equipment categories printed on the company letterhead, plus the
 * machines the client has added since. This is
 * the canonical fleet list: the homepage, /equipment pages, service × city
 * pages, contact form, schema, and llms.txt all read from it.
 *
 * Capacities and model details are deliberately left out of the copy until the
 * owner confirms the actual fleet — only the 3 to 18 ton forklift range is
 * stated. When confirming, add specifics to `fleetItems` rather than inventing
 * them in page components.
 *
 * TODO (owner): replace the stock photos with real fleet photos, and add photos
 * for the three categories that currently render an icon panel (tipper, JCB,
 * wheel loader). Drop them in public/images/fleet/ and set `image`/`imageAlt`.
 */

export type EquipmentKey =
  | "crane"
  | "tipper"
  | "boom-loader"
  | "forklift"
  | "excavator"
  | "jcb"
  | "wheel-loader"
  | "boom-lift"
  | "scissor-lift"
  | "bulldozer"
  | "motor-grader"
  | "hiab-truck"
  | "water-tanker"
  | "bobcat"
  | "roller-compactor"
  | "concrete-pump"

export type EquipmentIcon = "crane" | "truck" | "boom" | "forklift" | "excavator" | "tractor" | "loader" | "lift"

export type EquipmentType = {
  key: EquipmentKey
  /** Spec page: /equipment/{slug} */
  slug: string
  href: string
  /** Service × city URL prefix: /services/{slugBase}-{city} */
  slugBase: string
  /** Title-case label, as on the letterhead. */
  label: string
  labelAr: string
  /** Singular noun, mid-sentence. */
  noun: string
  nounPlural: string
  /** Short badge shown on cards. */
  tag: string
  /** One-line card description. */
  summary: string
  /**
   * <title> for the spec page, worded the way people search in Search Console
   * ("wheel loader for rent oman", "rent jcb"). Falls back to "{label} Rental in Oman".
   */
  metaTitle?: string
  /** Meta description for the spec page; falls back to the summary. */
  metaDescription?: string
  /** Spec-page intro. */
  overview: string
  /** The job this machine actually does — used mid-sentence in generated copy. */
  useCase: string
  image?: string
  /** Describes what the photo actually shows. */
  imageAlt?: string
  icon: EquipmentIcon
  applications: { title: string; description: string }[]
  fleetItems: string[]
  /** Capacity classes within the confirmed range, and what each is typically hired for. */
  capacityGuide?: {
    intro: string
    headers: string[]
    rows: string[][]
    note: string
  }
  /** What the customer should tell us to get an accurate quote. */
  quoteChecklist: string[]
  faqs: Faq[]
  /**
   * false for machines added after the equipment × city grid was retired
   * (lib/service-areas.ts). They get one national page that links to the
   * location hubs instead of six noindexed city pages.
   */
  cityPages?: false
}

export const equipmentTypes: EquipmentType[] = [
  {
    key: "crane",
    slug: "crane",
    href: "/equipment/crane",
    slugBase: "crane-rental",
    label: "Crane",
    labelAr: "رافعة",
    noun: "crane",
    nounPlural: "cranes",
    tag: "25 & 50 Ton",
    summary: "25 and 50 ton mobile crane hire with operator for steel, precast, plant installation, and machinery moves.",
    metaTitle: "Crane Rental in Oman: 25 & 50 Ton Mobile Cranes",
    metaDescription:
      "25 and 50 ton mobile crane rental with operator in Sohar, Muscat & all of Oman — steel, precast, plant installation & offloading. Quote: +968 7928 8727.",
    overview:
      "25 ton and 50 ton mobile crane rental for construction, industrial, and civil works across Oman. We match the crane to the heaviest load, the lift radius, and the ground at your site, and supply it with an experienced operator so the lift is planned before the crane arrives.",
    useCase: "lifting steel, precast, plant, and machinery into position",
    image: "/images/mobile-crane.jpeg",
    imageAlt: "Yellow all-terrain mobile crane with its boom retracted",
    icon: "crane",
    applications: [
      {
        title: "Structural & Precast Erection",
        description: "Setting steel columns, beams, precast panels, and roof trusses on building and warehouse projects.",
      },
      {
        title: "Plant & Machinery Installation",
        description: "Placing generators, transformers, tanks, and production equipment on plinths inside industrial estates.",
      },
      {
        title: "Loading & Unloading",
        description: "Offloading heavy deliveries from trailers and moving machinery between yards, sites, and port laydown areas.",
      },
    ],
    fleetItems: [
      "25 ton and 50 ton mobile cranes, matched to the load weight and lift radius",
      "Experienced crane operator supplied with the machine",
      "Rigging and lifting accessories arranged on request",
      "Load charts and inspection certificates for your safety officer",
      "Hourly, daily, weekly, or monthly hire",
    ],
    capacityGuide: {
      intro:
        "Our cranes are 25 ton and 50 ton mobile cranes. The rated figure is what the crane lifts close in; the further out the load goes, the less it can lift, so the radius matters as much as the weight.",
      headers: ["Crane", "Typical lifts", "Where it is usually hired"],
      rows: [
        ["25 ton", "Offloading trailers, generators and AC units, light steel, small precast items", "Factories, warehouses, villa and low-rise projects, maintenance work"],
        ["50 ton", "Heavier steel and precast, tanks, transformers, plant items, lifts at longer radius", "Industrial estates, port laydown areas, plant installation and shutdowns"],
      ],
      note: "Send the heaviest load, its distance from where the crane can stand, and the lift height. The operator checks the lift against the crane's load chart before it is booked, so you do not pay for a bigger crane than the job needs.",
    },
    quoteChecklist: [
      "Heaviest single load (tonnes) and its dimensions",
      "Distance from the crane position to the load's final position",
      "Ground conditions where the crane will set up",
      "Site location and access restrictions (gates, overhead lines)",
      "Number of lifts or hire duration",
    ],
    faqs: [
      {
        question: "What is a mobile crane?",
        answer:
          "A mobile crane is a crane mounted on a wheeled truck chassis that drives to site on the road, sets up on outriggers, and lifts with a telescopic boom. Unlike a tower crane it needs no assembly, so it suits single lifts and short hires. Abdul Masood Trading rents 25 and 50 ton mobile cranes with operators across Oman.",
      },
      {
        question: "Do you supply the crane with an operator?",
        answer:
          "Yes. Our cranes are hired with an operator who knows the machine. Tell us about the lift beforehand so the operator arrives with the right configuration and rigging.",
      },
      {
        question: "What information do you need to size a crane?",
        answer:
          "The heaviest load, how far it has to travel from the crane's centre (the radius), the lift height, and the ground where the crane will stand. With those, we can specify a crane that lifts the load safely without paying for more capacity than you need.",
      },
      {
        question: "Can I hire a crane for a single lift?",
        answer:
          "Yes. Short hires for one-off lifts, such as offloading a delivery or placing a unit on a roof, are common. Longer daily and monthly hire is available for ongoing project work.",
      },
    ],
  },
  {
    key: "tipper",
    slug: "tipper",
    href: "/equipment/tipper",
    slugBase: "tipper-rental",
    label: "Tipper",
    labelAr: "قلاب",
    noun: "tipper truck",
    nounPlural: "tipper trucks",
    tag: "Haulage",
    summary: "Tipper truck hire with driver for sand, aggregate, excavated soil, and site waste.",
    metaTitle: "Tipper & Dump Truck for Rent in Oman with Driver",
    metaDescription:
      "Tipper (dump truck) rental with driver in Sohar, Muscat & across Oman for sand, aggregate, soil & site waste. Daily or monthly hire. Call +968 7928 8727.",
    overview:
      "Tipper truck rental for earthworks, road works, and construction sites across Oman. Our tippers, also called dump trucks or dumpers, move excavated material off site, bring in sand, gravel, and aggregate, and haul debris to approved disposal points, all with a licensed driver.",
    useCase: "hauling sand, aggregate, excavated soil, and site waste",
    icon: "truck",
    applications: [
      {
        title: "Earthworks & Excavation",
        description: "Removing spoil from basements, foundations, and trenches as the excavator loads it.",
      },
      {
        title: "Material Delivery",
        description: "Bringing sand, gravel, crusher run, and aggregate from the quarry or supplier to site.",
      },
      {
        title: "Site Clearance",
        description: "Hauling demolition debris and construction waste to approved disposal areas.",
      },
    ],
    fleetItems: [
      "Tipper trucks with licensed drivers",
      "Paired with our excavators, JCBs, and wheel loaders for a full earthmoving package",
      "Per-trip, daily, or monthly hire",
      "Multiple trucks for continuous haul cycles",
    ],
    quoteChecklist: [
      "Type of material and approximate volume",
      "Pickup and drop-off locations",
      "Number of trucks or trips per day",
      "Loading equipment on site (or whether you need ours)",
      "Start date and duration",
    ],
    faqs: [
      {
        question: "Is a tipper the same as a dump truck?",
        answer:
          "In everyday use, yes. Tipper, dump truck, and dumper all describe a truck whose body tips up to empty sand, gravel, soil, or debris. Tipper is the common name in Oman.",
      },
      {
        question: "Do your tippers come with a driver?",
        answer: "Yes. Every tipper is hired with a licensed driver familiar with site work and haul routes.",
      },
      {
        question: "Can you supply the excavator or loader as well?",
        answer:
          "Yes. We rent excavators, JCB backhoe loaders, and wheel loaders alongside our tippers, so one call covers both loading and haulage and the machines work to one schedule.",
      },
      {
        question: "Do you charge per trip or per day?",
        answer:
          "Both are possible. Short, defined jobs are often priced per trip; ongoing earthworks usually work out better on a daily or monthly rate. Tell us the volume and distance and we will quote the option that suits.",
      },
    ],
  },
  {
    key: "boom-loader",
    slug: "boom-loader",
    href: "/equipment/boom-loader",
    slugBase: "boom-loader-rental",
    label: "Boom Loader",
    labelAr: "رافعة تلسكوبية",
    noun: "boom loader",
    nounPlural: "boom loaders",
    tag: "Lift & Reach",
    summary: "Telescopic boom loaders for lifting pallets and material to height across rough ground.",
    metaTitle: "Boom Loader (Telehandler) for Rent in Oman with Operator",
    metaDescription:
      "Boom loader for rent in Oman with operator: lifts blocks and pallets to upper floors on rough ground. Daily or monthly, delivered across Oman from Sohar.",
    overview:
      "Boom loader (telehandler) rental for construction sites across Oman. A boom loader lifts palletised blocks, rebar, and formwork to upper floors and over obstacles on unmade ground, where a forklift cannot reach and a crane is more than the job needs.",
    useCase: "lifting pallets and material to height and reach across rough ground",
    image: "/images/fleet/telehandler-jcb.jpg",
    imageAlt: "Yellow telescopic boom loader with pallet forks on a site at sunset",
    icon: "boom",
    applications: [
      {
        title: "Block & Material Placement",
        description: "Lifting palletised blocks, cement, and tiles onto slabs and scaffold loading bays.",
      },
      {
        title: "Rough-Terrain Handling",
        description: "Moving material around unmade ground, sand, and gravel where standard forklifts struggle.",
      },
      {
        title: "Formwork & Rebar",
        description: "Handling shuttering, rebar bundles, and steel sections during structural works.",
      },
    ],
    fleetItems: [
      "Telescopic boom loaders with pallet forks",
      "Rough-terrain tyres for unmade site ground",
      "Operator supplied with the machine",
      "Daily, weekly, and monthly hire",
    ],
    quoteChecklist: [
      "Heaviest load and the height it must reach",
      "How far forward the load must be placed (reach)",
      "Ground conditions on site",
      "Hire duration",
    ],
    faqs: [
      {
        question: "What is a boom loader?",
        answer:
          "A boom loader, also called a telehandler or telescopic handler, is a rough-terrain machine with a telescopic arm that lifts pallets and materials up and forward, for example onto an upper floor or over a wall. It is used on construction sites for blocks, cement, rebar, and formwork.",
      },
      {
        question: "What is the difference between a boom loader and a forklift?",
        answer:
          "A boom loader has a telescopic arm that extends up and forward, so it can place loads on upper floors and over obstacles. A standard forklift lifts straight up and works best on firm, level ground such as yards and warehouses.",
      },
      {
        question: "Is a boom loader the same as a telehandler?",
        answer:
          "Yes. \"Boom loader\" is the common name in Oman and the Gulf for what is also called a telehandler or telescopic handler.",
      },
      {
        question: "Can a boom loader work on sand and gravel?",
        answer:
          "Yes. Boom loaders run on large rough-terrain tyres and are built for unmade site ground. Tell us about soft or sloping ground in advance so we can advise on safe working.",
      },
    ],
  },
  {
    key: "forklift",
    slug: "forklift",
    href: "/equipment/forklift",
    slugBase: "forklift-rental",
    label: "3–18 Ton Forklift",
    labelAr: "رافعة شوكية ٣–١٨ طن",
    noun: "forklift",
    nounPlural: "forklifts",
    tag: "3 to 18 Ton Capacity",
    summary: "3 to 18 ton forklift hire for warehouses, yards, container loading, and site material handling.",
    metaTitle: "Forklift for Rent in Oman: 3 to 18 Ton",
    metaDescription:
      "Forklift rental from 3 to 18 ton in Sohar, Muscat & across Oman for warehouses, containers, steel & machinery, with operator. Call +968 7928 8727.",
    overview:
      "3 to 18 ton forklift rental for warehouses, logistics yards, factories, and construction sites across Oman. The 3 ton class handles most palletised goods, container stuffing and unstuffing, and general material movement on firm ground, while the larger machines up to 18 ton move heavy machinery, steel, and oversized loads.",
    useCase: "pallet handling, container loading, and moving material around yards and warehouses",
    image: "/images/fleet/forklift-warehouse.jpg",
    imageAlt: "Counterbalance forklift inside an empty warehouse",
    icon: "forklift",
    applications: [
      {
        title: "Warehouse Operations",
        description: "Loading racks, moving pallets, and handling inbound and outbound goods.",
      },
      {
        title: "Container Loading",
        description: "Stuffing and unstuffing containers at freezone warehouses and logistics yards.",
      },
      {
        title: "Site Logistics",
        description: "Unloading deliveries and moving materials around site compounds and laydown areas.",
      },
    ],
    fleetItems: [
      "Forklifts from 3 ton up to 18 ton capacity",
      "With operator, or self-operated by your licensed staff",
      "Short-term cover for peaks, breakdowns, and stock counts",
      "Daily, weekly, and monthly hire",
    ],
    capacityGuide: {
      intro:
        "We rent forklifts from 3 ton up to 18 ton. Use this guide to see which capacity class usually fits the load, then send us the details and we will confirm the machine.",
      headers: ["Capacity class", "Typical loads", "Where it is usually hired"],
      rows: [
        ["3 ton", "Standard pallets, cartons, bagged goods, light general cargo", "Warehouses, Freezone units, container stuffing and unstuffing"],
        ["5 ton", "Heavy pallets, block and tile packs, drums, small machinery", "Building material yards, factories, site stores"],
        ["7 to 10 ton", "Steel bundles, pipes, coils, crated machinery, precast items", "Fabrication yards, steel stockists, industrial plants"],
        ["16 to 18 ton", "Heavy machinery, large fabrications, long or oversized loads", "Port laydown areas, heavy industry, project logistics yards"],
      ],
      note: "A forklift's rated capacity falls as the load centre moves out or the lift gets higher, so a long or bulky load can need a bigger machine than its weight suggests. Tell us the weight, the dimensions, and the lift height.",
    },
    quoteChecklist: [
      "Heaviest pallet or load weight",
      "Lift height needed (rack level or truck bed)",
      "Indoor or outdoor use, and floor surface",
      "Whether you need an operator",
      "Hire duration",
    ],
    faqs: [
      {
        question: "Which forklift capacity do I need?",
        answer:
          "We rent forklifts from 3 ton up to 18 ton. A 3 ton forklift handles most palletised goods and general cargo; heavier machinery, steel, and oversized loads need a larger machine. Rated capacity reduces as loads get higher or longer, so tell us the heaviest load and the lift height and we will confirm the right machine.",
      },
      {
        question: "Can I hire a forklift without an operator?",
        answer:
          "Yes, if your staff hold the required licence to operate a forklift. Otherwise we supply the forklift with our operator.",
      },
      {
        question: "Can a forklift load and unload containers?",
        answer:
          "Yes. The 3 ton class is commonly used for container stuffing and unstuffing. Let us know if you need to drive inside the container so we can check mast height and clearance.",
      },
      {
        question: "Do you rent heavy forklifts above 10 ton?",
        answer:
          "Yes. Our forklift range goes up to 18 ton for heavy machinery, steel, and oversized loads. Heavy forklifts are moved to site on a low-bed trailer, so share the site location and access when you ask for a quote.",
      },
      {
        question: "How long can I hire a forklift for?",
        answer:
          "Daily, weekly, or monthly. Short hires suit shipment peaks, stock counts, and breakdown cover; monthly hire is the usual choice for projects and for sites far from Sohar such as Duqm and Salalah.",
      },
    ],
  },
  {
    key: "excavator",
    slug: "excavator",
    href: "/equipment/excavator",
    slugBase: "excavator-rental",
    label: "Excavator",
    labelAr: "حفارة",
    noun: "excavator",
    nounPlural: "excavators",
    tag: "Earthmoving",
    summary: "Excavator hire with operator for foundations, trenching, utilities, and truck loading.",
    metaTitle: "Excavator for Rent in Oman",
    metaDescription:
      "Excavator rental with operator in Sohar, Muscat & all of Oman for foundations, trenching, roads & truck loading. Daily to monthly hire.",
    overview:
      "Excavator rental for construction, infrastructure, and civil works across Oman. Our excavators dig foundations and basements, cut trenches for utilities and drainage, and load tippers, supplied with an operator who works to your site engineer's levels.",
    useCase: "digging foundations, trenches, and utility runs and loading trucks",
    image: "/images/fleet/excavator-transport.jpg",
    imageAlt: "Compact excavator loaded on a trailer ready for delivery",
    icon: "excavator",
    applications: [
      {
        title: "Foundations & Basements",
        description: "Bulk excavation for building foundations, basements, and tank pits.",
      },
      {
        title: "Trenching & Utilities",
        description: "Trenches for water, drainage, power, and telecom lines on roads and plots.",
      },
      {
        title: "Loading & Site Preparation",
        description: "Loading tippers, clearing plots, and shaping ground ahead of construction.",
      },
    ],
    fleetItems: [
      "Excavators with experienced operators",
      "Bucket options matched to the digging job",
      "Paired with tippers for continuous spoil removal",
      "Daily, weekly, and monthly hire",
    ],
    quoteChecklist: [
      "Type of work (bulk dig, trenching, loading, demolition)",
      "Dig depth and ground type (sand, gravel, rock)",
      "Site access width and any overhead obstructions",
      "Whether you need tippers to remove spoil",
      "Hire duration",
    ],
    faqs: [
      {
        question: "Do your excavators come with an operator?",
        answer:
          "Yes. Excavators are hired with an experienced operator who can work to your site engineer's levels and set-out.",
      },
      {
        question: "Should I hire an excavator or a JCB?",
        answer:
          "An excavator digs deeper and moves more material, which suits bulk excavation and deep trenches. A JCB backhoe loader is more versatile on smaller jobs because it can dig, backfill, and load, and it travels between sites on the road. Tell us the job and we will recommend one.",
      },
      {
        question: "Can you also supply tippers to remove the soil?",
        answer:
          "Yes. We rent tipper trucks alongside our excavators, so digging and haulage run on one schedule under one supplier.",
      },
    ],
  },
  {
    key: "jcb",
    slug: "jcb-backhoe-loader",
    href: "/equipment/jcb-backhoe-loader",
    slugBase: "jcb-rental",
    label: "JCB",
    labelAr: "جي سي بي",
    noun: "JCB backhoe loader",
    nounPlural: "JCB backhoe loaders",
    tag: "Backhoe Loader",
    summary: "JCB backhoe loader hire for trenching, backfilling, loading, and site levelling.",
    metaTitle: "JCB for Rent in Oman (Backhoe Loader Hire)",
    metaDescription:
      "JCB backhoe loader rental with operator in Sohar, Muscat & across Oman for digging, backfilling & levelling. Hire by the day. Call +968 7928 8727.",
    overview:
      "JCB backhoe loader rental for construction, utilities, and municipal works across Oman. A JCB digs with the rear backhoe and loads, backfills, and levels with the front bucket, so one machine and one operator cover several tasks on smaller sites.",
    useCase: "trenching, backfilling, loading, and site levelling with one machine",
    icon: "tractor",
    applications: [
      {
        title: "Trenching & Backfilling",
        description: "Digging service trenches and backfilling them once pipes and cables are laid.",
      },
      {
        title: "Site Levelling",
        description: "Spreading and levelling fill material and cleaning up plots between trades.",
      },
      {
        title: "Loading & Clean-Up",
        description: "Loading tippers with debris and moving material around the site.",
      },
    ],
    fleetItems: [
      "JCB backhoe loaders with operators",
      "Front loading bucket and rear digging bucket",
      "Drives between nearby sites without a low-bed trailer",
      "Hourly, daily, and monthly hire",
    ],
    quoteChecklist: [
      "Tasks needed (digging, loading, backfilling, levelling)",
      "Trench depth and ground type",
      "Site location",
      "Hire duration",
    ],
    faqs: [
      {
        question: "What is a JCB?",
        answer:
          "In Oman, \"JCB\" usually means a backhoe loader: a tractor-type machine with a loading bucket at the front and a digging arm at the back. The name comes from the best-known manufacturer.",
      },
      {
        question: "Is a JCB good for small construction sites?",
        answer:
          "Yes. A JCB is compact, drives on the road between sites, and does the work of a small excavator and a small loader, which makes it cost-effective on villa plots, utilities, and maintenance works.",
      },
      {
        question: "Can I hire a JCB by the hour?",
        answer:
          "Short hires are available for small jobs. For ongoing work, daily and monthly rates are better value. Tell us the scope and we will suggest the right basis.",
      },
    ],
  },
  {
    key: "wheel-loader",
    slug: "wheel-loader",
    href: "/equipment/wheel-loader",
    slugBase: "wheel-loader-rental",
    label: "Wheel Loader",
    labelAr: "شيول",
    noun: "wheel loader",
    nounPlural: "wheel loaders",
    tag: "Bulk Loading",
    summary: "Wheel loader (shovel) hire for loading tippers, stockpiling, and moving bulk material.",
    metaTitle: "Wheel Loader for Rent in Oman (Shovel Hire)",
    metaDescription:
      "Wheel loader (shovel) rental with operator in Muscat, Sohar & all of Oman for loading tippers, stockpiles & site grading. Call +968 7928 8727.",
    overview:
      "Wheel loader rental for quarries, crusher yards, batching plants, road works, and large construction sites across Oman. A wheel loader moves large volumes of sand, aggregate, and fill quickly, whether it is loading trucks, building stockpiles, or feeding plant.",
    useCase: "loading tippers, stockpiling aggregate, and moving bulk material",
    icon: "loader",
    applications: [
      {
        title: "Truck Loading",
        description: "Fast loading of tippers with sand, aggregate, and excavated material.",
      },
      {
        title: "Stockpile Management",
        description: "Building and turning stockpiles at crusher yards, batching plants, and laydown areas.",
      },
      {
        title: "Site Grading & Clearance",
        description: "Spreading fill, clearing plots, and moving bulk material across large sites.",
      },
    ],
    fleetItems: [
      "Wheel loaders with operators",
      "Paired with tippers for full load-and-haul packages",
      "Daily, weekly, and monthly hire",
    ],
    quoteChecklist: [
      "Material type and daily volume to move",
      "Whether you are loading trucks, stockpiling, or feeding plant",
      "Site location and ground conditions",
      "Hire duration",
    ],
    faqs: [
      {
        question: "Is a wheel loader the same as a shovel?",
        answer:
          "Yes. On sites in Oman a wheel loader is often called a \"shovel\". It is a four-wheel machine with a large front bucket for moving and loading bulk material.",
      },
      {
        question: "When should I choose a wheel loader over a JCB?",
        answer:
          "Choose a wheel loader when the main job is moving or loading large volumes of loose material. A JCB suits sites that need a bit of everything, including digging.",
      },
      {
        question: "Can you supply tippers with the wheel loader?",
        answer: "Yes. We rent tippers alongside our wheel loaders so loading and haulage run as one package.",
      },
    ],
  },
  // ------------------------------------------------------------------
  // Added November 2026 after Search Console showed impressions for these
  // machines (owner confirmed they can be supplied). Sizes and models are not
  // confirmed yet, so the copy names no heights, tonnages, or brands — add
  // them to `fleetItems` once the owner confirms the fleet.
  {
    key: "boom-lift",
    slug: "boom-lift",
    href: "/equipment/boom-lift",
    slugBase: "boom-lift-rental",
    label: "Boom Lift",
    labelAr: "رافعة سلة",
    noun: "boom lift",
    nounPlural: "boom lifts",
    tag: "Access at Height",
    summary: "Telescopic and articulating boom lift (man lift) hire for safe work at height.",
    metaTitle: "Boom Lift & Man Lift Rental in Oman (Cherry Picker)",
    metaDescription:
      "Telescopic and articulating boom lift rental in Oman for work at height: cladding, steel, maintenance & installation. Sohar, Muscat & all Oman.",
    overview:
      "Boom lift rental for work at height across Oman. A boom lift — also called a man lift, cherry picker, or aerial work platform — carries workers and their tools in a basket on a telescopic or articulating arm, reaching up and out over obstacles to facades, steelwork, ceilings, signage, and plant.",
    useCase: "lifting workers and tools to height in a platform basket",
    icon: "lift",
    cityPages: false,
    applications: [
      {
        title: "Facade & Cladding Work",
        description: "Fixing cladding, glazing, and signage on building faces and warehouse walls.",
      },
      {
        title: "Steel & MEP Installation",
        description: "Bolting steelwork and running ducts, pipes, and cable trays at height in sheds and plants.",
      },
      {
        title: "Maintenance & Inspection",
        description: "Reaching lights, roofs, tanks, and plant for planned maintenance and shutdowns.",
      },
    ],
    fleetItems: [
      "Telescopic boom lifts for maximum height and outreach",
      "Articulating boom lifts for reaching up and over obstacles",
      "Operator or trained basket crew arranged on request",
      "Daily, weekly, and monthly hire",
    ],
    quoteChecklist: [
      "Working height and how far out the platform must reach",
      "Number of people and the weight of tools and materials in the basket",
      "Indoor or outdoor, and the ground or floor conditions",
      "Site location and hire duration",
    ],
    faqs: [
      {
        question: "What is a boom lift?",
        answer:
          "A boom lift is a mobile elevating work platform: a basket for workers on the end of a telescopic or articulating arm. It lifts people, not loads, and is also called a man lift or cherry picker.",
      },
      {
        question: "What is the difference between a boom lift and a boom loader?",
        answer:
          "A boom lift carries people in a basket to work at height. A boom loader (telehandler) carries materials on forks. Abdul Masood Trading rents both.",
      },
      {
        question: "Telescopic or articulating boom lift — which do I need?",
        answer:
          "A telescopic boom lift reaches the greatest height and outreach in a straight line. An articulating boom lift has a jointed arm that goes up and over obstacles such as pipe racks or roof edges.",
      },
      {
        question: "Can a boom lift work on uneven ground?",
        answer:
          "Rough-terrain boom lifts are built for site ground, but the machine must be set up within its slope limits. Tell us about the ground so we send the right machine.",
      },
    ],
  },
  {
    key: "scissor-lift",
    slug: "scissor-lift",
    href: "/equipment/scissor-lift",
    slugBase: "scissor-lift-rental",
    label: "Scissor Lift",
    labelAr: "رافعة مقصية",
    noun: "scissor lift",
    nounPlural: "scissor lifts",
    tag: "Platform Access",
    summary: "Scissor lift hire for straight-up access with a wide platform, indoors and on site.",
    metaTitle: "Scissor Lift Rental in Oman (Hire by Day or Month)",
    metaDescription:
      "Scissor lift rental in Oman for ceilings, MEP, fit-out, warehouses & maintenance — electric and rough-terrain. Sohar, Muscat & across Oman.",
    overview:
      "Scissor lift rental for fit-out, MEP, warehouse, and maintenance work across Oman. A scissor lift raises a wide platform straight up on a folding scissor mechanism, so a crew can work across a ceiling or wall with tools and materials beside them.",
    useCase: "raising a crew and materials straight up on a wide work platform",
    icon: "lift",
    cityPages: false,
    applications: [
      {
        title: "Ceilings & MEP",
        description: "Installing ceilings, lighting, ducts, sprinklers, and cable trays inside buildings.",
      },
      {
        title: "Warehouse & Racking",
        description: "Fitting and maintaining racking, lights, and roofs in warehouses and factories.",
      },
      {
        title: "Fit-Out & Painting",
        description: "Painting, finishing, and fixing work across walls and high ceilings.",
      },
    ],
    fleetItems: [
      "Electric scissor lifts for indoor work on finished floors",
      "Rough-terrain scissor lifts for outdoor and site use",
      "Operator or trained crew arranged on request",
      "Daily, weekly, and monthly hire",
    ],
    quoteChecklist: [
      "Working height needed",
      "Indoor or outdoor, and the floor or ground conditions",
      "Door widths and floor loading on the route in",
      "Site location and hire duration",
    ],
    faqs: [
      {
        question: "What is a scissor lift used for?",
        answer:
          "Work at height that is directly above the machine: ceilings, lighting, ducts, racking, and painting. The wide platform holds a crew and their materials.",
      },
      {
        question: "Scissor lift or boom lift?",
        answer:
          "Choose a scissor lift when the work is straight up and you need platform space. Choose a boom lift when you have to reach out or over obstacles.",
      },
      {
        question: "Can a scissor lift be used outdoors?",
        answer:
          "Rough-terrain scissor lifts are made for outdoor site use. Electric slab scissor lifts are for indoor, level floors. Tell us where it will work.",
      },
    ],
  },
  {
    key: "bulldozer",
    slug: "bulldozer",
    href: "/equipment/bulldozer",
    slugBase: "bulldozer-rental",
    label: "Bulldozer",
    labelAr: "بلدوزر",
    noun: "bulldozer",
    nounPlural: "bulldozers",
    tag: "Push & Clear",
    summary: "Bulldozer (dozer) hire with operator for land clearing, pushing fill, and rough grading.",
    metaTitle: "Bulldozer for Rent in Oman (Dozer Hire with Operator)",
    metaDescription:
      "Bulldozer rental with operator in Oman for land clearing, pushing and spreading fill, road formation & rough grading. Sohar, Muscat & all Oman.",
    overview:
      "Bulldozer rental for earthworks, road projects, quarries, and land development across Oman. A bulldozer, or dozer, is a tracked machine with a heavy front blade that pushes, spreads, and levels large volumes of soil, sand, and rock, often with a rear ripper for hard ground.",
    useCase: "pushing, spreading, and rough-levelling large volumes of earth",
    icon: "tractor",
    cityPages: false,
    applications: [
      {
        title: "Land Clearing",
        description: "Clearing scrub, rock, and debris from plots, farms, and new development land.",
      },
      {
        title: "Fill & Spreading",
        description: "Pushing and spreading fill in layers on platforms, embankments, and road formations.",
      },
      {
        title: "Ripping & Quarry Work",
        description: "Ripping hard ground and pushing material at quarries and crusher yards.",
      },
    ],
    fleetItems: [
      "Tracked bulldozers with front blade",
      "Operator supplied with the machine",
      "Paired with excavators, wheel loaders, and tippers for full earthworks",
      "Weekly and monthly hire for projects",
    ],
    quoteChecklist: [
      "Area to clear or level and the material (sand, gravel, rock)",
      "Whether ripping is needed",
      "Site location and access for a low-bed",
      "Hire duration",
    ],
    faqs: [
      {
        question: "What is a bulldozer used for?",
        answer:
          "Pushing, spreading, and rough-levelling large volumes of earth: clearing land, building platforms and embankments, and moving material at quarries.",
      },
      {
        question: "Bulldozer or wheel loader?",
        answer:
          "A bulldozer pushes and spreads material over a distance. A wheel loader picks material up and loads it into trucks. Large earthworks often use both.",
      },
      {
        question: "Do you supply the bulldozer with an operator?",
        answer: "Yes. Every bulldozer is supplied with an experienced operator.",
      },
    ],
  },
  {
    key: "motor-grader",
    slug: "motor-grader",
    href: "/equipment/motor-grader",
    slugBase: "motor-grader-rental",
    label: "Motor Grader",
    labelAr: "جريدر",
    noun: "motor grader",
    nounPlural: "motor graders",
    tag: "Fine Grading",
    summary: "Motor grader hire with operator for road formation, fine grading, and graded tracks.",
    metaTitle: "Motor Grader for Rent in Oman (Grader Hire)",
    metaDescription:
      "Motor grader rental with operator in Oman for road building, fine grading, sub-base layers & graded tracks. Sohar, Muscat & across Oman.",
    overview:
      "Motor grader rental for road construction, site platforms, and graded tracks across Oman. A grader's long central blade cuts and spreads material to an accurate level and camber, so it finishes the surfaces that a bulldozer or loader has roughly shaped.",
    useCase: "cutting and spreading material to an accurate level and camber",
    icon: "tractor",
    cityPages: false,
    applications: [
      {
        title: "Road Formation",
        description: "Shaping sub-grade and spreading sub-base layers to level and camber for new roads.",
      },
      {
        title: "Fine Grading",
        description: "Finishing site platforms, car parks, and yards to accurate levels before paving.",
      },
      {
        title: "Tracks & Maintenance",
        description: "Grading and maintaining access tracks, haul roads, and graded roads.",
      },
    ],
    fleetItems: [
      "Motor graders with operator",
      "Works alongside tippers and rollers on road jobs",
      "Weekly and monthly hire for road projects",
    ],
    quoteChecklist: [
      "Length and width of road or area to grade",
      "Layer type (sub-grade, sub-base, gravel track)",
      "Site location and access",
      "Hire duration",
    ],
    faqs: [
      {
        question: "What does a motor grader do?",
        answer:
          "It cuts and spreads soil and gravel to an accurate level and slope with its long blade, mainly for building and maintaining roads and site platforms.",
      },
      {
        question: "Grader or bulldozer?",
        answer:
          "A bulldozer moves and roughly spreads large volumes; a grader finishes the surface to an accurate level and camber. Road jobs often use the bulldozer first and the grader after.",
      },
      {
        question: "Do you rent graders for road projects outside Sohar?",
        answer:
          "Yes. Motor graders are delivered from Sohar to road and site projects across Oman, usually on weekly or monthly hire.",
      },
    ],
  },
  // Added December 2026 at the client's request. Sizes, reach, and makes are not
  // confirmed, so the copy quotes none and says "subject to availability".
  {
    key: "hiab-truck",
    slug: "hiab-truck",
    href: "/equipment/hiab-truck",
    slugBase: "hiab-truck-rental",
    label: "Hiab Truck",
    labelAr: "هياب",
    noun: "Hiab truck",
    nounPlural: "Hiab trucks",
    tag: "Load & Carry",
    summary: "Hiab truck (crane truck) hire with operator to load, carry, and offload in one trip.",
    metaTitle: "Hiab Truck for Rent in Oman (Crane Truck Hire)",
    metaDescription:
      "Hiab truck rental with operator in Oman: load, move & offload steel, blocks, generators and cabins with one vehicle. Sohar, Muscat & beyond. +968 7928 8727.",
    overview:
      "Hiab truck rental for deliveries, site moves, and light lifting across Oman. A Hiab, also called a crane truck, boom truck, or loader crane, is a flat-deck truck with its own folding crane, so it picks up the load, carries it, and sets it down without a separate crane or forklift at either end.",
    useCase: "loading, carrying, and offloading materials with one vehicle",
    icon: "truck",
    cityPages: false,
    applications: [
      { title: "Material Delivery", description: "Moving block pallets, steel, pipes, and timber to sites that have no forklift." },
      { title: "Generators & Cabins", description: "Relocating generators, tanks, AC units, and small site cabins between locations." },
      { title: "Light Lifting", description: "Placing items over a boundary wall or onto a plinth within the crane's reach." },
    ],
    fleetItems: [
      "Flat-deck truck with a mounted loader crane",
      "Operator supplied with the truck",
      "Slings and lifting accessories arranged on request",
      "Per-trip, daily, weekly, or monthly hire",
    ],
    quoteChecklist: [
      "Weight and dimensions of the heaviest item",
      "Pickup and drop-off locations",
      "How far the item must be placed from where the truck can stand",
      "Site access: gates, overhead cables, and ground",
      "Date and number of trips",
    ],
    faqs: [
      {
        question: "What is a Hiab truck?",
        answer:
          "A flat-deck truck with a folding crane fitted to it, used to load, carry, and offload goods with one vehicle. Hiab is a brand name that is widely used for any crane truck.",
      },
      {
        question: "Hiab truck or mobile crane?",
        answer:
          "Use a Hiab when a modest load has to be moved from one place to another and set down close to the truck. Use a mobile crane for heavier loads, longer reach, or greater height.",
      },
      {
        question: "How much can a Hiab truck lift?",
        answer:
          "It depends on the crane model and falls quickly as the arm extends, so a truck that lifts an item beside its deck may not lift it at full reach. Send the weight and the distance, and we will confirm whether an available truck suits the job.",
      },
      {
        question: "Does the Hiab come with an operator?",
        answer:
          "Yes. The truck is supplied with an operator who drives it and works the crane.",
      },
    ],
  },
  {
    key: "water-tanker",
    slug: "water-tanker",
    href: "/equipment/water-tanker",
    slugBase: "water-tanker-rental",
    label: "Water Tanker",
    labelAr: "تنكر ماء",
    noun: "water tanker",
    nounPlural: "water tankers",
    tag: "Site Water",
    summary: "Water tanker hire with driver for dust control, compaction, and construction water.",
    metaTitle: "Water Tanker for Rent in Oman (Water Bowser Hire)",
    metaDescription:
      "Water tanker rental with driver in Oman for dust control, soil compaction, curing & construction water. Sohar, Muscat & project sites. Call +968 7928 8727.",
    overview:
      "Water tanker rental for construction sites, road works, and earthworks across Oman. A water tanker, or bowser, keeps dust down on haul roads, wets fill so that it compacts properly, and supplies construction water where there is no connection on site.",
    useCase: "dust control, soil compaction, and supplying construction water",
    icon: "truck",
    cityPages: false,
    applications: [
      { title: "Dust Control", description: "Wetting haul roads, crusher yards, and open plots to keep dust away from workers and neighbours." },
      { title: "Soil Compaction", description: "Adding moisture to fill and road layers before the roller passes over them." },
      { title: "Construction Water", description: "Filling site tanks for concrete curing, washing, and general use." },
    ],
    fleetItems: [
      "Water tanker trucks with driver",
      "Works with graders and rollers on road and platform jobs",
      "Per-trip, daily, weekly, or monthly hire",
    ],
    quoteChecklist: [
      "What the water is for: dust, compaction, curing, or filling a tank",
      "Approximate volume per day",
      "Where the water is collected and delivered",
      "Access road and turning space",
      "Start date and duration",
    ],
    faqs: [
      {
        question: "What is a water tanker used for on a construction site?",
        answer:
          "Keeping dust down, wetting soil before compaction, curing concrete, and filling site tanks where there is no water connection.",
      },
      {
        question: "Do you supply drinking water?",
        answer:
          "This page is about construction water. Drinking water has to be carried in a tanker approved for it, so ask us first and do not use construction water for drinking or cooking.",
      },
      {
        question: "What tanker size do I need?",
        answer:
          "Work from the volume you use in a day and the distance to the filling point. Send us both, and we will confirm the tanker available and how many trips it needs.",
      },
      {
        question: "Can I rent a tanker by the month?",
        answer:
          "Yes. Road and earthworks projects usually take a tanker weekly or monthly. Short jobs can be priced per trip or per day.",
      },
    ],
  },
  {
    key: "bobcat",
    slug: "bobcat",
    href: "/equipment/bobcat",
    slugBase: "bobcat-rental",
    label: "Bobcat",
    labelAr: "بوبكات",
    noun: "Bobcat",
    nounPlural: "Bobcats",
    tag: "Skid Steer Loader",
    summary: "Bobcat (skid steer loader) hire with operator for tight plots, clean-up, and light loading.",
    metaTitle: "Bobcat for Rent in Oman (Skid Steer Loader Hire)",
    metaDescription:
      "Bobcat (skid steer loader) rental with operator in Oman for tight plots, levelling, clean-up & landscaping. Sohar, Muscat & beyond. Call +968 7928 8727.",
    overview:
      "Bobcat rental for small plots, yards, and indoor clean-up across Oman. Bobcat is a brand name, but on site it usually means any skid steer loader: a compact machine that turns on the spot, so it can load, level, and carry material where a JCB or wheel loader cannot fit.",
    useCase: "loading, levelling, and clearing material in tight spaces",
    icon: "loader",
    cityPages: false,
    applications: [
      { title: "Tight Plots", description: "Moving sand and soil through narrow side passages and between buildings." },
      { title: "Site Clean-Up", description: "Collecting debris, blocks, and waste and loading it for removal." },
      { title: "Landscaping & Levelling", description: "Spreading sand and soil for gardens, interlock paving, and yards." },
    ],
    fleetItems: [
      "Compact skid steer loader with bucket",
      "Operator supplied with the machine",
      "Other attachments subject to availability, so ask when you book",
      "Daily, weekly, and monthly hire",
    ],
    quoteChecklist: [
      "The job: clearing, levelling, loading, or carrying",
      "Narrowest gate or passage on the way in",
      "Material and approximate volume",
      "Whether you also need a tipper to take it away",
      "Site location and duration",
    ],
    faqs: [
      {
        question: "What is a Bobcat used for?",
        answer:
          "Loading, levelling, and carrying loose material in small spaces: villa plots, yards, basements, and landscaping. It turns on the spot, so it works where larger loaders cannot.",
      },
      {
        question: "Is every skid steer loader a Bobcat?",
        answer:
          "No. Bobcat is one brand, but the name is used locally for skid steer loaders in general. The machine supplied may be another make that does the same job.",
      },
      {
        question: "Bobcat or JCB?",
        answer:
          "A Bobcat is smaller and suits tight access and clean-up. A JCB backhoe loader also digs trenches and foundations. If you need digging, choose the JCB.",
      },
      {
        question: "Can a Bobcat work inside a building?",
        answer:
          "It can, if the doorway, floor strength, and ventilation allow it. Tell us where it will work so these can be checked first.",
      },
    ],
  },
  {
    key: "roller-compactor",
    slug: "roller-compactor",
    href: "/equipment/roller-compactor",
    slugBase: "roller-compactor-rental",
    label: "Roller Compactor",
    labelAr: "رولر",
    noun: "roller compactor",
    nounPlural: "roller compactors",
    tag: "Compaction",
    summary: "Road roller hire with operator to compact soil, sub-base, and road layers.",
    metaTitle: "Roller Compactor for Rent in Oman (Road Roller Hire)",
    metaDescription:
      "Roller compactor (road roller) rental with operator in Oman for soil, sub-base, platforms & roads. Sohar, Muscat & project sites. Call +968 7928 8727.",
    overview:
      "Roller compactor rental for roads, building platforms, and yards across Oman. A roller, also called a road roller or compactor, presses each layer of soil or sub-base until it is dense enough to carry the road, slab, or paving above it.",
    useCase: "compacting soil, sub-base, and road layers",
    icon: "tractor",
    cityPages: false,
    applications: [
      { title: "Road Layers", description: "Compacting sub-grade and sub-base after the grader has levelled them." },
      { title: "Building Platforms", description: "Compacting imported fill layer by layer under slabs and foundations." },
      { title: "Yards & Parking", description: "Preparing ground for interlock paving, concrete, or asphalt." },
    ],
    fleetItems: [
      "Roller compactors with operator",
      "Works with graders, water tankers, and tippers",
      "Daily, weekly, and monthly hire",
    ],
    quoteChecklist: [
      "Material: sand, gravel, sub-base, or asphalt",
      "Length and width of the area, and the layer thickness",
      "Space available and any structures close by",
      "Whether you also need a grader or water tanker",
      "Site location and duration",
    ],
    faqs: [
      {
        question: "What does a roller compactor do?",
        answer:
          "It presses soil, sub-base, or asphalt into a dense layer so that the surface above does not settle or crack.",
      },
      {
        question: "Why is water needed for compaction?",
        answer:
          "Soil packs best at the right moisture. Too dry and it stays loose; too wet and it turns soft. The site engineer sets the moisture, and a water tanker adds it before rolling.",
      },
      {
        question: "How many passes does a roller need?",
        answer:
          "It depends on the material, the layer thickness, and the machine. Projects set it with a trial area and confirm the result with density tests.",
      },
      {
        question: "Can a roller work next to an existing building?",
        answer:
          "Vibration can affect nearby walls and buried pipes. Tell us what is close by, so a suitable machine or a static method can be discussed with your engineer.",
      },
    ],
  },
  {
    key: "concrete-pump",
    slug: "concrete-pump",
    href: "/equipment/concrete-pump",
    slugBase: "concrete-pump-rental",
    label: "Concrete Pump",
    labelAr: "مضخة خرسانة",
    noun: "concrete pump",
    nounPlural: "concrete pumps",
    tag: "Concrete Placing",
    summary: "Concrete pump hire with operator to place ready-mix in slabs, columns, and foundations.",
    metaTitle: "Concrete Pump for Rent in Oman with Operator",
    metaDescription:
      "Concrete pump rental with operator in Oman for slabs, foundations, columns & upper floors. Sohar, Muscat & project sites. Call +968 7928 8727 to book a pour.",
    overview:
      "Concrete pump rental for slabs, foundations, columns, and upper floors across Oman. The pump takes ready-mix from the mixer truck and moves it through a pipe or boom to where it is needed, so a pour finishes faster than with a crane bucket or wheelbarrows. The concrete itself comes from your ready-mix supplier.",
    useCase: "placing ready-mix concrete in slabs, foundations, and upper floors",
    icon: "boom",
    cityPages: false,
    applications: [
      { title: "Slabs & Upper Floors", description: "Placing concrete across a floor or roof slab without stopping to move a bucket." },
      { title: "Foundations", description: "Reaching footings and raft foundations that a mixer truck cannot drive up to." },
      { title: "Difficult Access", description: "Pumping over walls or through to the back of a plot." },
    ],
    fleetItems: [
      "Concrete pump with operator",
      "Pump type matched to the pour height, distance, and volume, subject to availability",
      "Per-pour, daily, or project hire",
    ],
    quoteChecklist: [
      "Volume of concrete in cubic metres",
      "Height and distance from the pump to the furthest point",
      "Concrete mix and your ready-mix supplier",
      "Where the pump and mixer trucks will stand",
      "Date and start time of the pour",
    ],
    faqs: [
      {
        question: "Do you supply the concrete as well?",
        answer:
          "No, this service is for the pump and its operator. Order the concrete from a ready-mix supplier and tell them that it will be pumped, because the mix must suit pumping.",
      },
      {
        question: "Boom pump or line pump?",
        answer:
          "A boom pump places concrete through a folding arm and suits larger slabs and height. A line pump uses pipes laid along the ground and suits smaller or awkward pours. Tell us about the job and we will confirm what is available.",
      },
      {
        question: "How far ahead should I book?",
        answer:
          "As early as you can fix the pour date, so that the pump and the ready-mix deliveries can be timed together.",
      },
      {
        question: "What does the site need to prepare?",
        answer:
          "Firm, level ground for the pump, room for mixer trucks, no overhead cables in the boom's path, and an agreed place to wash out.",
      },
    ],
  },
]

export function getEquipmentBySlug(slug: string) {
  return equipmentTypes.find((equipment) => equipment.slug === slug)
}

export function getEquipment(key: EquipmentKey) {
  return equipmentTypes.find((equipment) => equipment.key === key)!
}
