---
# DRAFT write-up (written from the SRR, PDR and CDR reports). Review before publishing.
title: SAE Aero Design Regular Class Competition
summary: Senior capstone designing a two-motor electric RC cargo plane for the 2027 SAE Aero Design Regular Class. The design passed its Critical Design Review, and the build starts in January 2027.
outcome: "Passed CDR: 24.2 lb predicted max takeoff weight, up 39%"
course: Capstone Design, LMU
date: 2026 to 2027
team: Taran Avery, Kasin Ito-Sato, Lucas Lee, Cooper Sedlmayer, Diego Puga. Advisor, Dr. Mustafa Mozael
role: Head of Aero and Propulsion on a five-person team. I ran the two- vs. four-motor, landing gear and propulsion trade studies and the thrust and takeoff-weight analysis, laid out the motor, ESC and battery wiring, sized the cargo bay, modeled the purchased components in SolidWorks, and built the team's project management workbook.
tools: [Requirements Definition, Aircraft Conceptual Design, Trade Studies, Propulsion Analysis, SolidWorks, Electrical Integration, Project Management]
status: in progress
featured: true
order: 4
cover: ./cad_full_aircraft_iso.png
coverAlt: SolidWorks model of the full aircraft, isometric view, with the tapered high wing, two wing-mounted motors and the T-tail on its boom
gallery:
  - title: CAD
    images:
      - { src: ./cad_full_aircraft_iso.png, caption: "Full aircraft (SolidWorks). The 3-blade props are placeholders; the design uses 2-blade 12x8E props" }
      - { src: ./cad_wing_structure.png, caption: "Wing structure: laser-cut ribs on tube spars, center box and wing-mounted motors (placeholder props)" }
      - { src: ./cad_fuselage_structure.png, caption: "Fuselage structure: airfoil-shaped truss walls, with holes for the wing spars" }
      - { src: ./cad_tail_structure.png, caption: T-tail structure on the aluminum boom }
      - { src: ./cad_top_view.png, caption: "Top view: tapered wing panels, flaperons and tail" }
      - { src: ./cad_side_view.png, caption: Side view }
  - title: Purchased parts I modeled
    images:
      - { src: ./cad_purchased_parts.png, caption: "SolidWorks models of the propulsion and control parts we're buying" }
  - title: Fuselage airflow
    images:
      - { src: ./cfd_fuselage_downswept.png, caption: "Downswept tail (chosen): low pressure (blue) over the top gives lift" }
      - { src: ./cfd_fuselage_upswept.png, caption: "Upswept tail: slightly negative lift. Each plot has its own color scale" }
  - title: Concept sketches
    images:
      - { src: ./concept_sketch_layout.jpg, caption: Aircraft layout concept sketch }
      - { src: ./concept_sketch_cargo_bay.jpg, caption: Cargo bay concept sketch }
      - { src: ./cargo_bay_bottle_layouts.png, caption: "Loading plan for 1 to 4 bottles, drawn for an early 26 in bay (now 31 in)" }
documents:
  - { title: Critical Design Review Report, file: sae-aero-cdr-report.pdf, embed: true }
  - { title: Preliminary Design Review Report, file: sae-aero-pdr-report.pdf }
  - { title: SRR Presentation, file: sae-aero-srr-slides.pdf }
categories:
  - category: aerodynamics
    order: 1
    blurb: "As Head of Aero and Propulsion, I ran the propulsion trade study and the thrust and takeoff-weight analysis. Moving to 12x8 props, 4260 motors and a 60C pack raised predicted max takeoff weight from 17.4 to 24.2 lb."
    anchor: propulsion
  - category: design
    order: 4
    blurb: "Sized the cargo bay for up to four 2 L bottles laid flat and centered it on the design CG, so one bottle swap moves the CG only about 1 in. Also ran the landing gear trade study and modeled the purchased components in SolidWorks."
    anchor: so-far
---

**Goal:** Design, build and fly a radio-controlled cargo plane for the 2027 SAE Aero Design Regular Class competition in Van Nuys, CA. It has to carry 2 L bottles inside the fuselage, use two or four electric motors, stay under 55 lb with a 72 to 96 in wingspan and a body under 120 in, and run on a 4-cell, 2200 mAh LiPo battery.

<div id="so-far" class="anchor"></div>

**So far:** The design passed its Critical Design Review (CDR) in December 2026. Where it stands:

- **Wing:** High wing with a 94 in span and a NACA 6412 airfoil, taper ratio 0.6 and aspect ratio 6.5 (root chord about 16.5 in, tip chord about 11.5 in, 14.8 in mean aerodynamic chord). Flaperons work as ailerons and droop together for extra lift at takeoff. Struts brace the wing at 55% semi-span. We picked NACA 6412 over the Eppler 423, S1223, NACA 4415 and others for its thickness, gentle stall and drag bucket at Reynolds numbers of 310,000 to 470,000. It also ranked first of the five airfoils we scored on lift and ease of building.
- **Tail:** T-tail with NACA 0012 surfaces: a 25 in horizontal tail (aspect ratio 5, no taper) and a tapered vertical tail (taper ratio 0.6), on a 53 in aluminum boom.
- **Fuselage:** The side profile is airfoil-shaped, so the body adds lift. In flow simulations, an upswept tail gave slightly negative lift and the downswept shape we chose gave positive lift. The walls are balsa Warren trusses covered in Mylar. Fineness ratio 7 (77 in long, 11 in equivalent diameter).
- **Cargo bay:** 31 x 10 in and 8 in tall, holding up to four 2 L bottles laid flat, secured with Velcro straps through floor loops. Split rear doors open upward around the tail boom. The bay is centered on the design CG, so swapping one empty bottle for a filled one moves the CG only about 1 in (about 6.6% MAC at 20 lb).
- **Landing gear:** Tricycle, with a servo-steered nose wheel.
- **Propulsion:** Two Spektrum Avian 4260-800Kv motors on Hobbywing Skywalker 80A ESCs, a Gens Ace 4S 2200 mAh 60C LiPo, and counter-rotating 2-blade APC 12x8E props (normal and reverse rotation). Tractor layout with inboard-up rotation, motors at 15% semi-span.
- **Controls:** Hitec D645MW servos (157.8 oz-in stall torque against a 56 oz-in flaperon design torque at a 2.5 safety factor), a Spektrum AR8360T+ AS3X+ receiver and a separate 2S 1450 mAh LiFe receiver battery.
- **Build plan:** Laser-cut balsa ribs and truss panels, 3D-printed motor mounts and T-tail junction, and Mylar heat-shrink covering.

**Key numbers at CDR:**

- **Max takeoff weight:** 24.2 lb in 80 ft, up from 17.4 lb with the baseline 3542 motor setup (+39%)
- **Static thrust:** about 14 lb total (7.1 lb per prop by momentum theory)
- **Wingspan:** 94 in (rule limit 72 to 96 in)
- **Payload:** up to 4 bottles
- **Liftoff speed:** about 43 ft/s at 24.2 lb

<div id="propulsion" class="anchor"></div>

**Propulsion analysis:** Payload is limited by how much weight the plane can get off the ground in 80 ft, not by the 55 lb weight limit. I estimated static thrust with momentum theory, T = (2ρA)<sup>1/3</sup> (η·FM·P)<sup>2/3</sup>, and checked it against APC test data: 7.7 lb measured against 7.1 lb predicted, so the estimate is conservative. A ground-roll simulation showed that prop pitch matters more than static thrust: a 12x4.5 prop keeps only about 40% of its static thrust at liftoff. Moving to 12x8 props (111 ft/s pitch speed), 4260 motors and a 60C pack raised max takeoff weight from 17.4 to 24.2 lb, and a 12x6 option landed in between at 20.1 lb.

**My role:** I'm Head of Aero and Propulsion. I compared the two- and four-motor layouts and landing gear options against the rule limits, laid out the wiring for the motors, ESCs and battery, sized the cargo bay around the bottle dimensions and payload, and built the team's project management workbook for tasks, phases and schedule. I also ran the propulsion trade study and the thrust and takeoff-weight analysis, and modeled all the purchased components in SolidWorks: the motors, ESCs, main and receiver batteries, receiver, servos, spinners and the 2-blade 12x8E props.

**Next:** We build in January 2027, then run ground tests in February: thrust stand, servo load, wing tip load, fail-safe, taxi and timed unloading. The thrust stand uses a 10 kg load cell and an Arduino. It will check the 7.1 lb per prop estimate and compare 2-blade and 3-blade props. Flight tests follow, adding one bottle per flight. The design report is due March 1, 2027, and the competition is in April 2027 in Van Nuys.
