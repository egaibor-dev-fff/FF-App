const sections = [
  {
    id: "mission",
    focus: "Mission",
    title: "Core mission of the fire service",
    listen:
      "The core mission of the fire service is simple and testable: save lives while protecting property and the environment. That order matters. Life safety comes first, then incident stabilization, then property and environmental protection. On a test, if you see several correct-sounding answers, pick the one that puts life safety and protection first.",
    mustKnow: [
      "The fire service exists to save lives, protect property, and protect the environment.",
      "Modern firefighters respond to fires, medical calls, rescues, hazardous conditions, public education, and prevention work.",
      "The mission includes emergency response and preventing emergencies before they happen."
    ],
    examTip: "Mission questions usually reward the broad answer, not only fire suppression."
  },
  {
    id: "history",
    focus: "History",
    title: "History shaped today's codes",
    listen:
      "Fire-service history is not just trivia. Major fires led directly to stronger fire codes and building codes. Remember the pattern: a tragedy happens, investigators learn why lives or property were lost, then new rules are created to prevent the same failure. Important examples include Boston as the first paid fire department in 1678, Philadelphia as the first volunteer department in 1737 under Benjamin Franklin, and landmark fires such as Chicago, Peshtigo, Iroquois Theatre, Triangle Shirtwaist, Our Lady of the Angels School, Beverly Hills Supper Club, and The Station Nightclub.",
    mustKnow: [
      "Boston, 1678: first paid fire department in the United States.",
      "Philadelphia, 1737: first volunteer department, under Benjamin Franklin.",
      "Fire codes focus on preventing fires, limiting fire spread, and protecting occupants during evacuation.",
      "Building codes focus on how structures are designed, built, and remodeled.",
      "Major tragedies often drive code updates."
    ],
    examTip: "If the question asks why codes changed, connect it to lessons learned from previous fires."
  },
  {
    id: "symbols",
    focus: "Traditions",
    title: "Symbols and traditions",
    listen:
      "The chapter connects fire-service symbols to culture. The Maltese Cross is associated with the fire service and the eight points are linked to firefighter qualities: observant, tactful, resourceful, persevering, dexterous, clear, sympathetic, and always using good judgment. Bells, trumpets, and fireplugs are also traditions. A chief's trumpet was an older device for giving orders before modern communication tools.",
    mustKnow: [
      "Maltese Cross: traditional fire-service symbol.",
      "The eight points represent firefighter attributes.",
      "Fireplugs were historical plugs used to access water from wooden pipes.",
      "Chief's trumpet, also called chief's bugle, helped officers give orders before modern radios."
    ],
    examTip: "For the Maltese Cross, memorize the idea of eight attributes even if you cannot list every word perfectly."
  },
  {
    id: "modern",
    focus: "Modern Fire Service",
    title: "Department types and modern tools",
    listen:
      "Modern fire departments are usually career, volunteer, or combination. Career means paid full-time members. Volunteer means the department is staffed by volunteers. Combination means both. The NFPA estimate in the review says just over one million firefighters in the United States, about thirty-five percent career and sixty-five percent volunteer. Modern tools that improved safety include SCBA, thermal imaging devices, protective gear, apparatus, and communications equipment.",
    mustKnow: [
      "Career department: paid, full-time firefighters.",
      "Volunteer department: volunteer firefighters.",
      "Combination department: both paid full-time and volunteer firefighters.",
      "About 35 percent career and 65 percent volunteer firefighters in the United States.",
      "SCBA, thermal imaging, PPE, apparatus, and communications improved firefighter safety."
    ],
    examTip: "Do not mix up department type with apparatus type. Career, volunteer, and combination describe staffing."
  },
  {
    id: "standards",
    focus: "Standards",
    title: "Who creates codes and certifications",
    listen:
      "Certification and standards organizations are easy test targets. Pro Board and IFSAC deal with fire-service certification systems. NFPA and ICC develop codes and standards related to fire protection, life safety, and buildings. NFPA is the National Fire Protection Association. ICC is the International Code Council.",
    mustKnow: [
      "Pro Board: National Board on Fire Service Professional Qualifications.",
      "IFSAC: International Fire Service Accreditation Congress.",
      "NFPA: develops and maintains fire safety codes and standards.",
      "ICC: creates standards and codes for buildings.",
      "AHJ means authority having jurisdiction: the organization, office, or person responsible for enforcing or approving code requirements."
    ],
    examTip: "If the answer choices include Pro Board and IFSAC, think certification. If they include NFPA and ICC, think codes and standards."
  },
  {
    id: "crr",
    focus: "CRR",
    title: "Community risk reduction",
    listen:
      "Community risk reduction, or CRR, is a modern fire-service priority. It means identifying local risks, prioritizing them, and investing resources to reduce how often emergencies happen and how severe they become. The five Es of CRR are Education, Engineering, Enforcement, Economic incentives, and Emergency response. Prevention matters because fewer fires mean fewer civilian injuries, fewer firefighter injuries, and less property loss.",
    mustKnow: [
      "CRR means identifying and prioritizing local risks, then reducing their occurrence and impact.",
      "The five Es are Education, Engineering, Enforcement, Economic incentives, and Emergency response.",
      "Fire-service culture includes duty, honor, service, safety, and excellence.",
      "Prevention reduces loss of life, injuries, and property damage."
    ],
    examTip: "The five Es are one of the highest-yield memory lists in the chapter."
  },
  {
    id: "sops",
    focus: "SOP/SOG",
    title: "Policies, SOPs, and SOGs",
    listen:
      "Standard operating procedures and standard operating guidelines help members perform tasks in a consistent way. SOPs are written directives for routine performance. SOGs also guide routine action, but may allow variation because of operational needs. Firefighters must know, understand, and frequently review department SOPs and SOGs. A policy states expectations but may require judgment. A regulation is a government mandate. A standard uses shall for mandatory requirements.",
    mustKnow: [
      "SOP: standard operating procedure, a written directive for routine performance.",
      "SOG: standard operating guideline, a written directive that can vary due to operational need.",
      "Firefighters should know and frequently review department SOPs and SOGs.",
      "Policy gives expectations and often requires judgment.",
      "Regulation is issued and enforced by government bodies.",
      "Standard contains mandatory provisions, often using the word shall."
    ],
    examTip: "If the question says all firefighters do a task the same way, think SOP or SOG."
  },
  {
    id: "apparatus",
    focus: "Apparatus",
    title: "Apparatus and companies",
    listen:
      "Apparatus questions are usually definition questions. An engine or pumper has a pump, carries hose, maintains a booster tank, and carries ladders and hand tools. A truck, ladder truck, aerial, or tower ladder has aerial equipment, ground ladders, and many tools. A quint has five components: pump, water tank, hose storage, aerial device, and ground ladders. A mobile water supply apparatus transports water and may be called a tanker or tender. Rescue apparatus carry rescue tools. Wildland apparatus are usually four-wheel drive and carry water, a pump, and wildland tools.",
    mustKnow: [
      "Engine or pumper: pump, hose, water tank, ladders, and hand tools.",
      "Truck or aerial: aerial device, ground ladders, and extensive tools.",
      "Quint: pump, water tank, hose storage, aerial device, and ground ladders.",
      "Mobile water supply apparatus: tanker or tender used to transport water.",
      "Rescue apparatus: carries rescue tools and equipment.",
      "Wildland apparatus: four-wheel drive, water tank, pump, and wildland tools."
    ],
    examTip: "Quint means five. If you remember the five components, you can handle most quint questions."
  },
  {
    id: "command",
    focus: "Command",
    title: "Roles, ranks, and command",
    listen:
      "A fire department is the organization. A fire station or fire house is the building. A company, crew, or unit is a group of firefighters assigned to specific apparatus and responsibilities. The fire service uses a paramilitary, rank-based chain of command. The common order is firefighter, lieutenant, captain, battalion chief, assistant or deputy or division chief, and fire chief. An incident commander is used when one agency responds. Unified command is used when multiple agencies work together.",
    mustKnow: [
      "Fire department: organization. Fire station or fire house: building.",
      "Company, crew, and unit describe groups of firefighters with duties or apparatus assignments.",
      "Typical rank order: firefighter, lieutenant, captain, battalion chief, assistant/deputy/division chief, fire chief.",
      "Incident commander: responsible for all incident activities.",
      "Unified command: multiple agencies manage one incident with common objectives."
    ],
    examTip: "Rank-order questions are common. Say the chain out loud until it feels automatic."
  },
  {
    id: "qualifications",
    focus: "Qualifications",
    title: "Candidates, recruits, CPAT, and firefighter levels",
    listen:
      "A candidate applies to become a firefighter. A recruit is a candidate whose application is accepted. Common qualifications include a valid driver's license, clean driving record, no criminal record, drug free status, and passing medical and physical fitness exams. The Candidate Physical Ability Test uses eight scenarios while wearing a fifty-pound vest: stair climb, ladder raise and extension, hose drag, equipment carry, forcible entry, search, rescue drag, and ceiling pull. Firefighter I works as a team member under direct supervision. Firefighter II has more training and works under general supervision.",
    mustKnow: [
      "Candidate: person who applies. Recruit: accepted candidate.",
      "Common requirements: valid license, clean driving record, no criminal record, drug free, medical exam, fitness exam.",
      "CPAT uses a 50-pound vest.",
      "CPAT events: stair climb, ladder raise and extension, hose drag, equipment carry, forcible entry, search, rescue drag, ceiling pull.",
      "Firefighter I: team member under direct supervision.",
      "Firefighter II: higher training level with greater responsibility under general supervision.",
      "Support personnel assist firefighters but are not firefighters."
    ],
    examTip: "CPAT is another high-yield list. Group it as climb, ladder, hose, carry, force, search, rescue, ceiling."
  },
  {
    id: "ems",
    focus: "EMS",
    title: "EMS levels and selected roles",
    listen:
      "Fire departments may include emergency medical roles. EMR provides initial medical assistance, bleeding control, CPR, and often assists in the ambulance. EMT can do EMR skills plus oxygen therapy, CPR, AED, basic airway devices, bleeding control, and medication assistance. AEMT adds selected advanced life support skills such as IV therapy, cardiac rhythm interpretation, and advanced airway management. Paramedic is the highest level listed here, with extensive advanced life support, drug administration, cardiac monitoring, advanced airways, and manual defibrillation.",
    mustKnow: [
      "EMR: initial medical assistance, bleeding control, CPR, assistant role.",
      "EMT: EMR skills plus basic emergency care, oxygen, AED, basic airways, and medication assistance.",
      "AEMT: EMT skills plus selected advanced life support.",
      "Paramedic: extensive advanced life support skills.",
      "Dispatcher is also called telecommunicator.",
      "PASS sounds an alarm if activated or if no motion is detected for 30 seconds."
    ],
    examTip: "For EMS levels, think increasing scope: EMR, EMT, AEMT, Paramedic."
  }
];

const quizQuestions = [
  {
    tag: "Mission",
    q: "What is the core mission of the fire service?",
    choices: [
      "Save lives while protecting property and the environment",
      "Protect buildings before protecting people",
      "Respond only to structure fires",
      "Enforce traffic laws during emergencies"
    ],
    answer: 0,
    why: "Life safety is first, with property and environmental protection also part of the mission."
  },
  {
    tag: "History",
    q: "What was the first paid fire department in the United States?",
    choices: ["Boston, 1678", "Philadelphia, 1737", "Chicago, 1871", "New Amsterdam, 1648"],
    answer: 0,
    why: "The review identifies Boston in 1678 as the first paid fire department in the United States."
  },
  {
    tag: "History",
    q: "Which city had the first volunteer fire department under Benjamin Franklin?",
    choices: ["Philadelphia", "Boston", "New York", "Jamestown"],
    answer: 0,
    why: "Philadelphia's 1737 volunteer department is linked with Benjamin Franklin."
  },
  {
    tag: "Codes",
    q: "What does a fire code primarily specify?",
    choices: [
      "Practices to prevent fires, limit spread, and protect occupants during evacuation",
      "How firefighters are promoted through the ranks",
      "Only the construction materials allowed for new homes",
      "The personal fitness requirements for recruits"
    ],
    answer: 0,
    why: "Fire codes focus on fire prevention, limiting fire spread, and life safety during evacuation."
  },
  {
    tag: "Codes",
    q: "What does a building code primarily specify?",
    choices: [
      "How structures are designed, constructed, and remodeled",
      "Which apparatus responds first",
      "The chain of command at a fire scene",
      "How fire investigators determine origin and cause"
    ],
    answer: 0,
    why: "Building codes address safe design, construction, and remodeling."
  },
  {
    tag: "History",
    q: "Which fire helped prompt the creation of NFPA 101, Life Safety Code?",
    choices: [
      "Triangle Shirtwaist Factory Fire",
      "Beverly Hills Supper Club Fire",
      "Peshtigo Fire",
      "The Station Nightclub Fire"
    ],
    answer: 0,
    why: "The Triangle Shirtwaist Factory Fire is tied to NFPA 101, Life Safety Code."
  },
  {
    tag: "History",
    q: "Which fire led to requirements such as exit lighting, sprinklers, standpipes, fire alarms, and flame-resistant scenery?",
    choices: [
      "Iroquois Theatre Fire",
      "Our Lady of the Angels School Fire",
      "Great Fire of Chicago",
      "Great Fire of London"
    ],
    answer: 0,
    why: "The Iroquois Theatre Fire is associated with those safety requirements."
  },
  {
    tag: "History",
    q: "Which fire led to new school requirements such as alarm systems, occupancy allowances, and staff fire safety training?",
    choices: [
      "Our Lady of the Angels School Fire",
      "The Station Nightclub Fire",
      "Triangle Shirtwaist Factory Fire",
      "Beverly Hills Supper Club Fire"
    ],
    answer: 0,
    why: "Our Lady of the Angels School Fire led to stronger school fire safety requirements."
  },
  {
    tag: "Modern",
    q: "A department staffed by both paid full-time firefighters and volunteer firefighters is called what?",
    choices: ["Combination", "Career", "Volunteer", "Unified"],
    answer: 0,
    why: "Combination departments use both paid full-time and volunteer staffing."
  },
  {
    tag: "Modern",
    q: "About what percentage of U.S. firefighters are volunteers according to the review?",
    choices: ["65 percent", "35 percent", "50 percent", "80 percent"],
    answer: 0,
    why: "The review says about 65 percent volunteer and 35 percent career."
  },
  {
    tag: "Standards",
    q: "Which organizations are connected with firefighter certification systems?",
    choices: ["Pro Board and IFSAC", "NFPA and ICC", "OSHA and EPA", "PIO and ISO"],
    answer: 0,
    why: "Pro Board and IFSAC accredit or recognize emergency service certification systems."
  },
  {
    tag: "Standards",
    q: "What does NFPA stand for?",
    choices: [
      "National Fire Protection Association",
      "National Firefighter Physical Assessment",
      "New Fire Prevention Agency",
      "National First-response Program Association"
    ],
    answer: 0,
    why: "NFPA is the National Fire Protection Association."
  },
  {
    tag: "Standards",
    q: "What does AHJ mean?",
    choices: [
      "Authority having jurisdiction",
      "Advanced hazardous job",
      "Apparatus handling judgment",
      "Assistant hose jurisdiction"
    ],
    answer: 0,
    why: "AHJ is the authority having jurisdiction, responsible for enforcing or approving code requirements."
  },
  {
    tag: "CRR",
    q: "What does community risk reduction focus on?",
    choices: [
      "Identifying local risks and reducing their occurrence and impact",
      "Only increasing fire suppression staffing",
      "Replacing all volunteer departments with career departments",
      "Writing promotion exams for company officers"
    ],
    answer: 0,
    why: "CRR identifies and prioritizes risks, then uses resources to reduce occurrence and impact."
  },
  {
    tag: "CRR",
    q: "Which set lists the five Es of community risk reduction?",
    choices: [
      "Education, Engineering, Enforcement, Economic incentives, Emergency response",
      "Engines, EMS, Entry, Evacuation, Evaluation",
      "Education, Equipment, Enforcement, Escape routes, Engines",
      "Evacuation, Exposure, Entry, Extension, Extinguishment"
    ],
    answer: 0,
    why: "The five Es are Education, Engineering, Enforcement, Economic incentives, and Emergency response."
  },
  {
    tag: "SOP/SOG",
    q: "Why are SOPs and SOGs developed?",
    choices: [
      "To help firefighters perform tasks in a consistent manner",
      "To replace the chain of command",
      "To decide which city gets a fire department",
      "To eliminate the need for training"
    ],
    answer: 0,
    why: "SOPs and SOGs create consistent routine performance for operational and administrative tasks."
  },
  {
    tag: "SOP/SOG",
    q: "Which statement best describes a standard?",
    choices: [
      "A document with mandatory provisions, often using the word shall",
      "A casual recommendation that can never be adopted into law",
      "A fire department building",
      "A personal preference of the company officer"
    ],
    answer: 0,
    why: "The review defines standards as documents with mandatory provisions using shall."
  },
  {
    tag: "Apparatus",
    q: "What is another common name for an engine?",
    choices: ["Pumper", "Tender", "Tower ladder", "Ambulance"],
    answer: 0,
    why: "Engine and pumper are used together in the review."
  },
  {
    tag: "Apparatus",
    q: "Which apparatus is also called a tanker or tender?",
    choices: ["Mobile water supply apparatus", "Rescue apparatus", "Truck company", "Initial attack apparatus"],
    answer: 0,
    why: "A mobile water supply apparatus transports water and may be called a tanker or tender."
  },
  {
    tag: "Apparatus",
    q: "What are the five components of a quint?",
    choices: [
      "Pump, water tank, hose storage, aerial device, ground ladders",
      "Pump, hydrant, ambulance bay, radio, fire mark",
      "Hose, hydrant, helmet, axe, extinguisher",
      "Aerial device, rescue boat, foam trailer, bell, trumpet"
    ],
    answer: 0,
    why: "Quint means five: pump, water tank, hose storage, aerial device, and ground ladders."
  },
  {
    tag: "Apparatus",
    q: "Which apparatus is typically four-wheel drive and carries wildland fire tools?",
    choices: ["Wildland apparatus", "Truck", "Ambulance", "Quint"],
    answer: 0,
    why: "Wildland apparatus are designed for rough terrain and carry water, a pump, and special tools."
  },
  {
    tag: "Organization",
    q: "What is the difference between a fire department and a fire station?",
    choices: [
      "The department is the organization; the station is the building",
      "The department is the building; the station is the rank system",
      "They mean exactly the same thing on every test",
      "A station is only used by volunteer firefighters"
    ],
    answer: 0,
    why: "The review states the fire department is the organization and the fire station or fire house is the building."
  },
  {
    tag: "Organization",
    q: "What is a company in the fire service?",
    choices: [
      "A basic organizational unit assigned to apparatus and responsibilities",
      "A private business that sells fire equipment",
      "Only a group of chief officers",
      "A fire code enforcement agency"
    ],
    answer: 0,
    why: "Companies, crews, or units are groups of firefighters assigned to apparatus and duties."
  },
  {
    tag: "Command",
    q: "Which rank usually comes directly after firefighter in the typical chain of command listed?",
    choices: ["Lieutenant", "Captain", "Battalion chief", "Fire chief"],
    answer: 0,
    why: "The order listed is firefighter, lieutenant, captain, battalion chief, assistant/deputy/division chief, fire chief."
  },
  {
    tag: "Command",
    q: "When is unified command used?",
    choices: [
      "When multiple agencies work together at an incident",
      "When only one agency responds",
      "Only during training exercises",
      "Only when a captain is absent"
    ],
    answer: 0,
    why: "Unified command coordinates multiple agencies with shared incident objectives."
  },
  {
    tag: "Command",
    q: "Who is responsible for all incident activities, strategies, tactics, and resources?",
    choices: ["Incident commander", "Fire marshal", "Dispatcher", "Fire protection engineer"],
    answer: 0,
    why: "The incident commander is responsible for overall incident activities."
  },
  {
    tag: "Qualifications",
    q: "What is a recruit?",
    choices: [
      "A candidate whose application has been accepted",
      "Anyone thinking about becoming a firefighter",
      "A firefighter who has become a captain",
      "A support person who is not allowed at the station"
    ],
    answer: 0,
    why: "A candidate applies; a recruit is accepted."
  },
  {
    tag: "Qualifications",
    q: "How much weight is worn during the CPAT scenarios listed in the review?",
    choices: ["50-pound vest", "25-pound vest", "75-pound vest", "No added weight"],
    answer: 0,
    why: "The CPAT scenarios are completed while wearing a 50-pound vest."
  },
  {
    tag: "Qualifications",
    q: "Which one is a CPAT event?",
    choices: ["Ceiling pull", "Fire investigation interview", "Pump maintenance exam", "Hazmat technician entry"],
    answer: 0,
    why: "Ceiling pull is one of the eight CPAT events."
  },
  {
    tag: "Qualifications",
    q: "How does the review describe Firefighter I?",
    choices: [
      "A team member working under direct supervision",
      "A firefighter who manages all incident operations",
      "A chief officer with battalion responsibility",
      "A support role that is not a firefighter"
    ],
    answer: 0,
    why: "Firefighter I functions as part of a firefighting team under direct supervision."
  },
  {
    tag: "Qualifications",
    q: "How does the review describe Firefighter II?",
    choices: [
      "A higher training level with greater responsibility under general supervision",
      "A candidate before the application is accepted",
      "A dispatcher assigned to one fire station",
      "A volunteer who does not need certification"
    ],
    answer: 0,
    why: "Firefighter II has a higher level of training and works under general supervision."
  },
  {
    tag: "Roles",
    q: "What do support personnel do?",
    choices: [
      "Assist firefighters but are not firefighters",
      "Command every emergency scene",
      "Replace the need for company officers",
      "Only perform fire attack inside hazardous areas"
    ],
    answer: 0,
    why: "Support personnel assist fire department members in environments that are not hazardous."
  },
  {
    tag: "EMS",
    q: "Which EMS level comes after EMT and before Paramedic in the list?",
    choices: ["AEMT", "EMR", "PIO", "EVT"],
    answer: 0,
    why: "The progression listed is EMR, EMT, AEMT, Paramedic."
  },
  {
    tag: "EMS",
    q: "Which EMS level can do EMT skills plus selected advanced life support such as IV therapy?",
    choices: ["AEMT", "EMR", "Dispatcher", "FLSE"],
    answer: 0,
    why: "AEMT adds advanced training such as IV therapy, rhythm interpretation, and advanced airway management."
  },
  {
    tag: "EMS",
    q: "What is another term for dispatcher?",
    choices: ["Telecommunicator", "Company officer", "Fire warden", "Technical rescuer"],
    answer: 0,
    why: "Dispatcher is also called telecommunicator."
  },
  {
    tag: "Safety",
    q: "What does a PASS device do?",
    choices: [
      "Sounds an alarm if activated or if no motion is detected for 30 seconds",
      "Measures how much water is in a tanker",
      "Turns a fire code into a building code",
      "Raises an aerial ladder automatically"
    ],
    answer: 0,
    why: "PASS alerts if the firefighter activates it or if the device senses no motion for 30 seconds."
  },
  {
    tag: "Roles",
    q: "Who monitors and assesses safety hazards and unsafe situations at an incident?",
    choices: ["Incident safety officer", "Fire protection engineer", "Emergency vehicle technician", "Fire and life safety educator"],
    answer: 0,
    why: "The incident safety officer monitors safety hazards and develops safety measures."
  },
  {
    tag: "Roles",
    q: "Who interfaces with the public and media during an incident?",
    choices: ["Public information officer", "Training officer", "Fire inspector", "Battalion chief"],
    answer: 0,
    why: "The PIO communicates with the public, media, and other agencies needing incident information."
  },
  {
    tag: "Roles",
    q: "Who conducts fire code inspections and applies codes and standards?",
    choices: ["Fire inspector", "Fire investigator", "Firefighter I", "Emergency vehicle technician"],
    answer: 0,
    why: "The fire inspector conducts inspections and applies codes and standards."
  },
  {
    tag: "Roles",
    q: "Who repairs and services emergency vehicles?",
    choices: ["Emergency vehicle technician", "Driver/operator", "Fire marshal", "Dispatcher"],
    answer: 0,
    why: "An emergency vehicle technician repairs and services emergency vehicles."
  },
  {
    tag: "Apparatus",
    q: "Which company is generally used for search and rescue at fire incidents?",
    choices: ["Rescue company", "Wildland company", "Truck company", "EMS company"],
    answer: 0,
    why: "The review describes rescue companies as generally used for search and rescue at fire incidents."
  },
  {
    tag: "Culture",
    q: "Which set best reflects fire-service culture in the review?",
    choices: [
      "Duty, honor, service, safety, and excellence",
      "Speed, secrecy, seniority, and sales",
      "Profit, contracts, staffing, and insurance",
      "Competition, convenience, and politics"
    ],
    answer: 0,
    why: "The review names duty, honor, service, safety, and excellence."
  },
  {
    tag: "History",
    q: "Fire marks historically showed what?",
    choices: [
      "A building was insured by a fire insurance company",
      "A firefighter had completed CPAT",
      "A structure had no fire hazards",
      "A hydrant was out of service"
    ],
    answer: 0,
    why: "Fire marks identified insured buildings for private firefighting payment."
  }
];

const flashcards = [
  ["5 Es of CRR", "Education, Engineering, Enforcement, Economic incentives, and Emergency response."],
  ["AHJ", "Authority having jurisdiction: the organization, office, or person responsible for enforcing or approving code requirements."],
  ["AEMT", "An EMS level above EMT with selected advanced life support skills such as IV therapy and advanced airway management."],
  ["Apparatus", "A vehicle used under emergency conditions to transport personnel, equipment, or support fire suppression and hazard control."],
  ["Assistant chief", "A midlevel chief, also called deputy chief or division chief."],
  ["Battalion chief", "Usually the first chief level, supervising calls and multiple stations or districts."],
  ["Building code", "Regulates how structures are designed, constructed, and remodeled."],
  ["Candidate", "A person who applies to become a firefighter."],
  ["Captain", "Second promotion rank, generally between lieutenant and battalion chief."],
  ["Chain of command", "A rank-based structure that creates an orderly line of authority."],
  ["Code", "An extensive set of provisions suitable for adoption into law."],
  ["Company", "A basic fire service unit assigned to apparatus and responsibilities."],
  ["Company officer", "The individual responsible for command of a company."],
  ["CRR", "Community risk reduction: identify and prioritize risks, then reduce occurrence and impact."],
  ["Driver/operator", "A person qualified to operate fire apparatus. Also called engineer or technician."],
  ["EMR", "EMS personnel providing initial assistance, bleeding control, CPR, and support."],
  ["EMT", "EMS personnel with basic emergency care skills including oxygen, CPR, AED, basic airways, and medication assistance."],
  ["Emergency scene", "The incident area and surrounding area needed by emergency forces. Also called on-scene."],
  ["Engine", "A fire apparatus that delivers fire streams; also called a pumper."],
  ["Fire apparatus", "Emergency vehicle used to transport personnel and equipment or support fire suppression."],
  ["Fire chief", "Highest-ranking officer in charge of a fire department."],
  ["Fire code", "Specifies fire prevention, limiting fire spread, and occupant evacuation protection."],
  ["Fire department", "The organization providing rescue, fire suppression, and related activities."],
  ["Firefighter I", "First progression level; functions as a team member under direct supervision."],
  ["Firefighter II", "Second progression level; more knowledge and responsibility under general supervision."],
  ["Fire ground", "Emergency scene when the incident is a fire. Also called fire scene."],
  ["Fire inspector", "Conducts fire code inspections and applies codes and standards."],
  ["Fire investigator", "Conducts and completes investigations."],
  ["Fire marshal", "Manages fire protection and life safety codes, investigations, education, or prevention services."],
  ["Fire police officer", "Provides scene security, directs traffic, and performs duties set by the AHJ."],
  ["Fire station", "Building that houses fire apparatus and equipment. Also called fire house."],
  ["Fire warden", "An individual charged with enforcing fire regulations in colonial America."],
  ["ICC", "International Code Council, which creates standards and codes for buildings."],
  ["IFSAC", "International Fire Service Accreditation Congress, which accredits or recognizes certification systems."],
  ["Incident commander", "Person responsible for all incident activities, strategies, tactics, and resources."],
  ["Incident safety officer", "Command staff member monitoring hazards and unsafe conditions."],
  ["Lieutenant", "First officer level, usually responsible for one company on a shift."],
  ["Mobile water supply apparatus", "Vehicle for transporting and delivering water; also called tanker, tender, or water tender."],
  ["NFPA", "National Fire Protection Association, developer of fire safety codes and standards."],
  ["PASS", "Personal alert safety system; alarms if activated or if no motion is detected for 30 seconds."],
  ["PIO", "Public information officer, who communicates with public, media, and other agencies."],
  ["Pro Board", "National Board on Fire Service Professional Qualifications."],
  ["Quint", "Apparatus with pump, water tank, hose storage, aerial device, and ground ladders."],
  ["Recruit", "A candidate whose application has been accepted."],
  ["Rescue apparatus", "Carries regular and specialized tools used to rescue victims."],
  ["SCBA", "Self-contained breathing apparatus; provides respirable air from a carried independent source."],
  ["SOG", "Standard operating guideline; routine directive that can vary because of operational need."],
  ["SOP", "Standard operating procedure; routine directive followed for designated tasks."],
  ["Support personnel", "Fire department members who assist firefighters but are not firefighters."],
  ["Telecommunicator", "Receives, processes, or shares public safety information. Also called dispatcher."],
  ["Truck", "Common fire service term for aerial fire apparatus, ladder truck, or tower ladder truck."],
  ["Unified command", "Multiple agencies with jurisdiction manage an incident with shared objectives."],
  ["Wildland apparatus", "Four-wheel drive vehicle with water, pump, and tools for wildland suppression."]
];

sections.forEach((section) => {
  section.chapter = "ch1";
  section.focus = `Ch 1 ${section.focus}`;
});

quizQuestions.forEach((question) => {
  question.chapter = "ch1";
  question.tag = `Ch 1 ${question.tag}`;
});

flashcards.forEach((card) => {
  card.push("ch1");
});

const chapter2Sections = [
  {
    id: "ch2-safety-goal",
    chapter: "ch2",
    focus: "Ch 2 Safety",
    title: "Goal: reduce preventable deaths and injuries",
    listen:
      "Chapter 2 is about firefighter health and safety. The key idea is that risk can never be eliminated, but unnecessary risk can be reduced. Safety starts long before the alarm sounds. Departments need a strong commitment to health and safety, and every firefighter has a role in reducing preventable deaths and injuries.",
    mustKnow: [
      "You cannot eliminate every risk in firefighting.",
      "The goal is to reduce preventable deaths and injuries by reducing unnecessary risks.",
      "Preparations for response begin before the alarm sounds.",
      "Health and safety require commitment from the department and individual firefighters."
    ],
    examTip: "If an answer says safety starts before the response, it is probably pointing at the core idea of the chapter."
  },
  {
    id: "ch2-causes",
    chapter: "ch2",
    focus: "Ch 2 LODD",
    title: "Common causes of firefighter deaths and injuries",
    listen:
      "The chapter lists line-of-duty deaths and injury causes from emergency operations, fire suppression, rescue, hazardous materials calls, and even non-emergency situations. The largest share is connected to stress, overexertion, and medical issues. Vehicle crashes are identified as the second leading cause of death. Also remember that less than half of firefighter injuries occurred on the fire ground.",
    mustKnow: [
      "Firefighter deaths and injuries can happen during emergency and non-emergency situations.",
      "Stress, overexertion, and medical issues are the largest share.",
      "Vehicle crashes are the second leading cause of death in the chapter outline.",
      "Less than half of injuries occurred on the fire ground."
    ],
    examTip: "Do not assume the fire ground is the only dangerous place. The chapter wants a wider safety mindset."
  },
  {
    id: "ch2-life-safety",
    chapter: "ch2",
    focus: "Ch 2 Initiatives",
    title: "Near miss reporting and life safety initiatives",
    listen:
      "Near miss reporting and the Everyone Goes Home program are designed to raise awareness, improve safety practices, and help every member return home at the end of the shift. The 16 Firefighter Life Safety Initiatives include cultural change, accountability, risk management, empowerment, training and certification, medical and fitness standards, technology, investigations, response policies, psychological support, public education, sprinklers, code enforcement, and apparatus safety.",
    mustKnow: [
      "Near miss reporting helps firefighters learn from close calls.",
      "Everyone Goes Home focuses on firefighter life safety.",
      "The goals are awareness, better safety practices, and everyone returning home.",
      "The 16 initiatives include culture, accountability, risk management, training, fitness, technology, psychological support, public education, sprinklers, and apparatus safety."
    ],
    examTip: "You do not need to recite every initiative perfectly, but you should recognize the categories."
  },
  {
    id: "ch2-standards-personnel",
    chapter: "ch2",
    focus: "Ch 2 Programs",
    title: "Standards, personnel, training, and equipment",
    listen:
      "NFPA standards cover training courses, apparatus, equipment, and operations. OSHA develops and enforces government regulations, while the Code of Federal Regulations contains federal rules. Departments use SOPs and SOGs to explain how tasks should be performed. Safety officers report directly to the incident commander at the scene, can correct or stop unsafe actions, and may determine when SCBA is no longer needed. Training, teamwork, and equipment maintenance all support safe operations.",
    mustKnow: [
      "NFPA standards cover training, apparatus, equipment, and operations.",
      "OSHA develops and enforces government regulations.",
      "SOPs and SOGs explain how to accomplish tasks safely and consistently.",
      "Safety officers report directly to the incident commander at the scene.",
      "Safety officers can correct or stop unsafe actions.",
      "Equipment must be used correctly and maintained properly."
    ],
    examTip: "For safety officer questions, remember authority: report to IC, correct unsafe acts, and stop unsafe actions."
  },
  {
    id: "ch2-personal-health",
    chapter: "ch2",
    focus: "Ch 2 Health",
    title: "Personal health, fitness, nutrition, hydration, and sleep",
    listen:
      "Firefighter safety and performance are directly tied to personal health and fitness. Each member is responsible for personal health, conditioning, and nutrition. Firefighters should exercise regularly, eat well, sleep enough, and prevent illness. The chapter says firefighters should spend at least one hour each day on fitness, including weight training, cardio, stretching, and job-related exercises. Hydration guidance includes water and avoiding drinks with a lot of sugar. Sleep guidance is seven to nine hours per night.",
    mustKnow: [
      "Personal health, conditioning, and nutrition are individual responsibilities.",
      "Exercise should include weight training, cardio, stretching, and job-related movements.",
      "The chapter recommends at least one hour of physical fitness each day.",
      "Healthy nutrition includes fruits, vegetables, healthy fats, whole grains, and lean protein.",
      "Hydration guidance includes water and avoiding sugary fluids.",
      "Good sleep supports alertness, stress control, and illness prevention."
    ],
    examTip: "Health questions usually tie fitness, hydration, nutrition, and sleep directly to safe fireground performance."
  },
  {
    id: "ch2-heart-cancer",
    chapter: "ch2",
    focus: "Ch 2 Cancer",
    title: "Heart disease and cancer prevention",
    listen:
      "Heart disease is a leading cause of death in the United States and among firefighters. A healthy lifestyle and regular physical exams help reduce risk. Cancer is also a major firefighter health concern because synthetic materials have increased fire toxicity. Carcinogens can enter through the mouth, injection, respiratory system, or skin. Protection includes using SCBA, gross decontamination, wipes, changing clothes, showering, cleaning PPE, keeping PPE out of living areas, not taking PPE home, avoiding tobacco, and using sunscreen.",
    mustKnow: [
      "Heart disease is a leading cause of firefighter death.",
      "Regular physical exams and healthy lifestyle choices reduce risk factors.",
      "Cancer risk rises because modern fires can produce toxic carcinogens.",
      "Carcinogens can be ingested, injected, inhaled, or absorbed through skin.",
      "Use SCBA and decontaminate yourself, PPE, and apparatus interiors after exposure.",
      "Do not take contaminated PPE home or store it in a personal vehicle."
    ],
    examTip: "Cancer-prevention questions often reward the answer that limits exposure and keeps contamination away from living areas."
  },
  {
    id: "ch2-behavioral-health",
    chapter: "ch2",
    focus: "Ch 2 Stress",
    title: "Stress, critical incidents, burnout, and support",
    listen:
      "Firefighters face stress from fire attack, medical care, disrupted sleep, rotating schedules, overtime, and interrupted meals. Manage stress with sleep, balanced nutrition, exercise, and life balance. Critical incidents can overwhelm normal coping. PTSD may include reexperiencing the event or overresponding to reminders. Critical incident stress management helps confront and defuse reactions. CISD is held as soon as possible after a traumatic call. Peer support teams and employee assistance programs provide ongoing confidential help. Burnout builds over time, and compassion fatigue is a gradual lessening of compassion from caring for people who have experienced trauma.",
    mustKnow: [
      "Stressors include fire, EMS care, disrupted sleep, rotating schedules, overtime, and interrupted meals.",
      "PTSD may involve reexperiencing the event and overresponding to reminders.",
      "CISM helps confront and defuse reactions to critical incidents.",
      "CISD should be held as soon as possible after a traumatic call.",
      "Peer support and EAPs can provide confidential help.",
      "Burnout builds over time and affects morale, effort, teamwork, and performance.",
      "Compassion fatigue is a gradual lessening of compassion from repeated trauma exposure."
    ],
    examTip: "If the wording says built up over time, think burnout. If it says less compassion toward trauma victims, think compassion fatigue."
  },
  {
    id: "ch2-training-response",
    chapter: "ch2",
    focus: "Ch 2 Response",
    title: "Training safety and preparation before response",
    listen:
      "Training is where safe habits are built. Learn hazards, learn injury prevention steps, and avoid sloppy shortcuts. Safety is shared responsibility, and freelancing is not tolerated. Before response, make sure PPE is complete, ready, and in good condition. Inspect SCBA daily, check hand tools, recheck PPE and tools after calls, and position PPE so it can be donned quickly.",
    mustKnow: [
      "Training should identify hazards and steps to prevent injury.",
      "Avoid shortcuts and sloppy habits.",
      "Safety is a shared responsibility.",
      "Freelancing is not tolerated.",
      "Before response, inspect PPE, SCBA, hand tools, and equipment.",
      "Position PPE so it can be donned quickly."
    ],
    examTip: "The safe answer is usually disciplined, trained, prepared, and team-based."
  },
  {
    id: "ch2-riding-apparatus",
    chapter: "ch2",
    focus: "Ch 2 Apparatus",
    title: "Alarm receipt, riding, arrival, and roadway safety",
    listen:
      "When an alarm comes in, response should be prompt and efficient, but do not run. Walk briskly to the apparatus. Wait until bay doors are fully open before leaving. Don PPE before mounting the apparatus, not while it is moving. Don SCBA when the apparatus stops at the scene. Wear your seatbelt while the apparatus is in motion. Keep tools secured. Limit conversation to important information, listen to radio updates, and consider conditions like weather, construction, occupancy, location, and incident type. When arriving, wait for a complete stop, check traffic, and watch for hazards.",
    mustKnow: [
      "Walk briskly to the apparatus; do not run.",
      "Wait until apparatus bay doors are fully open before leaving.",
      "Don PPE before mounting; do not don PPE while the apparatus is moving.",
      "Don SCBA when the apparatus stops at the scene.",
      "Wear seatbelts whenever the apparatus is moving.",
      "All equipment should be mounted, stowed, or secured.",
      "At arrival, wait for a complete stop and check traffic before dismounting.",
      "Roadways are dangerous; use SOPs, vehicle placement, warning devices, and high-visibility vests."
    ],
    examTip: "Vehicle and roadway questions usually test disciplined movement: no running, seatbelts on, wait for complete stop, watch traffic."
  },
  {
    id: "ch2-driving",
    chapter: "ch2",
    focus: "Ch 2 Driving",
    title: "Safe driving and emergency vehicle operation",
    listen:
      "Apparatus drivers have a major responsibility: get the crew and apparatus to the scene without a crash. Prompt response matters, but safety matters more. Operators must not drive impaired or distracted and should have special driver training. Four legal principles are important: operators are subject to traffic regulations unless a specific exception applies; exemptions are legal only in emergency mode; even with exemptions, operators may be criminally or civilly liable after a crash; and exemptions do not remove the duty to drive with reasonable care.",
    mustKnow: [
      "Prompt response is the goal, but safety is more important.",
      "Do not drive impaired or distracted.",
      "Emergency vehicle operators need special driver training.",
      "Traffic law exemptions apply only when a specific exception exists and the vehicle is in emergency mode.",
      "Even with exemptions, the operator can be liable after a crash.",
      "Exemptions do not remove the duty to drive with reasonable care.",
      "High-risk areas include intersections and high speeds."
    ],
    examTip: "Emergency mode does not mean drive however you want. The phrase to remember is reasonable care."
  },
  {
    id: "ch2-incident-safety",
    chapter: "ch2",
    focus: "Ch 2 Incident",
    title: "Incident safety, teamwork, accountability, and PAR",
    listen:
      "At an incident, do not charge blindly into action. SOPs and ICS guide operations, and the officer in command performs a size-up. Pay attention to surroundings and report unexpected conditions. Freelancing is unacceptable. Firefighting teams have at least two firefighters, use the buddy system, and should enter together, work together, and leave together. Partners check each other's PPE and maintain visual, vocal, or physical contact. A personnel accountability system tracks people and assignments. A PAR, or personnel accountability report, is an accountability check or roll call taken by a supervisor when strategy changes or a dangerous situation occurs.",
    mustKnow: [
      "SOPs and ICS should guide incident actions.",
      "The officer in command performs a size-up.",
      "Freelancing is unacceptable.",
      "Firefighting teams have at least two firefighters and use the buddy system.",
      "Partners enter together, work together, and leave together.",
      "Maintain visual, vocal, or physical contact.",
      "Personnel accountability systems track personnel and assignments.",
      "PAR means personnel accountability report and is a roll call or accountability check."
    ],
    examTip: "For teamwork questions, memorize: enter together, work together, leave together."
  },
  {
    id: "ch2-scene-hazards",
    chapter: "ch2",
    focus: "Ch 2 Hazards",
    title: "Scene hazards, utilities, lifting, weather, rehab, and violence",
    listen:
      "Scene hazards include solar panels, battery energy storage systems, traffic devices, changing fire conditions, and hazards during overhaul. Utilities are often controlled early at structure fires, and the IC should be informed. Power lines should be considered energized until the utility company confirms they are dead. Gas service may need to be shut down to reduce explosion risk, and valves should not be reopened until inspected. Lift with your legs, not your back, and do not move victims unless life is in danger before medical personnel arrive. Rehab provides rest, rehydration, vital-sign checks, cooling or warming, and equipment support. Violence can jeopardize firefighter safety; stage away until the scene is declared safe.",
    mustKnow: [
      "Be alert for solar panels, batteries, traffic devices, changing fire conditions, and overhaul hazards.",
      "Control utilities early when needed and communicate with the IC.",
      "Treat power lines as energized until the power company confirms they are dead.",
      "Shut down gas to reduce explosion risk; do not reopen valves until inspected.",
      "Lift by bending at the knees and using your legs.",
      "Do not move a victim before medical personnel arrive unless life is in danger.",
      "Rehab provides rest, hydration, vital-sign checks, cooling or warming, and equipment support.",
      "For violent incidents, stage away until the scene is declared safe."
    ],
    examTip: "When the question feels like common sense, choose the answer that slows down, controls hazards, communicates, and protects the crew."
  },
  {
    id: "ch2-station-off-duty",
    chapter: "ch2",
    focus: "Ch 2 Station",
    title: "Station and off-duty safety",
    listen:
      "Safety matters at the fire station and off duty, not just on the fire ground. At the station, be careful with power tools, ladders, electrical appliances, pressurized cylinders, and hot surfaces. Equipment should be in excellent condition and ready for use, and firefighters should know basic repairs. Outside work, continue safe practices such as safe driving, ladder safety, and wearing seatbelts. An off-duty accident or injury can still affect your firefighting career.",
    mustKnow: [
      "Station safety is as important as emergency-scene safety.",
      "Station hazards include power tools, ladders, electrical appliances, pressurized cylinders, and hot surfaces.",
      "Equipment should be maintained and ready for use.",
      "Firefighters should be able to perform basic repairs.",
      "Off-duty safety matters because an injury can affect your career.",
      "Wear your seatbelt and follow safe practices outside the workplace."
    ],
    examTip: "Chapter 2 broadens safety from the fireground to the station, the road, and off-duty life."
  }
];

const chapter2QuizQuestions = [
  {
    chapter: "ch2",
    tag: "Ch 2 Safety",
    q: "What is the main health and safety goal in Chapter 2?",
    choices: [
      "Reduce preventable deaths and injuries by reducing unnecessary risks",
      "Eliminate all risk from firefighting",
      "Respond faster than every other department",
      "Focus only on fireground injuries"
    ],
    answer: 0,
    why: "The chapter says all risk cannot be eliminated, so the goal is reducing preventable deaths and injuries."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 LODD",
    q: "Which cause category represents the largest share of firefighter deaths in the outline?",
    choices: ["Stress, overexertion, and medical issues", "Falling from ladders", "Electrical shock", "Animal rescue"],
    answer: 0,
    why: "The outline identifies stress, overexertion, and medical issues as the largest share."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 LODD",
    q: "What is listed as the second leading cause of firefighter death?",
    choices: ["Vehicle crashes", "Slips in the fire station", "Thermal burns", "Sprinkler system failures"],
    answer: 0,
    why: "Vehicle crashes are listed as the second leading cause of death."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Safety",
    q: "When do preparations for a safe response begin?",
    choices: ["Long before the alarm sounds", "Only after arriving on scene", "Only after fire attack begins", "After overhaul is complete"],
    answer: 0,
    why: "The chapter stresses that response preparation starts before the alarm."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Initiatives",
    q: "What is the purpose of near miss reporting?",
    choices: [
      "Learn from close calls and improve safety practices",
      "Punish firefighters for every mistake",
      "Replace the incident command system",
      "Track only property loss"
    ],
    answer: 0,
    why: "Near miss reporting helps departments learn from close calls before they become tragedies."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Initiatives",
    q: "What is the overall goal of the Everyone Goes Home program?",
    choices: [
      "Raise life safety awareness and help everyone return home after the shift",
      "Increase overtime staffing",
      "Replace department SOPs",
      "Teach only apparatus maintenance"
    ],
    answer: 0,
    why: "The program is about life safety awareness, better practices, and getting everyone home."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Standards",
    q: "What does OSHA do in this chapter context?",
    choices: [
      "Develops and enforces government workplace safety regulations",
      "Certifies firefighters at Pro Board levels",
      "Commands all fireground operations",
      "Publishes local department SOPs"
    ],
    answer: 0,
    why: "OSHA develops and enforces government regulations."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Standards",
    q: "NFPA standards in Chapter 2 apply to which areas?",
    choices: [
      "Training courses, apparatus, equipment, and operations",
      "Only firefighter salaries",
      "Only building permits",
      "Only driver license renewals"
    ],
    answer: 0,
    why: "The outline lists training, apparatus, equipment, and operations."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Personnel",
    q: "At an emergency scene, who does the safety officer report directly to?",
    choices: ["Incident commander", "Dispatcher", "Public information officer", "Fire inspector"],
    answer: 0,
    why: "The safety officer reports directly to the IC at the scene."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Personnel",
    q: "What authority does a safety officer have?",
    choices: [
      "Correct or stop actions judged unsafe",
      "Ignore unsafe actions until after the call",
      "Eliminate the need for PPE",
      "Take command away from every officer automatically"
    ],
    answer: 0,
    why: "Safety officers can correct or stop unsafe actions."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Personnel",
    q: "What practice is not tolerated because it harms team safety?",
    choices: ["Freelancing", "Using the buddy system", "Checking PPE", "Following SOPs"],
    answer: 0,
    why: "Freelancing is repeatedly identified as unacceptable."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Health",
    q: "How much daily physical fitness time does the chapter recommend for firefighters?",
    choices: ["At least 1 hour each day", "10 minutes each week", "Only during recruit school", "Only after a medical call"],
    answer: 0,
    why: "The outline says all firefighters should spend at least one hour each day doing physical fitness."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Health",
    q: "Which exercise set best matches the chapter?",
    choices: [
      "Weight training, cardio, stretching, and job-related exercises",
      "Only long-distance running",
      "Only upper-body lifting",
      "No structured fitness after recruit school"
    ],
    answer: 0,
    why: "The chapter lists weight training, cardio, stretching, and job-related exercise."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Health",
    q: "What sleep range does the chapter list for good health?",
    choices: ["7 to 9 hours per night", "3 to 4 hours per night", "12 to 14 hours per night", "Only naps during shift"],
    answer: 0,
    why: "The outline lists 7 to 9 hours of sleep per night."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Hydration",
    q: "What does frequent urination indicate in the hydration section?",
    choices: ["Adequate hydration", "Heat stroke", "Low oxygen", "Improper PPE fit"],
    answer: 0,
    why: "The outline says frequent urination indicates adequate hydration."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Cancer",
    q: "Why has firefighter cancer risk become a larger concern?",
    choices: [
      "Synthetic products have increased the toxicity of fires",
      "Modern turnout gear is never contaminated",
      "Firefighters no longer use SCBA",
      "Only natural materials burn today"
    ],
    answer: 0,
    why: "The chapter links synthetic products with increased fire toxicity."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Cancer",
    q: "Which is a route by which carcinogens can enter the body?",
    choices: ["Absorption through the skin", "Radio traffic", "Hydrant pressure", "Seatbelt tension"],
    answer: 0,
    why: "Carcinogens can be ingested, injected, inhaled, or absorbed through skin."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Cancer",
    q: "Which action helps reduce cancer exposure after a fire?",
    choices: [
      "Shower, change clothes, and clean PPE right away",
      "Wear contaminated PPE home",
      "Store PPE in your vehicle",
      "Skip SCBA during overhaul"
    ],
    answer: 0,
    why: "The chapter emphasizes decontamination, showering, clean clothing, and clean PPE."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Alcohol",
    q: "How long before training or emergency operations should firefighters avoid alcohol according to the chapter?",
    choices: ["Within 8 hours", "Within 30 minutes", "Only while on the apparatus", "Only after midnight"],
    answer: 0,
    why: "The outline says alcohol cannot be consumed within 8 hours of training or emergency operations."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Stress",
    q: "Which is a firefighter stressor listed in Chapter 2?",
    choices: ["Disrupted sleep", "Too many fire hydrants", "Excessive exit lighting", "Too much station parking"],
    answer: 0,
    why: "Disrupted sleep, rotating schedules, overtime, and interrupted meals are listed stressors."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Stress",
    q: "What is burnout?",
    choices: [
      "Critical incident stress built up over time and not traced to one incident",
      "A single hose coupling failure",
      "A required fire apparatus inspection",
      "A type of fire code"
    ],
    answer: 0,
    why: "Burnout builds over time and affects morale, effort, teamwork, and performance."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Stress",
    q: "What is compassion fatigue?",
    choices: [
      "A gradual lessening of compassion from caring for trauma victims",
      "Heat exhaustion from wearing PPE",
      "A ladder placement error",
      "A normal part of apparatus maintenance"
    ],
    answer: 0,
    why: "Compassion fatigue is also called secondary stress disorder and develops from repeated exposure to others' trauma."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Stress",
    q: "When should critical incident stress debriefing be held?",
    choices: ["As soon as possible after a traumatic call", "Only at yearly physicals", "Only before training begins", "Only after promotions"],
    answer: 0,
    why: "CISD is held ASAP after a traumatic call."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Response",
    q: "When a call comes in, how should firefighters move to the apparatus?",
    choices: ["Walk briskly, do not run", "Run as fast as possible", "Wait until everyone else boards", "Skip PPE checks"],
    answer: 0,
    why: "The chapter says response should be prompt and efficient, but firefighters should walk briskly and not run."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Response",
    q: "When should PPE be donned for riding the apparatus?",
    choices: [
      "Before mounting the apparatus",
      "While the apparatus is moving",
      "Only after the fire is out",
      "Only after the IC calls PAR"
    ],
    answer: 0,
    why: "PPE should be donned before mounting, not while moving."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Response",
    q: "When should SCBA be donned according to the riding apparatus section?",
    choices: [
      "When the apparatus stops at the scene",
      "While the apparatus is still moving",
      "Before seatbelts are fastened",
      "Only after leaving the fireground"
    ],
    answer: 0,
    why: "The outline says to don SCBA when the apparatus stops at the scene."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Response",
    q: "What should firefighters wear while the apparatus is in motion?",
    choices: ["Seatbelts", "Only helmet straps", "High-visibility vests instead of seatbelts", "No restraints"],
    answer: 0,
    why: "Seatbelts must be worn while the apparatus is moving."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Arrival",
    q: "Before dismounting the apparatus, what should firefighters do?",
    choices: [
      "Wait for a complete stop and check for traffic or hazards",
      "Jump out as soon as doors open",
      "Ignore overhead hazards",
      "Remove PPE to move faster"
    ],
    answer: 0,
    why: "The chapter says wait until the apparatus stops completely and check for traffic and hazards."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Traffic",
    q: "Why are roadways especially dangerous for firefighters?",
    choices: [
      "Approaching drivers may not see emergency workers",
      "Roadways always have hydrants",
      "Fire apparatus cannot park on roadways",
      "High-visibility vests are prohibited"
    ],
    answer: 0,
    why: "Traffic and scene-control hazards make roadways one of the most dangerous work areas."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Driving",
    q: "What is more important than prompt response during emergency driving?",
    choices: ["Safety", "Speed", "Siren volume", "Taking every traffic exemption"],
    answer: 0,
    why: "Prompt response is important, but safety is more important."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Driving",
    q: "Which statement about emergency vehicle exemptions is correct?",
    choices: [
      "Exemptions do not remove the duty to drive with reasonable care",
      "Exemptions remove all liability after a crash",
      "Exemptions apply when the vehicle is not in emergency mode",
      "Exemptions allow distracted driving"
    ],
    answer: 0,
    why: "Even with exemptions, operators must drive with reasonable care and can be liable after crashes."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Driving",
    q: "Where are the greatest collision risks often located?",
    choices: ["Intersections and high speeds", "Only station kitchens", "Only hydrant inspections", "Only sleeping areas"],
    answer: 0,
    why: "The outline highlights intersections and high speeds as major risks."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Incident",
    q: "What system should guide actions at an emergency incident?",
    choices: ["SOPs and structured ICS", "Personal preference", "Freelancing", "Guesswork"],
    answer: 0,
    why: "SOPs and a structured incident command system guide safe operations."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Teamwork",
    q: "How many firefighters are in a firefighting team at minimum?",
    choices: ["At least two", "One", "Five", "Only the IC"],
    answer: 0,
    why: "The chapter lists firefighting teams as at least two firefighters using the buddy system."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Teamwork",
    q: "What should partners do during interior operations?",
    choices: [
      "Enter together, work together, and leave together",
      "Split up to cover more ground without contact",
      "Enter separately and meet later",
      "Leave without notifying anyone"
    ],
    answer: 0,
    why: "The buddy system requires partners to enter, work, and leave together."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Accountability",
    q: "What does a personnel accountability system track?",
    choices: [
      "Personnel and assignments on scene",
      "Only fuel receipts",
      "Only hydrant locations",
      "Only visitor parking"
    ],
    answer: 0,
    why: "Personnel accountability systems track members and assignments at the scene."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Accountability",
    q: "What does PAR stand for?",
    choices: [
      "Personnel Accountability Report",
      "Personal Apparatus Response",
      "Public Alarm Record",
      "Pump Assignment Review"
    ],
    answer: 0,
    why: "PAR means Personnel Accountability Report, an accountability check or roll call."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Accountability",
    q: "When may a PAR be completed?",
    choices: [
      "When the operational strategy changes or a dangerous situation occurs",
      "Only after dinner",
      "Only when the apparatus bay closes",
      "Only during station tours"
    ],
    answer: 0,
    why: "The outline lists strategy changes and dangerous situations as PAR triggers."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Utilities",
    q: "How should firefighters treat power lines?",
    choices: [
      "As energized until the power company confirms they are dead",
      "As safe once they touch the ground",
      "As harmless if they are hard to see",
      "As safe if apparatus is nearby"
    ],
    answer: 0,
    why: "Power lines should always be considered energized until confirmed dead by the utility company."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Utilities",
    q: "Why might gas service be shut down?",
    choices: [
      "To reduce explosion risk from leaking gas",
      "To increase water pressure",
      "To improve radio traffic",
      "To test smoke detectors"
    ],
    answer: 0,
    why: "Shutting gas service can eliminate explosion potential from leaking gas."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Lifting",
    q: "What is the proper lifting principle from the chapter?",
    choices: [
      "Bend at the knees and use your legs",
      "Bend at the waist and twist",
      "Lift heavy items alone to save time",
      "Carry everything by hand over long distances"
    ],
    answer: 0,
    why: "The chapter says not to bend at the waist and to use your legs to lift."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Rehab",
    q: "What is rehabilitation at an incident?",
    choices: [
      "A designated process for rest, recovery, hydration, vital signs, and equipment support",
      "A punishment for slow firefighters",
      "A way to skip accountability",
      "A replacement for PPE"
    ],
    answer: 0,
    why: "Rehab provides rest, rehydration, vital-sign checks, temperature recovery, and equipment support."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Violence",
    q: "What should firefighters do when violence may be present?",
    choices: [
      "Stage far away until the scene is declared safe",
      "Enter immediately to speed up response",
      "Respond violently if threatened",
      "Ignore situational awareness"
    ],
    answer: 0,
    why: "The chapter says staging and apparatus should be away until the scene is declared safe."
  },
  {
    chapter: "ch2",
    tag: "Ch 2 Station",
    q: "Where does Chapter 2 say safety must also be practiced?",
    choices: [
      "At the station and outside the workplace",
      "Only inside burning buildings",
      "Only during recruit school",
      "Only during pump operations"
    ],
    answer: 0,
    why: "The chapter broadens safety to the station, emergency scenes, roadways, and off-duty life."
  }
];

const chapter2Flashcards = [
  ["Everyone Goes Home", "A firefighter life safety program focused on awareness, safer practices, and returning home after the shift."],
  ["Near miss", "A close call that can be reported and studied to prevent future deaths or injuries."],
  ["16 Firefighter Life Safety Initiatives", "Safety categories including culture, accountability, risk management, training, fitness, technology, investigations, psychological support, sprinklers, and apparatus safety."],
  ["OSHA", "Occupational Safety and Health Administration; develops and enforces government workplace safety regulations."],
  ["CFR", "Code of Federal Regulations; federal rules that can apply to safety and operations."],
  ["Safety officer", "Reports to the IC, can correct or stop unsafe actions, and may determine when SCBA is no longer needed."],
  ["Freelancing", "Acting independently without orders or assignment; not tolerated because it endangers the team."],
  ["Daily SCBA inspection", "Part of preparation before response; confirms breathing equipment is ready."],
  ["Physical fitness", "Career-long responsibility tied directly to firefighter safety and performance."],
  ["One hour fitness rule", "The chapter recommends at least one hour of physical fitness each day."],
  ["Hydration", "Water intake supports muscle performance and lowers risk of illness or injury."],
  ["Frequent urination", "A sign of adequate hydration in the chapter outline."],
  ["Sleep", "Good health requires 7 to 9 hours per night when possible."],
  ["Heart disease", "A leading cause of death in the United States and among firefighters."],
  ["Carcinogen exposure", "Cancer-causing substances can be ingested, injected, inhaled, or absorbed through the skin."],
  ["Gross decontamination", "Initial cleaning after exposure to reduce contamination before leaving the scene."],
  ["Contaminated PPE", "Should be cleaned, kept out of living areas, and not taken home or stored in personal vehicles."],
  ["Alcohol rule", "The chapter says alcohol should not be consumed within 8 hours of training or emergency operations."],
  ["Stressors", "Fire attack, EMS care, disrupted sleep, rotating schedules, overtime, and interrupted meals."],
  ["PTSD", "May involve reexperiencing an event and overresponding to reminders of the event."],
  ["CISM", "Critical incident stress management; helps confront and defuse responses to critical incidents."],
  ["CISD", "Critical incident stress debriefing; held as soon as possible after a traumatic call."],
  ["EAP", "Employee assistance program; confidential help with physical, financial, emotional, or substance-use issues."],
  ["Burnout", "Critical incident stress built up over time, not traced to one event; reduces morale and performance."],
  ["Compassion fatigue", "Gradual loss of compassion from caring for others who experienced trauma; also called secondary stress disorder."],
  ["Alarm receipt", "Response should be prompt and efficient; walk briskly to the apparatus and do not run."],
  ["Riding apparatus", "Don PPE before mounting, wear seatbelts, secure equipment, and limit conversation to pertinent information."],
  ["Dismounting", "Wait for a complete stop, check traffic, and watch for hazards before stepping out."],
  ["Roadway safety", "Use SOPs, warning devices, apparatus placement as a barrier, and high-visibility vests."],
  ["Emergency vehicle operation", "Prompt response matters, but safety and reasonable care matter more."],
  ["Traffic exemptions", "Legal only in emergency mode and do not remove the duty to drive with reasonable care."],
  ["Vehicle maintenance", "Important for apparatus and personal vehicles: engine, transmission, brakes, tires, steering, wipers, and lights."],
  ["ICS", "Incident command system; structured command that should guide emergency-scene actions."],
  ["Size-up", "The officer in command evaluates conditions before action."],
  ["Buddy system", "Firefighters work in teams of at least two."],
  ["Team rule", "Enter together, work together, and leave together."],
  ["Personnel accountability system", "Tracks personnel and assignments on scene."],
  ["PAR", "Personnel Accountability Report; a supervisor's accountability check or roll call."],
  ["Power lines", "Treat as energized until the utility company confirms they are dead."],
  ["Gas service", "May be shut down to reduce explosion risk from leaking gas; do not reopen until inspected."],
  ["Proper lifting", "Do not bend at the waist; bend at the knees and lift with your legs."],
  ["Rehabilitation", "Designated rest and recovery area for hydration, vital signs, cooling or warming, and equipment support."],
  ["Violence response", "Stage away until the scene is declared safe; personal safety remains paramount."],
  ["Station safety", "Use caution with tools, ladders, appliances, cylinders, and hot surfaces; keep equipment ready."],
  ["Off-duty safety", "Continue safe practices outside work because injury can affect a firefighting career."]
].map((card) => [...card, "ch2"]);

const chapter3Sections = [
  {
    id: "ch3-ppe-purpose",
    chapter: "ch3",
    focus: "Ch 3 PPE",
    title: "PPE protects only when it is complete and selected correctly",
    listen:
      "Chapter 3 is about personal protective equipment and respiratory protection. PPE lets firefighters survive conditions that could otherwise cause death or serious injury. The testable idea is that different hazards require different protective equipment. Structural firefighting PPE is a complete ensemble. It covers the body, protects from heat and fire, keeps water away, reduces cuts and fall injuries, includes SCBA for breathing protection, and includes a PASS device for firefighter location.",
    mustKnow: [
      "PPE is an essential part of the firefighter safety system.",
      "Different PPE is designed for different hazardous conditions.",
      "Structural firefighting PPE is a complete ensemble for structure fires.",
      "Structural PPE includes protective clothing, SCBA, and PASS.",
      "PPE must be worn whenever potential exposure to hazards exists."
    ],
    examTip: "If a question asks when to wear PPE, choose the answer that protects against potential exposure, not just obvious flame."
  },
  {
    id: "ch3-structural-ensemble",
    chapter: "ch3",
    focus: "Ch 3 Ensemble",
    title: "Structural protective clothing works by overlap and layers",
    listen:
      "Structural protective clothing is often called turnout gear or bunker gear. Each piece is designed to overlap the next piece so no skin is exposed. The basic pieces are helmet, hood, coat, trousers, boots, and gloves. Fit matters because poor fit can leave gaps, slow movement, or reduce protection. The coat and trousers use three important layers: an outer shell, a moisture barrier, and a thermal barrier.",
    mustKnow: [
      "Turnout gear and bunker gear mean structural firefighting protective clothing.",
      "Pieces should overlap so the entire body remains covered.",
      "The basic clothing pieces are helmet, hood, coat, trousers, boots, and gloves.",
      "Coat and trousers use an outer shell, moisture barrier, and thermal barrier.",
      "Good fit is part of protection."
    ],
    examTip: "Three-layer questions usually point to outer shell, moisture barrier, and thermal barrier."
  },
  {
    id: "ch3-ppe-pieces",
    chapter: "ch3",
    focus: "Ch 3 Gear",
    title: "Know what each PPE piece protects",
    listen:
      "The helmet protects the head from falling debris and includes face and eye protection, a chin strap, liner, and adjustable suspension. The hood is flame resistant and covers the head and neck except the areas covered by the SCBA face piece. The coat protects the arms and body, and the collar works with the hood to protect the neck. Boots protect the feet and ankles from heat, water, puncture, and crushing injuries. Gloves protect the hands from heat, cuts, and abrasions.",
    mustKnow: [
      "Helmet: head protection from falling debris plus face and eye protection.",
      "Hood: flame-resistant head and neck protection around the SCBA face piece.",
      "Coat: arm and body protection with collar, wristlets, and often a drag rescue device.",
      "Boots: heat, water, puncture, slip, and crush protection.",
      "Gloves: hand protection from heat, cuts, and abrasions."
    ],
    examTip: "When asked what a piece protects, match it to the body part and the main hazard."
  },
  {
    id: "ch3-don-doff",
    chapter: "ch3",
    focus: "Ch 3 Donning",
    title: "Donning and doffing order",
    listen:
      "Donning means putting the protective ensemble on. Doffing means removing it. Donning must be done properly, quickly, and in a specific order. The chapter summary gives this order: hood around the neck, boots and pants with suspenders and front secured, coat closed, helmet with chin strap, collar turned up and secured, then gloves. After donning, have a partner check that PPE is covering skin. Doffing reverses the idea of safely removing contaminated gear: gloves, open the coat collar, remove helmet, remove coat, remove pants and boots, then remove hood.",
    mustKnow: [
      "Donning means putting PPE on; doffing means removing PPE.",
      "Donning must be proper, quick, and orderly.",
      "Donning order: hood at neck, boots and pants, coat, helmet, collar, gloves.",
      "A partner should check that PPE covers skin.",
      "Doffing order: gloves, open collar, helmet, coat, pants and boots, hood."
    ],
    examTip: "Memorize the donning order out loud: hood, pants and boots, coat, helmet, collar, gloves."
  },
  {
    id: "ch3-special-cleaning",
    chapter: "ch3",
    focus: "Ch 3 Cleaning",
    title: "Specialized PPE and cleaning",
    listen:
      "Wildland protective clothing is lighter and designed for comfort and maneuverability in the wilderness. Structural PPE should not be worn for wildland fires because it can trap too much body heat and contribute to heat exhaustion or heat stroke. Vehicle extrication may require eye protection, medical gloves, extrication gloves, coveralls, or jumpsuits, while structural PPE and SCBA may still be needed if fire is a hazard. PPE should be cleaned any time it becomes dirty. Routine inspection happens before each shift and after use, advanced inspection happens annually or when damage is noticed, and advanced cleaning should happen every six months.",
    mustKnow: [
      "Wildland PPE is lighter and made for mobility and heat management.",
      "Structural PPE can be dangerous at wildland fires because it traps heat.",
      "Vehicle extrication may require eye protection, medical gloves, extrication gloves, and high-visibility vests.",
      "PPE should be cleaned whenever dirty.",
      "Routine inspection is before each shift and after wearing.",
      "Advanced inspection is annual or when damage is noticed; advanced cleaning is every 6 months."
    ],
    examTip: "If the scenario is wildland, avoid the answer that says structural turnout gear is always best."
  },
  {
    id: "ch3-smoke-hazards",
    chapter: "ch3",
    focus: "Ch 3 Smoke",
    title: "Smoke and products of combustion are respiratory hazards",
    listen:
      "A burning building atmosphere is immediately dangerous to life and health. Smoke is the airborne product of combustion. It contains particles, vapors, and gases. Harmful products can include soot, carbon monoxide, hydrogen cyanide, phosgene, formaldehyde, oxides of nitrogen, and PAHs. Some smoke particles are so small they can get past natural respiratory defenses and enter the lungs. Some contaminants can also enter through the skin. More fire deaths are caused by smoke inhalation than burns, so firefighters should wear SCBA in hazardous atmospheres and during overhaul.",
    mustKnow: [
      "Burning building atmospheres can be IDLH.",
      "Smoke includes particles, vapors, and gases.",
      "CO and HCN are common toxic products of combustion.",
      "PAHs are potential carcinogens that can bind with soot.",
      "Small smoke particles can enter the lungs and some contaminants can enter through skin.",
      "SCBA is required in hazardous atmospheres and should continue during overhaul."
    ],
    examTip: "Smoke questions are usually SCBA questions. Do not downplay overhaul exposure."
  },
  {
    id: "ch3-oxygen-heat-respirators",
    chapter: "ch3",
    focus: "Ch 3 Respirators",
    title: "Oxygen deficiency, heat, and respirator types",
    listen:
      "Normal air contains twenty one percent oxygen. Air with less than nineteen point five percent oxygen is oxygen deficient. Fire in an enclosed space can deplete oxygen, and heated smoke can burn the respiratory tract. Respiratory protection gives firefighters clean breathing air in hazardous atmospheres. Atmosphere-supplying respirators include SCBA and supplied-air respirators. Air-purifying respirators and powered air-purifying respirators filter ambient air, so they are not suitable for structural firefighting operations.",
    mustKnow: [
      "Normal air contains 21 percent oxygen.",
      "Less than 19.5 percent oxygen is oxygen deficient.",
      "Superheated smoke can burn the respiratory tract.",
      "SCBA and SAR are atmosphere-supplying respirators.",
      "APR and PAPR filter ambient air and are not suitable for firefighting operations."
    ],
    examTip: "For interior firefighting, pick atmosphere-supplying breathing air, not air-purifying filters."
  },
  {
    id: "ch3-scba-types-limits",
    chapter: "ch3",
    focus: "Ch 3 SCBA",
    title: "SCBA types and limitations",
    listen:
      "SCBA provides clean breathing air and is an essential part of structural firefighting PPE. Open-circuit SCBA uses a compressed-air cylinder and releases exhaled air into the atmosphere. Closed-circuit SCBA, or a rebreather, removes carbon dioxide from exhaled air so it can be rebreathed. Most fire service SCBA is open circuit. The most important limitation is air supply. The realistic life of an air cylinder is often no more than fifty percent of the rated time, so firefighters must manage air for entry, work, exit, and emergencies.",
    mustKnow: [
      "Open-circuit SCBA uses a compressed-air cylinder and releases exhaled air.",
      "Closed-circuit SCBA removes carbon dioxide and reuses exhaled air.",
      "Open-circuit SCBA is most common in the fire service.",
      "SCBA use is limited by the amount of air in the cylinder.",
      "Realistic cylinder life is often about 50 percent of rated time.",
      "Air management must include the exit and emergency reserve."
    ],
    examTip: "Rated time is not the same as real working time. Think fifty percent and save air for exit."
  },
  {
    id: "ch3-scba-components",
    chapter: "ch3",
    focus: "Ch 3 Components",
    title: "Major SCBA components",
    listen:
      "The major SCBA components are the harness, air cylinder, regulator assembly, face piece assembly, and end-of-service-time indicators. The harness carries the working parts and uses shoulder straps and a waist belt. The cylinder holds compressed breathing air and has a shut-off valve and pressure gauge. The regulator controls airflow to the user and maintains positive pressure in the face piece. The face piece delivers breathing air and protects the face. EOSTIs warn when the air supply is nearing the end.",
    mustKnow: [
      "Major SCBA components: harness, air cylinder, regulator, face piece, and EOSTIs.",
      "Harness holds the SCBA on the firefighter.",
      "Air cylinder stores compressed breathing air.",
      "Regulator controls airflow and helps maintain positive pressure.",
      "Face piece delivers air and protects the face.",
      "EOSTIs warn when breathing air is near the end."
    ],
    examTip: "If the answer says end-of-service-time indicator, connect it with low remaining air warning."
  },
  {
    id: "ch3-facepiece-pass",
    chapter: "ch3",
    focus: "Ch 3 PASS",
    title: "Face piece seal and PASS safety",
    listen:
      "A proper face piece seal is critical. Leaks can be caused by incorrect size, improper donning, facial hair at the seal, or absence of teeth. A large leak can overcome positive pressure and a smaller leak can waste air. Fit testing is done before use and repeated yearly. A PASS device sounds a loud alarm if a firefighter becomes trapped or injured. It combines a motion sensor with an alarm. If there is no motion for about thirty seconds, it warns and then goes into full alarm unless reset by movement.",
    mustKnow: [
      "Face piece leaks can expose firefighters to hazardous atmospheres.",
      "Leaks can come from wrong size, poor donning, facial hair, or absence of teeth.",
      "Fit testing should be performed before use and repeated yearly.",
      "PASS helps locate a trapped or injured firefighter.",
      "PASS uses a motion sensor and alarm.",
      "PASS may warn after about 30 seconds of no motion before full alarm."
    ],
    examTip: "Face seal questions punish facial hair in the seal area. PASS questions point to locating a downed firefighter."
  },
  {
    id: "ch3-donning-scba",
    chapter: "ch3",
    focus: "Ch 3 Don SCBA",
    title: "Donning SCBA and checking before entry",
    listen:
      "Firefighters should be able to don and activate SCBA in one minute while already wearing protective clothing. Before donning, check that the air-cylinder gauge reads at least ninety percent, the donning switch is activated, the cylinder valve is opened and alarms are heard, the PASS device is tested, the remote and cylinder gauges are within ten percent of each other, and straps and valves are checked. Common donning methods are from an apparatus seat mount, an apparatus compartment mount, or from the ground or storage case.",
    mustKnow: [
      "SCBA should be donned and activated in 1 minute.",
      "Cylinder gauge should register at least 90 percent before donning.",
      "Open the cylinder valve and listen for the low-air alarm.",
      "Test the PASS device.",
      "Remote and cylinder pressure gauges should be within 10 percent.",
      "Common donning methods: seat mount, compartment mount, ground or storage case."
    ],
    examTip: "Numbers to lock in: one minute, ninety percent, and gauges within ten percent."
  },
  {
    id: "ch3-maintenance",
    chapter: "ch3",
    focus: "Ch 3 Maintenance",
    title: "SCBA inspection, maintenance, and cleaning",
    listen:
      "SCBA must be cleaned, inspected, and prepared for the next use every time it is used. The air cylinder should be changed or refilled, the face piece and regulator sanitized, and the unit cleaned and inspected. SCBA should also be checked before each shift, with annual inspection and maintenance by a certified representative. Cylinders need hydrostatic testing on a periodic basis. Refill systems include compressors and cascade systems. Clean SCBA with water and mild detergent when allowed, fully submerge the face piece when appropriate, do not submerge the regulator, and allow the unit to dry.",
    mustKnow: [
      "SCBA must be cleaned, inspected, and readied after each use.",
      "Face piece and regulator must be sanitized after use.",
      "SCBA should be checked before each shift.",
      "Annual inspection and maintenance are also required.",
      "Hydrostatic testing checks cylinders for defects or damage.",
      "Refill systems include compressors and cascade systems.",
      "Do not submerge the regulator during cleaning."
    ],
    examTip: "Maintenance questions reward readiness: clean, inspect, refill or replace, sanitize, and return to service."
  }
];

const chapter3QuizQuestions = [
  {
    chapter: "ch3",
    tag: "Ch 3 PPE",
    q: "What is the main purpose of PPE in Chapter 3?",
    choices: ["Help firefighters survive hazardous conditions that could cause death or injury", "Make all hazards disappear", "Replace training", "Allow firefighters to work alone"],
    answer: 0,
    why: "PPE is part of the safety system and allows survival in hazardous conditions, but it does not eliminate risk."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 PPE",
    q: "When should PPE be worn?",
    choices: ["Whenever potential exposure to hazards exists", "Only after flames are visible", "Only during training drills", "Only during overhaul"],
    answer: 0,
    why: "The chapter says PPE must be worn whenever potential exposure to hazards exists."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Ensemble",
    q: "What does structural firefighting protective clothing provide?",
    choices: ["Full-body coverage and protection from heat and fire", "Only respiratory protection", "Only station uniform protection", "Only protection from paperwork"],
    answer: 0,
    why: "Structural protective clothing covers the body and protects from heat, fire, water, cuts, and falls."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Ensemble",
    q: "What are turnout gear and bunker gear?",
    choices: ["Common names for structural firefighting protective clothing", "Types of fire apparatus", "Wildland-only tools", "Air refilling systems"],
    answer: 0,
    why: "Structural firefighting protective clothing is commonly called turnout gear or bunker gear."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Ensemble",
    q: "Why are PPE pieces designed to overlap?",
    choices: ["To keep the entire body covered", "To make gear heavier", "To replace SCBA", "To reduce the need for cleaning"],
    answer: 0,
    why: "The overlap helps prevent exposed skin and maintains full-body protection."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Layers",
    q: "Which three layers are used in the protective coat and trousers?",
    choices: ["Outer shell, moisture barrier, and thermal barrier", "Radio layer, helmet layer, and boot layer", "Cotton layer, air layer, and plastic layer", "Fuel layer, foam layer, and nozzle layer"],
    answer: 0,
    why: "The chapter identifies the three layers as outer shell, moisture barrier, and thermal barrier."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Helmet",
    q: "What is the primary purpose of the helmet?",
    choices: ["Protect the head from falling debris", "Hold compressed breathing air", "Replace the hood", "Measure cylinder pressure"],
    answer: 0,
    why: "The helmet protects the firefighter's head from falling debris and includes face and eye protection."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Hood",
    q: "What does the hood protect?",
    choices: ["Head and neck areas not covered by the SCBA face piece", "Only the soles of the feet", "Only the air cylinder", "Only the radio microphone"],
    answer: 0,
    why: "The hood is flame-resistant and covers head and neck areas around the SCBA face piece."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Boots",
    q: "Firefighting boots protect against which hazards?",
    choices: ["Heat, water, puncture, slipping, and crushing injuries", "Only radio static", "Only low oxygen", "Only eye injuries"],
    answer: 0,
    why: "The boots protect the feet and ankles from heat, water, puncture, slip, and crushing hazards."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Gloves",
    q: "What do structural firefighting gloves protect against?",
    choices: ["Heat, cuts, and abrasions", "Carbon monoxide only", "All mental stress", "Vehicle fuel consumption"],
    answer: 0,
    why: "Gloves protect the hands from heat, cuts, and abrasions."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Donning",
    q: "What does donning mean?",
    choices: ["Putting on the protective ensemble", "Removing the protective ensemble", "Refilling an air cylinder", "Writing an incident report"],
    answer: 0,
    why: "Donning means putting on the PPE ensemble."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Doffing",
    q: "What does doffing mean?",
    choices: ["Removing the protective ensemble", "Putting on the protective ensemble", "Testing hydrant flow", "Charging a hoseline"],
    answer: 0,
    why: "Doffing means removing PPE."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Donning",
    q: "Which donning order best matches the chapter summary?",
    choices: ["Hood, boots and pants, coat, helmet, collar, gloves", "Gloves, helmet, boots, hood, coat, collar", "SCBA, gloves, report, boots, helmet", "Boots only, then respond"],
    answer: 0,
    why: "The summary lists hood at the neck, boots and pants, coat, helmet, collar, then gloves."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Doffing",
    q: "Which item is removed first in the doffing order from the chapter summary?",
    choices: ["Gloves", "Boots", "Hood", "Trousers"],
    answer: 0,
    why: "The doffing order begins with gloves."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Wildland",
    q: "Why should structural PPE not be worn for wildland fires?",
    choices: ["It can trap too much body heat and contribute to heat illness", "It makes radio traffic louder", "It provides no fire resistance", "It cannot be cleaned"],
    answer: 0,
    why: "Structural gear can cause high body temperatures during wildland operations."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Cleaning",
    q: "When should PPE be cleaned?",
    choices: ["Any time it becomes dirty", "Only once in a career", "Only before recruit school", "Never, because cleaning damages all PPE"],
    answer: 0,
    why: "The chapter states PPE should be cleaned whenever it becomes dirty."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Cleaning",
    q: "How often should advanced cleaning of PPE take place according to the summary?",
    choices: ["Every 6 months", "Every 6 years", "Every day only", "Only after retirement"],
    answer: 0,
    why: "The summary says advanced cleaning should take place every 6 months."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Smoke",
    q: "What does IDLH mean in the respiratory protection section?",
    choices: ["Immediately dangerous to life and health", "Interior driver ladder hose", "Incident dispatch log history", "Initial daily ladder hold"],
    answer: 0,
    why: "IDLH stands for immediately dangerous to life and health."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Smoke",
    q: "What causes more fire deaths according to the chapter outline?",
    choices: ["Smoke inhalation", "Minor abrasions", "Boot weight", "Helmet color"],
    answer: 0,
    why: "The outline says more fire deaths are caused by smoke inhalation than burns."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Smoke",
    q: "Which two toxic combustion by-products are described as silent killers?",
    choices: ["Carbon monoxide and hydrogen cyanide", "Oxygen and nitrogen", "Water vapor and steam", "Foam and detergent"],
    answer: 0,
    why: "The outline highlights CO and HCN as common toxic by-products of combustion."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Oxygen",
    q: "What oxygen level is considered oxygen deficient?",
    choices: ["Less than 19.5 percent", "Exactly 21 percent", "More than 30 percent", "Any level above 25 percent"],
    answer: 0,
    why: "Air with less than 19.5 percent oxygen is oxygen deficient."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Oxygen",
    q: "What oxygen percentage is normal air listed as containing?",
    choices: ["21 percent", "10 percent", "50 percent", "90 percent"],
    answer: 0,
    why: "The outline says normal air contains 21 percent oxygen."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Respirators",
    q: "Which respirator type is not suitable for firefighting operations?",
    choices: ["Air-purifying respirator", "Open-circuit SCBA", "Atmosphere-supplying respirator", "Supplied-air respirator"],
    answer: 0,
    why: "APR and PAPR filter ambient air and are not suitable for structural firefighting operations."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 SCBA",
    q: "What does open-circuit SCBA do with exhaled air?",
    choices: ["Releases it into the atmosphere", "Stores it in the boots", "Filters it through a hydrant", "Converts it to water"],
    answer: 0,
    why: "Open-circuit SCBA releases exhaled air into the atmosphere."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 SCBA",
    q: "What does closed-circuit SCBA remove from exhaled air?",
    choices: ["Carbon dioxide", "Helmet liners", "Water from boots", "Radio signals"],
    answer: 0,
    why: "Closed-circuit SCBA removes carbon dioxide so air can be rebreathed."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Air",
    q: "What is the realistic life of an SCBA cylinder often described as?",
    choices: ["About 50 percent of rated time", "Always 200 percent of rated time", "Unlimited", "Exactly one full shift"],
    answer: 0,
    why: "The chapter says realistic life is generally no more than 50 percent of the rated time."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Air",
    q: "What must air management include?",
    choices: ["Entry, work time, exit time, and reserve air for emergencies", "Only the time to reach the fire", "Only the time spent at the station", "Only the rated cylinder label"],
    answer: 0,
    why: "Firefighters must save air for reaching the task, completing it, exiting, and unexpected emergencies."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Components",
    q: "Which set lists major SCBA components?",
    choices: ["Harness, air cylinder, regulator, face piece, and EOSTIs", "Nozzle, hydrant, axe, and ladder", "Boots, gloves, and turnout pants only", "Dispatch, radio, and report forms"],
    answer: 0,
    why: "Those are the major components listed in the chapter summary."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Regulator",
    q: "What does the regulator assembly do?",
    choices: ["Controls the flow of air to the user", "Protects feet from punctures", "Stores the helmet", "Opens fire station doors"],
    answer: 0,
    why: "The regulator controls airflow from the SCBA to the user."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Face Piece",
    q: "Which factor can cause a face piece leak?",
    choices: ["Facial hair around the seal area", "A charged hoseline", "High-visibility vest color", "A clean helmet"],
    answer: 0,
    why: "Facial hair around the seal area can prevent a proper seal."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 PASS",
    q: "What is the main purpose of a PASS device?",
    choices: ["Help locate a trapped or injured firefighter", "Refill an SCBA cylinder", "Clean the face piece", "Replace incident command"],
    answer: 0,
    why: "PASS emits a loud alarm to help others locate a downed firefighter."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 PASS",
    q: "When does a PASS commonly begin warning before full alarm?",
    choices: ["After about 30 seconds of no motion", "After 3 hours of no radio traffic", "Only after the cylinder is empty", "Only during daily roll call"],
    answer: 0,
    why: "The outline says about 30 seconds of no motion produces a warning before full alarm."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Don SCBA",
    q: "How quickly should a firefighter be able to don and activate SCBA?",
    choices: ["In 1 minute", "In 20 minutes", "By the end of the shift", "Only after overhaul"],
    answer: 0,
    why: "The chapter says firefighters should be able to don and activate SCBA in 1 minute."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Don SCBA",
    q: "What minimum air-cylinder gauge reading should be checked before donning?",
    choices: ["At least 90 percent", "At least 10 percent", "Exactly 50 percent", "No pressure needed"],
    answer: 0,
    why: "The pre-donning check includes an air-cylinder gauge registering at least 90 percent."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Don SCBA",
    q: "How close should the remote pressure gauge and cylinder gauge be?",
    choices: ["Within 10 percent of each other", "Within 90 percent of each other", "They should never match", "Only the remote gauge matters"],
    answer: 0,
    why: "The chapter says the two gauges should be within 10 percent of each other."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Maintenance",
    q: "When should SCBA be cleaned, inspected, and prepared for next use?",
    choices: ["Each time it is used", "Only annually", "Only when it looks new", "Never after smoke exposure"],
    answer: 0,
    why: "SCBA must be cleaned, inspected, and prepared for the next use after each use."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Maintenance",
    q: "What is a hydrostatic test used for?",
    choices: ["Testing SCBA cylinders for defects or damage", "Testing helmet color", "Testing boot comfort only", "Testing radio batteries"],
    answer: 0,
    why: "Hydrostatic testing checks cylinders periodically for defects or damage."
  },
  {
    chapter: "ch3",
    tag: "Ch 3 Cleaning",
    q: "Which SCBA part should not be submerged during cleaning?",
    choices: ["Regulator", "Face piece when procedure allows", "Harness exterior", "Air cylinder exterior"],
    answer: 0,
    why: "The chapter notes that the regulator should not be submerged."
  }
];

const chapter3Flashcards = [
  ["PPE", "Personal protective equipment; gear that protects firefighters from hazardous conditions."],
  ["Structural firefighting ensemble", "Complete set of protective clothing and equipment used when attacking a structure fire."],
  ["Turnout gear", "Common term for structural firefighting protective clothing."],
  ["Bunker gear", "Another common term for structural firefighting protective clothing."],
  ["PPE overlap", "Each piece should overlap another so the entire body stays covered."],
  ["Helmet", "Protects the head from falling debris and includes face and eye protection."],
  ["Hood", "Flame-resistant head and neck protection around the SCBA face piece."],
  ["Bib", "Lower part of the hood that drapes down inside the protective coat."],
  ["Outer shell", "Protective coat and trouser layer that resists flame, cuts, and water exposure."],
  ["Moisture barrier", "Layer that helps keep water away from the body."],
  ["Thermal barrier", "Layer that helps protect against heat transfer."],
  ["DRD", "Drag rescue device built into some coats to help remove a downed firefighter."],
  ["Donning", "Putting on the protective ensemble."],
  ["Doffing", "Removing the protective ensemble."],
  ["Donning order", "Hood, boots and pants, coat, helmet, collar, gloves."],
  ["Doffing order", "Gloves, open collar, helmet, coat, pants and boots, hood."],
  ["Wildland PPE", "Lighter fire-resistant clothing designed for comfort, maneuverability, and heat management."],
  ["Vehicle extrication PPE", "May include eye protection, medical gloves, extrication gloves, coveralls, jumpsuits, and high-visibility vests."],
  ["Routine PPE inspection", "Before each shift and after PPE has been worn."],
  ["Advanced PPE inspection", "Annual inspection or when damage is noticed."],
  ["Advanced PPE cleaning", "Cleaning that should take place every 6 months."],
  ["IDLH", "Immediately dangerous to life and health; describes a severely hazardous atmosphere."],
  ["Smoke", "Airborne products of combustion consisting of particles, vapors, and gases."],
  ["CO", "Carbon monoxide; toxic combustion by-product and silent killer."],
  ["HCN", "Hydrogen cyanide; toxic combustion by-product and silent killer."],
  ["PAHs", "Polycyclic aromatic hydrocarbons; potential carcinogens that can bind with soot."],
  ["Oxygen deficient", "Atmosphere with less than 19.5 percent oxygen."],
  ["Normal oxygen", "Normal air contains about 21 percent oxygen."],
  ["ASR", "Atmosphere-supplying respirator; supplies breathing air from a source independent of ambient air."],
  ["APR", "Air-purifying respirator; filters ambient air and is not suitable for structural firefighting."],
  ["PAPR", "Powered air-purifying respirator; uses a fan to move filtered ambient air."],
  ["Open-circuit SCBA", "Uses compressed air from a cylinder and releases exhaled air to the atmosphere."],
  ["Closed-circuit SCBA", "Removes carbon dioxide from exhaled air so it can be rebreathed."],
  ["Rated SCBA time", "The cylinder label time; realistic working time may be about 50 percent of that rating."],
  ["Air management", "Planning air for entry, work, exit, and emergency reserve."],
  ["SCBA harness", "Backpack/frame, straps, and waist belt that hold SCBA on the firefighter."],
  ["Air cylinder", "Removable cylinder that holds compressed breathing air."],
  ["Cylinder valve", "Hand-operated shut-off valve controlling air leaving the cylinder."],
  ["Remote pressure gauge", "Gauge visible while wearing SCBA, often on the shoulder strap."],
  ["Regulator", "Controls airflow to the firefighter and supports positive pressure."],
  ["Purge or bypass valve", "Allows air to enter the face piece without passing through normal regulator operation."],
  ["Face piece", "Mask that delivers breathing air and protects the face from smoke and heat."],
  ["Nose cup", "Insert inside the face piece that fits over the mouth and nose."],
  ["Face piece leak", "Can come from wrong size, poor donning, facial hair, or absence of teeth."],
  ["EOSTI", "End-of-service-time indicator; warns that breathing air is nearing the end."],
  ["PASS", "Personal alert safety system; alarm that helps locate a trapped or injured firefighter."],
  ["PASS no-motion warning", "Often warns after about 30 seconds without motion before full alarm."],
  ["SCBA donning time", "Firefighters should be able to don and activate SCBA in 1 minute."],
  ["SCBA pre-check air", "Cylinder gauge should read at least 90 percent before donning."],
  ["Gauge agreement", "Remote and cylinder gauges should be within 10 percent of each other."],
  ["Seat mount donning", "Fastest and most efficient SCBA donning method from an apparatus seat mount."],
  ["SCBA team rule", "Work in teams of two in IDLH atmospheres and have RIC ready outside."],
  ["Skip breathing", "Short breath, hold, short breath, then a long exhale to conserve air."],
  ["Reilly breathing", "Humming breathing: inhale slowly, then hum during exhale."],
  ["Controlled breathing", "Natural inhale, then slow forced exhale through pursed lips."],
  ["Hydrostatic test", "Periodic cylinder test to identify defects or damage."],
  ["Cascade system", "System used to refill SCBA cylinders from stored high-pressure cylinders."],
  ["FBAR", "Firefighter breathing air replenishment system used in some high-rise buildings."],
  ["RIC UAC", "Rapid intervention crew universal air connection used for emergency trans-fill situations."],
  ["SCBA cleaning", "Clean after each use; sanitize face piece and regulator, avoid submerging regulator, then dry."]
].map((card) => [...card, "ch3"]);

const chapter4Sections = [
  {
    id: "ch4-centers",
    chapter: "ch4",
    focus: "Ch 4 Communications",
    title: "Communications center: the emergency response hub",
    listen:
      "Chapter 4 is about fire service communications. A communications center, also called a public safety communications center, is where 911 calls for a community or jurisdiction are directed. It is the hub of the emergency response system. When someone requests assistance, the center dispatches appropriate units by selecting units, alerting them, and quickly transmitting accurate information. Centers may be stand-alone, regional, co-located, or integrated with police, fire, and EMS.",
    mustKnow: [
      "A communications center is where 911 calls are directed.",
      "It is the hub of the emergency response system.",
      "Dispatch means selecting units, alerting them, and transmitting the request for service.",
      "Center types include stand-alone, regional, co-located, and integrated.",
      "Integrated centers serve police, fire, and EMS in one location."
    ],
    examTip: "If the question asks for the hub of emergency response, choose the communications center."
  },
  {
    id: "ch4-dispatchers",
    chapter: "ch4",
    focus: "Ch 4 Dispatchers",
    title: "Dispatchers gather, process, and share critical information",
    listen:
      "Telecommunicators, or dispatchers, receive, process, and disseminate information. They must follow complicated procedures, multitask, memorize information, make quick decisions, and remain calm under pressure. Their first responsibility during an emergency call is to obtain the information needed to dispatch the right units to the right location.",
    mustKnow: [
      "Dispatchers receive, process, and disseminate information.",
      "They must communicate effectively with stressed callers.",
      "They must stay professional and composed under pressure.",
      "They must obtain essential information quickly.",
      "Their first responsibility is getting enough information to dispatch the proper units to the correct location."
    ],
    examTip: "Dispatcher questions usually reward calm, accurate information gathering before anything else."
  },
  {
    id: "ch4-facility",
    chapter: "ch4",
    focus: "Ch 4 Facility",
    title: "Communications facilities need reliability and backups",
    listen:
      "Communications centers must be reliable and protected against natural and human-made threats. They need to function during floods, storms, civil unrest, power outages, and other disruptions. The chapter stresses backup systems: emergency generators, backup radio transmitters, backup centers, and plans for communications center failure. There should be more than one way to transmit a message from the communications center to each agency.",
    mustKnow: [
      "Communications centers must be reliable and protected.",
      "They must be able to operate when other services are disrupted.",
      "Backups include generators, radio transmitters, alternate centers, and failure plans.",
      "There must be more than one way to transmit messages to agencies.",
      "Equipment may include 911 lines, direct lines, alarm receivers, TTY/TDD, GIS, radios, recording systems, records systems, and backup generators."
    ],
    examTip: "For facility questions, look for reliability, redundancy, and the ability to keep operating during disruption."
  },
  {
    id: "ch4-cad-records",
    chapter: "ch4",
    focus: "Ch 4 CAD",
    title: "CAD and records support faster dispatch",
    listen:
      "Computer-aided dispatch, or CAD, helps dispatchers perform key tasks quickly and efficiently. CAD can determine the incident address, recommend which units to dispatch, track available responders in real time, maintain logs, store run cards, capture events, and send information to stations or apparatus. Voice recordings and activity logs are legal records. Almost everything in the communications center is recorded around the clock.",
    mustKnow: [
      "CAD means computer-aided dispatch.",
      "CAD assists with address, unit recommendations, tracking, logs, run cards, and incident records.",
      "Some CAD systems use GPS and mobile data terminals.",
      "Voice recordings capture phone and radio communications.",
      "Activity logs record incidents and communications center activity.",
      "Recordings and logs are legal records."
    ],
    examTip: "CAD does not replace the dispatcher; it helps the dispatcher work faster and more accurately."
  },
  {
    id: "ch4-processing",
    chapter: "ch4",
    focus: "Ch 4 Dispatch Flow",
    title: "Five major emergency processing steps",
    listen:
      "Most emergency responses begin when a call comes into the communications center. The major steps are call receipt, location validation, classification and prioritization, unit selection, and dispatch. Call receipt means receiving a call for service and obtaining information to start a response. Location validation confirms that the location information is adequate and not confused by similar street names. Classification and prioritization assign the response category. Unit selection determines which units should respond. Dispatch alerts the selected units.",
    mustKnow: [
      "Emergency processing starts with call receipt.",
      "The major steps are call receipt, location validation, classification and prioritization, unit selection, and dispatch.",
      "Location validation confirms the correct location.",
      "Classification and prioritization assign the response category.",
      "Unit selection determines which units are sent.",
      "Dispatch alerts units and transmits the request for service."
    ],
    examTip: "Memorize the flow: receive, validate, classify, select, dispatch."
  },
  {
    id: "ch4-call-sources",
    chapter: "ch4",
    focus: "Ch 4 Calls",
    title: "Call sources and location validation",
    listen:
      "Calls can come from the public, municipal agencies, municipal fire alarms, private automatic fire alarm systems, fire station walk-ins, or radio calls from units already on the road. If a call disconnects, the dispatcher should call back and may dispatch police to determine whether help is needed. Enhanced 911 uses automatic number identification and automatic location identification for landlines. Cell phone location may depend on tower information or GPS. VoIP location depends on the address given to the provider and may be wrong, so information must be verified.",
    mustKnow: [
      "Calls can come from phones, alarms, walk-ins, fire stations, or radio reports.",
      "Disconnected emergency calls should be called back.",
      "Enhanced 911 uses ANI and ALI.",
      "Cell phone locations may come from towers or GPS.",
      "VoIP location depends on provider address data and may be inaccurate.",
      "NG911 can transmit voice, text, photos, video, device alerts, and other digital information."
    ],
    examTip: "Location information can be wrong, especially with cell and VoIP calls, so validation matters."
  },
  {
    id: "ch4-station-calls",
    chapter: "ch4",
    focus: "Ch 4 Station Calls",
    title: "Taking calls at the fire station",
    listen:
      "One of the first things to learn at a fire station is how to use the phone, intercom, and radio systems. Use the department standard greeting. For emergency calls, get the caller's name, emergency details, location, and callback number, or connect the caller to the communications center according to SOP. Keep non-emergency calls short. If someone walks into the station needing help, contact the communications center immediately, even if the station crew can handle the situation.",
    mustKnow: [
      "Learn station phone, intercom, and radio systems early.",
      "Use the department standard greeting.",
      "Get name, emergency details, location, and callback number.",
      "Follow SOP on whether to gather information or connect the caller to the communications center.",
      "Keep non-emergency calls brief.",
      "For walk-ins, contact the communications center immediately."
    ],
    examTip: "Station call questions reward prompt, professional, concise communication and notifying the communications center."
  },
  {
    id: "ch4-radios",
    chapter: "ch4",
    focus: "Ch 4 Radios",
    title: "Radio equipment and radio system types",
    listen:
      "Fire departments rely on two-way radios. Radio systems connect the incident commander with units, and a radio may be the only way to call for help. Portable radios are hand-held radios carried by firefighters. Mobile radios are mounted in vehicles and powered by the vehicle electrical system. Base stations are mounted in buildings and are the most powerful. Public safety radios commonly use VHF and UHF bands. Interoperability means agencies can communicate across bands and with each other.",
    mustKnow: [
      "Portable radio: hand-held and carried by a firefighter.",
      "Mobile radio: mounted in a vehicle and powered by the vehicle.",
      "Base station: building-mounted and usually most powerful.",
      "FCC licenses agencies to operate on assigned frequencies.",
      "Common public safety bands include VHF and UHF.",
      "Interoperability means communication across bands and agencies."
    ],
    examTip: "Portable is carried, mobile is vehicle-mounted, base station is building-mounted and strongest."
  },
  {
    id: "ch4-radio-systems",
    chapter: "ch4",
    focus: "Ch 4 Radio Systems",
    title: "Simplex, repeaters, trunked systems, digital, and FirstNet",
    listen:
      "Simplex, or line-of-sight communication, flows in only one direction at a time and has limited range. It may be used as a talk-around channel. A conventional repeater receives a lower-power radio signal and retransmits it over a wider area. A trunked repeater system works like a conventional repeater, but a computer connected to a control channel sets operating frequencies and can support more users. Digital radios transmit digital signals. FirstNet is a nationwide broadband network designed to work with NG911 for first responders and communications centers.",
    mustKnow: [
      "Simplex is one direction at a time and limited range.",
      "Simplex may be called a talk-around channel.",
      "Conventional repeaters receive and retransmit signals over a wider area.",
      "Trunked systems use a computer and control channel to assign frequencies.",
      "Trunked systems can support more users than conventional systems.",
      "FirstNet is a nationwide broadband network for first responders and communications centers."
    ],
    examTip: "Repeater means receive and retransmit. Trunked means computer-controlled frequency assignment."
  },
  {
    id: "ch4-radio-use",
    chapter: "ch4",
    focus: "Ch 4 Radio Use",
    title: "Using the radio at an incident",
    listen:
      "Know how to operate your assigned radio and follow department SOPs. Keep the antenna pointed up for better transmission and reception. Transmissions should be relevant to the incident, and unnecessary radio traffic should be avoided. Use plain English to reduce miscommunication. The hey you, it's me method means first identify who you are calling, then identify yourself. Ten codes are not standardized across the country, so if your department uses them, learn them locally.",
    mustKnow: [
      "Learn your assigned radio and department SOPs.",
      "Keep the antenna pointed up when possible.",
      "Keep transmissions pertinent to the incident.",
      "Avoid unnecessary radio traffic.",
      "Use plain English to reduce miscommunication.",
      "The hey you, it's me method identifies the receiver first and the sender second.",
      "Ten codes are not standardized nationally."
    ],
    examTip: "Plain English is usually the safer test answer than unclear codes."
  },
  {
    id: "ch4-ics",
    chapter: "ch4",
    focus: "Ch 4 ICS",
    title: "ICS, size-up, and progress reports",
    listen:
      "Effective communication is essential to the incident command system. Unity of command means each person reports to only one direct supervisor, which reduces confusion. When multiple agencies respond, interoperability should be established as soon as possible. Size-up is a rapid evaluation and analysis by an officer or the incident commander. The first-arriving unit gives a size-up report, and the incident commander should provide regular progress reports or updates as the incident continues.",
    mustKnow: [
      "ICS supports clear emergency communication.",
      "Unity of command means each person reports to one direct supervisor.",
      "Interoperability should be established quickly when multiple agencies respond.",
      "Size-up is rapid evaluation and analysis of the incident.",
      "The first-arriving unit gives a size-up report.",
      "The IC provides regular progress reports as the incident continues."
    ],
    examTip: "Unity of command reduces confusion by keeping one reporting path."
  },
  {
    id: "ch4-emergency",
    chapter: "ch4",
    focus: "Ch 4 Mayday",
    title: "Emergency traffic, mayday, LUNAR, and evacuation",
    listen:
      "Emergency traffic is an urgent message that takes priority over all other radio communications. Many systems use an alert tone to tell everyone on the frequency to stand by. Mayday means a firefighter is in imminent danger, needs immediate assistance, is lost, or is missing. Some agencies use LUNAR after calling mayday: location, unit, name, air or assignment, and resources needed. An evacuation message directs all units inside a structure to abandon the building immediately. Evacuation warnings should be announced at least three times, and normal radio traffic should not resume until the incident commander conducts a roll call.",
    mustKnow: [
      "Emergency traffic takes priority over other communications.",
      "Mayday means imminent danger, immediate assistance needed, lost, or missing.",
      "LUNAR means location, unit, name, air or assignment, and resources needed.",
      "Evacuation message means abandon the building immediately.",
      "Common evacuation signals include three repeated horn blasts or a high-low siren.",
      "Evacuation warnings should be announced at least three times.",
      "Normal radio traffic resumes after the IC conducts roll call."
    ],
    examTip: "Mayday is firefighter rescue. Evacuation is everyone inside gets out now."
  }
];

const chapter4QuizQuestions = [
  {
    chapter: "ch4",
    tag: "Ch 4 Communications",
    q: "What is the role of a public safety communications center?",
    choices: ["The location where 911 calls are directed and appropriate units are dispatched", "The place where PPE is washed only", "A fire hydrant testing office", "A vehicle repair shop"],
    answer: 0,
    why: "The communications center receives 911 calls and dispatches the appropriate units."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Communications",
    q: "What is the communications center often called in the chapter?",
    choices: ["The hub of the emergency response system", "The storage room for SCBA", "The fire academy gym", "The hydrant map closet"],
    answer: 0,
    why: "The chapter describes the communications center as the hub of the emergency response system."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Dispatch",
    q: "What does dispatch mean?",
    choices: ["Select units, alert them, and transmit the request for service", "Clean PPE after every call", "Refill SCBA cylinders", "Write building codes"],
    answer: 0,
    why: "Dispatch includes selecting units, alerting them, and quickly transmitting accurate information."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Dispatchers",
    q: "What do dispatchers do with information?",
    choices: ["Receive, process, and disseminate it", "Ignore it until after the incident", "Only archive it without action", "Only print it for training"],
    answer: 0,
    why: "Dispatchers receive, process, and disseminate emergency information."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Dispatchers",
    q: "What is the dispatcher's first responsibility on an emergency call?",
    choices: ["Obtain the information needed to send the right units to the correct location", "Tell the caller to call back tomorrow", "Decide the fire cause", "Complete annual SCBA inspection"],
    answer: 0,
    why: "The first responsibility is obtaining enough information to dispatch properly."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 CAD",
    q: "What does CAD stand for?",
    choices: ["Computer-aided dispatch", "Compressed air device", "Command access door", "Certified apparatus driver"],
    answer: 0,
    why: "CAD means computer-aided dispatch."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 CAD",
    q: "What can CAD help determine?",
    choices: ["The incident address and recommended units", "The color of turnout gear", "The exact cause of every fire", "The firefighter's boot size"],
    answer: 0,
    why: "CAD assists with incident location, unit recommendations, tracking, logs, run cards, and more."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Records",
    q: "What are voice recordings and activity logs considered?",
    choices: ["Legal records", "Optional jokes", "PPE labels", "Hydrant colors"],
    answer: 0,
    why: "The chapter states recordings and activity logs are legal records."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Flow",
    q: "Which is the correct emergency processing sequence?",
    choices: ["Call receipt, location validation, classification and prioritization, unit selection, dispatch", "Dispatch, ignore location, classify later, call receipt", "Doffing, donning, overhaul, dispatch", "PPE cleaning, radio license, lunch, dispatch"],
    answer: 0,
    why: "Those are the major steps listed in the chapter."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Location",
    q: "What is location validation?",
    choices: ["Confirming location information is adequate and not confused", "Choosing helmet color", "Testing SCBA fit", "Closing all radio channels"],
    answer: 0,
    why: "Dispatchers must confirm location information and avoid confusion such as similar street names."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Unit Selection",
    q: "What are run cards?",
    choices: ["Lists of units in response order based on distance or estimated response time", "Cards used to record gym workouts", "SCBA cylinder tags only", "Fire extinguisher labels"],
    answer: 0,
    why: "Run cards list units in response order and are prepared in advance."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 E911",
    q: "What do ANI and ALI stand for?",
    choices: ["Automatic number identification and automatic location identification", "Advanced nozzle inspection and aerial ladder index", "Annual notification item and air leak indicator", "Apparatus name input and alarm level input"],
    answer: 0,
    why: "Enhanced 911 uses automatic number identification and automatic location identification."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 NG911",
    q: "What can NG911 transmit to a communications center?",
    choices: ["Voice, text, photos, video, and digital alerts", "Only paper run cards", "Only SCBA pressure", "Only helmet camera color"],
    answer: 0,
    why: "NG911 supports multiple types of digital information."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Station Calls",
    q: "What should firefighters do if someone walks into the station needing help?",
    choices: ["Contact the communications center immediately", "Handle it secretly without notification", "Tell the person to leave", "Wait until the next drill"],
    answer: 0,
    why: "Even if station units can handle it, the communications center should be contacted."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Radios",
    q: "What type of radio is hand-held and carried by a firefighter?",
    choices: ["Portable radio", "Mobile radio", "Base station", "Repeater tower only"],
    answer: 0,
    why: "A portable radio is a hand-held two-way radio a firefighter can carry."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Radios",
    q: "What type of radio is permanently mounted in a vehicle?",
    choices: ["Mobile radio", "Portable radio", "Base station", "TTY/TDD keyboard"],
    answer: 0,
    why: "A mobile radio is vehicle-mounted and powered by the vehicle."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Radios",
    q: "Which radio is usually the most powerful?",
    choices: ["Base station", "Portable radio", "Cell phone app", "Pager"],
    answer: 0,
    why: "A base station is building-mounted and described as the most powerful."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Radio Bands",
    q: "Which bands are commonly used for public safety communications?",
    choices: ["VHF and UHF", "AM music only", "Wi-Fi names only", "Television channels only"],
    answer: 0,
    why: "The chapter lists VHF and UHF as common public safety radio bands."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Simplex",
    q: "What is simplex communication?",
    choices: ["Line-of-sight communication flowing one direction at a time", "A computer-controlled trunked network", "A medical dispatch script", "An automatic alarm pull box"],
    answer: 0,
    why: "Simplex is line-of-sight and one direction at a time."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Repeater",
    q: "What does a conventional repeater do?",
    choices: ["Receives a signal and retransmits it over a wider area", "Filters smoke from a building", "Refills air cylinders", "Answers 911 calls automatically"],
    answer: 0,
    why: "A repeater receives and retransmits radio signals to expand range."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Trunked",
    q: "What sets operating frequencies in a trunked radio system?",
    choices: ["A computer connected to a control channel", "A turnout coat collar", "A ladder company", "A hand-written run card only"],
    answer: 0,
    why: "Trunked systems use a computer and control channel to set frequencies."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 FirstNet",
    q: "What is FirstNet?",
    choices: ["A nationwide broadband network for first responders and communications centers", "A PPE cleaning detergent", "A fire extinguisher rating", "A hydrant cap type"],
    answer: 0,
    why: "FirstNet is a nationwide broadband network designed to work with NG911."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Radio Use",
    q: "What is the best general practice for radio transmissions?",
    choices: ["Keep them pertinent and avoid unnecessary radio traffic", "Talk as long as possible", "Use unclear slang", "Transmit without identifying anyone"],
    answer: 0,
    why: "The chapter says transmissions should be pertinent and unnecessary traffic should be avoided."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Radio Use",
    q: "What is the 'hey you, it's me' method?",
    choices: ["Identify who you are calling, then identify yourself", "Call mayday three times without location", "Use only ten codes", "Ignore the receiver"],
    answer: 0,
    why: "The method identifies the receiver first and then the sender."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Ten Codes",
    q: "Why can ten codes create problems?",
    choices: ["They are not standardized across the country", "They are always louder than plain English", "They only work with SCBA", "They replace dispatchers"],
    answer: 0,
    why: "Ten codes vary by department and region, so all parties must understand the same codes."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 ICS",
    q: "What does unity of command mean?",
    choices: ["Each person reports to only one direct supervisor", "Everyone talks on every channel at once", "No one reports to the IC", "The dispatcher commands every fireground task"],
    answer: 0,
    why: "Unity of command reduces confusion by giving each person one direct supervisor."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Size-Up",
    q: "What is size-up?",
    choices: ["Rapid evaluation and analysis of an incident by an officer or the IC", "Measuring turnout gear only", "A radio battery test", "A CAD software update"],
    answer: 0,
    why: "Size-up is the rapid evaluation and analysis that guides safe operations."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Emergency",
    q: "What is emergency traffic?",
    choices: ["An urgent message that takes priority over all other communications", "Normal station conversation", "A non-emergency phone call", "A radio test with no priority"],
    answer: 0,
    why: "Emergency traffic takes priority over all other radio communication."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Mayday",
    q: "What does mayday indicate?",
    choices: ["A firefighter is in imminent danger, needs immediate help, is lost, or is missing", "A routine request for lunch", "A hydrant inspection", "A normal dispatch tone"],
    answer: 0,
    why: "Mayday is used when a firefighter is in serious danger or missing."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 LUNAR",
    q: "What does LUNAR stand for in a mayday report?",
    choices: ["Location, Unit, Name, Air or Assignment, Resources", "Ladder, Utility, Nozzle, Apparatus, Radio", "Location, Uniform, Number, Alarm, Rescue", "Line, Unit, Nozzle, Air, Report"],
    answer: 0,
    why: "LUNAR helps structure mayday information after the mayday is called."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Evacuation",
    q: "What does an evacuation message direct interior units to do?",
    choices: ["Abandon the building immediately", "Continue normal operations", "Switch to non-emergency mode", "Take a break inside"],
    answer: 0,
    why: "Evacuation tells all units inside the structure to leave immediately."
  },
  {
    chapter: "ch4",
    tag: "Ch 4 Evacuation",
    q: "How many times should an evacuation warning be announced?",
    choices: ["At least three times", "Exactly once only", "Only after the incident is over", "Never on the radio"],
    answer: 0,
    why: "The chapter says the evacuation warning should be announced at least three times."
  }
];

const chapter4Flashcards = [
  ["Communications center", "Location where 911 calls for a community or jurisdiction are directed."],
  ["Public safety communications center", "Another name for the communications center that handles emergency calls and dispatch."],
  ["Dispatch", "Selecting units, alerting them, and transmitting the request for service quickly and accurately."],
  ["PSAP", "Public safety answering point; also known as a 911 call center."],
  ["Stand-alone center", "Communications center serving one fire department."],
  ["Regional center", "Communications center serving many fire departments."],
  ["Integrated center", "Communications center serving police, fire, EMS, or other agencies in one location."],
  ["Telecommunicator", "Dispatcher who receives, processes, and disseminates emergency information."],
  ["Dispatcher first responsibility", "Obtain enough information to send appropriate units to the correct location."],
  ["Communications reliability", "Centers must operate through disasters, outages, civil unrest, and other disruptions."],
  ["Backup transmission", "More than one way to transmit messages to each agency."],
  ["TTY/TDD", "Text-capable equipment for people with speech or hearing impairments."],
  ["GIS", "Geographic information system that layers community data over maps."],
  ["CAD", "Computer-aided dispatch; helps dispatchers perform key functions quickly and efficiently."],
  ["Mobile data terminal", "Data device in apparatus or unit that can receive dispatch information."],
  ["Voice recording system", "Records phone and radio communications."],
  ["Activity log", "Computer record of incidents and communications center activity."],
  ["Legal records", "Voice recordings and activity logs can serve as legal records."],
  ["Call receipt", "Receiving a call for service and gathering information to initiate response."],
  ["Location validation", "Confirming location information is adequate and not confused."],
  ["Classification and prioritization", "Assigning a response category based on the nature and urgency of the problem."],
  ["Unit selection", "Determining which unit or units should be dispatched."],
  ["Run cards", "Preplanned lists of units in response order based on distance or estimated response time."],
  ["Operational support", "Dispatcher support after dispatch, including times, updates, added resources, and notifications."],
  ["Status tracking", "Communications center must know the location and status of every fire department unit."],
  ["Enhanced 911", "System developed to identify caller location, especially from landline calls."],
  ["ANI", "Automatic number identification."],
  ["ALI", "Automatic location identification."],
  ["VoIP location caution", "VoIP address information depends on provider records and may be inaccurate."],
  ["NG911", "Next Generation 911; can handle voice, text, photos, video, data, alerts, and sensors."],
  ["Direct-line phone", "Ring-down phone connecting two predetermined points."],
  ["Multi-line system", "Phone system allowing multiple users to make and receive calls at the same time."],
  ["Walk-in", "Person who arrives at the fire station seeking assistance."],
  ["Flag down", "When a responder on the road comes upon an emergency or is notified by a bystander."],
  ["Portable radio", "Hand-held two-way radio a firefighter can carry."],
  ["Mobile radio", "Vehicle-mounted radio powered by the vehicle electrical system."],
  ["Base station", "Building-mounted radio; generally the most powerful."],
  ["VHF", "Very high-frequency band used in public safety communications."],
  ["UHF", "Ultrahigh-frequency band used in public safety communications."],
  ["Interoperability", "Ability to communicate across bands and between agencies."],
  ["Simplex", "Line-of-sight radio system where communication flows one direction at a time."],
  ["Talk-around channel", "Simplex channel that does not use a repeater."],
  ["Conventional repeater", "Receives a radio signal and retransmits it over a wider area."],
  ["Trunked radio system", "Repeater system where a computer and control channel set operating frequencies."],
  ["Digital radio", "Radio that transmits digitized and compressed voice or data."],
  ["Multiplex channel", "Channel that can transmit more than one type of information, such as voice and data."],
  ["FirstNet", "Nationwide broadband network for first responders and communications centers."],
  ["Hey you, it's me", "Radio method: identify who you are calling, then identify yourself."],
  ["Ten codes", "Coded messages starting with 10; not standardized nationally."],
  ["Plain English", "Clear language used to reduce radio miscommunication."],
  ["Unity of command", "Each person reports to only one direct supervisor."],
  ["Size-up", "Rapid evaluation and analysis of an incident by an officer or IC."],
  ["Progress report", "Regular incident update from the IC as conditions and operations change."],
  ["Emergency traffic", "Urgent radio message that takes priority over all other communications."],
  ["Mayday", "Call indicating a firefighter is in imminent danger, needs help, is lost, or is missing."],
  ["LUNAR", "Location, Unit, Name, Air or Assignment, Resources needed."],
  ["Evacuation message", "Directs all units inside a structure to abandon the building immediately."],
  ["Evacuation signal", "Commonly three repeated horn blasts or a high-low siren for 15 seconds."],
  ["Evacuation warning", "Should be announced at least three times."],
  ["Roll call after evacuation", "Normal radio traffic should wait until the IC conducts roll call."]
].map((card) => [...card, "ch4"]);

const chapter5Sections = [
  {
    id: "ch5-combustion",
    chapter: "ch5",
    focus: "Ch 5 Combustion",
    title: "Fire is the visible result of combustion",
    listen:
      "Chapter 5 is fire behavior. Fire is the visible result of combustion. Combustion is a rapid chemical chain reaction between a material or substance and oxygen that produces heat and light. Combustible materials are capable of catching fire. The area of origin is where the fire starts, and may also be called the fire compartment, fire seat, or seat of the fire.",
    mustKnow: [
      "Fire is the visible result of combustion.",
      "Combustion is a rapid chemical chain reaction with oxygen that produces heat and light.",
      "Combustible materials can catch fire.",
      "Area of origin means where the fire starts.",
      "Fire seat and seat of the fire refer to the fire's starting or main burning area."
    ],
    examTip: "If the question asks what fire is, choose visible result of combustion."
  },
  {
    id: "ch5-matter-energy-fuels",
    chapter: "ch5",
    focus: "Ch 5 Fuel",
    title: "Matter, energy, and fuel",
    listen:
      "Matter is anything that has mass and volume. It can be solid, liquid, or gas. Energy is the ability to do work and cannot be created or destroyed. Heat energy, or thermal energy, raises temperature as molecules move and vibrate. Heat can come from chemical, mechanical, electrical, light, and nuclear energy. Fuel is matter in any state that stores energy and is combustible. Fire requires fuel in the form of combustible gas. Solids and liquids do not burn directly; the gases they release burn.",
    mustKnow: [
      "Matter has mass and volume.",
      "Matter can be solid, liquid, or gas.",
      "Energy is the ability to do work.",
      "Heat energy is measured in BTUs, calories, or joules.",
      "Fuel is combustible matter that stores energy.",
      "Solids and liquids must release combustible gases before they burn."
    ],
    examTip: "Remember: the vapor burns, not the solid or liquid itself."
  },
  {
    id: "ch5-fire-triangle",
    chapter: "ch5",
    focus: "Ch 5 Triangle",
    title: "Fire triangle and fire tetrahedron",
    listen:
      "Combustion requires fuel, oxygen, and heat. These three make up the fire triangle. The fire tetrahedron adds the chemical chain reaction. If any element of the fire triangle is removed, the fire goes out. Fire may be fuel-limited, meaning there is enough oxygen but limited fuel, or ventilation-limited, meaning there is enough fuel but limited oxygen. Ventilation-limited fires can grow very quickly when more oxygen is added.",
    mustKnow: [
      "Fire triangle: fuel, oxygen, and heat.",
      "Fire tetrahedron: fire triangle plus chemical chain reaction.",
      "Removing any triangle element can extinguish fire.",
      "Fuel-limited means oxygen is available but fuel is limited.",
      "Ventilation-limited means fuel is available but oxygen is limited.",
      "Adding oxygen to a ventilation-limited fire can cause rapid growth."
    ],
    examTip: "Ventilation-limited equals oxygen-starved. Opening the box can make it grow fast."
  },
  {
    id: "ch5-smoke-products",
    chapter: "ch5",
    focus: "Ch 5 Smoke",
    title: "Smoke is fuel and a toxic product of combustion",
    listen:
      "Combustion creates toxic by-products. Incomplete combustion means fuel is not completely consumed and produces deadly gases and smoke. Smoke is a form of fuel made of particles, liquid aerosols, and gases. It may contain carbon monoxide, hydrogen cyanide, phosgene, hydrochloric acid, and other compounds. Smoke can cause steam burns, toxic exposure, cancer years later, asphyxiation from carbon dioxide displacing oxygen, and severe burns to the respiratory tract or skin.",
    mustKnow: [
      "Incomplete combustion produces significant smoke and deadly by-products.",
      "Smoke is fuel.",
      "Smoke contains particles, aerosols, and gases.",
      "Smoke can contain CO, HCN, phosgene, HCl, and other toxic compounds.",
      "Too much CO2 can displace oxygen and cause asphyxiation.",
      "Smoke exposure can cause burns, poisoning, and cancer risk."
    ],
    examTip: "If the answer says smoke is harmless once flames are low, it is wrong."
  },
  {
    id: "ch5-heat-transfer",
    chapter: "ch5",
    focus: "Ch 5 Heat Transfer",
    title: "Conduction, convection, and radiation",
    listen:
      "Heat transfer is the exchange of heat energy from hotter objects to cooler objects. It happens three ways: conduction, convection, and radiation. Conduction is heat transfer between solids that are touching. Convection is heat transfer in a gas or liquid by circulating material from hot areas to cooler areas. Smoke and hot gases move by convection. Radiation transfers heat through invisible electromagnetic waves and can ignite nearby vehicles, structures, or contents without direct contact.",
    mustKnow: [
      "Heat transfers from hotter objects to cooler objects.",
      "Conduction is heat transfer through touching solids.",
      "Convection is heat transfer through moving gases or liquids.",
      "Smoke and hot gases move by convection.",
      "A plume is a rising column of heated gases and smoke.",
      "Radiation transfers heat through electromagnetic waves without contact."
    ],
    examTip: "Touching solids equals conduction. Moving smoke and gases equals convection. Heat across space equals radiation."
  },
  {
    id: "ch5-extinguishment",
    chapter: "ch5",
    focus: "Ch 5 Extinguish",
    title: "Four ways to extinguish fire",
    listen:
      "There are four methods of extinguishment. First, cool the burning material, which is the most common method and usually means applying water. Second, exclude oxygen, such as closing a door, covering an unvented grill, or using foam on petroleum fires. Third, remove fuel, such as shutting off gas or making a wildland firebreak. Fourth, interrupt the chemical chain reaction with a flame inhibitor.",
    mustKnow: [
      "Cool the burning material.",
      "Exclude oxygen.",
      "Remove fuel.",
      "Interrupt the chemical chain reaction.",
      "Cooling with water is the most common extinguishment method.",
      "Foam can separate oxygen from petroleum fuel."
    ],
    examTip: "Extinguishment questions usually map to removing one side of the triangle or interrupting the chain reaction."
  },
  {
    id: "ch5-fire-classes",
    chapter: "ch5",
    focus: "Ch 5 Classes",
    title: "Five fire classes",
    listen:
      "There are five fire classes. Class A is ordinary solid combustibles such as wood, paper, plastics, cloth, and vegetation; the common method is cooling with water. Class B is flammable or combustible liquids and gases such as gasoline, diesel, oil, propane, and natural gas; extinguish by shutting off fuel or using foam. Class C is energized electrical equipment; use an agent that does not conduct electricity, then treat as A or B after power is cut. Class D is combustible metals such as sodium, magnesium, lithium, potassium, and titanium; do not use water because violent explosions can occur. Class K is cooking oils and fats and uses a wet agent that makes a soap-like foam.",
    mustKnow: [
      "Class A: ordinary solid combustibles.",
      "Class B: flammable or combustible liquids and gases.",
      "Class C: energized electrical equipment.",
      "Class D: combustible metals; do not apply water.",
      "Class K: cooking oils and fats.",
      "Mixed-material fires may involve more than one class."
    ],
    examTip: "Class C is electrical only while energized. Class D metals plus water is a dangerous combination."
  },
  {
    id: "ch5-solid-fuels",
    chapter: "ch5",
    focus: "Ch 5 Solids",
    title: "Solid-fuel fires and pyrolysis",
    listen:
      "Most building fires are fed by solid fuels: wood, fabrics, paper, carpeting, and plastics. Solid fuels burn when heated enough to change into flammable vapors. That process is pyrolysis. Solid-fuel combustion is influenced by composition, amount, and configuration. Petroleum-based products contain more potential heat energy than natural products. Moisture delays ignition. Surface-to-mass ratio, orientation, and continuity affect how fast fuels ignite and spread fire.",
    mustKnow: [
      "Most structure fires involve solid fuels.",
      "Pyrolysis turns heated solid fuel into flammable vapors.",
      "Solid-fuel combustion is influenced by composition, amount, and configuration.",
      "Petroleum-based products can contain more potential heat energy.",
      "More moisture usually means slower ignition.",
      "Surface-to-mass ratio, orientation, and continuity affect burning."
    ],
    examTip: "Pyrolysis is a big test word: heated solid becomes flammable vapor."
  },
  {
    id: "ch5-fire-development",
    chapter: "ch5",
    focus: "Ch 5 Development",
    title: "Four classic stages and hostile events",
    listen:
      "A ventilated, fuel-limited, solid-fuel fire can move through four classic stages: incipient, growth, fully developed, and decay. Incipient is small and usually confined to the initial fuel. Growth is more dependent on the compartment, ventilation, and fuel location. Fully developed means the fire is consuming the maximum possible fuel and releasing large amounts of heat, smoke, and gases. Decay happens when fuel or oxygen decreases. Thermal layering means hot gases rise and form layers, with cooler gases lower. Rollover is ignition of hot gases at the upper levels and may lead to flashover. Flashover is a rapid transition to all exposed surfaces igniting, around one thousand degrees Fahrenheit. Backdraft is an explosion caused when oxygen enters a hot, oxygen-starved compartment.",
    mustKnow: [
      "Stages: incipient, growth, fully developed, decay.",
      "Thermal layering is gases forming layers by temperature.",
      "Neutral plane is where hot and cool gas pressures are equal.",
      "Rollover or flameover is ignition of hot gases in the upper layer.",
      "Flashover is rapid transition to full-room involvement.",
      "Backdraft requires a hot ventilation-limited compartment and introduced oxygen."
    ],
    examTip: "Rollover warns of flashover. Backdraft is oxygen entering a superheated oxygen-starved space."
  },
  {
    id: "ch5-modern-wind",
    chapter: "ch5",
    focus: "Ch 5 Modern",
    title: "Modern structures and wind change fire behavior",
    listen:
      "Modern structures are sealed for energy efficiency, so fires may become ventilation-limited when doors and windows are closed. Lightweight manufactured components and petroleum-based furnishings burn hotter and faster and produce large quantities of thick, dark smoke. Fire departments may arrive when the fire is in a ventilation-limited decay stage. Opening the front door can introduce oxygen and rapidly change the fire. Wind also greatly influences fire behavior and can push fire toward crews. The effect of wind may not be obvious during the initial size-up, so wind must always be evaluated.",
    mustKnow: [
      "Modern homes can be tightly sealed, creating ventilation-limited fires.",
      "Lightweight and petroleum-based contents burn hotter and faster.",
      "Modern fires can reach fully developed conditions quickly.",
      "Opening a door can add oxygen and rapidly intensify fire.",
      "Wind can change fire direction and make a normal entry deadly.",
      "Size-up must include wind."
    ],
    examTip: "Modern construction plus added oxygen is a major firefighter danger."
  },
  {
    id: "ch5-liquid-gas-battery",
    chapter: "ch5",
    focus: "Ch 5 Fuels",
    title: "Liquid, gas, battery, and EV fires",
    listen:
      "Liquid fuels must vaporize and mix with oxygen before they burn. Flash point is the lowest temperature at which a liquid or solid produces flammable gas. Fire point is the lowest temperature at which a liquid produces enough vapor to sustain continuous fire. Specific gravity compares liquid density to water; many flammable liquids float on water and keep burning. Vapor density compares gas weight to dry air. Less than one rises; greater than one settles low. Gas fuels burn only within a flammable range between the lower explosive limit and upper explosive limit. A BLEVE is a dangerous boiling liquid expanding vapor explosion involving pressurized liquid fuel exposed to heat. Lithium-ion batteries and electric vehicles can release intense heat, toxic gas, and smoke, and damaged cells may overheat, ignite, or explode.",
    mustKnow: [
      "Liquid fuels must vaporize before burning.",
      "Flash point: lowest temperature that produces flammable gas.",
      "Fire point: temperature that sustains continuous fire.",
      "Specific gravity under 1.0 means liquid floats on water.",
      "Vapor density under 1 rises; over 1 settles low.",
      "Flammable range is between LEL and UEL.",
      "BLEVE involves pressurized liquid fuel exposed to heat.",
      "Lithium-ion batteries and EV fires can release heat, toxic gas, and smoke."
    ],
    examTip: "For liquids, think vapors. For gases, think flammable range. For batteries, think heat, toxic gas, and re-ignition/explosion risk."
  },
  {
    id: "ch5-reading-smoke",
    chapter: "ch5",
    focus: "Ch 5 Smoke Reading",
    title: "Reading smoke",
    listen:
      "Reading smoke helps identify where the fire is, how big it is, and which direction it is moving. The four steps are determine the key attributes, determine what is influencing those attributes, determine the rate of change, and predict the event. The four key smoke attributes are volume, velocity, density, and color. Volume suggests how much fuel is being heated. Velocity suggests pressure. Density suggests how much fuel is in the smoke. Color may indicate what is burning, the stage of the fire, and the area of origin. Black fire is high-volume, high-velocity, turbulent, ultra-dense black smoke and can indicate impending autoignition and flashover.",
    mustKnow: [
      "Reading smoke helps identify fire location, size, and movement.",
      "Four smoke attributes: volume, velocity, density, color.",
      "Volume suggests how much fuel is off-gassing.",
      "Velocity suggests pressure inside the building.",
      "Density suggests fuel content in the smoke.",
      "Color can suggest fuel, stage, and origin.",
      "Black fire is high-volume, high-velocity, turbulent, ultra-dense black smoke."
    ],
    examTip: "Smoke is fuel and information. Read volume, velocity, density, and color together."
  }
];

const chapter5QuizQuestions = [
  {
    chapter: "ch5",
    tag: "Ch 5 Combustion",
    q: "What is fire?",
    choices: ["The visible result of combustion", "Only smoke without heat", "A physical object with no chemical reaction", "Only hot water vapor"],
    answer: 0,
    why: "The chapter defines fire as the visible result of combustion."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Combustion",
    q: "What is combustion?",
    choices: ["A rapid chemical chain reaction with oxygen that produces heat and light", "A slow paperwork process", "Water turning into ice", "A radio signal"],
    answer: 0,
    why: "Combustion is a rapid chemical chain reaction between material and oxygen producing heat and light."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Origin",
    q: "What is the area of origin?",
    choices: ["The location where a fire starts", "The place where apparatus parks", "The fire station kitchen", "The hydrant closest to the fire"],
    answer: 0,
    why: "Area of origin means where the fire starts."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Matter",
    q: "What is matter?",
    choices: ["Anything that has mass and volume", "Only things that are burning", "Only gases", "Only solids"],
    answer: 0,
    why: "Matter is anything with mass and volume."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Energy",
    q: "What is energy?",
    choices: ["The ability to do work", "Only smoke color", "Only water pressure", "The weight of a gas"],
    answer: 0,
    why: "Energy is defined as the ability to do work."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Fuel",
    q: "What actually burns when solids or liquids catch fire?",
    choices: ["The gases or vapors they release", "The original solid or liquid directly with no vapor", "Only water droplets", "Only ash"],
    answer: 0,
    why: "The chapter says solids and liquids do not burn directly; the released gases burn."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Triangle",
    q: "What three elements make up the fire triangle?",
    choices: ["Fuel, oxygen, and heat", "Smoke, water, and radio traffic", "PPE, SCBA, and PASS", "Wind, dispatch, and ladders"],
    answer: 0,
    why: "The fire triangle is fuel, oxygen, and heat."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Tetrahedron",
    q: "What does the fire tetrahedron add to the fire triangle?",
    choices: ["Chemical chain reaction", "A fourth hose line", "A radio channel", "A sprinkler valve"],
    answer: 0,
    why: "The tetrahedron adds the chemical chain reaction."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Ventilation",
    q: "What is a ventilation-limited fire?",
    choices: ["A fire with enough fuel but limited oxygen", "A fire with no fuel", "A fire only outside in high wind", "A fire that cannot grow when air is added"],
    answer: 0,
    why: "Ventilation-limited means fuel is present, but oxygen is limited."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Smoke",
    q: "What is smoke considered in fire behavior?",
    choices: ["A form of fuel", "Only clean air", "Only water mist", "A non-burning solid"],
    answer: 0,
    why: "The chapter states smoke is a form of fuel."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Products",
    q: "What does incomplete combustion produce?",
    choices: ["Significant smoke and deadly by-products", "Only oxygen", "Only clean water", "No hazards"],
    answer: 0,
    why: "Incomplete combustion produces smoke and toxic by-products."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Heat Transfer",
    q: "What is heat transfer?",
    choices: ["Exchange of heat energy between materials", "A dispatch code", "A PPE cleaning process", "A type of extinguisher"],
    answer: 0,
    why: "Heat transfer is the exchange of heat energy, generally from hotter to cooler objects."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Conduction",
    q: "What is conduction?",
    choices: ["Heat transfer between solids that are touching", "Heat transfer by circulating gases", "Heat through electromagnetic waves", "Fuel vaporization only"],
    answer: 0,
    why: "Conduction is heat transfer through direct contact between solids."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Convection",
    q: "What is convection?",
    choices: ["Heat transfer in a gas or liquid by circulating material", "Heat through touching solids", "A fire class for metals", "A radio repeater setting"],
    answer: 0,
    why: "Convection transfers heat through moving gases or liquids."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Radiation",
    q: "What is thermal radiation?",
    choices: ["Heat transfer through invisible electromagnetic waves", "Heat transfer only through touching metals", "A CAD log", "A cooking oil fire only"],
    answer: 0,
    why: "Radiation transfers heat through electromagnetic waves."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Extinguish",
    q: "Which is one of the four methods of extinguishment?",
    choices: ["Cool the burning material", "Add more oxygen", "Open every door", "Increase fuel continuity"],
    answer: 0,
    why: "Cooling is one of the four extinguishment methods and is the most common."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Extinguish",
    q: "What does a flame inhibitor do?",
    choices: ["Interrupts the chemical chain reaction", "Adds fuel", "Creates a flow path", "Increases oxygen"],
    answer: 0,
    why: "A flame inhibitor chemically disrupts combustion."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Class A",
    q: "What does Class A fire involve?",
    choices: ["Ordinary solid combustibles", "Energized electrical equipment only", "Combustible metals only", "Cooking oils only"],
    answer: 0,
    why: "Class A involves ordinary solid combustibles like wood, paper, plastics, cloth, and vegetation."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Class B",
    q: "What does Class B fire involve?",
    choices: ["Flammable or combustible liquids and gases", "Ordinary paper only", "Energized wiring only", "Cooking oils only"],
    answer: 0,
    why: "Class B involves flammable or combustible liquids and gases."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Class C",
    q: "What does Class C fire involve?",
    choices: ["Energized electrical equipment", "Cooking oils", "Combustible metals", "Natural vegetation only"],
    answer: 0,
    why: "Class C involves energized electrical equipment."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Class D",
    q: "What does Class D fire involve?",
    choices: ["Combustible metals", "Cooking oils", "Wood and paper", "Propane only"],
    answer: 0,
    why: "Class D involves combustible metals such as sodium, magnesium, lithium, potassium, and titanium."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Class D",
    q: "Why should water not be used on Class D fires?",
    choices: ["It can cause violent explosions", "It always freezes", "It removes too much smoke", "It turns them into Class K fires"],
    answer: 0,
    why: "Water on combustible metal fires can cause violent explosions."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Class K",
    q: "What does Class K fire involve?",
    choices: ["Combustible cooking oils and fats", "Energized transformers", "Magnesium", "Natural vegetation"],
    answer: 0,
    why: "Class K involves cooking oils and fats."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Pyrolysis",
    q: "What is pyrolysis?",
    choices: ["Heating solid fuel until it changes into flammable vapors", "Cooling metal with water", "A type of radio channel", "A dispatch record"],
    answer: 0,
    why: "Pyrolysis occurs when heated solids release flammable vapors."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Solids",
    q: "Which three major categories influence solid-fuel combustion?",
    choices: ["Composition, amount, and configuration", "Radio, dispatch, and CAD", "Helmet, coat, and boots", "Color, taste, and sound"],
    answer: 0,
    why: "The chapter lists composition, amount, and configuration."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Stages",
    q: "What are the four classic stages of solid-fuel fire development?",
    choices: ["Incipient, growth, fully developed, decay", "Start, stop, radio, report", "Class A, B, C, D", "Fuel, oxygen, heat, water"],
    answer: 0,
    why: "The classic stages are incipient, growth, fully developed, and decay."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Rollover",
    q: "What is rollover or flameover?",
    choices: ["Ignition of hot gases in the upper levels of a room", "A liquid fuel boiling point", "A radio transmission method", "A fire station walk-in"],
    answer: 0,
    why: "Rollover is spontaneous ignition of hot gases at upper levels."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Flashover",
    q: "What is flashover?",
    choices: ["Rapid transition to ignition of all exposed surfaces", "A routine dispatch step", "A Class K wet agent", "A low-pressure radio event"],
    answer: 0,
    why: "Flashover rapidly changes a growing fire into full-room involvement."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Backdraft",
    q: "What causes backdraft?",
    choices: ["Oxygen entering a hot ventilation-limited compartment", "Too much water in a hydrant", "A base radio station", "Low fuel and no heat"],
    answer: 0,
    why: "Backdraft is an explosion caused by introducing oxygen into a hot oxygen-starved compartment."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Modern",
    q: "Why are modern structure fires especially dangerous?",
    choices: ["Sealed buildings and petroleum-based contents can create fast, ventilation-limited fires", "They contain only natural wood", "They cannot become ventilation-limited", "They produce no smoke"],
    answer: 0,
    why: "Modern buildings are often sealed and furnished with petroleum-based products that burn hotter and faster."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Wind",
    q: "What must the initial size-up include?",
    choices: ["Evaluation of wind impact", "Only the color of apparatus", "Only dinner staffing", "Only hydrant paint color"],
    answer: 0,
    why: "Wind can greatly influence fire behavior and may not be obvious at first."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Liquids",
    q: "What is flash point?",
    choices: ["Lowest temperature at which a liquid or solid produces flammable gas", "Highest temperature before water freezes", "Temperature where all smoke disappears", "Radio battery temperature"],
    answer: 0,
    why: "Flash point is the lowest temperature that produces a flammable gas."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Liquids",
    q: "What is fire point?",
    choices: ["Lowest temperature at which a liquid produces enough vapor to sustain continuous fire", "A station address", "A hydraulic calculation", "The temperature of normal air"],
    answer: 0,
    why: "Fire point is the temperature where enough vapor is produced to sustain burning."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Specific Gravity",
    q: "What happens if a flammable liquid has a specific gravity lower than water?",
    choices: ["It floats on water and may continue burning on the surface", "It always sinks and goes out", "It turns into metal", "It cannot produce vapors"],
    answer: 0,
    why: "Many flammable liquids float on water and flames can continue on the water surface."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Gases",
    q: "What does vapor density compare?",
    choices: ["The weight of a gas to an equal volume of dry air", "The weight of water to foam", "The color of smoke to heat", "A radio band to another radio band"],
    answer: 0,
    why: "Vapor density compares gas weight to dry air."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Gases",
    q: "What is the flammable range?",
    choices: ["The range between the LEL and UEL", "The distance between two hydrants", "The range of a portable radio", "The width of a firebreak"],
    answer: 0,
    why: "The flammable range is between the lower and upper explosive limits."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 BLEVE",
    q: "What is a BLEVE?",
    choices: ["Boiling liquid expanding vapor explosion", "Basic ladder entry ventilation exercise", "Battery level emergency vehicle evaluation", "Building location evacuation voice event"],
    answer: 0,
    why: "BLEVE stands for boiling liquid expanding vapor explosion."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Batteries",
    q: "What can lithium-ion battery fires release?",
    choices: ["Lots of heat, toxic gas, and smoke", "Only clean steam", "Only harmless light", "Only cold air"],
    answer: 0,
    why: "Lithium-ion batteries can release intense heat, toxic gas, and smoke when burning."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Smoke Reading",
    q: "What are the four key smoke attributes?",
    choices: ["Volume, velocity, density, and color", "Fuel, oxygen, heat, and water", "Helmet, boots, gloves, and hood", "Call, validate, select, dispatch"],
    answer: 0,
    why: "The chapter lists volume, velocity, density, and color as key smoke attributes."
  },
  {
    chapter: "ch5",
    tag: "Ch 5 Black Fire",
    q: "What is black fire?",
    choices: ["High-volume, high-velocity, turbulent, ultra-dense black smoke", "A Class D metal fire only", "A radio failure", "A normal harmless smoke condition"],
    answer: 0,
    why: "Black fire is dangerous smoke that can indicate impending autoignition and flashover."
  }
];

const chapter5Flashcards = [
  ["Fire", "Visible result of combustion."],
  ["Combustion", "Rapid chemical chain reaction between fuel and oxygen that produces heat and light."],
  ["Combustible", "Material or substance capable of catching fire."],
  ["Area of origin", "Location where the fire starts."],
  ["Fire seat", "Main location or origin area of the fire."],
  ["Matter", "Anything that has mass and volume."],
  ["Element", "Substance that cannot be chemically broken down into simpler substances."],
  ["Atom", "Smallest unit of an element retaining its properties."],
  ["Molecule", "Atoms chemically bonded together."],
  ["Solid", "Matter with a specific size and shape."],
  ["Liquid", "Matter with specific volume but no specific shape."],
  ["Gas or vapor", "Matter with no specific size, shape, or volume."],
  ["Energy", "Ability to do work."],
  ["Kinetic energy", "Energy possessed because of motion."],
  ["Potential energy", "Stored energy from position or condition."],
  ["Heat energy", "Thermal energy; raises temperature by molecular motion."],
  ["BTU", "British thermal unit; a measure of heat energy."],
  ["Exothermic", "Reaction that produces heat."],
  ["Endothermic", "Reaction that absorbs heat."],
  ["Oxidation", "Oxygen combines chemically with another substance to create a compound."],
  ["Fuel", "Combustible matter in any state that stores energy."],
  ["Off-gassing", "Release of combustible gases or vapors from heated fuel."],
  ["Fire triangle", "Fuel, oxygen, and heat."],
  ["Fire tetrahedron", "Fuel, oxygen, heat, plus chemical chain reaction."],
  ["Fuel-limited fire", "Enough oxygen is available, but fuel is limited."],
  ["Ventilation-limited fire", "Enough fuel is available, but oxygen is limited."],
  ["Incomplete combustion", "Fuel not completely consumed, producing smoke and deadly by-products."],
  ["Smoke", "Fuel made of particles, liquid aerosols, and gases."],
  ["Heat transfer", "Exchange of heat energy between materials."],
  ["Conduction", "Heat transfer between touching solids."],
  ["Convection", "Heat transfer by circulating gas or liquid."],
  ["Plume", "Thermal column of heated gases and smoke rising by convection."],
  ["Ceiling jet", "Convection current that rises and travels along the ceiling."],
  ["Flow path", "Route heat, smoke, and gases travel from high pressure to low pressure."],
  ["Radiation", "Heat transfer by invisible electromagnetic waves."],
  ["Heat release rate", "Rate at which heat energy is generated."],
  ["Heat flux", "Measure of heat transfer from one surface to another."],
  ["Cooling", "Most common method of extinguishment, usually with water."],
  ["Oxygen exclusion", "Extinguishment by separating fire from oxygen."],
  ["Fuel removal", "Extinguishment by shutting off or removing the fuel supply."],
  ["Chemical inhibition", "Extinguishment by interrupting the chemical chain reaction."],
  ["Class A", "Ordinary solid combustibles such as wood, paper, plastics, cloth, and vegetation."],
  ["Class B", "Flammable or combustible liquids and gases."],
  ["Class C", "Energized electrical equipment."],
  ["Class D", "Combustible metals; water can cause violent explosions."],
  ["Class K", "Combustible cooking oils and fats."],
  ["Pyrolysis", "Heating solid fuel until it produces flammable vapors."],
  ["Surface-to-mass ratio", "Fuel size and shape factor affecting ignition."],
  ["Fuel orientation", "Fuel position; vertical fuels may burn faster than horizontal fuels."],
  ["Fuel continuity", "How close fuel pieces are to one another."],
  ["Incipient stage", "Early stage, small and confined to initial fuel."],
  ["Growth stage", "Second stage; compartment, ventilation, and fuel location affect development."],
  ["Fully developed stage", "Stage where maximum available fuel is burning and heat release is high."],
  ["Decay stage", "Stage caused by decreasing fuel or oxygen supply."],
  ["Thermal layering", "Hot gases layer above cooler gases according to temperature."],
  ["Neutral plane", "Level where hot and cool gas pressures are equal."],
  ["Rollover", "Ignition of hot gases in upper areas of a compartment."],
  ["Flameover", "Another term for rollover."],
  ["Flashover", "Rapid transition to ignition of all exposed surfaces."],
  ["Backdraft", "Explosion caused by oxygen entering a hot ventilation-limited compartment."],
  ["Modern structure fire", "Often hotter, faster, smoke-heavy, and ventilation-limited because of tight construction and synthetic contents."],
  ["Wind effect", "Wind can change fire direction and push fire toward crews."],
  ["Boiling point", "Temperature at which a liquid continually vaporizes in sustained amounts."],
  ["Flash point", "Lowest temperature at which a liquid or solid produces flammable gas."],
  ["Fire point", "Lowest temperature at which a liquid produces enough vapor to sustain continuous fire."],
  ["Specific gravity", "Density of a liquid compared with water."],
  ["Vapor density", "Weight of a gas compared with dry air."],
  ["LEL", "Lower explosive limit; minimum fuel percentage needed for flammable mixture."],
  ["UEL", "Upper explosive limit; maximum fuel percentage that can burn."],
  ["Flammable range", "Range between LEL and UEL."],
  ["BLEVE", "Boiling liquid expanding vapor explosion."],
  ["Lithium-ion battery fire", "Can release lots of heat, toxic gas, and smoke."],
  ["Electric vehicle fire", "Damaged battery cells may self-discharge, overheat, ignite, or explode."],
  ["Reading smoke", "Using smoke to identify fire location, size, direction, and potential events."],
  ["Smoke volume", "Suggests how much fuel is being heated to off-gassing."],
  ["Smoke velocity", "Suggests pressure inside the building."],
  ["Smoke density", "Suggests how much fuel is contained in the smoke."],
  ["Smoke color", "May indicate fuel, fire stage, or origin area."],
  ["Black fire", "High-volume, high-velocity, turbulent, ultra-dense black smoke indicating extreme danger."]
].map((card) => [...card, "ch5"]);

const chapter6Sections = [
  {
    id: "ch6-forces-loads",
    chapter: "ch6",
    focus: "Ch 6 Forces",
    title: "Forces and loads predict building behavior",
    listen:
      "Chapter 6 is building construction. The big firefighter reason for learning construction is prediction. If you understand forces, loads, materials, and construction type, you can better predict how a building may react during fire conditions. A force is a push or pull. A load is a force placed on a structure by weight or pressure. Gravity is constant. Wind is not constant. Fire weakens structural elements, so gravity keeps pulling while heat and fire reduce the structure's ability to resist that pull.",
    mustKnow: [
      "Building construction helps firefighters predict how a structure will react under emergency conditions.",
      "Force means a push or pull on an object.",
      "Load means forces placed on a structure by weight or pressure.",
      "Gravity is a constant force.",
      "Wind is a non-constant force.",
      "Fire can weaken structural elements and increase collapse risk."
    ],
    examTip: "If the question asks why firefighters study construction, the answer is prediction and safety."
  },
  {
    id: "ch6-force-types",
    chapter: "ch6",
    focus: "Ch 6 Loads",
    title: "Compression, tension, shear, and load placement",
    listen:
      "The three main forces are compression, tension, and shear. Compression shortens or squeezes material. Tension stretches or lengthens material. Shear causes parts of a material to slide past each other. Deformation gets worse with greater force and greater heat. Dead loads are constant parts of the building, such as roofs and floors. Live loads change, such as people, furniture, equipment, snow, wind, and rain. Impact loads are imposed quickly. Concentrated loads are focused in one area. Axial loads go through the center, eccentric loads are off center, and torsional loads twist.",
    mustKnow: [
      "Compression shortens or squeezes.",
      "Tension lengthens or stretches.",
      "Shear causes sliding failure.",
      "Dead loads are permanent building loads.",
      "Live loads change, such as people, furniture, snow, wind, and rain.",
      "Axial loads are centered; eccentric loads are off center; torsional loads twist."
    ],
    examTip: "Compression squeezes, tension stretches, shear slides, torsion twists."
  },
  {
    id: "ch6-occupancy-contents",
    chapter: "ch6",
    focus: "Ch 6 Occupancy",
    title: "Occupancy and contents shape risk",
    listen:
      "Occupancy means how a building is used. Occupancy helps firefighters predict how many people may be inside, what they may be doing, and what hazards may be present. A hospital, nursing home, school, office building, daycare, and nightclub can all create different life safety and fire problems. Contents matter too. Fire load means the quantity and combustibility of the contents and structural components. Contents can change quickly and can affect how safely and effectively a fire is fought.",
    mustKnow: [
      "Occupancy means how a building is used.",
      "Occupancy helps predict occupants, activities, and hazards.",
      "Examples include hospitals, nursing homes, schools, offices, daycares, and nightclubs.",
      "Fire load is the quantity and combustibility of contents and structural components.",
      "Building contents are related to occupancy.",
      "Contents can change the ability to fight a fire safely."
    ],
    examTip: "Occupancy tells you who may be inside and what hazards to expect."
  },
  {
    id: "ch6-materials-wood",
    chapter: "ch6",
    focus: "Ch 6 Wood",
    title: "Wood and engineered wood burn differently",
    listen:
      "Wood is common in single-family dwellings and is combustible. It can provide fuel and a path for fire spread. How fast wood burns depends on ignition source, moisture content, density, preheating, surface-to-mass ratio, and orientation. Dimensional lumber is solid lumber cut to standard sizes. Engineered wood products are made from smaller pieces held together with adhesives. They can be cheaper and longer, but may be lightweight, absorb moisture, use glues and resins that produce toxic gases, contribute to faster fire spread, and shorten time to flashover and structural failure. Mass timber is large engineered wood intended to replace materials such as concrete and steel.",
    mustKnow: [
      "Wood is common, combustible, and can fuel fire spread.",
      "Burning rate depends on moisture, density, preheating, surface-to-mass ratio, and orientation.",
      "Dimensional lumber is solid lumber cut to standard sizes.",
      "Engineered wood is made from smaller wood pieces held together with adhesive.",
      "Engineered wood can shorten time to flashover and structural failure.",
      "Mass timber includes CLT, glulam, and structural composite lumber."
    ],
    examTip: "Lightweight engineered wood is a firefighter safety concern because failure can happen sooner."
  },
  {
    id: "ch6-materials-masonry-concrete-steel",
    chapter: "ch6",
    focus: "Ch 6 Materials",
    title: "Masonry, concrete, and steel under fire",
    listen:
      "Masonry is stacked stone, concrete, or brick bonded with mortar. It is fire resistive, a poor heat conductor, and can act as a heat sink, but fire can spread through unprotected openings and old mortar or failed assemblies can collapse. Concrete is strong in compression and weak in tension, so reinforced concrete uses steel rebar or tendons. Concrete is naturally fire resistive but can spall when moisture turns to steam. Steel is very strong in tension and compression, but it conducts heat and can reach critical temperatures quickly. Intumescent coating can insulate steel from heat.",
    mustKnow: [
      "Masonry is stacked stone, concrete, or brick bonded with mortar.",
      "Masonry is fire resistive and a poor conductor of heat.",
      "Concrete is strong in compression but weak in tension.",
      "Reinforced concrete uses steel rebar or tendons.",
      "Concrete can spall when heated moisture turns to steam.",
      "Steel is strong but conducts heat and can fail when heated."
    ],
    examTip: "Steel does not have to burn to fail; heat can weaken it."
  },
  {
    id: "ch6-membranes-glass-plastics",
    chapter: "ch6",
    focus: "Ch 6 Finishes",
    title: "Membranes, gypsum, glass, and plastics",
    listen:
      "Membrane materials insulate and finish interiors. Their fire-protection role is shielding structural components from direct flame impingement, but they can also hide fire and void spaces. Gypsum board, also called drywall or sheetrock, is common, noncombustible, and a good insulator. It is used in fire barriers and around steel, but it deteriorates as heated water evaporates and it can fail after long fire exposure. Plaster and lath are common in older buildings. Glass may be ordinary, tempered, laminated, wired, or block. Plastics vary in combustibility, can drip, and can spread fire.",
    mustKnow: [
      "Membrane materials finish interiors and can protect structural members.",
      "Membrane materials can hide fire and void spaces.",
      "Gypsum board is drywall or sheetrock.",
      "Gypsum is noncombustible, but its paper covering can burn.",
      "Gypsum deteriorates and may fail after long fire exposure.",
      "Thermoplastics soften with heat and harden when cooled; dripping plastic can spread fire."
    ],
    examTip: "Gypsum helps protect, but it is not magic. Long fire exposure can make it fail."
  },
  {
    id: "ch6-components",
    chapter: "ch6",
    focus: "Ch 6 Components",
    title: "Foundations, floors, walls, roofs, and trusses",
    listen:
      "Building components are materials, assemblies, and systems put together to form a structure. Major components include foundations, floors, walls, roofs, stairs, doors, windows, and interior finishes. Floor construction matters because firefighters may operate above or below the fire. Walls can be load-bearing or non-load-bearing. Roofs keep weather out, but they can conceal fire and create ventilation challenges. Trusses use interconnected members to span distances. A truss can fail when one member fails, so firefighters must be cautious around truss floors and roofs.",
    mustKnow: [
      "An assembly is construction materials joined to form a component.",
      "Major components include foundations, floors, walls, roofs, stairs, doors, windows, and finishes.",
      "Floors are critical because firefighters may work above or below fire.",
      "Walls may be load-bearing or non-load-bearing.",
      "Roofs may conceal fire and complicate ventilation.",
      "Truss failure can involve the whole assembly."
    ],
    examTip: "Truss questions usually test early failure and caution above or below fire."
  },
  {
    id: "ch6-types-i-ii",
    chapter: "ch6",
    focus: "Ch 6 Types I-II",
    title: "Type I and Type II construction",
    listen:
      "The five construction classifications are Type I through Type V. Building codes specify construction type based on factors such as height, area, occupancy, location, and sprinklers. Type I is fire-resistive construction. It is the most fire-resistive category, with structural members and components made from noncombustible materials such as reinforced concrete and protected steel. Type II is noncombustible construction. It is common in single-story buildings and limited where vertical fire spread is less of a concern. In Type I and Type II buildings, contents often determine fire severity.",
    mustKnow: [
      "There are five construction types: Type I through Type V.",
      "Codes use height, area, occupancy, location, and sprinklers to determine type.",
      "Type I is fire-resistive and the most fire-resistive category.",
      "Type I uses noncombustible materials such as reinforced concrete and protected steel.",
      "Type II is noncombustible construction.",
      "In Type I and II, contents often determine fire severity."
    ],
    examTip: "Type I is the most fire resistive. Type II is noncombustible but generally less protected."
  },
  {
    id: "ch6-types-iii-v",
    chapter: "ch6",
    focus: "Ch 6 Types III-V",
    title: "Type III, Type IV, and Type V construction",
    listen:
      "Type III is ordinary construction. It has masonry exterior walls and interior structural or nonstructural members often made of wood, gypsum board, or plaster. Void spaces can create fire spread challenges. Type IV is heavy timber, also called mill construction. It has masonry exterior walls and large wood interior members that are harder to ignite and can withstand fire longer. Type IV should not have concealed spaces or voids. Type V is wood-frame construction. It is common in residential structures, uses combustible materials, has voids and channels for fire spread, and can rapidly become fully involved.",
    mustKnow: [
      "Type III is ordinary construction.",
      "Type III often has masonry exterior walls and combustible interior members.",
      "Type IV is heavy timber or mill construction.",
      "Type IV has masonry exterior walls and heavy wood interior members.",
      "Type V is wood-frame construction and is common in residential buildings.",
      "Type V has combustible materials, voids, and channels that allow fire spread."
    ],
    examTip: "Ordinary equals Type III, heavy timber equals Type IV, wood frame equals Type V."
  },
  {
    id: "ch6-frame-hybrid-dwellings",
    chapter: "ch6",
    focus: "Ch 6 Dwellings",
    title: "Balloon frame, platform frame, hybrid, and homes",
    listen:
      "Balloon-frame construction was common from the 1800s through the 1950s. Exterior wall studs run continuously from the basement to the roof, creating open channels that can let fire spread from basement to attic without being visible. Platform-frame construction is common in modern wood-frame construction. Each floor is built as a platform, which helps prevent fire from spreading floor to floor through stud spaces. Hybrid buildings use materials from more than one construction type. Single-family dwellings can have different layouts, including ranch, Cape Cod, split-level, bi-level, and manufactured or mobile homes, so firefighters should not assume the layout is predictable.",
    mustKnow: [
      "Balloon-frame studs run continuously from basement to roof.",
      "Balloon-frame voids can spread fire from basement to attic unseen.",
      "Platform-frame construction is common in modern wood-frame buildings.",
      "Platform framing helps stop vertical fire spread through stud spaces.",
      "Hybrid buildings use materials from more than one construction type.",
      "Single-family dwelling layouts can vary and may be hard to predict."
    ],
    examTip: "Balloon frame is the hidden basement-to-attic fire spread clue."
  },
  {
    id: "ch6-collapse",
    chapter: "ch6",
    focus: "Ch 6 Collapse",
    title: "Collapse indicators and collapse types",
    listen:
      "Building collapse can happen as fire weakens structural members, connections, floors, walls, and roofs. Indicators of potential collapse include cracks, separations, leaning or bulging walls, sagging floors or roofs, water runoff through cracks, falling bricks or mortar, unusual noises, and fire attacking structural members. Lightweight construction should be assumed in newer buildings and can collapse more frequently and about three times faster. Buildings under construction or demolition create added hazards because missing windows and doors feed air to the fire and stored materials add fuel. Collapse types can include pancake, lean-to, V-shaped, A-frame, and cantilever collapses.",
    mustKnow: [
      "Collapse risk increases when fire weakens structural members.",
      "Warning signs include cracks, separations, leaning walls, sagging floors or roofs, and unusual noises.",
      "Falling bricks or mortar can warn of collapse.",
      "Lightweight construction can collapse more often and about three times faster.",
      "Buildings under construction or demolition have extra hazards.",
      "Collapse patterns include pancake, lean-to, V-shaped, A-frame, and cantilever."
    ],
    examTip: "If you see cracks, bulging, sagging, falling masonry, or unusual sounds, think collapse hazard."
  },
  {
    id: "ch6-size-up",
    chapter: "ch6",
    focus: "Ch 6 Size-Up",
    title: "Collect construction information before and during incidents",
    listen:
      "Firefighters collect construction information during preincident planning and incident size-up. Useful information includes construction type, occupancy, contents, roof access and roof safety, building layout, lightweight components, void spaces, and collapse indicators. Because building methods change, firefighters must keep learning new construction methods. On the test and on the street, connect construction facts to decisions: where fire may spread, where crews can operate, whether the roof is safe, and when collapse danger is increasing.",
    mustKnow: [
      "Preincident planning should collect construction information.",
      "Important information includes construction type, occupancy, and contents.",
      "Crews should consider whether it is safe to climb onto the roof.",
      "Size-up should look for voids, lightweight construction, and collapse indicators.",
      "Firefighters must keep up with changing construction methods.",
      "Construction knowledge supports safer tactical decisions."
    ],
    examTip: "Construction information is not trivia. It drives strategy, tactics, roof decisions, and collapse awareness."
  }
];

const chapter6QuizQuestions = [
  {
    chapter: "ch6",
    tag: "Ch 6 Basics",
    q: "Why should firefighters understand building construction?",
    choices: ["To predict how buildings may react under emergency conditions", "To replace all building inspectors", "To avoid using size-up", "To determine fire department staffing only"],
    answer: 0,
    why: "Construction knowledge helps firefighters predict building behavior and make safer decisions."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Forces",
    q: "What is a force?",
    choices: ["A push or pull on an object", "Only the weight of furniture", "A type of occupancy", "A fire-resistive wall"],
    answer: 0,
    why: "The chapter defines force as a push or pull."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Loads",
    q: "What is a load?",
    choices: ["A force placed on a structure by weight or pressure", "Only a firefighter's tool assignment", "A radio report", "Only wind"],
    answer: 0,
    why: "Loads are forces a structure is subjected to because of weight or pressure."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Forces",
    q: "Which force is constant?",
    choices: ["Gravity", "Wind", "Rain", "Occupancy"],
    answer: 0,
    why: "Gravity is the constant force identified in the chapter."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Forces",
    q: "Which force shortens or squeezes material?",
    choices: ["Compression", "Tension", "Shear", "Torsion"],
    answer: 0,
    why: "Compression shortens material."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Forces",
    q: "Which force lengthens or stretches material?",
    choices: ["Tension", "Compression", "Shear", "Dead load"],
    answer: 0,
    why: "Tension lengthens material."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Loads",
    q: "What is a dead load?",
    choices: ["A constant permanent load in a structure", "People moving through the building", "Wind during a storm", "A quickly imposed load only"],
    answer: 0,
    why: "Dead loads are permanent or constant loads such as roofs and floors."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Loads",
    q: "Which is an example of a live load?",
    choices: ["People or furniture", "A permanent foundation", "A fixed structural wall only", "A code book"],
    answer: 0,
    why: "Live loads change and include people, furniture, equipment, snow, wind, and rain."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Loads",
    q: "What type of load creates twisting?",
    choices: ["Torsional load", "Axial load", "Dead load", "Fire load"],
    answer: 0,
    why: "Torsional loads create twisting."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Occupancy",
    q: "What does occupancy describe?",
    choices: ["How a building is used", "Only the age of the roof", "Only the color of smoke", "The size of a hose line"],
    answer: 0,
    why: "Occupancy classification is based on building use."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Contents",
    q: "What is fire load?",
    choices: ["The quantity and combustibility of contents and structural components", "Only the number of firefighters inside", "Only water pressure", "A radio channel"],
    answer: 0,
    why: "Fire load is based on how much combustible material is present."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Wood",
    q: "Why is wood important in structural fires?",
    choices: ["It is combustible and can fuel fire spread", "It never burns", "It is always stronger when heated", "It blocks every void space"],
    answer: 0,
    why: "Wood can ignite, produce heat and gases, and provide a path for fire spread."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Wood",
    q: "What is engineered wood made from?",
    choices: ["Smaller pieces of wood held together with adhesive", "Solid stone blocks", "Only steel rods", "Tempered glass panels"],
    answer: 0,
    why: "Engineered wood is manufactured from smaller wood pieces with adhesives."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Wood",
    q: "What is one firefighter concern with lightweight engineered wood?",
    choices: ["It can contribute to faster fire spread and earlier structural failure", "It cannot absorb heat", "It is always noncombustible", "It eliminates flashover risk"],
    answer: 0,
    why: "The outline connects lightweight engineered wood with faster fire spread, flashover, and structural failure."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Masonry",
    q: "What are masonry units commonly made of?",
    choices: ["Stone, concrete, or brick bonded with mortar", "Only plastic and glass", "Only gypsum paper", "Only lightweight lumber"],
    answer: 0,
    why: "Masonry uses stacked stone, concrete, or brick bonded with mortar."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Concrete",
    q: "Concrete is strongest under which force?",
    choices: ["Compression", "Tension", "Twisting", "Radio pressure"],
    answer: 0,
    why: "Concrete is strong under compression and weak under tension."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Concrete",
    q: "What can happen when moisture inside concrete turns to steam during fire exposure?",
    choices: ["Spalling", "Balloon framing", "Flash point", "Trunking"],
    answer: 0,
    why: "Moisture turning to steam can cause concrete spalling."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Steel",
    q: "Why can steel fail in a fire even though it is noncombustible?",
    choices: ["It conducts heat and can reach critical temperatures quickly", "It turns into wood", "It absorbs no heat", "It always gains strength when heated"],
    answer: 0,
    why: "Steel conducts heat and can weaken or fail at elevated temperatures."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Steel",
    q: "What does intumescent coating do?",
    choices: ["Insulates steel from heat", "Makes wood burn faster", "Creates a live load", "Measures wind speed"],
    answer: 0,
    why: "Intumescent coating is used to protect steel from heat."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Gypsum",
    q: "What is another name for gypsum board?",
    choices: ["Drywall or sheetrock", "Rebar", "Glulam", "Balloon frame"],
    answer: 0,
    why: "Gypsum board is also called drywall, sheetrock, or plasterboard."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Plastics",
    q: "What can dripping thermoplastic material do during a fire?",
    choices: ["Spread fire", "Extinguish all flames", "Strengthen steel", "Create reinforced concrete"],
    answer: 0,
    why: "Softened and dripping plastic can spread fire."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Components",
    q: "What is an assembly?",
    choices: ["Materials joined together to form a component", "A fire department rank", "Only a single brick", "A dispatch code"],
    answer: 0,
    why: "An assembly is construction materials joined to form a larger component."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Components",
    q: "Why is floor construction important to firefighters?",
    choices: ["Firefighters may operate above or below weakened floors", "Floors never affect fire spread", "Floors are only decorative", "Floors are always noncombustible"],
    answer: 0,
    why: "Floor failure can endanger crews working above or below the fire."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Trusses",
    q: "Why are trusses a special concern?",
    choices: ["Failure of one member can affect the whole assembly", "They cannot burn or fail", "They are only used in fire stations", "They eliminate roof collapse"],
    answer: 0,
    why: "Trusses depend on interconnected members, so one failure can lead to assembly failure."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Types",
    q: "How many main building construction types are listed?",
    choices: ["Five", "Two", "Eight", "Twelve"],
    answer: 0,
    why: "The chapter lists Type I through Type V."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Type I",
    q: "Which construction type is the most fire resistive?",
    choices: ["Type I", "Type II", "Type III", "Type V"],
    answer: 0,
    why: "Type I is fire-resistive construction and is the most fire-resistive category."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Type II",
    q: "What is Type II construction commonly called?",
    choices: ["Noncombustible", "Ordinary", "Heavy timber", "Wood frame"],
    answer: 0,
    why: "Type II is noncombustible construction."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Type III",
    q: "What is Type III construction commonly called?",
    choices: ["Ordinary construction", "Fire-resistive construction", "Heavy timber only", "Mobile construction"],
    answer: 0,
    why: "Type III is referred to as ordinary construction."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Type IV",
    q: "What is Type IV construction commonly called?",
    choices: ["Heavy timber or mill construction", "Wood frame", "Noncombustible", "Balloon frame only"],
    answer: 0,
    why: "Type IV is heavy timber, also known as mill construction."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Type V",
    q: "What is Type V construction?",
    choices: ["Wood-frame construction", "Fire-resistive construction", "Protected steel only", "Concrete-only construction"],
    answer: 0,
    why: "Type V is wood-frame construction and is common in residential structures."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Frame",
    q: "What is a key danger of balloon-frame construction?",
    choices: ["Hidden vertical fire spread from basement to attic", "No void spaces anywhere", "Concrete spalling", "Only exterior fire spread"],
    answer: 0,
    why: "Balloon-frame studs can create open channels from basement to attic."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Frame",
    q: "What is a key feature of platform-frame construction?",
    choices: ["Each floor is built as a platform that helps stop vertical stud-space spread", "Studs run continuously from basement to roof", "It is always Type I", "It uses only steel trusses"],
    answer: 0,
    why: "Platform framing interrupts vertical stud spaces between floors."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Hybrid",
    q: "What is hybrid building construction?",
    choices: ["Construction using materials from more than one type", "Only Type I construction", "Only a mobile home", "A building with no occupancy"],
    answer: 0,
    why: "Hybrid buildings do not fit entirely into one type and use materials from more than one construction type."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Collapse",
    q: "Which is an indicator of potential collapse?",
    choices: ["Leaning or bulging walls", "A clean apparatus bay", "A normal radio check", "A hydrant wrench"],
    answer: 0,
    why: "Leaning or bulging walls are collapse warning signs."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Collapse",
    q: "What should unusual noises from a fire-damaged building suggest?",
    choices: ["Possible collapse hazard", "No structural concern", "A successful overhaul only", "Normal building performance"],
    answer: 0,
    why: "Unusual sounds can be a collapse indicator."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Lightweight",
    q: "How does the chapter describe lightweight construction collapse compared with traditional construction?",
    choices: ["It can collapse more frequently and about three times faster", "It never collapses", "It collapses only after complete burnout", "It is always Type I"],
    answer: 0,
    why: "The outline states lightweight construction collapses more frequently and about three times faster."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Demo",
    q: "Why are buildings under construction or demolition especially hazardous?",
    choices: ["Missing openings can feed air to the fire and materials can add fuel load", "They have no collapse risk", "They are always sprinklered", "They contain no void spaces"],
    answer: 0,
    why: "Missing doors and windows can provide air, and stored construction materials can add fuel."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Collapse",
    q: "Which is a type of collapse pattern?",
    choices: ["Pancake collapse", "Flash point collapse", "PAR collapse", "Hydrant collapse"],
    answer: 0,
    why: "Pancake is one of the collapse patterns listed."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Planning",
    q: "When should construction information be collected?",
    choices: ["During preincident planning and incident size-up", "Only after the incident is over", "Only during annual physicals", "Only by dispatchers"],
    answer: 0,
    why: "The chapter stresses preincident planning and size-up."
  },
  {
    chapter: "ch6",
    tag: "Ch 6 Planning",
    q: "Which information helps determine building construction risk?",
    choices: ["Construction type, occupancy, and contents", "Helmet color only", "The meal schedule", "Only the apparatus model"],
    answer: 0,
    why: "Construction type, occupancy, and contents are key information categories."
  }
];

const chapter6Flashcards = [
  ["Force", "A push or pull on an object."],
  ["Load", "Force placed on a structure by weight or pressure."],
  ["Gravity", "Constant force that keeps acting on a structure."],
  ["Wind", "Non-constant force that can affect buildings and fire behavior."],
  ["Compression", "Force that shortens or squeezes material."],
  ["Tension", "Force that stretches or lengthens material."],
  ["Shear", "Force that causes parts of material to slide past each other."],
  ["Dead load", "Permanent constant load such as roof, floor, or attached structural components."],
  ["Live load", "Changing load such as people, furniture, equipment, snow, wind, or rain."],
  ["Impact load", "Load imposed quickly on a structure."],
  ["Concentrated load", "Load focused in one specific area."],
  ["Axial load", "Load passing through the center of a structural member."],
  ["Eccentric load", "Off-center load."],
  ["Torsional load", "Load that creates twisting."],
  ["Occupancy", "How a building is used."],
  ["Fire load", "Quantity and combustibility of contents and structural components."],
  ["Dimensional lumber", "Solid lumber cut to standard sizes."],
  ["Engineered wood", "Wood product made from smaller pieces held together with adhesive."],
  ["Mass timber", "Large engineered wood products such as CLT, glulam, and structural composite lumber."],
  ["Masonry", "Stone, concrete, or brick units bonded with mortar."],
  ["Concrete", "Mixture of cement and aggregates; strong in compression and weak in tension."],
  ["Reinforced concrete", "Concrete strengthened with steel rebar or tendons."],
  ["Spalling", "Breaking or flaking of concrete, often from heated moisture turning to steam."],
  ["Steel", "Strong building material that conducts heat and can weaken at high temperatures."],
  ["Intumescent coating", "Coating that insulates steel from heat."],
  ["Membrane material", "Interior finish material that can protect structural components from flame impingement."],
  ["Gypsum board", "Drywall or sheetrock; noncombustible gypsum between paper layers."],
  ["Plaster and lath", "Older wall and ceiling system using plaster over wood laths or wire mesh."],
  ["Thermoplastic", "Plastic that softens when heated and hardens when cooled."],
  ["Assembly", "Construction materials joined together to form a component."],
  ["Foundation", "Building component that transfers loads to the ground."],
  ["Load-bearing wall", "Wall that supports weight from above."],
  ["Non-load-bearing wall", "Wall that divides space but does not support major loads."],
  ["Truss", "Structural assembly of interconnected members used to span distances."],
  ["Type I construction", "Fire-resistive; most fire-resistive category using noncombustible protected members."],
  ["Type II construction", "Noncombustible construction."],
  ["Type III construction", "Ordinary construction; often masonry exterior with combustible interior members."],
  ["Type IV construction", "Heavy timber or mill construction."],
  ["Type V construction", "Wood-frame construction, common in residential buildings."],
  ["Balloon frame", "Older wood framing with studs running continuously from basement to roof."],
  ["Platform frame", "Modern wood framing where each floor is built as a platform."],
  ["Hybrid construction", "Building construction using materials from more than one construction type."],
  ["Ranch dwelling", "Single-story residential layout."],
  ["Cape Cod dwelling", "Steep-roofed dwelling style with upper living space."],
  ["Split-level dwelling", "Dwelling with floor levels staggered between stories."],
  ["Manufactured home", "Factory-built home that can create unique fire and layout challenges."],
  ["Collapse indicator", "Warning sign such as cracks, bulging walls, sagging roofs, falling masonry, or unusual noises."],
  ["Lightweight construction", "Newer lightweight components that can collapse more frequently and faster."],
  ["Pancake collapse", "Collapse pattern where floors or roofs fall in layers."],
  ["Lean-to collapse", "Collapse pattern where one side remains supported and the other drops."],
  ["V-shaped collapse", "Collapse pattern with a center drop forming a V shape."],
  ["Preincident plan", "Plan that should collect construction type, occupancy, contents, layout, and hazards before an emergency."],
  ["Construction size-up", "Ongoing evaluation of construction type, roof safety, voids, lightweight components, and collapse indicators."]
].map((card) => [...card, "ch6"]);

const chapter7Sections = [
  {
    id: "ch7-tool-basics",
    chapter: "ch7",
    focus: "Ch 7 Tools",
    title: "Tools extend your body and multiply force",
    listen:
      "Chapter 7 is firefighter tools and equipment. Hand tools extend or multiply the actions of your body. A pike pole extends your reach. An axe multiplies cutting force. Power tools use a mechanically driven source of power and can be faster and more efficient than hand tools. Hydraulic tools use pressurized fluid to exert force and may be manually or mechanically powered. The firefighter has to know what the tool does, how it works, which tool fits the task, and how to use it while wearing PPE.",
    mustKnow: [
      "Hand tools extend or multiply body actions.",
      "A pike pole extends reach.",
      "An axe multiplies cutting force.",
      "Power tools use a mechanically driven power source.",
      "Hydraulic tools use pressurized fluid to exert force.",
      "Firefighters must know which tool fits each task."
    ],
    examTip: "Tool questions often ask function first: rotate, cut, push or pull, pry or spread, strike."
  },
  {
    id: "ch7-safety-carrying",
    chapter: "ch7",
    focus: "Ch 7 Safety",
    title: "Safe tool use and carrying",
    listen:
      "Tool safety starts before the tool is used. Be aware of how the tool works, know the best way to use it, and learn under good visibility and supervision before moving to harder conditions. You should be able to use tools safely in decreased visibility and while wearing PPE. Carrying tools safely matters. Do not carry tools that are too heavy or designed for more than one person. Use your legs, not your back. Keep sharp edges and points away from your body. Carry long tools with the head down toward the ground. Watch overhead obstructions and do not leave tools lying on the ground or floor.",
    mustKnow: [
      "Know how a tool works before using it.",
      "Practice first under good visibility and supervision.",
      "Be able to use tools while wearing PPE.",
      "Do not carry tools too heavy or designed for more than one person.",
      "Lift with your legs, not your back.",
      "Carry long tools with the head down and keep sharp edges away from your body."
    ],
    examTip: "For carrying questions, pick the answer that protects you and people around you."
  },
  {
    id: "ch7-rotating-cutting",
    chapter: "ch7",
    focus: "Ch 7 Cut",
    title: "Rotating and cutting tools",
    listen:
      "Rotating tools apply rotational force to make something turn. Examples include gripping pliers, screwdrivers, wrenches, hydrant wrenches, socket wrenches, speed socket wrenches, and spanner wrenches. Cutting tools have sharp edges that sever materials. Examples include axes, bolt cutters, cutting torches, handsaws, hacksaws, keyhole saws, hydraulic cutters, power saws, chainsaws, reciprocating saws, rotary saws, rescue knives, seat belt cutters, and wire cutters.",
    mustKnow: [
      "Rotating tools make something turn.",
      "Examples of rotating tools include pliers, screwdrivers, and wrenches.",
      "Hydrant, socket, speed socket, and spanner wrenches are rotating tools.",
      "Cutting tools sever materials.",
      "Axes, bolt cutters, saws, shears, and cutters are cutting tools.",
      "Power saws include chainsaws, reciprocating saws, and rotary saws."
    ],
    examTip: "If the tool turns a nut, coupling, screw, or valve, think rotating tool."
  },
  {
    id: "ch7-push-pry-strike",
    chapter: "ch7",
    focus: "Ch 7 Force",
    title: "Pushing, pulling, prying, spreading, and striking",
    listen:
      "Pushing and pulling tools usually have metal hooks on a pole. They extend reach and increase mechanical advantage. Examples include pike poles, ceiling hooks, drywall hooks, plaster hooks, multipurpose hooks, New York hooks, and San Francisco hooks. Prying and spreading tools are used to force openings or move materials. Examples include claw bars, crowbars, flat bars, the Halligan, the Hux bar, hydraulic spreaders, Kelly tools, rabbet tools, bunny tools, and the Hydra-Ram. Striking tools apply impact force. Examples include battering rams, chisels, hammers, mallets, mauls, and sledgehammers.",
    mustKnow: [
      "Pushing and pulling tools extend reach and add mechanical advantage.",
      "Pike poles and ceiling hooks are pushing or pulling tools.",
      "Prying and spreading tools force openings or move materials.",
      "The Halligan is a prying tool.",
      "Hydraulic spreaders are spreading tools.",
      "Striking tools apply impact force."
    ],
    examTip: "Halligan equals prying. Flat-head axe or sledgehammer equals striking."
  },
  {
    id: "ch7-multi-special",
    chapter: "ch7",
    focus: "Ch 7 Multi",
    title: "Multiple-function and special-use tools",
    listen:
      "Some tools perform more than one function and reduce the number of tools needed. A flat-head axe can cut and strike. Some combination tools can cut, pry, strike, or turn off utilities. A multi-tool is compact and pocket-sized. The Pig is a combination of a flat-head and pick-head axe. It can be used to ventilate roofs, pull roof materials, perform overhaul, and support forcible entry. Special-use tools include tools used for wildland fires and forcible entry. Forcible entry examples include the spring-loaded center punch, shove knife, K tool, and come along.",
    mustKnow: [
      "Multiple-function tools reduce how many tools are needed.",
      "A flat-head axe can cut or strike.",
      "Some combination tools can cut, pry, strike, or turn utilities.",
      "A multi-tool is compact and pocket-sized.",
      "The Pig combines flat-head and pick-head axe features.",
      "Spring-loaded center punch, shove knife, K tool, and come along are forcible-entry tools."
    ],
    examTip: "If the question says one tool does several jobs, think multiple-function tool."
  },
  {
    id: "ch7-response-sizeup-forcible",
    chapter: "ch7",
    focus: "Ch 7 Entry",
    title: "Response, size-up, and forcible entry",
    listen:
      "Incident operations happen in phases, and each phase may require different tools. During response and size-up, think about initial actions and what tools you will need. Use dispatcher information, preincident plan information, time of day, weather, and SOPs or SOGs. For forcible entry, tools depend on the structure, door or window, and locking mechanism. Prying tools open windows or force doors. Cutting tools include axes, power saws, bolt cutters, cutting torches, and rotary saws. Striking tools include flat-head axes, hammers, sledgehammers, and battering rams. The irons are the flat-head axe and Halligan used together.",
    mustKnow: [
      "Operations phases include response and size-up, forcible entry, interior attack, search and rescue, ventilation, salvage, and overhaul.",
      "Response and size-up include thinking about needed tools.",
      "Tool choices can depend on structure, door, window, and lock.",
      "Forcible entry can use prying, cutting, and striking tools.",
      "The irons are a flat-head axe and Halligan.",
      "SOPs or SOGs may guide tool selection."
    ],
    examTip: "The irons: flat-head axe for striking and Halligan for prying."
  },
  {
    id: "ch7-interior-search-ric",
    chapter: "ch7",
    focus: "Ch 7 Interior",
    title: "Interior attack, search, rescue, and RIC",
    listen:
      "Interior crews should carry basic tools when working inside. The basic set includes a prying tool such as a Halligan, a striking tool such as a flat-head axe or sledgehammer, a cutting tool such as an axe, a pushing or pulling tool such as a pike pole, a hand light, and webbing or rope. Search and rescue should be carried out quickly after arrival. Search teams carry the same basic hand tools as interior attack teams so they can gain access and create emergency exit paths. The RIC team carries a standard set of tools plus extra equipment to find a firefighter in trouble, gain access, extricate a trapped firefighter, provide breathing air, and remove an injured or unconscious firefighter.",
    mustKnow: [
      "Interior attack crews need prying, striking, cutting, and pushing or pulling tools.",
      "Interior crews should also have a hand light and webbing or rope.",
      "Search and rescue should begin quickly after arrival when assigned.",
      "Search teams carry basic hand tools like interior attack teams.",
      "RIC carries standard tools plus extra rescue equipment.",
      "RIC may need to provide breathing air or remove an injured firefighter."
    ],
    examTip: "Interior tool list: Halligan, flat-head axe or sledge, axe, pike pole, light, webbing or rope."
  },
  {
    id: "ch7-vent-salvage-overhaul",
    chapter: "ch7",
    focus: "Ch 7 Overhaul",
    title: "Ventilation, salvage, and overhaul tools",
    listen:
      "Ventilation uses many of the same tools as forcible entry. Unlocked or easily released windows and doors should be opened normally. Locked or jammed windows and doors may need to be broken. Firefighters may create interior openings so contaminated air can move to exterior openings. Hydraulic or mechanical ventilation can direct fresh air and combustion gases. During salvage and overhaul, hidden hot spots in enclosed spaces must be exposed. Pushing and pulling tools such as pike poles and ceiling hooks expose areas. Prying tools such as crowbars and Halligans open closed spaces and remove trim. Cutting tools such as axes and power saws open walls, floors, and ceilings. Pitchforks, shovels, and brooms can remove burned debris.",
    mustKnow: [
      "Ventilation often uses forcible-entry tools.",
      "Unlocked or easy-release openings should be opened normally.",
      "Interior openings may help contaminated air reach exterior openings.",
      "Hydraulic or mechanical ventilation directs air and gases.",
      "Overhaul exposes hidden hot spots in enclosed spaces.",
      "Pike poles, Halligans, axes, saws, shovels, and brooms may be used during overhaul."
    ],
    examTip: "For overhaul, think expose hidden fire and remove burned debris."
  },
  {
    id: "ch7-maintenance",
    chapter: "ch7",
    focus: "Ch 7 Maintenance",
    title: "Clean, inspect, document, and keep tools ready",
    listen:
      "Tools and equipment must always be in working order, in the proper storage location, and ready for immediate use. Keep equipment clean and rust free, cutting blades sharpened, fuel tanks filled, and batteries charged. Improperly maintained tools can injure the operator and people nearby. Follow manufacturer guidelines and department SOPs or SOGs. Clean, inspect, and document hand tools after each use. Remove dirt, debris, and dust. Inspect tools before returning them to service. Avoid painting tools. Sharpen axes with a file. Power tools should be cleaned, inspected, and documented after each use. Recharge batteries, refuel gasoline engines with the correct fuel, add stabilizer if needed, and drain fuel if the tool will not be used for more than fifteen days.",
    mustKnow: [
      "Tools must be clean, working, stored properly, and ready for immediate use.",
      "Keep blades sharp, fuel tanks filled, and batteries charged.",
      "Improperly maintained tools can be dangerous.",
      "Follow manufacturer guidelines and department SOPs or SOGs.",
      "Clean, inspect, and document tools after each use.",
      "Drain fuel if a power tool will not be used for more than 15 days."
    ],
    examTip: "Maintenance questions reward readiness: clean, inspect, document, repair or tag, and return to proper storage."
  }
];

const chapter7QuizQuestions = [
  {
    chapter: "ch7",
    tag: "Ch 7 Basics",
    q: "What do hand tools do for firefighters?",
    choices: ["Extend or multiply the actions of the body", "Replace all PPE", "Eliminate the need for training", "Only provide radio communication"],
    answer: 0,
    why: "Hand tools extend or multiply body actions, increasing effectiveness."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Basics",
    q: "Which tool extends a firefighter's reach?",
    choices: ["Pike pole", "Axe", "Socket wrench", "Seat belt cutter"],
    answer: 0,
    why: "A pike pole extends reach."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Basics",
    q: "Which tool multiplies cutting force?",
    choices: ["Axe", "Pike pole", "Hand light", "Broom"],
    answer: 0,
    why: "The outline gives an axe as the example that multiplies cutting force."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Power",
    q: "What defines a power tool?",
    choices: ["It uses a mechanically driven source of power", "It is always carried in one pocket", "It only uses hand pressure", "It cannot be used at fires"],
    answer: 0,
    why: "Power tools have a mechanically driven power source."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Hydraulic",
    q: "What do hydraulic tools use to exert force?",
    choices: ["Pressurized fluid", "Smoke color", "Gravity only", "Radio waves"],
    answer: 0,
    why: "Hydraulic tools use pressurized fluid."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Safety",
    q: "When should a firefighter learn how a tool works?",
    choices: ["Before using it", "After the tool fails", "Only after overhaul", "Only during a mayday"],
    answer: 0,
    why: "Tool safety begins with understanding how the tool works before use."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Safety",
    q: "How should heavy tools be lifted?",
    choices: ["Use your legs, not your back", "Bend only at the waist", "Twist while lifting", "Hold sharp edges toward the body"],
    answer: 0,
    why: "The chapter says use your legs, not your back."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Safety",
    q: "How should long tools be carried?",
    choices: ["With the head down toward the ground", "With sharp points against the chest", "Overhead in a crowd", "Dragging behind the firefighter"],
    answer: 0,
    why: "Long tools should be carried with the head down toward the ground."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Safety",
    q: "What should firefighters avoid doing with tools on scene?",
    choices: ["Leaving them lying on the ground or floor", "Keeping sharp edges away from the body", "Using PPE", "Following SOPs"],
    answer: 0,
    why: "Tools left on the ground can create hazards."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Functions",
    q: "Which is one of the five tool functions listed?",
    choices: ["Rotate", "Hydrate", "Dispatch", "Classify occupancy"],
    answer: 0,
    why: "The listed functions include rotate, push/pull, pry/spread, strike, and cut."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Rotate",
    q: "What do rotating tools do?",
    choices: ["Apply rotational force to make something turn", "Only cut roofs", "Only remove debris", "Only provide lighting"],
    answer: 0,
    why: "Rotating tools make something turn."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Rotate",
    q: "Which is a rotating tool?",
    choices: ["Spanner wrench", "Pike pole", "Sledgehammer", "Battering ram"],
    answer: 0,
    why: "Spanner wrenches are rotating tools."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Cut",
    q: "What do cutting tools do?",
    choices: ["Sever objects with sharp edges", "Only push ceilings", "Only turn valves", "Only document repairs"],
    answer: 0,
    why: "Cutting tools have sharp edges that sever materials."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Cut",
    q: "Which is a cutting tool?",
    choices: ["Bolt cutter", "Ceiling hook", "Hydrant wrench", "Mallet"],
    answer: 0,
    why: "Bolt cutters are listed as cutting tools."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Push/Pull",
    q: "Which is a pushing or pulling tool?",
    choices: ["Pike pole", "Socket wrench", "Sledgehammer", "Seat belt cutter"],
    answer: 0,
    why: "Pike poles are pushing and pulling tools."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Pry",
    q: "Which tool is commonly used for prying?",
    choices: ["Halligan", "Hand light", "Broom", "Rescue knife"],
    answer: 0,
    why: "The Halligan is a prying tool."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Strike",
    q: "What do striking tools do?",
    choices: ["Apply impact force to an object", "Filter smoke", "Turn radio channels", "Recharge batteries"],
    answer: 0,
    why: "Striking tools apply impact force."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Strike",
    q: "Which is a striking tool?",
    choices: ["Sledgehammer", "Shove knife", "Spanner wrench", "Thermal imager"],
    answer: 0,
    why: "A sledgehammer is a striking tool."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Multi",
    q: "Why are multiple-function tools useful?",
    choices: ["They reduce the number of tools needed", "They remove the need for maintenance", "They replace SCBA", "They only work in clear visibility"],
    answer: 0,
    why: "Multiple-function tools can perform several jobs and reduce the number of tools needed."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Multi",
    q: "What is The Pig?",
    choices: ["A combination flat-head and pick-head axe", "A radio system", "A ladder type", "A ventilation fan"],
    answer: 0,
    why: "The Pig combines features of a flat-head and pick-head axe."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Entry",
    q: "Which is a special-use forcible-entry tool?",
    choices: ["K tool", "Broom", "Pike pole", "Hand light"],
    answer: 0,
    why: "The K tool is listed with special-use forcible-entry tools."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Operations",
    q: "Which phase comes before choosing many incident tools?",
    choices: ["Response and size-up", "Documentation only", "Station cleaning only", "Fuel draining only"],
    answer: 0,
    why: "Response and size-up help determine initial actions and tool needs."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Entry",
    q: "What are the irons?",
    choices: ["Flat-head axe and Halligan", "Pike pole and broom", "Hand light and webbing", "K tool and shove knife"],
    answer: 0,
    why: "The irons are a flat-head axe for striking and a Halligan for prying."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Entry",
    q: "Which tools may be used for forcible entry?",
    choices: ["Prying, cutting, and striking tools", "Only brooms", "Only hand lights", "Only radios"],
    answer: 0,
    why: "Forcible entry can require prying, cutting, and striking tools."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Interior",
    q: "Which tool should an interior attack crew carry?",
    choices: ["Halligan", "Office chair", "Hydrant map only", "Fuel stabilizer only"],
    answer: 0,
    why: "A prying tool such as a Halligan is part of the basic interior tool set."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Interior",
    q: "Besides tools, what should interior crews carry?",
    choices: ["A hand light and webbing or rope", "Only extra coffee", "Only station keys", "Only a clipboard"],
    answer: 0,
    why: "The outline lists a hand light and webbing or rope."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Search",
    q: "What should search teams carry?",
    choices: ["The same basic hand tools as interior attack teams", "No tools", "Only salvage covers", "Only battery chargers"],
    answer: 0,
    why: "Search teams carry basic hand tools to gain access and create emergency exits."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 RIC",
    q: "What is one task RIC tools may support?",
    choices: ["Finding and gaining access to a firefighter in trouble", "Writing fire code only", "Replacing station batteries only", "Issuing dispatch times"],
    answer: 0,
    why: "RIC may need tools to find, access, extricate, supply air to, and remove a firefighter in trouble."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Ventilation",
    q: "For ventilation, how should unlocked or easily released windows and doors be handled?",
    choices: ["Opened normally", "Always broken out first", "Ignored completely", "Welded shut"],
    answer: 0,
    why: "Openable windows and doors should be opened normally."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Ventilation",
    q: "What can hydraulic or mechanical ventilation direct?",
    choices: ["Fresh air and combustion gases", "Only hand tools", "Only radio traffic", "Only fire reports"],
    answer: 0,
    why: "Ventilation can direct fresh air and combustion gases."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Overhaul",
    q: "What must be exposed during overhaul?",
    choices: ["Potential hot spots in enclosed spaces", "Only apparatus tires", "Only station supplies", "Only hydrant caps"],
    answer: 0,
    why: "Overhaul exposes hidden hot spots."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Overhaul",
    q: "Which tools help expose concealed spaces during overhaul?",
    choices: ["Pike poles and ceiling hooks", "Only radios", "Only hydrant wrenches", "Only chargers"],
    answer: 0,
    why: "Pushing and pulling tools like pike poles and ceiling hooks expose enclosed spaces."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Maintenance",
    q: "How should tools and equipment be kept?",
    choices: ["Clean, working, properly stored, and ready for immediate use", "Dirty but nearby", "Uncharged until needed", "Hidden away from the apparatus"],
    answer: 0,
    why: "Tools should always be ready for immediate use."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Maintenance",
    q: "What should happen after each use of hand tools?",
    choices: ["Clean, inspect, and document their condition", "Paint them immediately", "Leave them on the ground", "Skip inspection if they look close enough"],
    answer: 0,
    why: "Hand tools should be cleaned, inspected, and documented after each use."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Maintenance",
    q: "What should be done with damaged tools?",
    choices: ["Tag them and follow department procedure", "Hide them in storage", "Return them without documentation", "Paint over the damage"],
    answer: 0,
    why: "Damaged tools should be tagged and handled by procedure."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Maintenance",
    q: "What should be avoided on hand tools?",
    choices: ["Painting them", "Removing dirt", "Inspecting handles", "Checking cutting edges"],
    answer: 0,
    why: "The chapter says avoid painting tools because it can hide defects."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Maintenance",
    q: "How should axes be sharpened?",
    choices: ["With a file", "With wall paint", "With a radio antenna", "With fuel stabilizer"],
    answer: 0,
    why: "Axes should be sharpened with a file."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Power",
    q: "What should be done with a used rechargeable power-tool battery?",
    choices: ["Put it on a charger", "Throw it into overhaul debris", "Paint it", "Leave it discharged"],
    answer: 0,
    why: "Used rechargeable batteries should be placed on a charger."
  },
  {
    chapter: "ch7",
    tag: "Ch 7 Power",
    q: "What should be done if a gasoline power tool will not be used for more than 15 days?",
    choices: ["Drain the fuel", "Fill it with water", "Paint the fuel tank", "Leave dirt in the engine"],
    answer: 0,
    why: "The outline says drain fuel if the tool will not be used for more than 15 days."
  }
];

const chapter7Flashcards = [
  ["Hand tool", "Tool that extends or multiplies the actions of the firefighter's body."],
  ["Pike pole", "Pushing or pulling tool that extends firefighter reach."],
  ["Axe", "Cutting tool that multiplies cutting force; a flat-head axe can also strike."],
  ["Power tool", "Tool with a mechanically driven power source."],
  ["Hydraulic tool", "Tool that uses pressurized fluid to exert force."],
  ["Tool safety", "Know how the tool works, the correct use, and which tool fits the task."],
  ["Safe lifting", "Use your legs, not your back."],
  ["Long tool carry", "Carry long tools with the head down toward the ground."],
  ["Tool functions", "Rotate, push/pull, pry/spread, strike, and cut."],
  ["Rotating tool", "Tool that applies rotational force to make something turn."],
  ["Spanner wrench", "Rotating tool commonly used on hose couplings."],
  ["Hydrant wrench", "Rotating tool used with hydrants."],
  ["Cutting tool", "Tool with sharp edges used to sever objects."],
  ["Bolt cutter", "Cutting tool used to cut bolts, locks, chain, or similar materials."],
  ["Chainsaw", "Power saw used as a cutting tool."],
  ["Reciprocating saw", "Power saw with a blade that moves back and forth."],
  ["Rotary saw", "Power saw with a rotating blade."],
  ["Rescue knife", "Cutting tool for rescue tasks."],
  ["Seat belt cutter", "Cutting tool used to cut seat belts."],
  ["Pushing/pulling tool", "Pole-mounted hook tool used to extend reach and move materials."],
  ["Ceiling hook", "Pushing or pulling tool used to pull ceiling materials."],
  ["New York hook", "Also called a Roofman's hook; pushing or pulling tool."],
  ["Prying/spreading tool", "Tool used to force openings or move materials apart."],
  ["Halligan", "Common prying tool; part of the irons."],
  ["Hydraulic spreader", "Hydraulic spreading tool used to force materials apart."],
  ["Kelly tool", "Prying or spreading tool."],
  ["Hydra-Ram", "Forcible-entry tool used to spread or force openings."],
  ["Striking tool", "Tool that applies impact force."],
  ["Battering ram", "Striking tool used for forceful entry."],
  ["Sledgehammer", "Striking tool used to deliver heavy impact force."],
  ["Multiple-function tool", "Tool that can perform more than one function and reduce tool count."],
  ["The Pig", "Combination flat-head and pick-head axe used for cutting, pulling, overhaul, and entry."],
  ["Spring-loaded center punch", "Special-use forcible-entry tool."],
  ["Shove knife", "Special-use forcible-entry tool."],
  ["K tool", "Special-use forcible-entry tool."],
  ["Come along", "Special-use tool listed with forcible-entry tools."],
  ["Response and size-up", "Phase where crews consider initial actions and needed tools."],
  ["The irons", "Flat-head axe and Halligan used together."],
  ["Interior attack tool set", "Prying tool, striking tool, cutting tool, pushing/pulling tool, hand light, and webbing or rope."],
  ["Search team tools", "Same basic hand tools as interior attack teams."],
  ["RIC tools", "Tools and equipment to find, access, extricate, supply air to, and remove a firefighter in trouble."],
  ["Ventilation tools", "Often the same tools used for forcible entry, plus hydraulic or mechanical ventilation equipment."],
  ["Overhaul", "Phase where hidden hot spots are exposed and burned debris is removed."],
  ["Tool readiness", "Tools must be clean, working, properly stored, and ready for immediate use."],
  ["Hand tool maintenance", "Clean, inspect, and document hand tools after each use."],
  ["Power tool maintenance", "Clean, inspect, document, recharge batteries, and refuel correctly after use."],
  ["Damaged tool", "Tag it and follow department procedure."],
  ["Avoid painting tools", "Paint can hide cracks, damage, or other defects."],
  ["Axe sharpening", "Sharpen axes with a file."],
  ["Power-tool fuel storage", "Drain fuel if the tool will not be used for more than 15 days."]
].map((card) => [...card, "ch7"]);

sections.push(...chapter2Sections);
sections.push(...chapter3Sections);
sections.push(...chapter4Sections);
sections.push(...chapter5Sections);
sections.push(...chapter6Sections);
sections.push(...chapter7Sections);
quizQuestions.push(...chapter2QuizQuestions);
quizQuestions.push(...chapter3QuizQuestions);
quizQuestions.push(...chapter4QuizQuestions);
quizQuestions.push(...chapter5QuizQuestions);
quizQuestions.push(...chapter6QuizQuestions);
quizQuestions.push(...chapter7QuizQuestions);
flashcards.push(...chapter2Flashcards);
flashcards.push(...chapter3Flashcards);
flashcards.push(...chapter4Flashcards);
flashcards.push(...chapter5Flashcards);
flashcards.push(...chapter6Flashcards);
flashcards.push(...chapter7Flashcards);

const CHAPTER_LABELS = {
  "": "Select a chapter",
  all: "All Chapters",
  ch1: "Chapter 1",
  ch2: "Chapter 2",
  ch3: "Chapter 3",
  ch4: "Chapter 4",
  ch5: "Chapter 5",
  ch6: "Chapter 6",
  ch7: "Chapter 7"
};

const STORAGE_KEY = "ff-study-coach-v8";
const VOICE_TUNING_VERSION = 2;
const synth = window.speechSynthesis;

let appState = loadState();
let voices = [];
let speakingMode = null;
let speechRunId = 0;
let speechQueue = [];
let speechQueueIndex = 0;
let speechQueueTimer = null;
let speechOnEnd = null;
let speechPaused = false;
let quizSet = [];
let quizOrder = [];
let quizIndex = 0;
let quizScore = 0;
let answeredCurrent = false;
let currentChoiceMap = [];
let cardFlipped = false;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const elements = {
  themeToggle: $("#themeToggle"),
  chapterSelect: $("#chapterSelect"),
  driveCounter: $("#driveCounter"),
  driveFocus: $("#driveFocus"),
  driveSectionTitle: $("#driveSectionTitle"),
  driveScript: $("#driveScript"),
  voiceSelect: $("#voiceSelect"),
  rateControl: $("#rateControl"),
  rateLabel: $("#rateLabel"),
  previewVoice: $("#previewVoice"),
  playSection: $("#playSection"),
  pauseSection: $("#pauseSection"),
  previousSection: $("#previousSection"),
  nextSection: $("#nextSection"),
  autoAdvance: $("#autoAdvance"),
  studyGrid: $("#studyGrid"),
  readStudyGuide: $("#readStudyGuide"),
  quizCounter: $("#quizCounter"),
  quizScore: $("#quizScore"),
  bestScore: $("#bestScore"),
  quizProgress: $("#quizProgress"),
  quizTag: $("#quizTag"),
  questionText: $("#questionText"),
  answers: $("#answers"),
  feedback: $("#feedback"),
  readQuestion: $("#readQuestion"),
  restartQuiz: $("#restartQuiz"),
  nextQuestion: $("#nextQuestion"),
  cardCounter: $("#cardCounter"),
  flashcard: $("#flashcard"),
  cardKicker: $("#cardKicker"),
  cardFront: $("#cardFront"),
  cardHint: $("#cardHint"),
  prevCard: $("#prevCard"),
  readCard: $("#readCard"),
  needWork: $("#needWork"),
  knowCard: $("#knowCard"),
  missedList: $("#missedList"),
  clearMissed: $("#clearMissed")
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    const upgradeVoice = saved.voiceTuningVersion !== VOICE_TUNING_VERSION;
    return {
      theme: saved.theme || "dark",
      chapter: saved.chapter || "",
      driveIndex: Number.isInteger(saved.driveIndex) ? saved.driveIndex : 0,
      cardIndex: Number.isInteger(saved.cardIndex) ? saved.cardIndex : 0,
      rate: typeof saved.rate === "number" && !upgradeVoice ? saved.rate : 0.88,
      voiceName: saved.voiceName && !upgradeVoice ? saved.voiceName : "",
      voiceTuningVersion: VOICE_TUNING_VERSION,
      bestScore: typeof saved.bestScore === "number" ? saved.bestScore : 0,
      missed: Array.isArray(saved.missed) ? saved.missed : [],
      knownCards: Array.isArray(saved.knownCards) ? saved.knownCards : [],
      needsWorkCards: Array.isArray(saved.needsWorkCards) ? saved.needsWorkCards : []
    };
  } catch {
    return {
      theme: "dark",
      chapter: "",
      driveIndex: 0,
      cardIndex: 0,
      rate: 0.88,
      voiceName: "",
      voiceTuningVersion: VOICE_TUNING_VERSION,
      bestScore: 0,
      missed: [],
      knownCards: [],
      needsWorkCards: []
    };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function clampIndex(value, length) {
  if (!length) return 0;
  return ((value % length) + length) % length;
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function setTheme(theme) {
  appState.theme = theme;
  document.documentElement.dataset.theme = theme;
  elements.themeToggle.textContent = theme === "dark" ? "Light" : "Dark";
  saveState();
}

function switchView(viewName) {
  cancelSpeech();
  $$(".tab").forEach((tab) => tab.classList.toggle("is-active", tab.dataset.view === viewName));
  $$(".view").forEach((view) => view.classList.remove("is-active"));
  $(`#${viewName}View`).classList.add("is-active");
  if (viewName === "missed") renderMissed();
}

function activeSections() {
  return sections.filter((section) => appState.chapter === "all" || section.chapter === appState.chapter);
}

function activeQuestions() {
  return quizQuestions.filter((question) => appState.chapter === "all" || question.chapter === appState.chapter);
}

function activeCards() {
  return flashcards.filter((card) => appState.chapter === "all" || card[2] === appState.chapter);
}

function activeMissed() {
  if (!appState.chapter) return appState.missed;
  return appState.missed.filter((item) => appState.chapter === "all" || item.chapter === appState.chapter);
}

function hasChapterSelected() {
  return Boolean(appState.chapter);
}

function changeChapter(chapter) {
  cancelSpeech();
  appState.chapter = chapter;
  appState.driveIndex = 0;
  appState.cardIndex = 0;
  cardFlipped = false;
  saveState();
  renderDrive();
  renderStudy();
  startQuiz();
  renderCard();
  renderMissed();
}

function voiceScore(voice) {
  const name = `${voice.name || ""} ${voice.voiceURI || ""}`.toLowerCase();
  const lang = (voice.lang || "").toLowerCase();
  let score = 0;
  if (lang.startsWith("en-us")) score += 4;
  if (lang.startsWith("en")) score += 2;
  if (/enhanced|premium|neural|natural|siri/.test(name)) score += 10;
  if (/samantha|ava|alex|allison|joelle|nicky|jenny|aria|davis|nancy|guy|tom/.test(name)) score += 6;
  if (voice.localService) score += 1;
  return score;
}

function loadVoices() {
  voices = synth ? synth.getVoices() : [];
  const voiceSelect = elements.voiceSelect;
  voiceSelect.innerHTML = "";

  if (!synth) {
    const option = document.createElement("option");
    option.textContent = "Speech not supported";
    voiceSelect.append(option);
    voiceSelect.disabled = true;
    return;
  }

  const englishVoices = voices.filter((voice) => voice.lang && voice.lang.toLowerCase().startsWith("en"));
  const displayVoices = [...(englishVoices.length ? englishVoices : voices)].sort((a, b) => {
    const scoreDelta = voiceScore(b) - voiceScore(a);
    return scoreDelta || a.name.localeCompare(b.name);
  });

  displayVoices.forEach((voice) => {
    const option = document.createElement("option");
    option.value = voice.name;
    const naturalLabel = voiceScore(voice) >= 12 ? " - natural pick" : "";
    option.textContent = `${voice.name} (${voice.lang})${naturalLabel}`;
    voiceSelect.append(option);
  });

  if (!appState.voiceName) {
    const preferred = pickVoice();
    appState.voiceName = preferred?.name || displayVoices[0]?.name || "";
    saveState();
  }

  voiceSelect.value = appState.voiceName;
}

function pickVoice() {
  if (!voices.length) return null;
  const selected = voices.find((voice) => voice.name === appState.voiceName);
  if (selected) return selected;

  return [...voices].sort((a, b) => voiceScore(b) - voiceScore(a))[0] || voices[0];
}

function speak(text, mode, onEnd) {
  if (!synth) return;
  cancelSpeech();
  speechRunId += 1;
  speechQueue = buildSpeechQueue(text);
  speechQueueIndex = 0;
  speechOnEnd = onEnd;
  speechPaused = false;
  speakingMode = mode;
  playNextSpeechChunk(speechRunId);
}

function playNextSpeechChunk(runId) {
  if (!synth || runId !== speechRunId || speechPaused) return;
  if (speechQueueIndex >= speechQueue.length) {
    const onEnd = speechOnEnd;
    speakingMode = null;
    speechOnEnd = null;
    if (typeof onEnd === "function") onEnd();
    return;
  }

  const chunk = speechQueue[speechQueueIndex];
  speechQueueIndex += 1;
  const utterance = new SpeechSynthesisUtterance(chunk);
  const selectedVoice = pickVoice();
  if (selectedVoice) utterance.voice = selectedVoice;
  utterance.rate = appState.rate;
  utterance.pitch = 0.98;
  utterance.volume = 1;
  utterance.onend = () => {
    if (runId !== speechRunId || speechPaused) return;
    speechQueueTimer = setTimeout(() => playNextSpeechChunk(runId), getChunkPause(chunk));
  };
  utterance.onerror = () => {
    if (runId !== speechRunId) return;
    speechQueueTimer = setTimeout(() => playNextSpeechChunk(runId), 180);
  };
  synth.speak(utterance);
}

function buildSpeechQueue(text) {
  const normalized = normalizeSpeechText(text);
  const sentences = normalized.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [normalized];
  const chunks = [];
  let current = "";

  sentences.forEach((sentence) => {
    const clean = sentence.trim();
    if (!clean) return;
    if ((current + " " + clean).trim().length > 190 && current) {
      chunks.push(current.trim());
      current = clean;
    } else {
      current = `${current} ${clean}`.trim();
    }
  });

  if (current) chunks.push(current.trim());
  return chunks.length ? chunks : [normalized];
}

function normalizeSpeechText(text) {
  return String(text)
    .replace(/\bSCBA\b/g, "S C B A")
    .replace(/\bNFPA\b/g, "N F P A")
    .replace(/\bIFSAC\b/g, "I F sack")
    .replace(/\bICC\b/g, "I C C")
    .replace(/\bAHJ\b/g, "A H J")
    .replace(/\bCRR\b/g, "C R R")
    .replace(/\bSOPs\b/g, "S O P's")
    .replace(/\bSOGs\b/g, "S O G's")
    .replace(/\bSOP\b/g, "S O P")
    .replace(/\bSOG\b/g, "S O G")
    .replace(/\bPPE\b/g, "P P E")
    .replace(/\bBTUs\b/g, "B T U's")
    .replace(/\bBTU\b/g, "B T U")
    .replace(/\bHRR\b/g, "H R R")
    .replace(/\bH2O\b/g, "H 2 O")
    .replace(/\bCO2\b/g, "C O 2")
    .replace(/\bO2\b/g, "O 2")
    .replace(/\bHCl\b/g, "H C L")
    .replace(/\bLEL\b/g, "L E L")
    .replace(/\bLFL\b/g, "L F L")
    .replace(/\bUEL\b/g, "U E L")
    .replace(/\bUFL\b/g, "U F L")
    .replace(/\bBLEVE\b/g, "blevy")
    .replace(/\bEVs\b/g, "E V's")
    .replace(/\bEV\b/g, "E V")
    .replace(/\bPSAP\b/g, "P S A P")
    .replace(/\bTTY\/TDD\b/g, "T T Y T D D")
    .replace(/\bTYY\/TDD\b/g, "T T Y T D D")
    .replace(/\bGIS\b/g, "G I S")
    .replace(/\bCAD\b/g, "C A D")
    .replace(/\bMDTs\b/g, "M D T's")
    .replace(/\bMDT\b/g, "M D T")
    .replace(/\bEMDs\b/g, "E M D's")
    .replace(/\bEMD\b/g, "E M D")
    .replace(/\bFCC\b/g, "F C C")
    .replace(/\bANI\b/g, "A N I")
    .replace(/\bALI\b/g, "A L I")
    .replace(/\bVoIP\b/g, "voice over I P")
    .replace(/\bNG911\b/g, "Next Generation 9 1 1")
    .replace(/\bE911\b/g, "Enhanced 9 1 1")
    .replace(/\bVHF\b/g, "V H F")
    .replace(/\bUHF\b/g, "U H F")
    .replace(/\bLUNAR\b/g, "LUNAR: Location, Unit, Name, Air or Assignment, Resources")
    .replace(/\bIDLH\b/g, "I D L H")
    .replace(/\bPAHs\b/g, "P A H's")
    .replace(/\bPAH\b/g, "P A H")
    .replace(/\bHCN\b/g, "H C N")
    .replace(/\bCO\b/g, "C O")
    .replace(/\bASRs\b/g, "A S R's")
    .replace(/\bASR\b/g, "A S R")
    .replace(/\bSAR\b/g, "S A R")
    .replace(/\bAPRs\b/g, "A P R's")
    .replace(/\bAPR\b/g, "A P R")
    .replace(/\bPAPRs\b/g, "P A P R's")
    .replace(/\bPAPR\b/g, "P A P R")
    .replace(/\bDRD\b/g, "D R D")
    .replace(/\bEOSTIs\b/g, "E O S T I's")
    .replace(/\bEOSTI\b/g, "E O S T I")
    .replace(/\bEBSS\b/g, "E B S S")
    .replace(/\bFBARs\b/g, "F B A R's")
    .replace(/\bFBAR\b/g, "F B A R")
    .replace(/\bRIC UAC\b/g, "R I C U A C")
    .replace(/\bRIC\b/g, "R I C")
    .replace(/\bOSHA\b/g, "Osha")
    .replace(/\bCFR\b/g, "C F R")
    .replace(/\bICS\b/g, "I C S")
    .replace(/\bIC\b/g, "I C")
    .replace(/\bPAR\b/g, "par")
    .replace(/\bCISM\b/g, "C I S M")
    .replace(/\bCISD\b/g, "C I S D")
    .replace(/\bPTSD\b/g, "P T S D")
    .replace(/\bEAPs\b/g, "E A P's")
    .replace(/\bEAP\b/g, "E A P")
    .replace(/\bLPG\b/g, "L P G")
    .replace(/\bLODD\b/g, "line of duty death")
    .replace(/\bCPAT\b/g, "C pat")
    .replace(/\bAEMT\b/g, "A E M T")
    .replace(/\bEMT\b/g, "E M T")
    .replace(/\bEMR\b/g, "E M R")
    .replace(/\bEMS\b/g, "E M S")
    .replace(/\bPIO\b/g, "P I O")
    .replace(/\bISO\b/g, "I S O")
    .replace(/\bEVT\b/g, "E V T")
    .replace(/\bPASS\b/g, "pass")
    .replace(/\b5 Es\b/g, "five E's")
    .replace(/\b50-pound\b/g, "fifty pound")
    .replace(/\b35 percent\b/g, "thirty-five percent")
    .replace(/\b65 percent\b/g, "sixty-five percent")
    .replace(/\s+/g, " ")
    .trim();
}

function getChunkPause(chunk) {
  if (/next section|exam tip|must know/i.test(chunk)) return 520;
  if (chunk.length < 90) return 260;
  return 380;
}

function cancelSpeech() {
  speechRunId += 1;
  if (speechQueueTimer) {
    clearTimeout(speechQueueTimer);
    speechQueueTimer = null;
  }
  speechQueue = [];
  speechQueueIndex = 0;
  speechOnEnd = null;
  speechPaused = false;
  if (synth) synth.cancel();
  speakingMode = null;
  elements.pauseSection.textContent = "Pause";
}

function pauseSpeech() {
  if (!synth || !speakingMode) return;
  if (!speechPaused) {
    speechPaused = true;
    if (speechQueueTimer) {
      clearTimeout(speechQueueTimer);
      speechQueueTimer = null;
    }
    synth.pause();
    elements.pauseSection.textContent = "Resume";
  } else {
    speechPaused = false;
    if (synth.paused) {
      synth.resume();
    } else {
      playNextSpeechChunk(speechRunId);
    }
    elements.pauseSection.textContent = "Pause";
  }
}

function getDriveText(section) {
  return `${section.title}. ${section.listen} Here is the must-know list. ${section.mustKnow.join(". ")}. Exam tip. ${section.examTip}`;
}

function renderDrive() {
  const currentSections = activeSections();
  if (!currentSections.length) {
    appState.driveIndex = 0;
    elements.driveCounter.textContent = "Pick a chapter";
    elements.driveFocus.textContent = "Chapter";
    elements.driveSectionTitle.textContent = "Select a chapter to begin";
    elements.driveScript.textContent = "Choose a chapter from the chapter list above, then press Play to hear the driving study guide.";
    elements.playSection.disabled = true;
    elements.previousSection.disabled = true;
    elements.nextSection.disabled = true;
    saveState();
    return;
  }
  const index = clampIndex(appState.driveIndex, currentSections.length);
  const section = currentSections[index];
  appState.driveIndex = index;
  elements.driveCounter.textContent = `${index + 1} of ${currentSections.length}`;
  elements.driveFocus.textContent = section.focus;
  elements.driveSectionTitle.textContent = section.title;
  elements.driveScript.textContent = section.listen;
  elements.playSection.disabled = false;
  elements.previousSection.disabled = false;
  elements.nextSection.disabled = false;
  saveState();
}

function playDriveSection() {
  const currentSections = activeSections();
  if (!currentSections.length) return;
  const section = currentSections[appState.driveIndex];
  elements.pauseSection.textContent = "Pause";
  speak(getDriveText(section), "drive", () => {
    if (elements.autoAdvance.checked) {
      appState.driveIndex = clampIndex(appState.driveIndex + 1, currentSections.length);
      renderDrive();
      setTimeout(playDriveSection, 650);
    }
  });
}

function renderStudy() {
  elements.studyGrid.innerHTML = "";
  if (!hasChapterSelected()) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Select a chapter above to show the high-yield study notes.";
    elements.studyGrid.append(empty);
    return;
  }
  activeSections().forEach((section) => {
    const card = document.createElement("article");
    card.className = "study-card";
    const list = section.mustKnow.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    card.innerHTML = `
      <p class="section-label">${escapeHtml(section.focus)}</p>
      <h3>${escapeHtml(section.title)}</h3>
      <p>${escapeHtml(section.listen)}</p>
      <ul>${list}</ul>
      <p class="exam-tip">${escapeHtml(section.examTip)}</p>
    `;
    elements.studyGrid.append(card);
  });
}

function readFullGuide() {
  if (!hasChapterSelected()) return;
  const text = activeSections().map((section) => getDriveText(section)).join(" Take a breath. Next section. ");
  speak(text, "study");
}

function startQuiz() {
  quizSet = activeQuestions();
  if (!quizSet.length) {
    quizOrder = [];
    quizIndex = 0;
    quizScore = 0;
    answeredCurrent = false;
    currentChoiceMap = [];
    renderQuizEmpty();
    return;
  }
  quizOrder = shuffle([...quizSet.keys()]);
  quizIndex = 0;
  quizScore = 0;
  answeredCurrent = false;
  renderQuizQuestion();
}

function confirmRestartQuiz() {
  const ok = window.confirm("Reset this quiz and start over?");
  if (!ok) return;
  startQuiz();
}

function renderQuizQuestion() {
  if (!quizSet.length) {
    renderQuizEmpty();
    return;
  }
  answeredCurrent = false;
  const question = quizSet[quizOrder[quizIndex]];
  currentChoiceMap = shuffle(question.choices.map((choice, index) => ({ choice, index })));
  elements.quizCounter.textContent = `Question ${quizIndex + 1} of ${quizSet.length}`;
  elements.quizScore.textContent = `${quizScore} / ${quizIndex}`;
  elements.bestScore.textContent = `${appState.bestScore}%`;
  elements.quizProgress.style.width = `${(quizIndex / quizSet.length) * 100}%`;
  elements.quizTag.textContent = question.tag;
  elements.questionText.textContent = question.q;
  elements.feedback.className = "feedback";
  elements.feedback.textContent = "Pick the best answer.";
  elements.nextQuestion.disabled = true;
  elements.nextQuestion.textContent = quizIndex === quizSet.length - 1 ? "Finish" : "Next";
  elements.answers.innerHTML = "";

  currentChoiceMap.forEach(({ choice, index }, displayIndex) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.type = "button";
    button.textContent = `${String.fromCharCode(65 + displayIndex)}. ${choice}`;
    button.addEventListener("click", () => answerQuestion(index, button));
    elements.answers.append(button);
  });
}

function renderQuizEmpty() {
  elements.quizCounter.textContent = "Pick a chapter";
  elements.quizScore.textContent = "0 / 0";
  elements.bestScore.textContent = `${appState.bestScore}%`;
  elements.quizProgress.style.width = "0%";
  elements.quizTag.textContent = "Chapter";
  elements.questionText.textContent = "Select a chapter to start the practice quiz.";
  elements.answers.innerHTML = "";
  elements.feedback.className = "feedback";
  elements.feedback.textContent = "";
  elements.nextQuestion.disabled = true;
}

function answerQuestion(choiceIndex, button) {
  if (answeredCurrent) return;
  answeredCurrent = true;
  const question = quizSet[quizOrder[quizIndex]];
  const isCorrect = choiceIndex === question.answer;

  if (isCorrect) {
    quizScore += 1;
    elements.feedback.className = "feedback good";
    elements.feedback.textContent = `Correct. ${question.why}`;
  } else {
    elements.feedback.className = "feedback bad";
    elements.feedback.textContent = `Not quite. Correct answer: ${question.choices[question.answer]}. ${question.why}`;
    addMissed(question);
  }

  $$(".answer").forEach((answerButton, displayIndex) => {
    const mapped = currentChoiceMap[displayIndex];
    answerButton.disabled = true;
    if (mapped.index === question.answer) answerButton.classList.add("is-correct");
  });
  if (!isCorrect) button.classList.add("is-wrong");

  elements.quizScore.textContent = `${quizScore} / ${quizIndex + 1}`;
  elements.nextQuestion.disabled = false;
}

function addMissed(question) {
  const existing = appState.missed.find((item) => item.q === question.q);
  if (!existing) {
    appState.missed.unshift({
      q: question.q,
      answer: question.choices[question.answer],
      why: question.why,
      tag: question.tag,
      chapter: question.chapter
    });
    appState.missed = appState.missed.slice(0, 30);
    saveState();
  }
}

function goNextQuestion() {
  if (!answeredCurrent) return;
  if (quizIndex === quizSet.length - 1) {
    finishQuiz();
    return;
  }
  quizIndex += 1;
  renderQuizQuestion();
}

function finishQuiz() {
  const percent = Math.round((quizScore / quizSet.length) * 100);
  appState.bestScore = Math.max(appState.bestScore, percent);
  saveState();
  elements.quizProgress.style.width = "100%";
  elements.quizCounter.textContent = "Complete";
  elements.bestScore.textContent = `${appState.bestScore}%`;
  elements.questionText.textContent = `You scored ${quizScore} out of ${quizSet.length}.`;
  elements.quizTag.textContent = "Finished";
  elements.answers.innerHTML = "";
  elements.feedback.className = percent >= 80 ? "feedback good" : "feedback bad";
  elements.feedback.textContent = percent >= 80
    ? "Strong pass. Review the missed tab once, then run it again."
    : "Keep grinding the missed tab and try another round.";
  elements.nextQuestion.disabled = true;
}

function readCurrentQuestion() {
  if (!quizSet.length) return;
  const question = quizSet[quizOrder[quizIndex]];
  const answerText = currentChoiceMap
    .map(({ choice }, index) => `${String.fromCharCode(65 + index)}. ${choice}.`)
    .join(" ");
  speak(`${question.q} Your choices are. ${answerText}`, "quiz");
}

function renderCard() {
  const currentCards = activeCards();
  if (!currentCards.length) {
    appState.cardIndex = 0;
    elements.cardCounter.textContent = "Pick a chapter";
    elements.cardKicker.textContent = "Chapter";
    elements.cardFront.textContent = "Select a chapter to review flashcards.";
    elements.cardHint.textContent = "Choose from the chapter list above";
    saveState();
    return;
  }
  const index = clampIndex(appState.cardIndex, currentCards.length);
  appState.cardIndex = index;
  const [front, back] = currentCards[index];
  elements.cardCounter.textContent = `${index + 1} of ${currentCards.length}`;
  elements.cardKicker.textContent = cardFlipped ? "Answer" : "Term";
  elements.cardFront.textContent = cardFlipped ? back : front;
  elements.cardHint.textContent = cardFlipped ? "Tap for term" : "Tap for answer";
  saveState();
}

function moveCard(offset) {
  if (!activeCards().length) return;
  cardFlipped = false;
  appState.cardIndex = clampIndex(appState.cardIndex + offset, activeCards().length);
  renderCard();
}

function markCard(kind) {
  if (!activeCards().length) return;
  const term = activeCards()[appState.cardIndex][0];
  appState.knownCards = appState.knownCards.filter((item) => item !== term);
  appState.needsWorkCards = appState.needsWorkCards.filter((item) => item !== term);
  if (kind === "known") appState.knownCards.push(term);
  if (kind === "needsWork") appState.needsWorkCards.push(term);
  saveState();
  moveCard(1);
}

function readCurrentCard() {
  if (!activeCards().length) return;
  const [front, back] = activeCards()[appState.cardIndex];
  speak(`${front}. ${back}`, "card");
}

function renderMissed() {
  elements.missedList.innerHTML = "";
  const missedItems = activeMissed();
  if (!missedItems.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = hasChapterSelected()
      ? `No missed questions saved for ${CHAPTER_LABELS[appState.chapter]}. Take a quiz and anything missed will show up here.`
      : "Select a chapter above to review missed questions, or choose All Chapters.";
    elements.missedList.append(empty);
    return;
  }

  missedItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "missed-item";
    card.innerHTML = `
      <p class="section-label">${escapeHtml(item.tag)}</p>
      <h3>${escapeHtml(item.q)}</h3>
      <p><strong>Answer:</strong> ${escapeHtml(item.answer)}</p>
      <p>${escapeHtml(item.why)}</p>
    `;
    elements.missedList.append(card);
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

function bindEvents() {
  elements.themeToggle.addEventListener("click", () => {
    setTheme(appState.theme === "dark" ? "light" : "dark");
  });

  elements.chapterSelect.addEventListener("change", () => {
    changeChapter(elements.chapterSelect.value);
  });

  $$(".tab").forEach((tab) => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });

  elements.voiceSelect.addEventListener("change", () => {
    appState.voiceName = elements.voiceSelect.value;
    saveState();
  });

  elements.rateControl.addEventListener("input", () => {
    appState.rate = Number(elements.rateControl.value);
    elements.rateLabel.textContent = `${appState.rate.toFixed(2)}x`;
    saveState();
  });

  elements.playSection.addEventListener("click", playDriveSection);
  elements.pauseSection.addEventListener("click", pauseSpeech);
  elements.previewVoice.addEventListener("click", () => {
    speak("This is the natural coach voice. Chapter 5 is fire behavior. The goal is to remember combustion, the fire triangle, heat transfer, fire classes, flashover, backdraft, and how to read smoke.", "preview");
  });
  elements.previousSection.addEventListener("click", () => {
    cancelSpeech();
    appState.driveIndex = clampIndex(appState.driveIndex - 1, sections.length);
    renderDrive();
  });
  elements.nextSection.addEventListener("click", () => {
    cancelSpeech();
    appState.driveIndex = clampIndex(appState.driveIndex + 1, sections.length);
    renderDrive();
  });

  elements.readStudyGuide.addEventListener("click", readFullGuide);
  elements.readQuestion.addEventListener("click", readCurrentQuestion);
  elements.restartQuiz.addEventListener("click", confirmRestartQuiz);
  elements.nextQuestion.addEventListener("click", goNextQuestion);

  elements.flashcard.addEventListener("click", () => {
    cardFlipped = !cardFlipped;
    renderCard();
  });
  elements.prevCard.addEventListener("click", () => moveCard(-1));
  elements.readCard.addEventListener("click", readCurrentCard);
  elements.needWork.addEventListener("click", () => markCard("needsWork"));
  elements.knowCard.addEventListener("click", () => markCard("known"));

  elements.clearMissed.addEventListener("click", () => {
    appState.missed = [];
    saveState();
    renderMissed();
  });

  window.addEventListener("pagehide", cancelSpeech);
}

function init() {
  setTheme(appState.theme);
  elements.chapterSelect.value = appState.chapter;
  elements.rateControl.value = String(appState.rate);
  elements.rateLabel.textContent = `${appState.rate.toFixed(2)}x`;
  bindEvents();
  renderDrive();
  renderStudy();
  startQuiz();
  renderCard();
  renderMissed();
  loadVoices();
  if (synth) {
    synth.onvoiceschanged = loadVoices;
  }
  registerServiceWorker();
}

init();
