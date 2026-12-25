// "What I've built": the six builds shown on the home page and in the full portfolio PDF
// (src/pages/print/full-portfolio.astro). Edit them here and both follow.
import { getEntry } from 'astro:content';
import { url } from './url';
import { featured } from './featured';
import ropeGears from '../content/projects/rope-climbing-robot/09_gear_train_top_view.jpg';
import ropeCalcs from '../content/projects/rope-climbing-robot/15_speed_hand_calcs.jpg';
import turbinePhoto from '../content/projects/wind-turbine/01_final_turbine_photo.jpg';
import turbineSketch from '../content/projects/wind-turbine/07_sketch_concept.jpg';
import turbineCalcs from '../content/projects/wind-turbine/11_hand_calcs_power_efficiency.png';
import pantographBand from '../assets/home/pantograph-final-build.jpg';
import saeAircraft from '../content/projects/sae-aero/cad_full_aircraft_iso.png';
import saeWing from '../content/projects/sae-aero/cad_wing_structure.png';
import trainFrame from '../content/punahou/lanakila-express/the-train/images/frame-and-bogies.jpg';
import trainBender from '../content/punahou/lanakila-express/the-train/images/roller-bender.jpg';
import trainTrack from '../content/punahou/lanakila-express/the-train/images/track-sections.jpg';
import trainRide from '../content/punahou/lanakila-express/the-train/images/carnival-ride.jpg';
import pipingSchematic from '../content/projects/hydraulic-system/01_piping_schematic.png';
import pumpCurve from '../content/projects/hydraulic-system/04_pump_curve_selection.png';


// Six builds. On the home page, picking a tile shows that build in the one panel below it.
//   short:   the name on the tile
//   info:    the line that appears when the tile is hovered (always shown on a touch screen)
//   media:   the panel's pictures, side by side in one wide band (the sharpest versions on hand)
//   results: the readout under the pictures; the last one is highlighted. The three featured builds
//            take theirs from src/lib/featured.ts, the others use facts from their project summaries.
//   punahou: for a Punahou build, its page (src/content/punahou/<section>/<page>/). Those pages have
//            no summary or course, so `summary` and `meta` are written here instead.
type Media = { image: ImageMetadata; alt: string; position?: string; fit?: 'contain' };
type Build = {
  slug: string; short: string; info: string; media: Media[]; results?: { label: string; value: string }[];
  punahou?: string; summary?: string; meta?: string; cover?: ImageMetadata; coverPosition?: string;
  tools?: string[]; // for a Punahou build (projects take theirs from index.md); shown in the PDF
};
const buildList: Build[] = [
  {
    slug: 'rope-climbing-robot', short: 'Rope Climbing Robot', info: 'Measured 0.115 ft/s against 0.134 predicted',
    media: [
      { image: ropeGears, position: '50% 50%', alt: 'Top view of the robot: gear train, motor and screw-slider drive inside the laser-cut box' },
      { image: ropeCalcs, alt: 'Hand calculation of climbing speed, ending in the predicted 0.134 ft/s', fit: 'contain' },
    ],
  },
  {
    slug: 'sae-aero', short: 'SAE Aero Design', info: 'Passed CDR: 24.2 lb predicted max takeoff weight, up 39%',
    media: [
      { image: saeAircraft, alt: 'SolidWorks model of the full aircraft: tapered high wing, two wing-mounted motors and a T-tail on an aluminum boom' },
      { image: saeWing, alt: 'SolidWorks model of the wing structure: laser-cut ribs on tube spars, the center box and two motors' },
    ],
    results: [{ label: 'Status', value: 'Passed CDR, build January 2027' }, { label: 'Max takeoff weight', value: '24.2 lb predicted, up 39%' }],
  },
  {
    slug: 'wind-turbine', short: 'Small Wind Turbine', info: 'Wind tunnel at 3 speeds, up to 6.2 mW',
    media: [
      { image: turbineSketch, alt: 'Concept sketch of the turbine rotor and hub' },
      { image: turbineCalcs, alt: 'Hand calculations of torque, power and efficiency at three wind speeds' },
      { image: turbinePhoto, alt: 'The 3D printed four-blade wind turbine held up in the lab' },
    ],
  },
  {
    slug: 'pantograph', short: '2x Pantograph', info: '1.98x to 2.0x against a 2.0x target',
    media: [{ image: pantographBand, position: '50% 55%', alt: 'The aluminum 2x pantograph on the drawing table with its two pens' }],
  },
  {
    slug: 'lanakila-express', punahou: 'lanakila-express/the-train', short: 'Lanakila Express', info: 'Ride-on train, built by 8 teams over 2 years',
    summary: 'A ride-on electric train for kids, built from scratch by our Engineering IV class: welded aluminum cars, waterjet-cut steel bogies, CNC-machined wheels and track curved on a roller bender we built. I helped bend the track and worked on the solar charger, the couplings and the track joints.',
    meta: 'Punahou School · Engineering IV',
    cover: trainRide, coverPosition: '58% 50%',
    tools: ['Roller Bending', 'Horizontal Bandsaw', 'Milling', 'Drilling', 'Prototyping'],
    media: [
      { image: trainFrame, position: '50% 45%', alt: 'A welded aluminum car frame on the bench, with the steel bogies and a chain-driven motor bogie behind it' },
      { image: trainBender, position: '40% 50%', alt: 'Steel flat bar being fed through the class-built roller bender to curve it' },
      { image: trainTrack, position: '50% 40%', alt: 'Finished curved track sections stacked in rows, ready to lay' },
    ],
    results: [{ label: 'Power', value: 'Solar-charged batteries' }, { label: 'Riders', value: 'Hundreds at the 2022 carnival' }],
  },
  {
    slug: 'hydraulic-system', short: 'Hydraulic System', info: 'Pump sized for 23.4 m of head',
    media: [
      { image: pipingSchematic, alt: 'Piping schematic of the school water system with its three branches', fit: 'contain' },
      { image: pumpCurve, alt: 'Pump curve used to select the pump', fit: 'contain' },
    ],
    results: [{ label: 'Solver', value: 'MATLAB pipe network' }, { label: 'Required pump head', value: '23.4 m' }],
  },
];
export const getBuilds = () => Promise.all(
  buildList.map(async (b) => {
    if (b.punahou) {
      const page = await getEntry('punahou', b.punahou);
      if (!page) throw new Error(`Punahou page "${b.punahou}" not found in src/content/punahou/`);
      return {
        ...b,
        title: page.data.title,
        summary: b.summary ?? '',
        meta: b.meta ?? 'Punahou School',
        cover: b.cover ?? page.data.cover ?? page.data.banner,
        coverPosition: b.coverPosition,
        href: url(`/punahou/${b.punahou}/`),
        results: b.results ?? [],
        note: undefined,
        role: undefined,
        tools: b.tools ?? [],
      };
    }
    const entry = await getEntry('projects', b.slug);
    if (!entry) throw new Error(`Project "${b.slug}" not found in src/content/projects/`);
    const f = featured.find((x) => x.slug === b.slug);
    return {
      ...b,
      title: entry.data.title,
      summary: entry.data.summary,
      meta: [entry.data.course, entry.data.date].filter(Boolean).join(' · '),
      cover: entry.data.cover,
      coverPosition: entry.data.coverPosition,
      href: url(`/projects/${b.slug}/`),
      results: f?.results ?? b.results ?? [],
      note: f?.note,
      role: entry.data.role,
      tools: entry.data.tools,
    };
  }),
);
