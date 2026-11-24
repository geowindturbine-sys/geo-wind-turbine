/**
 * src/lib/articles.ts
 *
 * Articles / blog-style resource content for GEO WIND TURBINE.
 *
 * Content accuracy note:
 *  - All technical claims are based on established engineering literature and
 *    publicly documented VAWT/HAWT characteristics.
 *  - No specific performance figures are attributed to GEO Wind Turbine
 *    models unless explicitly confirmed by the client.
 *  - Author attribution: "GEO Wind Turbine Engineering Team"
 */

export interface ArticleSection {
  heading: string;
  body:    string;
}

export interface Article {
  slug:        string;
  title:       string;
  excerpt:     string;
  category:    string;
  readTime:    string;
  author:      string;
  sections:    ArticleSection[];
  /** SEO meta description — keep under 160 chars */
  metaDescription: string;
}

export const ARTICLES: Article[] = [
  {
    slug:    "vawt-vs-hawt-commercial-sites",
    title:   "VAWT vs HAWT: Which Is Better for Commercial Sites?",
    excerpt:
      "Horizontal-axis turbines dominate open wind farms — but on commercial rooftops, industrial parks, and constrained urban sites, the comparison shifts. Here is what the engineering actually shows.",
    category: "Technology",
    readTime: "6 min read",
    author:   "GEO Wind Turbine Engineering Team",
    metaDescription:
      "VAWT vs HAWT for commercial and industrial sites — a plain-language engineering comparison covering turbulence tolerance, maintenance access, noise, planning constraints, and site fit.",
    sections: [
      {
        heading: "Why the standard answer does not apply to commercial sites",
        body: `When engineers compare vertical-axis wind turbines (VAWTs) with horizontal-axis wind turbines (HAWTs), the first number cited is usually the Betz limit: HAWTs can convert a higher theoretical percentage of the wind's kinetic energy into electricity than most VAWT designs. In open, flat terrain with steady laminar wind — the conditions a large wind farm is designed around — that efficiency advantage is real and significant.

Commercial and industrial sites are rarely flat, open, or laminar. A logistics park, a manufacturing campus, or a large-scale retail or warehouse complex creates its own localised wind environment. Buildings interrupt and redirect airflow, generating turbulence, shear layers, and direction changes at the heights where any on-site turbine would actually operate. Under those conditions, the comparison between VAWT and HAWT changes considerably.`,
      },
      {
        heading: "How VAWTs handle turbulence — and why it matters",
        body: `A HAWT generates power by pointing directly into the wind. It uses a yaw mechanism — an active or passive system that rotates the entire nacelle and rotor — to track wind direction. When wind direction shifts rapidly, as it does in the wake of large structures, the yaw system lags behind. During that lag, the blades experience asymmetric loading, efficiency drops, and mechanical fatigue accumulates.

VAWTs have no yaw mechanism. The rotor accepts wind from any horizontal direction simultaneously, which means turbulent, multi-directional wind is a standard operating condition rather than a stress event. Research on urban and built-environment wind profiles consistently identifies this omni-directional tolerance as the defining practical advantage of VAWTs in constrained commercial settings.

The trade-off is well documented: at the same rotor swept area, a VAWT generates less electricity under ideal laminar conditions than a HAWT. For sites where ideal laminar conditions never exist, that trade-off becomes less meaningful. The relevant question becomes not "which turbine is more efficient in a wind tunnel?" but "which turbine produces more reliable, lower-maintenance output at this specific site?"`,
      },
      {
        heading: "Maintenance access: a practical advantage at commercial scale",
        body: `A HAWT concentrates its drivetrain — gearbox, generator, control systems — in a nacelle mounted at the top of the tower. For a commercial-scale unit, that nacelle sits tens of metres above ground. Routine inspection, sensor replacement, bearing service, and gearbox oil changes all require either a crane or rope-access technicians. On an occupied industrial site, that creates scheduling constraints, safety exclusion zones, and costs that compound over a maintenance lifecycle of 20 or more years.

VAWTs locate the generator and primary mechanical components at or near ground level. For a facilities team managing a large commercial site alongside dozens of other operational priorities, ground-level serviceability is a meaningful operational advantage — not merely a convenience. It allows in-house maintenance teams to participate in servicing, reduces third-party dependency, and simplifies the safety case for work on an occupied site.`,
      },
      {
        heading: "Planning and visual impact on commercial and industrial estates",
        body: `Height is frequently the binding constraint in planning applications for on-site renewable energy on commercial premises. Local planning authorities and industrial estate covenants often impose strict limits on structures visible from public roads or neighbouring properties. A HAWT requires significant tower height to lift the rotor above the turbulent boundary layer created by nearby buildings — typically at least 10 metres of clearance above the highest adjacent obstruction. That structural height commonly triggers planning scrutiny that a lower-profile installation would not.

A ground-mounted or low-profile rooftop VAWT installation presents a materially different planning profile. The absence of a tall tower, combined with a more compact visual footprint and lower blade tip speed (which reduces shadow flicker), simplifies the planning consent process on many commercial and industrial sites. For facilities managers operating within an industrial estate or on premises with restrictive covenants, the reduced planning complexity can be as commercially significant as the energy output itself.`,
      },
      {
        heading: "Noise profile and site compatibility",
        body: `Wind turbine noise has two components: mechanical noise from the drivetrain and aerodynamic noise from the blades. HAWTs operating at the tip speeds required for high efficiency generate aerodynamic noise that is well characterised and subject to setback requirements in most planning frameworks. On a site surrounded by residential or mixed-use zones — increasingly common as industrial estates are redeveloped — this constrains where a HAWT can operate.

VAWTs, particularly Darrieus designs and helical-blade variants, operate at lower tip speeds and generate correspondingly lower aerodynamic noise. The mechanical noise profile also differs: with the drivetrain at ground level rather than elevated in a nacelle, vibration isolation and acoustic treatment are practically straightforward. This makes VAWTs compatible with a broader range of commercial sites, including those with noise-sensitive neighbours or internal acoustic requirements.`,
      },
      {
        heading: "Which technology is right for your site?",
        body: `The engineering answer is not universal — it depends on the specific wind resource, site constraints, planning environment, and operational priorities of the facility in question.

As a general framework: sites with open, unobstructed exposure, no height restrictions, and a dedicated operations and maintenance budget may find that a correctly specified HAWT delivers better energy yield per pound of capital. Sites with complex built environments, turbulent or multidirectional wind, height or visual constraints, or a preference for simpler in-house maintenance should evaluate VAWTs seriously, and in many cases will find them the better commercial and engineering fit.

For commercial and industrial sites — particularly large warehouse complexes, logistics centres, manufacturing campuses, and retail parks — the operational characteristics of VAWTs align well with the conditions those sites actually present. The question is not which technology wins in the abstract, but which delivers the best outcome at a specific site over a 20-year operational horizon.`,
      },
    ],
  },

  {
    slug:    "how-to-choose-wind-turbine-warehouse-industrial-facility",
    title:   "How to Choose a Wind Turbine for a Warehouse or Industrial Facility",
    excerpt:
      "Selecting a wind turbine for a warehouse or industrial facility involves more than comparing rated output figures. This guide walks through the site, structural, planning, and operational factors that determine which turbine is actually right for your site.",
    category: "Applications",
    readTime: "7 min read",
    author:   "GEO Wind Turbine Engineering Team",
    metaDescription:
      "A practical guide to choosing a wind turbine for a warehouse or industrial facility — covering site wind assessment, structural load, planning, grid connection, and turbine selection criteria.",
    sections: [
      {
        heading: "Start with the wind resource, not the turbine catalogue",
        body: `The single most common error in commercial wind turbine procurement is selecting a turbine model before understanding the site's wind resource. Manufacturers publish rated output figures measured at specific wind speeds — typically 11–13 m/s for HAWTs and 10–12 m/s for commercial VAWTs — under ideal conditions. Actual output at a real site depends on the annual mean wind speed, the wind speed distribution across the year, and the turbulence intensity at the installation height.

For a warehouse or industrial facility, the wind resource is shaped by the building itself and its surroundings. A large flat roof accelerates wind across its surface, particularly near the parapet edge. Gaps between buildings in an industrial estate can create channelling effects that locally increase wind speed. Downwind turbulence from adjacent structures can suppress or destabilise wind at otherwise promising locations.

Before specifying any turbine, commission a site wind assessment. Even a three-to-six-month monitoring campaign using calibrated anemometers at the proposed installation height provides far more reliable basis for a business case than any desktop estimate. The cost of that assessment is small relative to the capital outlay of the turbine installation, and it protects against the more costly outcome of under-performing equipment.`,
      },
      {
        heading: "Structural load and roof integrity",
        body: `A wind turbine imposes two types of load on the structure it is mounted to: static load (the weight of the turbine and its mounting system) and dynamic load (the cyclic forces generated by rotation, vibration, and wind-induced movement). Both must be assessed against the actual structural capacity of the building.

Industrial buildings vary significantly in their structural design. Modern tilt-up concrete and steel portal frame warehouses built to current standards typically have structural capacity to spare. Older buildings, or those with flat-roof construction not designed with rooftop plant in mind, may require engineering assessment and potentially structural reinforcement before a turbine can be installed.

The key structural parameters to establish are: the roof deck load capacity (in kN/m²), the parapet and edge beam load capacity for edge-mounted installations, and the resonant frequencies of the structure relative to the turbine's operational frequency range. A turbine operating at a frequency close to a structural resonance creates fatigue loading that can compromise both the turbine and the building over time. This should be assessed by a structural engineer with wind turbine installation experience, not assumed from published turbine specifications alone.`,
      },
      {
        heading: "Planning permission and permitted development",
        body: `Wind turbine installations on commercial buildings are subject to planning consent requirements that vary by local authority, building type, and turbine specification. In many jurisdictions, small wind turbines on commercial buildings fall outside permitted development rights that apply to residential properties, meaning a formal planning application is required regardless of turbine size.

The key planning considerations for a warehouse or industrial facility installation are: turbine height above the roofline, visual impact from public viewpoints and neighbouring properties, noise levels at the site boundary, shadow flicker from rotating blades, and proximity to aviation infrastructure including radar and flight paths.

VAWTs typically present a more straightforward planning case than HAWTs for commercial building-mounted applications, primarily because of their lower profile and the absence of a tall tower. However, every application is site-specific, and early engagement with the local planning authority — before detailed design — is advisable. Some local authorities have published supplementary planning guidance on renewable energy installations; reviewing this before appointment of a design team will save time and cost.`,
      },
      {
        heading: "Grid connection and electrical infrastructure",
        body: `Connecting a wind turbine to a commercial building's electrical system requires both the physical connection and compliance with grid operator technical standards. For a building already connected to the medium-voltage distribution network — as most large warehouses and industrial facilities are — the connection point, protection relay settings, and export limitation arrangements need to be established with the network operator before installation.

The practical decisions at this stage are: whether to connect the turbine output to the building's internal distribution (behind the meter), to export surplus generation to the grid, or both. For most commercial facilities, the highest financial return comes from maximising self-consumption — using turbine output to offset purchased electricity — rather than from export, where export tariffs are typically lower than the avoided cost of purchased electricity.

For sites with battery storage, the design question is whether to integrate storage at the DC stage (between turbine rectifier and inverter) or at the AC stage (a separate storage inverter on the building distribution). DC coupling is more efficient for a single turbine but less flexible for future expansion; AC coupling is more modular and more compatible with grid services applications.`,
      },
      {
        heading: "Turbine selection criteria for warehouse and industrial sites",
        body: `Having established the wind resource, structural constraints, planning envelope, and electrical requirements, the turbine selection process can proceed on a rational basis. The criteria to evaluate are:

Cut-in wind speed: the minimum wind speed at which the turbine begins generating. For industrial sites with moderate mean wind speeds, a lower cut-in speed increases annual energy generation hours. Some VAWT designs achieve cut-in speeds below 2.5 m/s, which is advantageous in sheltered or urban sites.

Survival wind speed: the maximum wind speed the turbine is rated to withstand without damage. Rooftop installations on exposed industrial buildings can experience high gusts during storm events; a turbine rated to at least 45 m/s provides appropriate margin.

Noise output: expressed as a sound power level in dB(A) at a reference wind speed. For facilities with noise-sensitive boundaries or internal acoustic requirements, verify that the turbine's noise output at the expected operating wind speeds is compatible with site constraints.

Maintenance requirements: assess the annual maintenance schedule, the access requirements for routine service, and the availability and cost of replacement parts. For a facilities team managing a large industrial site, a turbine that can be serviced at ground level by a two-person team is operationally simpler than one requiring specialist access equipment.

Warranty and certification: turbines certified to IEC 61400-2 (small wind turbines) provide independently verified performance and safety data. Manufacturer warranties on key components — blades, generator, control system — should be evaluated alongside the projected payback period of the installation.`,
      },
      {
        heading: "What a site survey with GEO Wind Turbine involves",
        body: `GEO Wind Turbine conducts structured site assessments for warehouse, logistics, and industrial facilities considering a VAWT installation. The assessment covers wind resource evaluation at the proposed installation location, structural compatibility with the GW-50, GW-250, or GW-1200 turbine models, planning context and likely consent requirements, electrical connection point and grid export options, and an indicative energy yield and financial model for the site.

The output is a site report that provides a basis for a planning pre-application, structural design, and business case — not a sales document. If the site is not well suited to a wind turbine installation, we will say so. If a different turbine model or a different installation location would better serve the site, the report will reflect that.

To request a site assessment or discuss a potential project, use the project enquiry form on the Contact page.`,
      },
    ],
  },
];
