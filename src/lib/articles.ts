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

  // ─── Article 3 ────────────────────────────────────────────────────────────────
  {
    slug:     "wind-turbine-planning-permission-commercial-site",
    title:    "Wind Turbine Planning Permission: What Commercial Sites Need to Know",
    excerpt:  "Planning requirements for commercial wind turbines are changing. This guide covers permitted development rights, what triggers a full application, and how to move a project through the consent process efficiently.",
    category: "Planning",
    readTime: "7 min read",
    author:   "GEO Wind Turbine Engineering Team",
    metaDescription: "Wind turbine planning permission for commercial sites explained — permitted development thresholds, what triggers a full application, and how to manage the consent process.",
    sections: [
      {
        heading: "Planning requirements are not uniform",
        body: `Planning requirements for commercial wind turbines vary by jurisdiction, installation type, and turbine scale. In England, the government has consulted on a new permitted development right for small non-domestic wind turbines that would allow a single turbine up to 30 metres tip height to be installed on non-domestic land without a full planning application, subject to conditions. This would apply to commercial and industrial sites including farms, factories, and logistics facilities.

Where a proposed installation does not qualify for permitted development — because of its height, the number of turbines, its proximity to neighbouring properties, or the specific zone in which the site sits — a full planning application to the local planning authority will be required. The same applies in jurisdictions where no permitted development right exists for commercial turbines.

Understanding which route applies to a given site early in the project saves time and cost. Our engineering team carries out regulatory pre-screening as part of every site assessment.`,
      },
      {
        heading: "What triggers a full planning application",
        body: `A full planning application is likely required when any of the following conditions apply:

The turbine exceeds the tip height limit set by the relevant permitted development right. In England's proposed framework, that threshold is 30 metres. Many industrial and logistics campus installations remain within this limit, but larger turbines or installations on constrained sites may not.

More than one turbine is proposed at the site. Permitted development rights typically cover a single installation; additional turbines require a formal application.

The site is within a designated area — a National Landscape, a World Heritage Site, or a site with specific planning constraints noted in the local development plan.

The installation is building-mounted rather than ground-mounted. Building-mounted turbines are assessed differently and are subject to their own conditions regarding protrusion above the existing roofline and noise impact.

Proximity to neighbouring dwellings: proposed development rights specify that turbines must be set back a minimum distance from the nearest dwelling. This threshold varies by jurisdiction and turbine scale.`,
      },
      {
        heading: "What the planning process involves",
        body: `For projects requiring a full planning application, the process typically involves a pre-application enquiry to the local planning authority, followed by the formal submission. Supporting documents commonly required include a design and access statement, a noise assessment, a visual impact assessment, and an ecological survey where relevant.

Noise assessments for commercial wind turbines are conducted against background noise levels measured at the nearest noise-sensitive receptor — typically a neighbouring dwelling. The relevant methodology in England follows the ETSU-R-97 framework. Turbine manufacturers can provide third-party acoustic data to support the assessment.

Planning timelines for small commercial turbines vary by local authority. Where pre-application engagement identifies no major objections, a determination can be expected within eight to thirteen weeks of a valid submission. Complex or contested applications take longer.

Grid connection consent from the distribution network operator is a parallel process to planning and should be initiated early. The two are independent but must both be in place before construction begins.`,
      },
      {
        heading: "Visual and community considerations",
        body: `Turbine height and visual impact are common grounds for objection. Helical vertical-axis turbines have a smaller visual footprint than three-blade horizontal-axis turbines of equivalent generating capacity — they are compact in plan, do not require a yaw mechanism that rotates the head, and have no blade tip sweeping a large arc visible from distance.

For urban fringe and industrial park locations, visual impact assessments typically compare the proposed installation against the existing site context — industrial structures, roof plant, flue stacks, and signage are common reference points. A turbine that is proportionate in scale to the existing built fabric of the site is easier to defend at planning than one that is visually dominant.

Community engagement before submission is good practice on larger installations. For single-turbine installations on enclosed industrial campuses with no public access, this is usually not required.`,
      },
      {
        heading: "How GEO Wind Turbine supports the planning process",
        body: `Our site assessment process includes regulatory pre-screening — reviewing the relevant planning policy, identifying whether a permitted development route is available, and flagging the most likely material considerations if a full application is needed. This gives clients a clear picture of the consent pathway before engineering design is advanced.

We work alongside clients and their planning consultants through the documentation required for local authority and utility approvals. For sites where the planning route is straightforward, we can produce the technical input required for a planning submission as part of the project engineering phase.

If your site requires a full planning application or if you are unsure which consent route applies, the best starting point is a site assessment. Use the enquiry form on the Contact page to begin.`,
      },
    ],
  },

  // ─── Article 4 ────────────────────────────────────────────────────────────────
  {
    slug:     "wind-turbine-roi-payback-period-commercial",
    title:    "Wind Turbine ROI and Payback Period: A Realistic Guide for Commercial Sites",
    excerpt:  "What does the financial case for a commercial wind turbine actually look like? This guide sets out the key variables, how to frame the numbers honestly, and what site conditions are needed for a viable return.",
    category: "Financial",
    readTime: "8 min read",
    author:   "GEO Wind Turbine Engineering Team",
    metaDescription: "Commercial wind turbine ROI and payback period explained honestly — the key variables, how wind resource and energy price drive the numbers, and what a bankable business case requires.",
    sections: [
      {
        heading: "Why headline payback figures mislead",
        body: `Published payback period figures for small commercial wind turbines vary widely — from under seven years to beyond twenty — and the variation is almost entirely explained by site wind resource and local electricity prices rather than by the turbine itself. A turbine on a well-exposed industrial campus in a high-wind coastal region, with a commercial electricity tariff above £0.20/kWh, produces a substantially different financial case from the same turbine installed on a sheltered urban rooftop in a low-electricity-cost region.

Accurate ROI modelling starts with an honest wind resource assessment for the specific installation point, not a regional average or a manufacturer's headline capacity factor. Wind speeds vary significantly over short distances — a rooftop parapet can halve the useful wind resource compared to a free-standing location ten metres away on the same campus.

The correct framing is not "what is the payback period for a commercial wind turbine" but "what is the payback period for this turbine at this location, displacing electricity at this site's actual consumption profile and tariff."`,
      },
      {
        heading: "The core ROI calculation",
        body: `The simple payback period calculation is straightforward:

Simple payback (years) = Total installed cost ÷ Annual net benefit

Annual net benefit = (Annual energy yield in kWh × electricity cost per kWh) − annual operating costs

The critical inputs are annual energy yield, electricity price, and total installed cost — and each has significant uncertainty if not assessed rigorously.

Annual energy yield depends on the capacity factor at the installation point. For small commercial turbines in suitable locations, capacity factors of 15–25% are realistic. At 20%, a 50 kW turbine generates approximately 87,600 kWh per year. At a commercial electricity rate of £0.22/kWh, that represents approximately £19,270 in annual avoided cost — before operating expenses.

Operating costs for VAWTs are typically lower than for horizontal-axis turbines of equivalent size, partly because the generator is located at ground level rather than in an elevated nacelle. Annual O&M budgets for small commercial VAWTs are commonly estimated in the range of 1–2% of installed capital cost.`,
      },
      {
        heading: "What drives a viable return",
        body: `Three factors have the greatest influence on whether a commercial wind turbine project produces a bankable return:

Wind resource quality. Projects at sites with a mean annual wind speed below 4 m/s at hub height are difficult to justify financially regardless of electricity price. Sites with average speeds of 5 m/s or above — exposed industrial campuses, perimeter fence lines on open ground, coastal industrial estates — produce materially better yield figures.

Electricity price. Commercial and industrial electricity consumers face higher per-unit costs than residential users, and in many markets commercial tariffs are rising faster than retail rates. High-consumption sites with significant day-time load — manufacturing, cold storage, logistics sorting facilities — benefit most from on-site generation because they can consume the output directly rather than exporting at a lower feed-in rate.

Installed cost. Total installed cost per kilowatt varies by turbine scale and site complexity. Foundations, electrical connection, and civil works are significant cost components. Projects that can share civil works with existing site infrastructure — using existing cable routes, structural connections, or transformer capacity — reduce the installed cost and improve payback.`,
      },
      {
        heading: "Grid connection and export revenue",
        body: `Grid-connected installations can sell surplus generation that is not consumed on-site. Export tariff rates vary by country and change over time; they are typically lower than the retail import rate. The financial case for a commercial wind turbine is usually stronger when site consumption is well matched to the generation profile — that is, when the facility operates during daylight hours and in conditions when the turbine is generating.

Off-grid and hybrid configurations — pairing a turbine with battery storage — can improve the match between generation and consumption, particularly for sites with significant evening or overnight load. The economics of hybrid systems depend on battery storage costs, which have been falling.

Where available, government incentives, capital grants, or green tariff mechanisms can materially improve project economics. These vary by jurisdiction and change with policy. Our site assessment process reviews applicable incentive frameworks during the financial modelling phase.`,
      },
      {
        heading: "What GEO's site assessment provides",
        body: `The site assessment we conduct prior to any project produces an indicative energy yield model and financial case built from site-specific wind data, the client's current electricity tariff and consumption profile, and an estimated installed cost for the relevant turbine model and site configuration. This is not a generic illustration — it is a project-specific model that provides the basis for a business case to internal stakeholders or funders.

We do not produce financial projections designed to make an unviable project appear viable. If the site wind resource is insufficient, we will say so in the assessment report and explain why. If a different installation location on the same site would produce a materially better yield, we will identify it.

To request a site assessment, use the enquiry form on the Contact page.`,
      },
    ],
  },

  // ─── Article 5 ────────────────────────────────────────────────────────────────
  {
    slug:     "vawt-maintenance-guide-commercial",
    title:    "VAWT Maintenance Guide: What Commercial Operators Need to Know",
    excerpt:  "Vertical-axis wind turbines have fewer moving parts and simpler access requirements than conventional turbines — but they still need a structured maintenance programme. This guide covers what that looks like in practice.",
    category: "Maintenance",
    readTime: "6 min read",
    author:   "GEO Wind Turbine Engineering Team",
    metaDescription: "VAWT maintenance guide for commercial operators — what scheduled inspections cover, how ground-level access simplifies servicing, and what remote monitoring provides.",
    sections: [
      {
        heading: "Why VAWT maintenance differs from HAWT maintenance",
        body: `Horizontal-axis wind turbines locate the generator, gearbox, and principal mechanical components in a nacelle at the top of the tower — typically 30 to 100 metres above ground on commercial machines. Inspection and service work at nacelle height requires either rope access technicians, a hydraulic work platform, or the turbine's own service lift. This access requirement adds time and cost to every maintenance visit and constrains the frequency with which routine inspections can realistically be completed.

Vertical-axis wind turbines, by contrast, place the generator and primary drive components at or near ground level. The blades and rotor assembly are the elevated components, but these are structurally simpler than a HAWT nacelle and do not require access to a rotating head or yaw system. Routine inspection, lubrication, and component replacement can be completed by a facilities team member with appropriate training without specialist access equipment.

This structural difference means VAWT maintenance programmes are typically less expensive per visit, can be completed more frequently, and are more compatible with an in-house facilities maintenance schedule.`,
      },
      {
        heading: "Scheduled inspection programme",
        body: `A structured maintenance schedule for a commercial VAWT typically covers the following intervals:

Annual inspection: a full mechanical and electrical inspection covering blade condition (surface integrity, any evidence of erosion, impact damage, or fatigue cracking at attachment points), rotor assembly (fastener torque, bearing condition, any evidence of imbalance), generator condition (winding insulation resistance, bearing temperature under load, cooling system where applicable), control system (firmware, fault log review, sensor calibration), electrical connections (torque checks, insulation condition, surge protection devices), and structural connections at the base and mounting points.

Six-monthly check: a visual inspection of blade surfaces and rotor, a review of the monitoring system alert log, and a check of electrical connections at the inverter and grid interface.

After extreme weather events: an inspection following any storm or wind event that exceeded the turbine's standard operating range. For roof-mounted installations, this includes checking the integrity of the structural attachment to the building.

The specific intervals and scope should follow the manufacturer's maintenance manual for the installed turbine model.`,
      },
      {
        heading: "Lubrication and consumables",
        body: `Bearing lubrication is the most frequent consumable maintenance task on a VAWT. Main shaft bearings and generator bearings have defined re-greasing intervals set by the manufacturer, typically expressed in operating hours or calendar months — whichever comes first. Using the specified grease type is important; incompatible lubricants can damage bearing seals and reduce service life.

For turbines operating in coastal, dusty, or chemically aggressive environments, more frequent inspections of blade surface condition and electrical enclosure seals are appropriate. Salt-laden air accelerates corrosion on electrical connectors and cabinet seals; a suitable protective coating and correct IP-rated enclosures are specified at installation, but periodic inspection confirms ongoing integrity.

Replacement blade sets, generator bearings, and control system components should be identified during project commissioning so that lead times are understood before components are needed.`,
      },
      {
        heading: "Remote monitoring and fault detection",
        body: `Remote monitoring systems fitted to commercial VAWT installations provide real-time generation data, operational status, and performance alerts without requiring a site visit. A well-configured monitoring system will alert the operator when output falls below expected levels for the prevailing wind speed — an early indicator of a blade imbalance, a bearing developing increased friction, or a grid connection issue.

Performance data from monitoring systems also enables comparison against the energy yield model produced at commissioning. A turbine generating 15% below its modelled output for a sustained period warrants investigation; a turbine matching or exceeding its model indicates the installation is performing as designed.

Monitoring data should be retained and reviewed at each annual inspection visit. A technician arriving with twelve months of performance data is better positioned to identify developing faults than one working from a visual inspection alone.`,
      },
      {
        heading: "What GEO Wind Turbine's maintenance service covers",
        body: `GEO Wind Turbine offers scheduled maintenance programmes for installed turbines, covering the annual and six-monthly inspection schedule described above. Our technical team carries out inspections to a documented checklist, produces a written condition report after each visit, and flags any items requiring remedial action with a recommended timeline and cost estimate.

For clients who prefer to manage routine maintenance in-house, we provide commissioning training for facilities teams, covering the inspection checklist, lubricant specifications, monitoring system operation, and the conditions under which to call for specialist support.

Remote monitoring is included as standard on all GEO Wind Turbine installations. Alert notifications go to the designated site contact; our technical team receives a copy of all performance alerts and will follow up where data indicates a developing issue.

To discuss a maintenance programme for an existing or planned installation, use the enquiry form on the Contact page.`,
      },
    ],
  },

  // ─── Article 6 ────────────────────────────────────────────────────────────────
  {
    slug:     "is-my-site-suitable-for-a-wind-turbine",
    title:    "Is My Site Suitable for a Wind Turbine? A Practical Assessment Guide",
    excerpt:  "Not every commercial site is a good candidate for a wind turbine installation. This guide walks through the five questions that determine whether a site is worth assessing in detail — and what the assessment involves.",
    category: "Applications",
    readTime: "7 min read",
    author:   "GEO Wind Turbine Engineering Team",
    metaDescription: "Is your commercial site suitable for a wind turbine? This practical guide covers the five factors that determine viability — wind resource, structure, planning, grid, and energy profile.",
    sections: [
      {
        heading: "Most sites can be assessed quickly",
        body: `The question of whether a site is suitable for a commercial wind turbine installation is often treated as more complicated than it needs to be at the initial stage. Five factors determine whether a site is worth pursuing to a full assessment: wind resource, structural suitability, planning context, grid connection, and energy consumption profile. A preliminary review of these factors — using publicly available data and a site visit — takes a few hours and gives a clear indication of whether detailed engineering work is warranted.

This guide sets out what each factor involves, what makes a site a good candidate, and what disqualifies a site early. It is intended for facilities managers, sustainability leads, and operations directors assessing commercial, industrial, and logistics sites.`,
      },
      {
        heading: "Wind resource: the first filter",
        body: `Wind speed is the primary determinant of energy yield, and energy yield is the primary determinant of financial viability. A site with a mean annual wind speed below 4 m/s at the proposed hub height is unlikely to produce a viable return under any reasonable electricity price assumption. A site with 5 m/s or above is worth assessing in detail.

Publicly available wind resource data — from national met office datasets and open-access wind mapping tools — provides a regional baseline. This baseline must then be adjusted for site-specific factors: topographic exposure (is the site on elevated open ground, or in a valley between structures?), surrounding obstructions (how far away are adjacent buildings, trees, or other wind shadows, and how tall are they?), and the effect of the site's own buildings on local wind flow.

Rooftop wind resource is typically lower than free-standing ground-level resource at the same location because rooftop turbulence reduces the effective wind speed and increases fatigue loading on the turbine. Ground-level installations on open areas of an industrial campus — perimeter fence lines, unused hardstanding at the site boundary — often produce better yield figures than rooftop positions on the same site.`,
      },
      {
        heading: "Structural suitability",
        body: `For rooftop installations, the existing structure must be capable of accepting the additional loads introduced by the turbine — both static (dead load from the turbine and mounting frame) and dynamic (thrust loads from wind pressure on the rotor and tower). These loads need to be assessed by a structural engineer against the building's as-built specification.

Modern industrial and commercial buildings constructed to current standards typically have adequate structural capacity for a small VAWT installation, but this must be confirmed rather than assumed. For older buildings or structures where the original structural design information is not available, a structural survey is required before a rooftop installation can be designed.

Ground-mounted installations on hardstanding or open land avoid the structural load question on the building but require their own foundation design. Foundation loads for small commercial VAWTs are well within the range routinely handled by in-situ concrete foundations, but the design must be specific to the installation location and the turbine model.`,
      },
      {
        heading: "Planning context",
        body: `Planning requirements vary by jurisdiction, installation type, and turbine scale. For many commercial sites in England, a single small turbine may qualify for permitted development rights — removing the need for a full planning application. Sites in conservation areas, national landscapes, or with specific planning constraints in the local development plan are subject to additional scrutiny.

The key planning questions at the preliminary stage are: does the proposed installation fall within a permitted development right, or is a full application required? Are there any designated area restrictions that would prevent or significantly complicate consent? Are neighbouring dwellings close enough to trigger noise or visual impact considerations?

A preliminary planning review by our engineering team takes around two to three hours using public data and identifies which consent route applies. This avoids investing in detailed engineering work before knowing whether planning consent is achievable.`,
      },
      {
        heading: "Grid connection and energy consumption profile",
        body: `A grid-tied installation needs a connection point capable of accepting the turbine's inverter output. For most commercial sites, this is straightforward — there is an existing grid connection with available capacity, and the inverter connects at the main distribution board or at a dedicated metering point. The distribution network operator's connection team can confirm the available capacity and the requirements for export metering.

The energy consumption profile of the site determines how much of the turbine's output can be used directly on-site and how much will be exported. Direct consumption — using the generated electricity in the facility rather than exporting it — is financially more attractive in most markets because the avoided import price is higher than the export rate.

Sites with continuous process loads — cold storage, compressed air, pumping, 24-hour manufacturing — are well suited to wind generation because they provide a consistent demand sink for the turbine's output at all hours. Sites with strongly intermittent or seasonal loads need more careful modelling of the consumption match.`,
      },
      {
        heading: "What the next step involves",
        body: `If your preliminary review of the five factors above suggests the site is worth pursuing — adequate wind resource, structural suitability likely, no obvious planning barriers, grid connection available, and consumption profile that matches generation — the next step is a GEO Wind Turbine site assessment.

The site assessment covers a wind resource evaluation at the proposed installation location using validated data and site-specific adjustment factors, a structural review of the proposed mounting position, a planning pre-screening, a grid connection review, and an indicative energy yield and financial model. The output is a written site report that gives you a clear basis for a project decision — not a sales document.

If the assessment identifies that the site is not well suited to a wind turbine installation, we will say so. If a different installation position on the same site would produce a materially better result, the report will identify it.

To request a site assessment or discuss whether your site is worth assessing, use the enquiry form on the Contact page.`,
      },
    ],
  },
];
