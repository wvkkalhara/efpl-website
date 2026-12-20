"""EnerFab project pages: one page per real project.

Every fact here comes from efpl.org or from the signed client letters of 2023
(shown on the site with signatures and private numbers blurred). Do not add
figures, clients or dates that are in neither. Running times are as of 2023. The "how" sections describe the
general technology only, not project-specific numbers.

Fields:
  slug, img, tag, name, sub, card (one-line summary for the list page),
  seo (title tag), desc (meta description),
  facts: list of (label, value) shown in the side panel,
  body: HTML for the project story,
  how: (heading, HTML) describing the technology in general terms,
  video: list of (youtube id, title) or [],
  gallery: list of (image, alt) or [],
  div: related solution slug, guides: related insight slugs,
  sources: list of (label, url)
"""

EFPL_SOLUTIONS = ("EnerFab (efpl.org): Our solutions", "https://efpl.org/page2.html")

SLSEA = ("Sri Lanka Sustainable Energy Authority letter, 28 April 2023", "/recognition/#letters")

# The seven plants the Sri Lanka Sustainable Energy Authority listed and checked,
# 28 April 2023: (name, place, start year, fuel replaced, tonnes of CO2 saved, project slug).
# The rows add up to 68,840 t; the letter prints a rounded total of 71,000, so the
# site uses the sum of the rows.
LEDGER = [
    ("C.W. Mackie rubber", "Horana", 2006, "Diesel", 16000, "ceymac-rubber-horana-gasifier"),
    ("Tea Factory Hotel", "Nuwara Eliya", 2008, "Diesel", 9000, "tea-factory-hotel-gasifier"),
    ("Heritance Kandalama", "Dambulla", 2010, "Diesel", 12000, "heritance-kandalama-gasifier"),
    ("Sandagiri Rubber Mills", "Dompe", 2010, "Diesel", 12000, ""),
    ("Sanmo TSR Factory", "Kaduwela", 2010, "Diesel", 12000, "sanmo-tsr-rubber-gasifier"),
    ("Apollo fish meal factory", "Mirigama", 2013, "Diesel", 5840, "apollo-marine-fish-meal-gasifier"),
    ("Happy Hen eggs", "Madurankuliya", 2018, "LP gas", 2000, "happy-hen-switz-lanka-gasifier"),
]

# Signed letters. Quotes are verbatim; [square brackets] mark a spelling fix.
LETTERS = [
    {"img": "letter-apollo-marine.jpg", "slug": "apollo-marine-fish-meal-gasifier", "org": "Apollo Marine International", "who": "Indika Abeyratne", "role": "Director",
     "quote": "…during the fuel crisis last year we managed to operate the [gasifier] and run the fish meal plant continuously."},
    {"img": "letter-heritance-kandalama.jpg", "slug": "heritance-kandalama-gasifier", "org": "Heritance Kandalama", "who": "Ravic Ferdinands", "role": "Chief Engineer",
     "quote": "The gasifiers have provided us with reliable and cost-effective energy."},
    {"img": "letter-ceymac-rubber.jpg", "slug": "ceymac-rubber-horana-gasifier", "org": "Ceymac Rubber Co. Ltd", "who": "Sugath Edirisinghe", "role": "General Manager",
     "quote": "During our 17 years of continuous operation of the gasifier since 2006, the EnerFab team has consistently delivered exceptional support."},
    {"img": "letter-switz-lanka.jpg", "slug": "happy-hen-switz-lanka-gasifier", "org": "Switz Lanka, Happy Hen eggs", "who": "Zaff Jeevunjee", "role": "CEO",
     "quote": "Their team has been knowledgeable, efficient, and responsive to our requirements."},
    {"img": "letter-sanmo-tsr.jpg", "slug": "sanmo-tsr-rubber-gasifier", "org": "Sanmo TSR Factory", "who": "Rasika Imbulana", "role": "Managing Director",
     "quote": "The WBG 350 Gasifier has been an excellent investment for our organization."},
    {"img": "letter-bgn-rubber.jpg", "slug": "bgn-rubber-factory-gasifier", "org": "B.G.N. Rubber Factory", "who": "B. G. Nandana", "role": "Proprietor",
     "quote": "The machine is still in operation, and we use it in a daily basis."},
]
AUTHORITY = {"img": "letter-slsea.jpg", "org": "Sri Lanka Sustainable Energy Authority", "who": "H.A. Vimal Nadeera", "role": "Deputy Director General (Supply Side Management)",
     "quote": "They have been able to supply and install reliable down draft gasifiers that have been instrumental in supporting our sustainable energy goals."}

_DRYER = ("How a dryer moves to wood gas", """<p>The dryer stays. A gasifier beside it turns small pieces of wood into producer gas, and a gas burner takes the place of the oil burner. The hot air going into the dryer does the same job as before.</p>
<p>Read <a href="/insights/furnace-oil-to-biomass-boiler-conversion/">converting from furnace oil to biomass</a>.</p>""")
_DRY_GUIDES = ["furnace-oil-to-biomass-boiler-conversion", "gliricidia-fuelwood-sri-lanka"]

PROJECTS = [
    {
        "slug": "ceymac-rubber-horana-gasifier", "img": "letter-ceymac-rubber.jpg", "tag": "Rubber, since 2006",
        "name": "Ceymac Rubber, Horana", "sub": "17 years of continuous running, and about 16,000 tonnes of CO₂ saved",
        "card": "A WBG 250 gasifier at C.W. Mackie’s rubber factory, running continuously since 2006.",
        "seo": "Ceymac Rubber (C.W. Mackie) Biomass Gasifier, Horana | EnerFab",
        "desc": "An EnerFab WBG 250 biomass gasifier has run at Ceymac Rubber, a C.W. Mackie subsidiary in Horana, since 2006, saving about 16,000 tonnes of CO2 by 2023.",
        "facts": [("Client", "Ceymac Rubber Co. Ltd, a subsidiary of C.W. Mackie PLC"), ("Place", "Aramanagolla, Horana"), ("Gasifier", "WBG 250"), ("Running since", "2006"), ("Fuel replaced", "Diesel"), ("CO₂ saved by 2023", "About 16,000 tonnes")],
        "body": """<p>Ceymac Rubber, a subsidiary of C.W. Mackie PLC, has run an EnerFab WBG 250 gasifier at its Horana factory since 2006. In June 2023 its general manager, Sugath Edirisinghe, confirmed 17 years of continuous operation.</p>
<p>EnerFab trained the factory’s first operators and spent the early months organising the fuelwood supply chain that still feeds the plant. The team makes regular visits to check that the system runs safely.</p>
<p>By the factory’s own estimate, the gasifier has avoided about 16,000 tonnes of CO₂. The Sri Lanka Sustainable Energy Authority gives the same figure.</p>""",
        "how": _DRYER, "video": [], "gallery": [], "div": "biomass-gasifiers", "guides": _DRY_GUIDES, "sources": [SLSEA, EFPL_SOLUTIONS],
    },
    {
        "slug": "heritance-kandalama-gasifier", "img": "kandalama-gasifier.jpg", "tag": "Hotel, since 2010",
        "name": "Heritance Kandalama", "sub": "A hotel running on wood gas since 2010",
        "card": "A WBG 250 gasifier at the Aitken Spence hotel in Dambulla, running since 2010.",
        "seo": "Heritance Kandalama Hotel Biomass Gasifier | EnerFab",
        "desc": "An EnerFab WBG 250 biomass gasifier has run at Heritance Kandalama, Dambulla, since 2010, replacing diesel and saving about 12,000 tonnes of CO2 by 2023.",
        "facts": [("Client", "Heritance Kandalama, Aitken Spence Hotels"), ("Place", "Dambulla"), ("Gasifier", "WBG 250"), ("Running since", "2010"), ("Fuel replaced", "Diesel"), ("CO₂ saved by 2023", "About 12,000 tonnes")],
        "body": """<p>EnerFab installed and commissioned a WBG 250 gasifier at Heritance Kandalama in 2010. In June 2023 the hotel’s chief engineer, Ravic Ferdinands, confirmed that it had been running continuously ever since.</p>
<p>The letter calls the gasifier an excellent investment whose benefits the hotel had reaped for 13 years. The Sri Lanka Sustainable Energy Authority puts the saving at about 12,000 tonnes of CO₂ over that time.</p>""",
        "how": ("How a gasifier serves a hotel", """<p>The gasifier heats wood with a limited supply of air, so instead of burning away it gives off a combustible gas. That gas is piped to a burner on the hotel’s heating equipment, in place of diesel.</p>
<p>Read <a href="/insights/how-biomass-gasification-works/">how biomass gasification works</a>.</p>"""),
        "video": [], "gallery": [], "div": "biomass-gasifiers", "guides": ["how-biomass-gasification-works", "furnace-oil-to-biomass-boiler-conversion"], "sources": [SLSEA, EFPL_SOLUTIONS],
    },
    {
        "slug": "apollo-marine-fish-meal-gasifier", "img": "letter-apollo-marine.jpg", "tag": "Fish meal, since 2013",
        "name": "Apollo Marine International", "sub": "The plant that kept running through the fuel crisis",
        "card": "A WBG 160 gasifier on a fish meal dryer. It kept the factory working through the 2022 fuel crisis.",
        "seo": "Apollo Marine Fish Meal Dryer Biomass Gasifier | EnerFab",
        "desc": "Apollo Marine has dried fish meal with an EnerFab WBG 160 biomass gasifier instead of diesel since 2013, and kept running through Sri Lanka's 2022 fuel crisis.",
        "facts": [("Client", "Apollo Marine International (Pvt) Ltd"), ("Head office", "Wathupitiwala EPZ, Nittambuwa"), ("Gasifier", "WBG 160"), ("Running since", "2013"), ("Fuel replaced", "Diesel"), ("CO₂ saved by 2023", "5,840 tonnes (SLSEA)"), ("Fuelwood", "Gliricidia and cinnamon")],
        "body": """<p>Apollo Marine International has used an EnerFab WBG 160 gasifier in place of diesel on its fish meal dryer since 2013.</p>
<p>When diesel ran short across Sri Lanka in 2022, the factory did not have to wait for it. Director Indika Abeyratne wrote that they managed to operate the gasifier and run the fish meal plant continuously.</p>
<p>EnerFab also connected the factory with suppliers of sustainably harvested Gliricidia and cinnamon wood, and visits to advise on maintenance. In October 2023 the company said it was discussing a second system to increase the factory’s capacity.</p>""",
        "how": _DRYER, "video": [], "gallery": [], "div": "biomass-gasifiers", "guides": _DRY_GUIDES, "sources": [SLSEA],
    },
    {
        "slug": "sanmo-tsr-rubber-gasifier", "img": "letter-sanmo-tsr.jpg", "tag": "Rubber, since 2010",
        "name": "Sanmo TSR Factory", "sub": "A rubber dryer switched from furnace oil to wood gas",
        "card": "A WBG 350 gasifier on a rubber dryer that used to burn furnace oil, running since 2010.",
        "seo": "Sanmo TSR Rubber Dryer, Furnace Oil to Biomass | EnerFab",
        "desc": "Sanmo TSR Factory switched its rubber dryer from furnace oil to an EnerFab WBG 350 biomass gasifier in 2010, saving about 12,000 tonnes of CO2 by 2023.",
        "facts": [("Client", "Sanmo TSR Factory"), ("Place", "Dehigahahena, Dompe"), ("Gasifier", "WBG 350"), ("Running since", "2010"), ("Fuel replaced", "Furnace oil"), ("CO₂ saved by 2023", "About 12,000 tonnes")],
        "body": """<p>Sanmo makes technically specified rubber (TSR). EnerFab proposed switching the factory’s dryer away from furnace oil, and installed a WBG 350 gasifier in 2010.</p>
<p>In May 2023 managing director Rasika Imbulana confirmed it had run continuously for 13 years, and called it an excellent investment for the factory.</p>""",
        "how": _DRYER, "video": [], "gallery": [], "div": "biomass-gasifiers", "guides": _DRY_GUIDES, "sources": [SLSEA],
    },
    {
        "slug": "bgn-rubber-factory-gasifier", "img": "letter-bgn-rubber.jpg", "tag": "Rubber, since 2010",
        "name": "B.G.N. Rubber Factory", "sub": "Furnace oil out, Gliricidia and cinnamon wood in",
        "card": "A WBG 250 gasifier in Padukka, used every day since 2010 on locally grown wood.",
        "seo": "B.G.N. Rubber Factory Biomass Gasifier, Padukka | EnerFab",
        "desc": "B.G.N. Rubber Factory in Padukka stopped using furnace oil for its dryer with an EnerFab WBG 250 gasifier, in daily use since 2010 on Gliricidia and cinnamon wood.",
        "facts": [("Client", "B.G.N. Rubber Factory"), ("Place", "Miriyagalla, Padukka"), ("Gasifier", "WBG 250"), ("Running since", "2010"), ("Fuel replaced", "Furnace oil"), ("Fuelwood", "Gliricidia and cinnamon")],
        "body": """<p>B.G.N. Rubber Factory has run an EnerFab WBG 250 gasifier since 2010. It burns locally grown Gliricidia sepium and cinnamon wood, and the factory no longer uses furnace oil for its dryer.</p>
<p>In June 2023 the proprietor, B. G. Nandana, wrote that the machine was still in daily use after 13 years, that the factory had adapted it over time to suit its own process, and that it had brought good profits over the years.</p>""",
        "how": _DRYER, "video": [], "gallery": [], "div": "biomass-gasifiers", "guides": _DRY_GUIDES, "sources": [("B.G.N. Rubber Factory letter, 17 June 2023", "/recognition/#letters")],
    },
    {
        "slug": "happy-hen-switz-lanka-gasifier", "img": "letter-switz-lanka.jpg", "tag": "Poultry, since 2018",
        "name": "Happy Hen, Switz Lanka", "sub": "An egg farm off LP gas, with EnerFab running the plant",
        "card": "A WBG 160 gasifier replaced LP gas at the Happy Hen egg farm in 2018. EnerFab operates and maintains it.",
        "seo": "Happy Hen Egg Farm, LPG to Biomass Gasifier | EnerFab",
        "desc": "Switz Lanka's Happy Hen egg farm in Madurankuliya replaced LP gas with an EnerFab WBG 160 biomass gasifier in 2018. EnerFab has operated and maintained it since 2021.",
        "facts": [("Client", "Switz Lanka (Pvt) Ltd"), ("Place", "Madurankuliya, Puttalam district"), ("Gasifier", "WBG 160"), ("Running since", "2018"), ("Fuel replaced", "LP gas"), ("CO₂ saved by 2023", "About 2,000 tonnes"), ("Operation", "EnerFab, under an O&M agreement since 2021")],
        "body": """<p>Switz Lanka, the company behind Happy Hen eggs, has used an EnerFab WBG 160 gasifier at its farm since 2018 in place of LP gas.</p>
<p>In 2021 it signed an operation and maintenance agreement, so EnerFab now runs the plant and sends regular reports on its performance.</p>
<p>CEO Zaff Jeevunjee reported lower energy costs and about 2,000 tonnes of CO₂ saved by June 2023, and recommended EnerFab to other organisations.</p>""",
        "how": ("What an O&M agreement covers", """<p>Not every business wants to run an energy plant. Under an operation and maintenance agreement, EnerFab’s team operates the gasifier, looks after it and reports on how it is doing, and the client simply uses the heat.</p>
<p>See <a href="/solutions/biomass-gasifiers/">what EnerFab provides with a gasifier</a>.</p>"""),
        "video": [], "gallery": [], "div": "biomass-gasifiers", "guides": ["how-biomass-gasification-works", "gliricidia-fuelwood-sri-lanka"], "sources": [SLSEA, EFPL_SOLUTIONS],
    },
    {
        "slug": "tea-factory-hotel-gasifier", "img": "tea-factory-hotel.jpg", "tag": "Hotel, since 2008",
        "name": "Tea Factory Hotel", "sub": "Hill-country hotel heating, without the diesel",
        "card": "A gasifier at the Aitken Spence hotel in Nuwara Eliya, saving about 9,000 tonnes of CO₂ by 2023.",
        "seo": "Tea Factory Hotel Biomass Gasifier, Nuwara Eliya | EnerFab",
        "desc": "An EnerFab biomass gasifier replaced diesel at the Aitken Spence Tea Factory Hotel in Nuwara Eliya, saving about 9,000 tonnes of CO2 over 15 years to 2023.",
        "facts": [("Client", "The Tea Factory Hotel, Aitken Spence Group"), ("Place", "Nuwara Eliya"), ("Running since", "2008"), ("Fuel replaced", "Diesel"), ("CO₂ saved by 2023", "About 9,000 tonnes"), ("Press", "Daily News, November 2007")],
        "body": """<p>The Tea Factory Hotel, part of the Aitken Spence group, replaced diesel with an EnerFab biomass gasifier. The Daily News reported on the installation in November 2007.</p>
<p>The Sri Lanka Sustainable Energy Authority lists it as running from 2008, with 15 years of service and about 9,000 tonnes of CO₂ saved by April 2023.</p>""",
        "how": ("Why wood suits a hotel", """<p>A hotel needs heat every day of the year. A gasifier makes it from locally grown wood, so the cost of that heat no longer follows the price of imported diesel.</p>
<p>Read <a href="/insights/how-biomass-gasification-works/">how biomass gasification works</a>.</p>"""),
        "video": [], "gallery": [], "div": "biomass-gasifiers", "guides": ["how-biomass-gasification-works", "furnace-oil-to-biomass-boiler-conversion"],
        "sources": [SLSEA, ("Daily News, 5 November 2007", "http://archives.dailynews.lk/2007/11/05/bus10.asp")],
    },
    {
        "slug": "rubber-dryer-diesel-to-producer-gas",
        "img": "producer-gas-flame.jpg", "tag": "Thermal, since 2006",
        "name": "Rubber processing plant dryer", "sub": "50 litres of diesel an hour replaced",
        "card": "A dryer that burned 50 litres of diesel an hour, switched to an EnerFab gasifier in 2006 and still running.",
        "seo": "Diesel Dryer to Biomass Gasifier, Rubber Plant | EnerFab",
        "desc": "EnerFab replaced a rubber processing dryer's 50 L/hr diesel burner with a producer-gas burner and biomass gasifier. It has run from 2006 to date.",
        "facts": [("Sector", "Rubber processing"), ("Equipment", "Dryer"), ("Fuel replaced", "Diesel, 50 litres an hour"), ("New fuel", "Producer gas from biomass"), ("Year", "2006"), ("Status", "Operating to date")],
        "body": """<p>The dryer at a rubber processing plant burned 50 litres of diesel every hour. EnerFab replaced the diesel burner with a producer-gas burner fed by an EnerFab biomass gasifier.</p>
<p>The conversion was made in 2006, and the dryer has operated on producer gas from then to date.</p>
<p>The video below shows the installation.</p>""",
        "how": ("How a diesel dryer switches to biomass", """<p>The dryer itself stays. Only the burner changes: the diesel burner is replaced with one designed for producer gas, and a gasifier beside the dryer makes the gas from wood. The flame heats the dryer air just as the diesel flame did.</p>
<p>The same approach works for boilers, furnaces and kilns running on diesel, furnace oil or LPG. Read <a href="/insights/furnace-oil-to-biomass-boiler-conversion/">converting from furnace oil to biomass</a>.</p>"""),
        "video": [("Az4ZQNXVZ7U", "Gasifier installed by EnerFab to replace 50 litres per hour of diesel in a rubber processing plant")], "gallery": [],
        "div": "biomass-gasifiers", "guides": ["furnace-oil-to-biomass-boiler-conversion", "how-biomass-gasification-works"],
        "sources": [EFPL_SOLUTIONS],
    },
    {
        "slug": "200kw-gasifier-generator-wood-processing",
        "img": "commissioning-250kw-gasifier.jpg", "tag": "Electrical, 2017",
        "name": "Wood processing plant", "sub": "200 kW gasifier generator",
        "card": "200 kW of electricity from the factory’s own waste wood, with a further 400 kW of heat available.",
        "seo": "200 kW Biomass Gasifier Generator, Sri Lanka | EnerFab",
        "desc": "In 2017 EnerFab installed a 200 kW gasifier generator at a wood processing plant, making electricity from mill waste wood. 400 kW of heat is also available.",
        "facts": [("Sector", "Wood processing"), ("Year", "2017"), ("Output", "200 kW electricity"), ("Fuel", "Factory waste wood"), ("Heat available", "A further 400 kW thermal"), ("System", "Gasifier, gas cleaning, engine generator")],
        "body": """<p>In 2017 EnerFab installed a 200 kW electrical system at a wood processing plant. The gasifier runs on the factory’s own waste wood and feeds an internal combustion engine that drives a generator.</p>
<p>The project showed that producer gas from EnerFab’s gasifier is clean enough to run an internal combustion engine. A further 400 kW of thermal energy is available from the engine’s exhaust and cooling system.</p>
<p>Waste that once had to be disposed of is now the plant’s power source.</p>""",
        "how": ("From waste wood to electricity", """<p>For power generation the gas must be much cleaner and cooler than for a burner. After the reactor, it passes through a cyclone and cleaning vessels to remove dust and tar, then into a gas engine coupled to a generator.</p>
<p>Recovering the engine’s heat for drying or hot water turns the plant into combined heat and power (CHP). Read <a href="/insights/biomass-chp-gasifier-generator/">biomass CHP with a gasifier generator</a>, or explore the 3D plant on the <a href="/solutions/biomass-gasifiers/">gasifier page</a>.</p>"""),
        "video": [("334j_wDnESI", "200 kW gasifier generator by EnerFab"), ("088d9Otk_18", "EnerFab biomass gasifier generator set")], "gallery": [],
        "div": "biomass-gasifiers", "guides": ["biomass-chp-gasifier-generator", "how-biomass-gasification-works"],
        "sources": [EFPL_SOLUTIONS],
    },
    {
        "slug": "nawagaththegama-fuelwood-plantation",
        "img": "plantation-hills.jpg", "tag": "Plantation, 2008",
        "name": "Nawagaththegama energy plantation", "sub": "40,000 plants on former scrubland",
        "card": "A model fuelwood plantation planted on scrubland in the Maha season of 2008, now mature.",
        "seo": "Nawagaththegama Fuelwood Energy Plantation, Puttalam | EnerFab",
        "desc": "EnerFab's model fuelwood plantation at Nawagaththegama, Puttalam: 40,000 plants at 2 × 1 m spacing, planted on scrubland in the 2008 Maha season, now mature.",
        "facts": [("Location", "Nawagaththegama, Puttalam district"), ("Planted", "Maha season, 2008"), ("Plants", "40,000"), ("Spacing", "2 m × 1 m"), ("Land before", "Scrubland"), ("Status", "Mature")],
        "body": """<p>EnerFab established a model fuelwood plantation at Nawagaththegama in the Puttalam district. It has 40,000 plants at a spacing of 2 by 1 metres, planted in the Maha season of 2008, and the plants have now grown to maturity.</p>
<p>Before planting, the land was scrubland. It is now green vegetation that enriches the soil with nitrogen, supplies fuel to industry and improves the local microclimate.</p>
<p>The plantation shows how EnerFab’s gasifiers can run on wood that is grown, cut and regrown, alongside the network of farmers who supply EnerFab with fuelwood.</p>""",
        "how": ("How an energy plantation works", """<p>Fast-growing leguminous trees such as Gliricidia are cut back regularly and regrow from the stump, a method called short-rotation coppicing. The trees fix nitrogen, so the land improves while it produces fuel.</p>
<p>Read <a href="/insights/gliricidia-fuelwood-sri-lanka/">Gliricidia fuelwood in Sri Lanka</a>.</p>"""),
        "video": [("P8rSUtO4fnU", "Energy Plantation")],
        "gallery": [("plantation-scrubland.jpg", "Nawagaththegama site before planting"), ("plantation-2008-seedlings.jpg", "Young plants at 2 by 1 metre spacing"), ("plantation-young.jpg", "Plantation establishing"), ("plantation-growing.jpg", "Plantation growing"), ("plantation-mature.jpg", "Mature energy crop"), ("plantation-hills.jpg", "The plantation across the hills")],
        "div": "fuelwood-biomass-supply", "guides": ["gliricidia-fuelwood-sri-lanka", "how-biomass-gasification-works"],
        "sources": [EFPL_SOLUTIONS],
    },
    {
        "slug": "aitken-spence-power-mini-hydro",
        "img": "hydro-generators.jpg", "tag": "Hydro, 2009",
        "name": "Aitken Spence Power mini-hydro", "sub": "GUGLER turbines",
        "card": "EnerFab was assigned the installation of the GUGLER machinery and local technical support.",
        "seo": "Aitken Spence Power Mini-Hydro, GUGLER Turbines | EnerFab",
        "desc": "In December 2009 Aitken Spence Power signed for GUGLER hydro turbines for a mini-hydro site. EnerFab was assigned installation and local technical support.",
        "facts": [("Client", "Aitken Spence Power"), ("Signed", "December 2009"), ("Equipment", "GUGLER Water Turbines"), ("EnerFab role", "Installation and local technical support")],
        "body": """<p>In December 2009 Aitken Spence Power signed for GUGLER hydro turbines for one of its mini-hydro sites. EnerFab, the sole agent in Sri Lanka for GUGLER Water Turbines, was assigned the installation of the machinery and local technical support.</p>
<p>Having the turbine maker’s local agent on site means installation, commissioning and later support come from one team in Sri Lanka.</p>""",
        "how": ("Choosing a hydro turbine", """<p>GUGLER makes Kaplan, Pelton and Francis turbines from 5 kW to 10 MW, in horizontal and vertical layouts. Which type suits a site depends mainly on the head (the height the water falls) and the flow.</p>
<p>Read <a href="/insights/mini-hydro-turbine-selection/">mini-hydro turbine selection</a>.</p>"""),
        "video": [], "gallery": [],
        "div": "mini-hydro-power-plants", "guides": ["mini-hydro-turbine-selection"],
        "sources": [EFPL_SOLUTIONS],
    },
    {
        "slug": "kirkoswald-hydropower-francis-turbines",
        "img": "hydro-battalgalla.jpg", "tag": "Hydro, 2010",
        "name": "Kirkoswald hydropower project", "sub": "3 Francis turbines, 4.5 MW",
        "card": "A turnkey GUGLER contract for three Francis turbines, 4.5 MW in total, including all electromechanical equipment.",
        "seo": "Kirkoswald Hydropower, 4.5 MW Francis Turbines | EnerFab",
        "desc": "In March 2010 Bogo Power awarded GUGLER Water Turbines, represented in Sri Lanka by EnerFab, a turnkey contract for three Francis turbines totalling 4.5 MW.",
        "facts": [("Client", "Bogo Power (Pvt) Ltd"), ("Awarded", "March 2010"), ("Turbines", "3 × Francis"), ("Capacity", "4.5 MW total"), ("Contract", "Turnkey, all electromechanical equipment"), ("Supplier", "GUGLER Water Turbines")],
        "body": """<p>In March 2010 Bogo Power (Pvt) Ltd awarded GUGLER Water Turbines a turnkey contract for the Kirkoswald hydropower project: three Francis turbines with a total capacity of 4.5 MW, including all the electromechanical equipment.</p>
<p>GUGLER is represented in Sri Lanka by EnerFab, its sole agent.</p>""",
        "how": ("Why Francis turbines", """<p>Francis turbines suit medium heads and moderate flows. Splitting a plant into several units lets it keep generating efficiently when river flow drops in the dry season.</p>
<p>Read <a href="/insights/mini-hydro-turbine-selection/">mini-hydro turbine selection</a>.</p>"""),
        "video": [], "gallery": [],
        "div": "mini-hydro-power-plants", "guides": ["mini-hydro-turbine-selection"],
        "sources": [EFPL_SOLUTIONS],
    },
    {
        "slug": "factory-energy-audits",
        "img": "energy-audit-pipework.jpg", "tag": "ESCO",
        "name": "15+ detailed energy audits", "sub": "Garment and tea factories",
        "card": "Detailed energy audits completed in knitted-garment factories, tea factories and other sectors.",
        "seo": "Factory Energy Audits Sri Lanka, Garment & Tea | EnerFab",
        "desc": "EnerFab has completed more than 15 detailed energy audits in Sri Lankan knitted-garment factories, tea factories and other sectors, with turnkey energy-saving projects.",
        "facts": [("Audits", "More than 15 detailed audits"), ("Sectors", "Knitted garments, tea, others"), ("Services", "Preliminary and detailed audits, energy studies"), ("Follow-on", "Turnkey energy-saving projects with a payback guarantee")],
        "body": """<p>EnerFab’s ESCO division has completed more than 15 detailed energy audits in knitted-garment factories, tea factories and other sectors.</p>
<p>An audit measures where a factory’s energy goes and where it is wasted. EnerFab then implements the energy-saving measures on a turnkey basis, with a payback guarantee.</p>""",
        "how": ("What an energy audit covers", """<p>A preliminary audit is a walk-through that finds the obvious savings. A detailed audit uses metering instruments to measure steam, compressed air, electricity and heat use, then costs each saving and its payback period.</p>
<p>Read <a href="/insights/industrial-energy-audit-sri-lanka/">industrial energy audits in Sri Lanka</a>.</p>"""),
        "video": [], "gallery": [],
        "div": "esco-energy-solutions", "guides": ["industrial-energy-audit-sri-lanka", "furnace-oil-to-biomass-boiler-conversion"],
        "sources": [EFPL_SOLUTIONS],
    },
]
