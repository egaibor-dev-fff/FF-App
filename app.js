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

const middleChapterSections = [
  {
    "id": "ch8-understanding-ropes-and-webbing",
    "chapter": "ch8",
    "focus": "Ch 8 Understanding Ropes and Webbing",
    "title": "Understanding Ropes and Webbing",
    "listen": "Chapter Ropes and Knots section: Understanding Ropes and Webbing. Key points: Rope Types and Webbing There are four types of rope primarily used: Life safety rope Escape rope Throwline for water rescues Utility rope Webbing is used with rope in certain conditions",
    "mustKnow": [
      "Rope Types and Webbing",
      "There are four types of rope primarily used:",
      "Life safety rope",
      "Escape rope",
      "Throwline for water rescues"
    ],
    "examTip": "For Chapter 8, connect understanding ropes and webbing back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch8-rope-materials",
    "chapter": "ch8",
    "focus": "Ch 8 Rope Materials",
    "title": "Rope Materials",
    "listen": "Chapter Ropes and Knots section: Rope Materials. Key points: Rope Materials Ropes are made from many different materials Natural fiber ropes have drawbacks and are no longer acceptable as life safety ropes Rarely used as utility ropes Synthetic fibers: Polyester Polypropylene",
    "mustKnow": [
      "Rope Materials",
      "Ropes are made from many different materials",
      "Natural fiber ropes have drawbacks and are no longer acceptable as life safety ropes",
      "Rarely used as utility ropes",
      "Synthetic fibers:"
    ],
    "examTip": "For Chapter 8, connect rope materials back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch8-rope-construction",
    "chapter": "ch8",
    "focus": "Ch 8 Rope Construction",
    "title": "Rope Construction",
    "listen": "Chapter Ropes and Knots section: Rope Construction. Key points: Rope Construction Twisted rope Braided rope Kernmantle rope Twisted Rope AKA laid rope Made of individual fibers twisted into strands",
    "mustKnow": [
      "Rope Construction",
      "Twisted rope",
      "Braided rope",
      "Kernmantle rope",
      "Twisted Rope"
    ],
    "examTip": "For Chapter 8, connect rope construction back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch8-rope-maintenance",
    "chapter": "ch8",
    "focus": "Ch 8 Rope Maintenance",
    "title": "Rope Maintenance",
    "listen": "Chapter Ropes and Knots section: Rope Maintenance. Key points: All ropes\u2014especially life safety ropes\u2014need proper care. Proper care ensures a long life for your rope and reduces the chance of equipment failure and accident. If a rope is not properly maintained, it will degrade much more quickly and have a shorter lifespan than it should. Four parts to maintenance formula: Protect the rope from: Sharp and abrasive surfaces Rubbing against another rope or webbing Heat, chemicals, and flames Prolonged exposure to sunlight",
    "mustKnow": [
      "All ropes\u2014especially life safety ropes\u2014need proper care. Proper care ensures a long life for your rope and reduces the chance of equipment failure and accident. If a rope is not properly maintained, it will degrade much more quickly and have a shorter lifespan than it should.",
      "Four parts to maintenance formula:",
      "Inspect",
      "Protect the rope from:",
      "Sharp and abrasive surfaces"
    ],
    "examTip": "For Chapter 8, connect rope maintenance back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch8-knots",
    "chapter": "ch8",
    "focus": "Ch 8 Knots",
    "title": "Knots",
    "listen": "Chapter Ropes and Knots section: Knots. Key points: Prescribed ways of fastening lengths of rope or webbing to objects or to each other Decrease load-carrying capacity of rope by a percentage (dependent on type of knot, type of rope, method it\u2019s being loaded, and the test) Three parts of the rope: Working end Running end Standing part Beds in rope",
    "mustKnow": [
      "Prescribed ways of fastening lengths of rope or webbing to objects or to each other",
      "Decrease load-carrying capacity of rope by a percentage (dependent on type of knot, type of rope, method it\u2019s being loaded, and the test)",
      "Three parts of the rope:",
      "Working end",
      "Running end"
    ],
    "examTip": "For Chapter 8, connect knots back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch8-hoisting",
    "chapter": "ch8",
    "focus": "Ch 8 Hoisting",
    "title": "Hoisting",
    "listen": "Chapter Ropes and Knots section: Hoisting. Key points: Tying knots to hoist equipment is an important skill Know how to raise and lower: A pike pole A charged hose line An uncharged hose line An exhaust fan Power tools",
    "mustKnow": [
      "Tying knots to hoist equipment is an important skill",
      "Know how to raise and lower:",
      "A pike pole",
      "A ladder",
      "A charged hose line"
    ],
    "examTip": "For Chapter 8, connect hoisting back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch9-purpose-of-a-fire-extinguisher",
    "chapter": "ch9",
    "focus": "Ch 9 Purpose of a Fire Extinguisher",
    "title": "Purpose of a Fire Extinguisher",
    "listen": "Chapter Portable Fire Extinguishers section: Purpose of a Fire Extinguisher. Key points: Extinguishing agents are materials used to stop the combustion process and include water, water with additives, dry chemicals, wet chemicals, dry powders, and gaseous agents. Each agent is suitable for a specific type of fire Water with additives Dry chemicals Wet chemicals Dry powders Gaseous agents",
    "mustKnow": [
      "Extinguishing agents are materials used to stop the combustion process and include water, water with additives, dry chemicals, wet chemicals, dry powders, and gaseous agents.",
      "Each agent is suitable for a specific type of fire",
      "Water with additives",
      "Dry chemicals",
      "Wet chemicals"
    ],
    "examTip": "For Chapter 9, connect purpose of a fire extinguisher back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch9-methods-of-fire-extinguishment",
    "chapter": "ch9",
    "focus": "Ch 9 Methods of Fire Extinguishment",
    "title": "Methods of Fire Extinguishment",
    "listen": "Chapter Portable Fire Extinguishers section: Methods of Fire Extinguishment. Key points: Nature of Fire Fire requires four elements: Sustained chemical reaction Removing any of these things: no ignition or will extinguish Extinguishing Agents Extinguishing agents in portable fire extinguishers disrupt the fire tetrahedron by: Stopping the combustion process (cooling fuel to below ignition temp)",
    "mustKnow": [
      "Nature of Fire",
      "Fire requires four elements:",
      "Sustained chemical reaction",
      "Removing any of these things: no ignition or will extinguish",
      "Extinguishing Agents"
    ],
    "examTip": "For Chapter 9, connect methods of fire extinguishment back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch9-classification-and-rating-of-fire-extinguishers",
    "chapter": "ch9",
    "focus": "Ch 9 Classification and Rating of Fire Extinguishers",
    "title": "Classification and Rating of Fire Extinguishers",
    "listen": "Chapter Portable Fire Extinguishers section: Classification and Rating of Fire Extinguishers. Key points: Portable fire extinguishers are classified and rated based on their extinguishing properties and capabilities Use these ratings and classifications to decide: Which fire extinguisher to use Which fire extinguisher to put in different locations Fire Extinguisher Ratings Rated with letters indicating the class of fire Multiple types of fire: multiple letters",
    "mustKnow": [
      "Portable fire extinguishers are classified and rated based on their extinguishing properties and capabilities",
      "Use these ratings and classifications to decide:",
      "Which fire extinguisher to use",
      "Which fire extinguisher to put in different locations",
      "Fire Extinguisher Ratings"
    ],
    "examTip": "For Chapter 9, connect classification and rating of fire extinguishers back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch9-fire-extinguisher-placement",
    "chapter": "ch9",
    "focus": "Ch 9 Fire Extinguisher Placement",
    "title": "Fire Extinguisher Placement",
    "listen": "Chapter Portable Fire Extinguishers section: Fire Extinguisher Placement. Key points: Fire and building codes and regulations require the installation of fire extinguishers in multi-family, public, and commercial buildings so that they will be available to fight incipient stage fires Two factors are considered: Class of fire likely to occur Potential size of an incipient stage fire Mounted so they are visible and accessible Heavy fire extinguishers shouldn\u2019t be too high Classifying Area Hazards",
    "mustKnow": [
      "Fire and building codes and regulations require the installation of fire extinguishers in multi-family, public, and commercial buildings so that they will be available to fight incipient stage fires",
      "Two factors are considered:",
      "Class of fire likely to occur",
      "Potential size of an incipient stage fire",
      "Mounted so they are visible and accessible"
    ],
    "examTip": "For Chapter 9, connect fire extinguisher placement back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch9-fire-extinguisher-design",
    "chapter": "ch9",
    "focus": "Ch 9 Fire Extinguisher Design",
    "title": "Fire Extinguisher Design",
    "listen": "Chapter Portable Fire Extinguishers section: Fire Extinguisher Design. Key points: Fire Extinguisher Design Portable fire extinguishers contain a variety of extinguishing agents Extinguishing agents are expelled from the fire extinguisher using pressure Pressurized gas (nitrogen) Stored-pressure fire extinguishers Cartridge/cylinder-operated fire extinguishers Self-expelling agents",
    "mustKnow": [
      "Fire Extinguisher Design",
      "Portable fire extinguishers contain a variety of extinguishing agents",
      "Extinguishing agents are expelled from the fire extinguisher using pressure",
      "Pressurized gas (nitrogen)",
      "Stored-pressure fire extinguishers"
    ],
    "examTip": "For Chapter 9, connect fire extinguisher design back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch9-types-of-fire-extinguishers",
    "chapter": "ch9",
    "focus": "Ch 9 Types of Fire Extinguishers",
    "title": "Types of Fire Extinguishers",
    "listen": "Chapter Portable Fire Extinguishers section: Types of Fire Extinguishers. Key points: Types of Fire Extinguishers Water-type fire extinguishers Dry-chemical fire extinguishers CO2 fire extinguishers Class B foam fire extinguishers Wet-chemical fire extinguishers Halogenated-agent fire extinguishers",
    "mustKnow": [
      "Types of Fire Extinguishers",
      "Water-type fire extinguishers",
      "Dry-chemical fire extinguishers",
      "CO2 fire extinguishers",
      "Class B foam fire extinguishers"
    ],
    "examTip": "For Chapter 9, connect types of fire extinguishers back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch10-municipal-water-systems",
    "chapter": "ch10",
    "focus": "Ch 10 Municipal Water Systems",
    "title": "Municipal Water Systems",
    "listen": "Chapter Water Supply Systems section: Municipal Water Systems. Key points: Owned and operated by a local government agency Three components: Water source Water treatment facility Distribution system Water Source Wells, rivers, streams, lakes, human-made water storage facilities",
    "mustKnow": [
      "Owned and operated by a local government agency",
      "Three components:",
      "Water source",
      "Water treatment facility",
      "Distribution system"
    ],
    "examTip": "For Chapter 10, connect municipal water systems back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch10-fire-hydrants",
    "chapter": "ch10",
    "focus": "Ch 10 Fire Hydrants",
    "title": "Fire Hydrants",
    "listen": "Chapter Water Supply Systems section: Fire Hydrants. Key points: Fire Hydrants Provide water for firefighting purposes Part of the municipal water distribution system Connect directly to public mains Can also be installed on private water systems Fire Hydrant Components Steamer port",
    "mustKnow": [
      "Fire Hydrants",
      "Provide water for firefighting purposes",
      "Part of the municipal water distribution system",
      "Connect directly to public mains",
      "Can also be installed on private water systems"
    ],
    "examTip": "For Chapter 10, connect fire hydrants back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch10-fire-hydrant-locations",
    "chapter": "ch10",
    "focus": "Ch 10 Fire Hydrant Locations",
    "title": "Fire Hydrant Locations",
    "listen": "Chapter Water Supply Systems section: Fire Hydrant Locations. Key points: Located according to local standards and nationally recognized practices Placed a certain distance apart Example: every street intersection Some mid-block hydrants Sometimes location is based on occupancy, construction type, and size of building Identify location and flow-rates during preincident plans",
    "mustKnow": [
      "Located according to local standards and nationally recognized practices",
      "Placed a certain distance apart",
      "Example: every street intersection",
      "Some mid-block hydrants",
      "Sometimes location is based on occupancy, construction type, and size of building"
    ],
    "examTip": "For Chapter 10, connect fire hydrant locations back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch10-fire-hydrant-operation",
    "chapter": "ch10",
    "focus": "Ch 10 Fire Hydrant Operation",
    "title": "Fire Hydrant Operation",
    "listen": "Chapter Water Supply Systems section: Fire Hydrant Operation. Key points: Firefighters must be proficient in operating fire hydrants. Ensure the hydrant is operational before use Check the operation of the hydrant and flush out debris before connecting a hose Materials can obstruct the water flow Ensure inspections and tests to keep hydrants operating smoothly Operating a Dry Barrel Fire Hydrant Remove cap from the outlet",
    "mustKnow": [
      "Firefighters must be proficient in operating fire hydrants.",
      "Ensure the hydrant is operational before use",
      "Check the operation of the hydrant and flush out debris before connecting a hose",
      "Materials can obstruct the water flow",
      "Ensure inspections and tests to keep hydrants operating smoothly"
    ],
    "examTip": "For Chapter 10, connect fire hydrant operation back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch10-fire-hydraulics",
    "chapter": "ch10",
    "focus": "Ch 10 Fire Hydraulics",
    "title": "Fire Hydraulics",
    "listen": "Chapter Water Supply Systems section: Fire Hydraulics. Key points: The procedures for testing hydrants are relatively simple, but a basic understanding of the concepts of hydraulics and careful attention to detail are required. Fire suppression companies test the flow from hydrants in their districts Fire hydraulics Properties of energy, pressure, and water flow as related to fire suppression Fire hydraulics are important for hose line operations Friction loss (different sizes of hose lines) Elevation-related changes in pressure",
    "mustKnow": [
      "The procedures for testing hydrants are relatively simple, but a basic understanding of the concepts of hydraulics and careful attention to detail are required.",
      "Fire suppression companies test the flow from hydrants in their districts",
      "Fire hydraulics",
      "Properties of energy, pressure, and water flow as related to fire suppression",
      "Fire hydraulics are important for hose line operations"
    ],
    "examTip": "For Chapter 10, connect fire hydraulics back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch10-inspecting-maintaining-and-testing-fire-hydrants",
    "chapter": "ch10",
    "focus": "Ch 10 Inspecting, Maintaining, and Testing Fire Hydrants",
    "title": "Inspecting, Maintaining, and Testing Fire Hydrants",
    "listen": "Chapter Water Supply Systems section: Inspecting, Maintaining, and Testing Fire Hydrants. Key points: When inspecting a fire hydrant, the first thing to check is its visibility and accessibility Should be checked on a regular schedule Fire hydrants are classified by flow rate Color coding system Installed appropriate height above the ground Check the exterior of the hydrant for signs of damage Open the steamer port of dry-barrel hydrants to be sure it is dry and free of debris",
    "mustKnow": [
      "When inspecting a fire hydrant, the first thing to check is its visibility and accessibility",
      "Should be checked on a regular schedule",
      "Fire hydrants are classified by flow rate",
      "Color coding system",
      "Installed appropriate height above the ground"
    ],
    "examTip": "For Chapter 10, connect inspecting, maintaining, and testing fire hydrants back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch11-fire-hose",
    "chapter": "ch11",
    "focus": "Ch 11 Fire Hose",
    "title": "Fire Hose",
    "listen": "Chapter Fire Hose, Fire Appliances and Tools, and Nozzles section: Fire Hose. Key points: Fire Hose A flexible tube used to convey water or other extinguishing agents Supply hose (supply line) Delivers water to an attack engine from a pressurized source like a fire hydrant or supply engine Attack hose (attack line) Used for fire suppression",
    "mustKnow": [
      "Fire Hose",
      "A flexible tube used to convey water or other extinguishing agents",
      "Supply hose (supply line)",
      "Delivers water to an attack engine from a pressurized source like a fire hydrant or supply engine",
      "Attack hose (attack line)"
    ],
    "examTip": "For Chapter 11, connect fire hose back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch11-hose-sizes",
    "chapter": "ch11",
    "focus": "Ch 11 Hose Sizes",
    "title": "Hose Sizes",
    "listen": "Chapter Fire Hose, Fire Appliances and Tools, and Nozzles section: Hose Sizes. Key points: Hose Sizes The inside diameter of the hose When it is filled with water and under pressure Range in size from \u00be to 6 inches Small-diameter hose Medium-diameter hose Large-diameter hose",
    "mustKnow": [
      "Hose Sizes",
      "The inside diameter of the hose",
      "When it is filled with water and under pressure",
      "Range in size from \u00be to 6 inches",
      "Small-diameter hose"
    ],
    "examTip": "For Chapter 11, connect hose sizes back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch11-hose-construction",
    "chapter": "ch11",
    "focus": "Ch 11 Hose Construction",
    "title": "Hose Construction",
    "listen": "Chapter Fire Hose, Fire Appliances and Tools, and Nozzles section: Hose Construction. Key points: Hose Construction Constructed with an inner waterproof liner surrounded by one or more outer layers or reinforcements Outer layer is also known as the jacket Jacket serves as a protective covering Inner layer provides strength to prevent rupture Single-jacket hose: one layer of woven fiber Multiple-jacket hose: constructed with two or more layers of woven fibers",
    "mustKnow": [
      "Hose Construction",
      "Constructed with an inner waterproof liner surrounded by one or more outer layers or reinforcements",
      "Outer layer is also known as the jacket",
      "Jacket serves as a protective covering",
      "Inner layer provides strength to prevent rupture"
    ],
    "examTip": "For Chapter 11, connect hose construction back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch11-hose-couplings",
    "chapter": "ch11",
    "focus": "Ch 11 Hose Couplings",
    "title": "Hose Couplings",
    "listen": "Chapter Fire Hose, Fire Appliances and Tools, and Nozzles section: Hose Couplings. Key points: Hose Couplings Hose couplings connect (couple) individual lengths of fire hose Also used to connect a hose to: Fire hydrant or pump Nozzles and appliances Two common types: Threaded hose coupling",
    "mustKnow": [
      "Hose Couplings",
      "Hose couplings connect (couple) individual lengths of fire hose",
      "Also used to connect a hose to:",
      "Fire hydrant or pump",
      "Nozzles and appliances"
    ],
    "examTip": "For Chapter 11, connect hose couplings back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch11-types-of-hose",
    "chapter": "ch11",
    "focus": "Ch 11 Types of Hose",
    "title": "Types of Hose",
    "listen": "Chapter Fire Hose, Fire Appliances and Tools, and Nozzles section: Types of Hose. Key points: Supply Hose Size varies (2.5-in. to 6-in.) Supply hose is used to: Connect intake (suction) side of pump on an attack or supply engine to a hydrant Connect the discharge side of a pump on a supply engine to the intake side of the pump on an attack engine Must be tested annually Suction Hose",
    "mustKnow": [
      "Supply Hose",
      "Size varies (2.5-in. to 6-in.)",
      "Supply hose is used to:",
      "Connect intake (suction) side of pump on an attack or supply engine to a hydrant",
      "Connect the discharge side of a pump on a supply engine to the intake side of the pump on an attack engine"
    ],
    "examTip": "For Chapter 11, connect types of hose back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch11-hose-rolls",
    "chapter": "ch11",
    "focus": "Ch 11 Hose Rolls",
    "title": "Hose Rolls",
    "listen": "Chapter Fire Hose, Fire Appliances and Tools, and Nozzles section: Hose Rolls. Key points: An efficient way to transport a single section of fire hose is in the form of a roll. Straight or Storage Hose Roll For general handling and transportation of hose To prepare hose to be stored on a rack Male coupling is at the center of the roll and female coupling is on the outside of the roll Single-Doughnut Hose Roll Used when the hose will be put into use directly from its rolled state",
    "mustKnow": [
      "An efficient way to transport a single section of fire hose is in the form of a roll.",
      "Straight or Storage Hose Roll",
      "For general handling and transportation of hose",
      "To prepare hose to be stored on a rack",
      "Male coupling is at the center of the roll and female coupling is on the outside of the roll"
    ],
    "examTip": "For Chapter 11, connect hose rolls back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch12-use-of-ladders",
    "chapter": "ch12",
    "focus": "Ch 12 Use of Ladders",
    "title": "Use of Ladders",
    "listen": "Chapter Ladders section: Use of Ladders. Key points: At a fire scene, ground ladders are used to gain access to upper floors to search for possible victims, to remove victims, or to give firefighters emergency egress Access to upper floors to: Search for possible victims Remove victims Give firefighters emergency egress (from window, cockloft, or attic) Provide a safe pathway between floors Provide stable footing and distribute weight during roof operations",
    "mustKnow": [
      "At a fire scene, ground ladders are used to gain access to upper floors to search for possible victims, to remove victims, or to give firefighters emergency egress",
      "Access to upper floors to:",
      "Search for possible victims",
      "Remove victims",
      "Give firefighters emergency egress (from window, cockloft, or attic)"
    ],
    "examTip": "For Chapter 12, connect use of ladders back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch12-ladder-construction-and-components",
    "chapter": "ch12",
    "focus": "Ch 12 Ladder Construction and Components",
    "title": "Ladder Construction and Components",
    "listen": "Chapter Ladders section: Ladder Construction and Components. Key points: All ladders have two beams connected by a series of parallel rungs. Three Types of Ladders Trussed beam ladder I-beam ladder Solid beam ladder Parts of a Ladder Tip: very top of the ladder",
    "mustKnow": [
      "All ladders have two beams connected by a series of parallel rungs.",
      "Three Types of Ladders",
      "Trussed beam ladder",
      "I-beam ladder",
      "Solid beam ladder"
    ],
    "examTip": "For Chapter 12, connect ladder construction and components back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch12-types-of-ladders",
    "chapter": "ch12",
    "focus": "Ch 12 Types of Ladders",
    "title": "Types of Ladders",
    "listen": "Chapter Ladders section: Types of Ladders. Key points: Ladders used in the fire service can be classified into two broad categories: ground and aerial Ground ladders Portable ladders carried on engines and removed to be used as needed Aerial ladders Permanently mounted power-operated ladders on an apparatus Have a working length of between 50 ft and 137 ft. Ground Ladders",
    "mustKnow": [
      "Ladders used in the fire service can be classified into two broad categories: ground and aerial",
      "Ground ladders",
      "Portable ladders carried on engines and removed to be used as needed",
      "Aerial ladders",
      "Permanently mounted power-operated ladders on an apparatus"
    ],
    "examTip": "For Chapter 12, connect types of ladders back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch12-cleaning-inspection-maintenance-service-testing-",
    "chapter": "ch12",
    "focus": "Ch 12 Cleaning, Inspection, Maintenance, Service Testing, and Storing",
    "title": "Cleaning, Inspection, Maintenance, Service Testing, and Storing",
    "listen": "Chapter Ladders section: Cleaning, Inspection, Maintenance, Service Testing, and Storing. Key points: Ground ladders must be able to withstand extreme conditions Must meet requirements (NFPA 1960) Ladders must be regularly inspected, maintained, and service tested Cleaning Ladders Ladders must be cleaned regularly, after each use, and before inspection Remove road grime and dirt Ensure any hidden faults can be observed",
    "mustKnow": [
      "Ground ladders must be able to withstand extreme conditions",
      "Must meet requirements (NFPA 1960)",
      "Ladders must be regularly inspected, maintained, and service tested",
      "Cleaning Ladders",
      "Ladders must be cleaned regularly, after each use, and before inspection"
    ],
    "examTip": "For Chapter 12, connect cleaning, inspection, maintenance, service testing, and storing back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch12-using-ground-ladders",
    "chapter": "ch12",
    "focus": "Ch 12 Using Ground Ladders",
    "title": "Using Ground Ladders",
    "listen": "Chapter Ladders section: Using Ground Ladders. Key points: Ground ladders are often urgently needed during emergency incidents Ladders must be used with caution There are risks to using ladders Risks are often overlooked during emergency operations Many firefighters have been seriously injured or killed in ladder accidents It is important that all firefighters know how to work with ladders Using Ground Ladders",
    "mustKnow": [
      "Ground ladders are often urgently needed during emergency incidents",
      "Ladders must be used with caution",
      "There are risks to using ladders",
      "Risks are often overlooked during emergency operations",
      "Many firefighters have been seriously injured or killed in ladder accidents"
    ],
    "examTip": "For Chapter 12, connect using ground ladders back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch12-ladder-safety",
    "chapter": "ch12",
    "focus": "Ch 12 Ladder Safety",
    "title": "Ladder Safety",
    "listen": "Chapter Ladders section: Ladder Safety. Key points: As you work on learning the skills needed to perform ladder operations, do not lose sight of the dangers inherent in working with ladders Wear appropriate PPE This equipment should include SCBA when you are operating on the fire ground Choose the proper ladder and number of people for the job Move smoothly, safely, and efficiently, always keeping the ladder under your control Lift with your legs, keeping your back straight Use proper hand and foot placement during carries, raises, climbing, and lowering of ladders",
    "mustKnow": [
      "As you work on learning the skills needed to perform ladder operations, do not lose sight of the dangers inherent in working with ladders",
      "Wear appropriate PPE",
      "This equipment should include SCBA when you are operating on the fire ground",
      "Choose the proper ladder and number of people for the job",
      "Move smoothly, safely, and efficiently, always keeping the ladder under your control"
    ],
    "examTip": "For Chapter 12, connect ladder safety back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch13-supply-line-evolutions",
    "chapter": "ch13",
    "focus": "Ch 13 Supply Line Evolutions",
    "title": "Supply Line Evolutions",
    "listen": "Chapter Supply Line and Attack Line Evolutions section: Supply Line Evolutions. Key points: Evolutions Standard sets of steps for working on the fire ground and during training Practiced to become proficient at moving and placing fire hose All firefighters should know how to perform all standard evolutions quickly and efficiently Supply Line Evolutions AKA supply line operations The steps involved with:",
    "mustKnow": [
      "Evolutions",
      "Standard sets of steps for working on the fire ground and during training",
      "Practiced to become proficient at moving and placing fire hose",
      "All firefighters should know how to perform all standard evolutions quickly and efficiently",
      "Supply Line Evolutions"
    ],
    "examTip": "For Chapter 13, connect supply line evolutions back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch13-attack-line-evolutions",
    "chapter": "ch13",
    "focus": "Ch 13 Attack Line Evolutions",
    "title": "Attack Line Evolutions",
    "listen": "Chapter Supply Line and Attack Line Evolutions section: Attack Line Evolutions. Key points: Attack Line Evolutions (Operations) Attack hose are used to discharge water from an engine onto a fire Attack line evolutions: standard methods of working with attack lines to deliver water from an attack engine to a handline Attack engine is positioned close to the fire Attack lines are stretched from the attack engine to the fire manually Sometimes an attack engine drops an attack line at the fire and drives from the fire to a fire hydrant Similar to a reverse hose lay for supply lines",
    "mustKnow": [
      "Attack Line Evolutions (Operations)",
      "Attack hose are used to discharge water from an engine onto a fire",
      "Attack line evolutions: standard methods of working with attack lines to deliver water from an attack engine to a handline",
      "Attack engine is positioned close to the fire",
      "Attack lines are stretched from the attack engine to the fire manually"
    ],
    "examTip": "For Chapter 13, connect attack line evolutions back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch13-connecting-lines-to-standpipes",
    "chapter": "ch13",
    "focus": "Ch 13 Connecting Lines to Standpipes",
    "title": "Connecting Lines to Standpipes",
    "listen": "Chapter Supply Line and Attack Line Evolutions section: Connecting Lines to Standpipes. Key points: Standpipe: vertical pipe that connects a water supply to hose outlets in a multilevel building Standpipe system: network of horizontal and vertical piping built into a structure to carry the water to vertical standpipes Firefighters inside the building depend on those outside the building to supply the water to the FDC Fire Department Connection (FDC) Allows the fire department to pump water into standpipe and sprinkler systems Two types of standpipe systems: Wet system: built-in water supply",
    "mustKnow": [
      "Standpipe: vertical pipe that connects a water supply to hose outlets in a multilevel building",
      "Standpipe system: network of horizontal and vertical piping built into a structure to carry the water to vertical standpipes",
      "Firefighters inside the building depend on those outside the building to supply the water to the FDC",
      "Fire Department Connection (FDC)",
      "Allows the fire department to pump water into standpipe and sprinkler systems"
    ],
    "examTip": "For Chapter 13, connect connecting lines to standpipes back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch13-replacing-a-defective-section-of-hose",
    "chapter": "ch13",
    "focus": "Ch 13 Replacing a Defective Section of Hose",
    "title": "Replacing a Defective Section of Hose",
    "listen": "Chapter Supply Line and Attack Line Evolutions section: Replacing a Defective Section of Hose. Key points: Each length of hose should be tested annually A burst hose line should be shut down as soon as possible Shut off the flow with the control valve at the engine or fire hydrant Hose clamp After the water is shut off, remove the damaged section of hose and replace it with two sections of hose",
    "mustKnow": [
      "Each length of hose should be tested annually",
      "A burst hose line should be shut down as soon as possible",
      "Shut off the flow with the control valve at the engine or fire hydrant",
      "Hose clamp",
      "After the water is shut off, remove the damaged section of hose and replace it with two sections of hose"
    ],
    "examTip": "For Chapter 13, connect replacing a defective section of hose back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch13-draining-and-picking-up-hose",
    "chapter": "ch13",
    "focus": "Ch 13 Draining and Picking Up Hose",
    "title": "Draining and Picking Up Hose",
    "listen": "Chapter Supply Line and Attack Line Evolutions section: Draining and Picking Up Hose. Key points: Drain hose of water before it is put back into service Lay the hose straight on a flat service Lift one end of the hose to shoulder level Proceed down the length of hose, letting it feed over the shoulder and back to the ground",
    "mustKnow": [
      "Drain hose of water before it is put back into service",
      "Lay the hose straight on a flat service",
      "Lift one end of the hose to shoulder level",
      "Proceed down the length of hose, letting it feed over the shoulder and back to the ground"
    ],
    "examTip": "For Chapter 13, connect draining and picking up hose back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch13-unloading-the-hose-bed",
    "chapter": "ch13",
    "focus": "Ch 13 Unloading the Hose Bed",
    "title": "Unloading the Hose Bed",
    "listen": "Chapter Supply Line and Attack Line Evolutions section: Unloading the Hose Bed. Key points: Hose should be unloaded from the hose bed and reloaded on a regular basis to place bends in different positions Unload and transfer to another apparatus Annual testing Clean the hose bed",
    "mustKnow": [
      "Hose should be unloaded from the hose bed and reloaded on a regular basis to place bends in different positions",
      "Unload and transfer to another apparatus",
      "Annual testing",
      "Clean the hose bed"
    ],
    "examTip": "For Chapter 13, connect unloading the hose bed back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch14-fire-attack-strategies",
    "chapter": "ch14",
    "focus": "Ch 14 Fire Attack Strategies",
    "title": "Fire Attack Strategies",
    "listen": "Chapter Fire Suppression section: Fire Attack Strategies. Key points: Assessment of the Fire Attack Strategies Exterior attack: attack conducted from outside the structure Interior attack: firefighters enter a building to fight the fire Rapid intervention crew (RIC): two-in/two-out rule. Two firefighters standing ready outside of the danger area Knock down: initial goal of suppression. Attack the fire to the point where it is almost extinguished and unlikely to extend Overhaul: finding, exposing, and suppressing any smoldering or hidden pockets of fire Firefighters must know how to operate small and large handlines",
    "mustKnow": [
      "Assessment of the Fire Attack Strategies",
      "Exterior attack: attack conducted from outside the structure",
      "Interior attack: firefighters enter a building to fight the fire",
      "Rapid intervention crew (RIC): two-in/two-out rule. Two firefighters standing ready outside of the danger area",
      "Knock down: initial goal of suppression. Attack the fire to the point where it is almost extinguished and unlikely to extend"
    ],
    "examTip": "For Chapter 14, connect fire attack strategies back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch14-handlines-and-master-stream-appliances",
    "chapter": "ch14",
    "focus": "Ch 14 Handlines and Master Stream Appliances",
    "title": "Handlines and Master Stream Appliances",
    "listen": "Chapter Fire Suppression section: Handlines and Master Stream Appliances. Key points: Before operating a handline, decide which type of nozzle and stream to use Nozzle defines the shape and direction of water/extinguishing agent SOPs usually dictate the type of nozzles used with different hose lines A charged handline pushes back with significant force Hose can be hard to control and cause fatigue Correct Body Posture to Handle Handlines Low kneeling position",
    "mustKnow": [
      "Before operating a handline, decide which type of nozzle and stream to use",
      "Nozzle defines the shape and direction of water/extinguishing agent",
      "SOPs usually dictate the type of nozzles used with different hose lines",
      "A charged handline pushes back with significant force",
      "Hose can be hard to control and cause fatigue"
    ],
    "examTip": "For Chapter 14, connect handlines and master stream appliances back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch14-shutting-off-building-utilities",
    "chapter": "ch14",
    "focus": "Ch 14 Shutting Off Building Utilities",
    "title": "Shutting Off Building Utilities",
    "listen": "Chapter Fire Suppression section: Shutting Off Building Utilities. Key points: Shutting Off Gas Service Natural gas or propane Most gas supplies are delivered through a gas meter Connected to an underground utility network or a storage tank Stop the flow by closing a quarter-turn valve on the gas meter Outside of structure Attach a lockout or shut-off tag to ensure it\u2019s not turned back on",
    "mustKnow": [
      "Shutting Off Gas Service",
      "Natural gas or propane",
      "Most gas supplies are delivered through a gas meter",
      "Connected to an underground utility network or a storage tank",
      "Stop the flow by closing a quarter-turn valve on the gas meter"
    ],
    "examTip": "For Chapter 14, connect shutting off building utilities back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch14-specific-operations-on-the-fire-ground",
    "chapter": "ch14",
    "focus": "Ch 14 Specific Operations on the Fire Ground",
    "title": "Specific Operations on the Fire Ground",
    "listen": "Chapter Fire Suppression section: Specific Operations on the Fire Ground. Key points: Fire attack depends on fire location Be aware of potential hazards in a variety of locations Protecting Exposures Exposure protection is a priority especially at large fires Part of a defensive operation Protect from: Conduction",
    "mustKnow": [
      "Fire attack depends on fire location",
      "Be aware of potential hazards in a variety of locations",
      "Protecting Exposures",
      "Exposure protection is a priority especially at large fires",
      "Part of a defensive operation"
    ],
    "examTip": "For Chapter 14, connect specific operations on the fire ground back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch14-origin-and-cause-of-fires",
    "chapter": "ch14",
    "focus": "Ch 14 Origin and Cause of Fires",
    "title": "Origin and Cause of Fires",
    "listen": "Chapter Fire Suppression section: Origin and Cause of Fires. Key points: Make observations and gather information Time of day Weather conditions Route obstructions Fire and smoke conditions Bystanders Any other information you observe",
    "mustKnow": [
      "Make observations and gather information",
      "Time of day",
      "Weather conditions",
      "Route obstructions",
      "Building"
    ],
    "examTip": "For Chapter 14, connect origin and cause of fires back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch15-size-up-and-priority-of-entry",
    "chapter": "ch15",
    "focus": "Ch 15 Size-Up and Priority of Entry",
    "title": "Size-Up and Priority of Entry",
    "listen": "Chapter Forcible Entry section: Size-Up and Priority of Entry. Key points: Company officer decides when and where to force entry and the tactics used Select the right tools and tactics for the emergency Urgent medical Active fire Alarm but not smoke Odor investigations with no odor EMS calls with minor complaint",
    "mustKnow": [
      "Company officer decides when and where to force entry and the tactics used",
      "Select the right tools and tactics for the emergency",
      "Urgent medical",
      "Active fire",
      "Alarm but not smoke"
    ],
    "examTip": "For Chapter 15, connect size-up and priority of entry back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch15-building-components-relevant-to-forcible-entry",
    "chapter": "ch15",
    "focus": "Ch 15 Building Components Relevant to Forcible Entry",
    "title": "Building Components Relevant to Forcible Entry",
    "listen": "Chapter Forcible Entry section: Building Components Relevant to Forcible Entry. Key points: To negotiate the physical obstacles barring firefighters from entry, it\u2019s important to understand: Door systems Security gates and bars Door Systems Three elements Door frame Swinging Doors",
    "mustKnow": [
      "To negotiate the physical obstacles barring firefighters from entry, it\u2019s important to understand:",
      "Door systems",
      "Locksets",
      "Windows",
      "Security gates and bars"
    ],
    "examTip": "For Chapter 15, connect building components relevant to forcible entry back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch15-rules-of-forcible-entry",
    "chapter": "ch15",
    "focus": "Ch 15 Rules of Forcible Entry",
    "title": "Rules of Forcible Entry",
    "listen": "Chapter Forcible Entry section: Rules of Forcible Entry. Key points: Try before you pry Look for a lock box Consider the ventilation flow path Re-secure the building It\u2019s important to select the right forcible entry tools for a particular situation Range of tools: basic hand tools to sophisticated mechanical and hydraulic equipment You must know:",
    "mustKnow": [
      "Try before you pry",
      "Look for a lock box",
      "Consider the ventilation flow path",
      "Re-secure the building",
      "It\u2019s important to select the right forcible entry tools for a particular situation"
    ],
    "examTip": "For Chapter 15, connect rules of forcible entry back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch15-forcible-entry-categories",
    "chapter": "ch15",
    "focus": "Ch 15 Forcible Entry Categories",
    "title": "Forcible Entry Categories",
    "listen": "Chapter Forcible Entry section: Forcible Entry Categories. Key points: Forcible Entry Categories Conventional Through-the-lock Rotary saw Specialty Conventional Forcible Entry Using standard fire service hand tools to push or pull a swinging door through its normal range of motion",
    "mustKnow": [
      "Forcible Entry Categories",
      "Conventional",
      "Through-the-lock",
      "Rotary saw",
      "Specialty"
    ],
    "examTip": "For Chapter 15, connect forcible entry categories back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch16-ventilation-and-fire-behavior",
    "chapter": "ch16",
    "focus": "Ch 16 Ventilation and Fire Behavior",
    "title": "Ventilation and Fire Behavior",
    "listen": "Chapter Ventilation section: Ventilation and Fire Behavior. Key points: Fire service ventilation can be looked at as a two-step process of assessment and execution. Assessment: done during size-up, determines need for ventilation, location, and coordination Before execution, be aware and ask: Why am I ventilating? Where do I want to accomplish ventilation? Horizontal ventilation: open or remove windows or doors for horizontal air flow Vertical ventilation: open bulkhead doors and skylights and cut openings in the roof for vertical airflow",
    "mustKnow": [
      "Fire service ventilation can be looked at as a two-step process of assessment and execution.",
      "Assessment: done during size-up, determines need for ventilation, location, and coordination",
      "Before execution, be aware and ask:",
      "Why am I ventilating?",
      "Where do I want to accomplish ventilation?"
    ],
    "examTip": "For Chapter 16, connect ventilation and fire behavior back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch16-size-up-and-ventilation",
    "chapter": "ch16",
    "focus": "Ch 16 Size-Up and Ventilation",
    "title": "Size-Up and Ventilation",
    "listen": "Chapter Ventilation section: Size-Up and Ventilation. Key points: Thorough size-up is important and determines which actions need to be taken and the order Consider: Location, size, and stage of the fire Fire department arrival time Building size and shape Building construction Rescue potential",
    "mustKnow": [
      "Thorough size-up is important and determines which actions need to be taken and the order",
      "Consider:",
      "Location, size, and stage of the fire",
      "Fire department arrival time",
      "Building size and shape"
    ],
    "examTip": "For Chapter 16, connect size-up and ventilation back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch16-timing-and-coordination-of-ventilation-and-suppr",
    "chapter": "ch16",
    "focus": "Ch 16 Timing and Coordination of Ventilation and Suppression",
    "title": "Timing and Coordination of Ventilation and Suppression",
    "listen": "Chapter Ventilation section: Timing and Coordination of Ventilation and Suppression. Key points: Portable fire extinguishers are classified and rated based on their extinguishing properties and capabilities Limiting the air entering the fire compartment limits its ability to grow Opening the building does not guarantee positive results Make sure application of water doesn\u2019t change it from ventilation-limited to fuel-limited Delay opening a vent until charged hose line is in place Think about the three Ws:",
    "mustKnow": [
      "Portable fire extinguishers are classified and rated based on their extinguishing properties and capabilities",
      "Limiting the air entering the fire compartment limits its ability to grow",
      "Opening the building does not guarantee positive results",
      "Make sure application of water doesn\u2019t change it from ventilation-limited to fuel-limited",
      "Delay opening a vent until charged hose line is in place"
    ],
    "examTip": "For Chapter 16, connect timing and coordination of ventilation and suppression back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch16-minimizing-backdrafts-and-flashovers",
    "chapter": "ch16",
    "focus": "Ch 16 Minimizing Backdrafts and Flashovers",
    "title": "Minimizing Backdrafts and Flashovers",
    "listen": "Chapter Ventilation section: Minimizing Backdrafts and Flashovers. Key points: Ventilation is a major factor in backdrafts and flashovers Both can be deadly Indirect or transitional attacks reduce the chance of backdraft or flashover Apply water from a safe location, as close to the fire as possible Backdrafts and Ventilation Backdraft can occur when a building is charged with superheated gases and most of the oxygen has been consumed If oxygen is introduced, fuel can ignite and explode",
    "mustKnow": [
      "Ventilation is a major factor in backdrafts and flashovers",
      "Both can be deadly",
      "Indirect or transitional attacks reduce the chance of backdraft or flashover",
      "Apply water from a safe location, as close to the fire as possible",
      "Backdrafts and Ventilation"
    ],
    "examTip": "For Chapter 16, connect minimizing backdrafts and flashovers back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch16-principles-of-ventilation",
    "chapter": "ch16",
    "focus": "Ch 16 Principles of Ventilation",
    "title": "Principles of Ventilation",
    "listen": "Chapter Ventilation section: Principles of Ventilation. Key points: To remove the products of combustion and other airborne contaminants from a structure, firefighters use horizontal and vertical ventilation Type of ventilation used depends on ease and effectiveness of executing that type of ventilation Effectiveness of each type of ventilation depends on: The size of the opening (larger opening means larger airflow) Its location During ventilation, contaminated atmosphere is exhausted through the ventilation openings Ventilation can be intentional or unintentional",
    "mustKnow": [
      "To remove the products of combustion and other airborne contaminants from a structure, firefighters use horizontal and vertical ventilation",
      "Type of ventilation used depends on ease and effectiveness of executing that type of ventilation",
      "Effectiveness of each type of ventilation depends on:",
      "The size of the opening (larger opening means larger airflow)",
      "Its location"
    ],
    "examTip": "For Chapter 16, connect principles of ventilation back to firefighter safety, correct sequence, and department SOPs."
  },
  {
    "id": "ch16-horizontal-ventilation",
    "chapter": "ch16",
    "focus": "Ch 16 Horizontal Ventilation",
    "title": "Horizontal Ventilation",
    "listen": "Chapter Ventilation section: Horizontal Ventilation. Key points: Uses doors, windows, and other openings at the same level as the fire Doors are easiest: need to be opened anyway Windows are second easiest Rapid, generally easy way to clear a contaminated atmosphere Includes both natural and mechanical methods Most effective when opening goes to the room or space where fire is Natural Ventilation",
    "mustKnow": [
      "Uses doors, windows, and other openings at the same level as the fire",
      "Doors are easiest: need to be opened anyway",
      "Windows are second easiest",
      "Rapid, generally easy way to clear a contaminated atmosphere",
      "Includes both natural and mechanical methods"
    ],
    "examTip": "For Chapter 16, connect horizontal ventilation back to firefighter safety, correct sequence, and department SOPs."
  }
];

const middleChapterQuizQuestions = [
  {
    "chapter": "ch8",
    "tag": "Ch 8",
    "q": "What is the main subject of Chapter 8?",
    "choices": [
      "Ropes and Knots",
      "Portable Fire Extinguishers",
      "Water Supply Systems",
      "Fire Hose, Fire Appliances and Tools, and Nozzles"
    ],
    "answer": 0,
    "why": "Chapter 8 is titled Ropes and Knots."
  },
  {
    "chapter": "ch8",
    "tag": "Ch 8",
    "q": "In Chapter 8, which point belongs with Understanding Ropes and Webbing?",
    "choices": [
      "Rope Types and Webbing",
      "Extinguishing agents are materials used to stop the combustion process and include water, water with additives, dry chemicals, wet chemicals, dry powders, and gaseous agents.",
      "Nature of Fire",
      "Portable fire extinguishers are classified and rated based on their extinguishing properties and capabilities"
    ],
    "answer": 0,
    "why": "This point appears under Understanding Ropes and Webbing in Chapter 8."
  },
  {
    "chapter": "ch8",
    "tag": "Ch 8",
    "q": "In Chapter 8, which point belongs with Rope Materials?",
    "choices": [
      "Rope Materials",
      "Extinguishing agents are materials used to stop the combustion process and include water, water with additives, dry chemicals, wet chemicals, dry powders, and gaseous agents.",
      "Nature of Fire",
      "Portable fire extinguishers are classified and rated based on their extinguishing properties and capabilities"
    ],
    "answer": 0,
    "why": "This point appears under Rope Materials in Chapter 8."
  },
  {
    "chapter": "ch8",
    "tag": "Ch 8",
    "q": "In Chapter 8, which point belongs with Rope Construction?",
    "choices": [
      "Rope Construction",
      "Extinguishing agents are materials used to stop the combustion process and include water, water with additives, dry chemicals, wet chemicals, dry powders, and gaseous agents.",
      "Nature of Fire",
      "Portable fire extinguishers are classified and rated based on their extinguishing properties and capabilities"
    ],
    "answer": 0,
    "why": "This point appears under Rope Construction in Chapter 8."
  },
  {
    "chapter": "ch8",
    "tag": "Ch 8",
    "q": "In Chapter 8, which point belongs with Rope Maintenance?",
    "choices": [
      "All ropes\u2014especially life safety ropes\u2014need proper care. Proper care ensures a long life for your rope and reduces the chance of equipment failure and accident. If a rope is not properly maintained, it will degrade much more quickly and have a shorter lifespan than it should.",
      "Extinguishing agents are materials used to stop the combustion process and include water, water with additives, dry chemicals, wet chemicals, dry powders, and gaseous agents.",
      "Nature of Fire",
      "Portable fire extinguishers are classified and rated based on their extinguishing properties and capabilities"
    ],
    "answer": 0,
    "why": "This point appears under Rope Maintenance in Chapter 8."
  },
  {
    "chapter": "ch8",
    "tag": "Ch 8",
    "q": "In Chapter 8, which point belongs with Knots?",
    "choices": [
      "Prescribed ways of fastening lengths of rope or webbing to objects or to each other",
      "Extinguishing agents are materials used to stop the combustion process and include water, water with additives, dry chemicals, wet chemicals, dry powders, and gaseous agents.",
      "Nature of Fire",
      "Portable fire extinguishers are classified and rated based on their extinguishing properties and capabilities"
    ],
    "answer": 0,
    "why": "This point appears under Knots in Chapter 8."
  },
  {
    "chapter": "ch8",
    "tag": "Ch 8",
    "q": "In Chapter 8, which point belongs with Hoisting?",
    "choices": [
      "Tying knots to hoist equipment is an important skill",
      "Extinguishing agents are materials used to stop the combustion process and include water, water with additives, dry chemicals, wet chemicals, dry powders, and gaseous agents.",
      "Nature of Fire",
      "Portable fire extinguishers are classified and rated based on their extinguishing properties and capabilities"
    ],
    "answer": 0,
    "why": "This point appears under Hoisting in Chapter 8."
  },
  {
    "chapter": "ch9",
    "tag": "Ch 9",
    "q": "What is the main subject of Chapter 9?",
    "choices": [
      "Portable Fire Extinguishers",
      "Ropes and Knots",
      "Water Supply Systems",
      "Fire Hose, Fire Appliances and Tools, and Nozzles"
    ],
    "answer": 0,
    "why": "Chapter 9 is titled Portable Fire Extinguishers."
  },
  {
    "chapter": "ch9",
    "tag": "Ch 9",
    "q": "In Chapter 9, which point belongs with Purpose of a Fire Extinguisher?",
    "choices": [
      "Extinguishing agents are materials used to stop the combustion process and include water, water with additives, dry chemicals, wet chemicals, dry powders, and gaseous agents.",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Purpose of a Fire Extinguisher in Chapter 9."
  },
  {
    "chapter": "ch9",
    "tag": "Ch 9",
    "q": "In Chapter 9, which point belongs with Methods of Fire Extinguishment?",
    "choices": [
      "Nature of Fire",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Methods of Fire Extinguishment in Chapter 9."
  },
  {
    "chapter": "ch9",
    "tag": "Ch 9",
    "q": "In Chapter 9, which point belongs with Classification and Rating of Fire Extinguishers?",
    "choices": [
      "Portable fire extinguishers are classified and rated based on their extinguishing properties and capabilities",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Classification and Rating of Fire Extinguishers in Chapter 9."
  },
  {
    "chapter": "ch9",
    "tag": "Ch 9",
    "q": "In Chapter 9, which point belongs with Fire Extinguisher Placement?",
    "choices": [
      "Fire and building codes and regulations require the installation of fire extinguishers in multi-family, public, and commercial buildings so that they will be available to fight incipient stage fires",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Fire Extinguisher Placement in Chapter 9."
  },
  {
    "chapter": "ch9",
    "tag": "Ch 9",
    "q": "In Chapter 9, which point belongs with Fire Extinguisher Design?",
    "choices": [
      "Fire Extinguisher Design",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Fire Extinguisher Design in Chapter 9."
  },
  {
    "chapter": "ch9",
    "tag": "Ch 9",
    "q": "In Chapter 9, which point belongs with Types of Fire Extinguishers?",
    "choices": [
      "Types of Fire Extinguishers",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Types of Fire Extinguishers in Chapter 9."
  },
  {
    "chapter": "ch10",
    "tag": "Ch 10",
    "q": "What is the main subject of Chapter 10?",
    "choices": [
      "Water Supply Systems",
      "Ropes and Knots",
      "Portable Fire Extinguishers",
      "Fire Hose, Fire Appliances and Tools, and Nozzles"
    ],
    "answer": 0,
    "why": "Chapter 10 is titled Water Supply Systems."
  },
  {
    "chapter": "ch10",
    "tag": "Ch 10",
    "q": "In Chapter 10, which point belongs with Municipal Water Systems?",
    "choices": [
      "Owned and operated by a local government agency",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Municipal Water Systems in Chapter 10."
  },
  {
    "chapter": "ch10",
    "tag": "Ch 10",
    "q": "In Chapter 10, which point belongs with Fire Hydrants?",
    "choices": [
      "Fire Hydrants",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Fire Hydrants in Chapter 10."
  },
  {
    "chapter": "ch10",
    "tag": "Ch 10",
    "q": "In Chapter 10, which point belongs with Fire Hydrant Locations?",
    "choices": [
      "Located according to local standards and nationally recognized practices",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Fire Hydrant Locations in Chapter 10."
  },
  {
    "chapter": "ch10",
    "tag": "Ch 10",
    "q": "In Chapter 10, which point belongs with Fire Hydrant Operation?",
    "choices": [
      "Firefighters must be proficient in operating fire hydrants.",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Fire Hydrant Operation in Chapter 10."
  },
  {
    "chapter": "ch10",
    "tag": "Ch 10",
    "q": "In Chapter 10, which point belongs with Fire Hydraulics?",
    "choices": [
      "The procedures for testing hydrants are relatively simple, but a basic understanding of the concepts of hydraulics and careful attention to detail are required.",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Fire Hydraulics in Chapter 10."
  },
  {
    "chapter": "ch10",
    "tag": "Ch 10",
    "q": "In Chapter 10, which point belongs with Inspecting, Maintaining, and Testing Fire Hydrants?",
    "choices": [
      "When inspecting a fire hydrant, the first thing to check is its visibility and accessibility",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Inspecting, Maintaining, and Testing Fire Hydrants in Chapter 10."
  },
  {
    "chapter": "ch11",
    "tag": "Ch 11",
    "q": "What is the main subject of Chapter 11?",
    "choices": [
      "Fire Hose, Fire Appliances and Tools, and Nozzles",
      "Ropes and Knots",
      "Portable Fire Extinguishers",
      "Water Supply Systems"
    ],
    "answer": 0,
    "why": "Chapter 11 is titled Fire Hose, Fire Appliances and Tools, and Nozzles."
  },
  {
    "chapter": "ch11",
    "tag": "Ch 11",
    "q": "In Chapter 11, which point belongs with Fire Hose?",
    "choices": [
      "Fire Hose",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Fire Hose in Chapter 11."
  },
  {
    "chapter": "ch11",
    "tag": "Ch 11",
    "q": "In Chapter 11, which point belongs with Hose Sizes?",
    "choices": [
      "Hose Sizes",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Hose Sizes in Chapter 11."
  },
  {
    "chapter": "ch11",
    "tag": "Ch 11",
    "q": "In Chapter 11, which point belongs with Hose Construction?",
    "choices": [
      "Hose Construction",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Hose Construction in Chapter 11."
  },
  {
    "chapter": "ch11",
    "tag": "Ch 11",
    "q": "In Chapter 11, which point belongs with Hose Couplings?",
    "choices": [
      "Hose Couplings",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Hose Couplings in Chapter 11."
  },
  {
    "chapter": "ch11",
    "tag": "Ch 11",
    "q": "In Chapter 11, which point belongs with Types of Hose?",
    "choices": [
      "Supply Hose",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Types of Hose in Chapter 11."
  },
  {
    "chapter": "ch11",
    "tag": "Ch 11",
    "q": "In Chapter 11, which point belongs with Hose Rolls?",
    "choices": [
      "An efficient way to transport a single section of fire hose is in the form of a roll.",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Hose Rolls in Chapter 11."
  },
  {
    "chapter": "ch12",
    "tag": "Ch 12",
    "q": "What is the main subject of Chapter 12?",
    "choices": [
      "Ladders",
      "Ropes and Knots",
      "Portable Fire Extinguishers",
      "Water Supply Systems"
    ],
    "answer": 0,
    "why": "Chapter 12 is titled Ladders."
  },
  {
    "chapter": "ch12",
    "tag": "Ch 12",
    "q": "In Chapter 12, which point belongs with Use of Ladders?",
    "choices": [
      "At a fire scene, ground ladders are used to gain access to upper floors to search for possible victims, to remove victims, or to give firefighters emergency egress",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Use of Ladders in Chapter 12."
  },
  {
    "chapter": "ch12",
    "tag": "Ch 12",
    "q": "In Chapter 12, which point belongs with Ladder Construction and Components?",
    "choices": [
      "All ladders have two beams connected by a series of parallel rungs.",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Ladder Construction and Components in Chapter 12."
  },
  {
    "chapter": "ch12",
    "tag": "Ch 12",
    "q": "In Chapter 12, which point belongs with Types of Ladders?",
    "choices": [
      "Ladders used in the fire service can be classified into two broad categories: ground and aerial",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Types of Ladders in Chapter 12."
  },
  {
    "chapter": "ch12",
    "tag": "Ch 12",
    "q": "In Chapter 12, which point belongs with Cleaning, Inspection, Maintenance, Service Testing, and Storing?",
    "choices": [
      "Ground ladders must be able to withstand extreme conditions",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Cleaning, Inspection, Maintenance, Service Testing, and Storing in Chapter 12."
  },
  {
    "chapter": "ch12",
    "tag": "Ch 12",
    "q": "In Chapter 12, which point belongs with Using Ground Ladders?",
    "choices": [
      "Ground ladders are often urgently needed during emergency incidents",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Using Ground Ladders in Chapter 12."
  },
  {
    "chapter": "ch12",
    "tag": "Ch 12",
    "q": "In Chapter 12, which point belongs with Ladder Safety?",
    "choices": [
      "As you work on learning the skills needed to perform ladder operations, do not lose sight of the dangers inherent in working with ladders",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Ladder Safety in Chapter 12."
  },
  {
    "chapter": "ch13",
    "tag": "Ch 13",
    "q": "What is the main subject of Chapter 13?",
    "choices": [
      "Supply Line and Attack Line Evolutions",
      "Ropes and Knots",
      "Portable Fire Extinguishers",
      "Water Supply Systems"
    ],
    "answer": 0,
    "why": "Chapter 13 is titled Supply Line and Attack Line Evolutions."
  },
  {
    "chapter": "ch13",
    "tag": "Ch 13",
    "q": "In Chapter 13, which point belongs with Supply Line Evolutions?",
    "choices": [
      "Evolutions",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Supply Line Evolutions in Chapter 13."
  },
  {
    "chapter": "ch13",
    "tag": "Ch 13",
    "q": "In Chapter 13, which point belongs with Attack Line Evolutions?",
    "choices": [
      "Attack Line Evolutions (Operations)",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Attack Line Evolutions in Chapter 13."
  },
  {
    "chapter": "ch13",
    "tag": "Ch 13",
    "q": "In Chapter 13, which point belongs with Connecting Lines to Standpipes?",
    "choices": [
      "Standpipe: vertical pipe that connects a water supply to hose outlets in a multilevel building",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Connecting Lines to Standpipes in Chapter 13."
  },
  {
    "chapter": "ch13",
    "tag": "Ch 13",
    "q": "In Chapter 13, which point belongs with Replacing a Defective Section of Hose?",
    "choices": [
      "Each length of hose should be tested annually",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Replacing a Defective Section of Hose in Chapter 13."
  },
  {
    "chapter": "ch13",
    "tag": "Ch 13",
    "q": "In Chapter 13, which point belongs with Draining and Picking Up Hose?",
    "choices": [
      "Drain hose of water before it is put back into service",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Draining and Picking Up Hose in Chapter 13."
  },
  {
    "chapter": "ch13",
    "tag": "Ch 13",
    "q": "In Chapter 13, which point belongs with Unloading the Hose Bed?",
    "choices": [
      "Hose should be unloaded from the hose bed and reloaded on a regular basis to place bends in different positions",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Unloading the Hose Bed in Chapter 13."
  },
  {
    "chapter": "ch14",
    "tag": "Ch 14",
    "q": "What is the main subject of Chapter 14?",
    "choices": [
      "Fire Suppression",
      "Ropes and Knots",
      "Portable Fire Extinguishers",
      "Water Supply Systems"
    ],
    "answer": 0,
    "why": "Chapter 14 is titled Fire Suppression."
  },
  {
    "chapter": "ch14",
    "tag": "Ch 14",
    "q": "In Chapter 14, which point belongs with Fire Attack Strategies?",
    "choices": [
      "Assessment of the Fire Attack Strategies",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Fire Attack Strategies in Chapter 14."
  },
  {
    "chapter": "ch14",
    "tag": "Ch 14",
    "q": "In Chapter 14, which point belongs with Handlines and Master Stream Appliances?",
    "choices": [
      "Before operating a handline, decide which type of nozzle and stream to use",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Handlines and Master Stream Appliances in Chapter 14."
  },
  {
    "chapter": "ch14",
    "tag": "Ch 14",
    "q": "In Chapter 14, which point belongs with Shutting Off Building Utilities?",
    "choices": [
      "Shutting Off Gas Service",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Shutting Off Building Utilities in Chapter 14."
  },
  {
    "chapter": "ch14",
    "tag": "Ch 14",
    "q": "In Chapter 14, which point belongs with Specific Operations on the Fire Ground?",
    "choices": [
      "Fire attack depends on fire location",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Specific Operations on the Fire Ground in Chapter 14."
  },
  {
    "chapter": "ch14",
    "tag": "Ch 14",
    "q": "In Chapter 14, which point belongs with Origin and Cause of Fires?",
    "choices": [
      "Make observations and gather information",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Origin and Cause of Fires in Chapter 14."
  },
  {
    "chapter": "ch15",
    "tag": "Ch 15",
    "q": "What is the main subject of Chapter 15?",
    "choices": [
      "Forcible Entry",
      "Ropes and Knots",
      "Portable Fire Extinguishers",
      "Water Supply Systems"
    ],
    "answer": 0,
    "why": "Chapter 15 is titled Forcible Entry."
  },
  {
    "chapter": "ch15",
    "tag": "Ch 15",
    "q": "In Chapter 15, which point belongs with Size-Up and Priority of Entry?",
    "choices": [
      "Company officer decides when and where to force entry and the tactics used",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Size-Up and Priority of Entry in Chapter 15."
  },
  {
    "chapter": "ch15",
    "tag": "Ch 15",
    "q": "In Chapter 15, which point belongs with Building Components Relevant to Forcible Entry?",
    "choices": [
      "To negotiate the physical obstacles barring firefighters from entry, it\u2019s important to understand:",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Building Components Relevant to Forcible Entry in Chapter 15."
  },
  {
    "chapter": "ch15",
    "tag": "Ch 15",
    "q": "In Chapter 15, which point belongs with Rules of Forcible Entry?",
    "choices": [
      "Try before you pry",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Rules of Forcible Entry in Chapter 15."
  },
  {
    "chapter": "ch15",
    "tag": "Ch 15",
    "q": "In Chapter 15, which point belongs with Forcible Entry Categories?",
    "choices": [
      "Forcible Entry Categories",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Forcible Entry Categories in Chapter 15."
  },
  {
    "chapter": "ch16",
    "tag": "Ch 16",
    "q": "What is the main subject of Chapter 16?",
    "choices": [
      "Ventilation",
      "Ropes and Knots",
      "Portable Fire Extinguishers",
      "Water Supply Systems"
    ],
    "answer": 0,
    "why": "Chapter 16 is titled Ventilation."
  },
  {
    "chapter": "ch16",
    "tag": "Ch 16",
    "q": "In Chapter 16, which point belongs with Ventilation and Fire Behavior?",
    "choices": [
      "Fire service ventilation can be looked at as a two-step process of assessment and execution.",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Ventilation and Fire Behavior in Chapter 16."
  },
  {
    "chapter": "ch16",
    "tag": "Ch 16",
    "q": "In Chapter 16, which point belongs with Size-Up and Ventilation?",
    "choices": [
      "Thorough size-up is important and determines which actions need to be taken and the order",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Size-Up and Ventilation in Chapter 16."
  },
  {
    "chapter": "ch16",
    "tag": "Ch 16",
    "q": "In Chapter 16, which point belongs with Timing and Coordination of Ventilation and Suppression?",
    "choices": [
      "Portable fire extinguishers are classified and rated based on their extinguishing properties and capabilities",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Timing and Coordination of Ventilation and Suppression in Chapter 16."
  },
  {
    "chapter": "ch16",
    "tag": "Ch 16",
    "q": "In Chapter 16, which point belongs with Minimizing Backdrafts and Flashovers?",
    "choices": [
      "Ventilation is a major factor in backdrafts and flashovers",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Minimizing Backdrafts and Flashovers in Chapter 16."
  },
  {
    "chapter": "ch16",
    "tag": "Ch 16",
    "q": "In Chapter 16, which point belongs with Principles of Ventilation?",
    "choices": [
      "To remove the products of combustion and other airborne contaminants from a structure, firefighters use horizontal and vertical ventilation",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Principles of Ventilation in Chapter 16."
  },
  {
    "chapter": "ch16",
    "tag": "Ch 16",
    "q": "In Chapter 16, which point belongs with Horizontal Ventilation?",
    "choices": [
      "Uses doors, windows, and other openings at the same level as the fire",
      "Rope Types and Webbing",
      "Rope Materials",
      "Rope Construction"
    ],
    "answer": 0,
    "why": "This point appears under Horizontal Ventilation in Chapter 16."
  }
];

const middleChapterFlashcards = [
  [
    "Understanding Ropes and Webbing",
    "Chapter 8 topic in Ropes and Knots: Rope Types and Webbing",
    "ch8"
  ],
  [
    "Rope Materials",
    "Chapter 8 topic in Ropes and Knots: Rope Materials",
    "ch8"
  ],
  [
    "Rope Construction",
    "Chapter 8 topic in Ropes and Knots: Rope Construction",
    "ch8"
  ],
  [
    "Rope Maintenance",
    "Chapter 8 topic in Ropes and Knots: All ropes\u2014especially life safety ropes\u2014need proper care. Proper care ensures a long life for your rope and reduces the chance of equipment failure and accident. If a rope is not properly maintained, it will degrade much more quickly and have a shorter lifespan than it should.",
    "ch8"
  ],
  [
    "Knots",
    "Chapter 8 topic in Ropes and Knots: Prescribed ways of fastening lengths of rope or webbing to objects or to each other",
    "ch8"
  ],
  [
    "Hoisting",
    "Chapter 8 topic in Ropes and Knots: Tying knots to hoist equipment is an important skill",
    "ch8"
  ],
  [
    "Ch 8 Understanding Ropes and Webbing",
    "Remember: Rope Types and Webbing",
    "ch8"
  ],
  [
    "Ch 8 Rope Materials",
    "Remember: Rope Materials",
    "ch8"
  ],
  [
    "Ch 8 Rope Construction",
    "Remember: Rope Construction",
    "ch8"
  ],
  [
    "Ch 8 Rope Maintenance",
    "Remember: All ropes\u2014especially life safety ropes\u2014need proper care. Proper care ensures a long life for your rope and reduces the chance of equipment failure and accident. If a rope is not properly maintained, it will degrade much more quickly and have a shorter lifespan than it should.",
    "ch8"
  ],
  [
    "Purpose of a Fire Extinguisher",
    "Chapter 9 topic in Portable Fire Extinguishers: Extinguishing agents are materials used to stop the combustion process and include water, water with additives, dry chemicals, wet chemicals, dry powders, and gaseous agents.",
    "ch9"
  ],
  [
    "Methods of Fire Extinguishment",
    "Chapter 9 topic in Portable Fire Extinguishers: Nature of Fire",
    "ch9"
  ],
  [
    "Classification and Rating of Fire Extinguishers",
    "Chapter 9 topic in Portable Fire Extinguishers: Portable fire extinguishers are classified and rated based on their extinguishing properties and capabilities",
    "ch9"
  ],
  [
    "Fire Extinguisher Placement",
    "Chapter 9 topic in Portable Fire Extinguishers: Fire and building codes and regulations require the installation of fire extinguishers in multi-family, public, and commercial buildings so that they will be available to fight incipient stage fires",
    "ch9"
  ],
  [
    "Fire Extinguisher Design",
    "Chapter 9 topic in Portable Fire Extinguishers: Fire Extinguisher Design",
    "ch9"
  ],
  [
    "Types of Fire Extinguishers",
    "Chapter 9 topic in Portable Fire Extinguishers: Types of Fire Extinguishers",
    "ch9"
  ],
  [
    "Ch 9 Purpose of a Fire Extinguisher",
    "Remember: Extinguishing agents are materials used to stop the combustion process and include water, water with additives, dry chemicals, wet chemicals, dry powders, and gaseous agents.",
    "ch9"
  ],
  [
    "Ch 9 Methods of Fire Extinguishment",
    "Remember: Nature of Fire",
    "ch9"
  ],
  [
    "Ch 9 Classification and Rating of Fire Extinguishers",
    "Remember: Portable fire extinguishers are classified and rated based on their extinguishing properties and capabilities",
    "ch9"
  ],
  [
    "Ch 9 Fire Extinguisher Placement",
    "Remember: Fire and building codes and regulations require the installation of fire extinguishers in multi-family, public, and commercial buildings so that they will be available to fight incipient stage fires",
    "ch9"
  ],
  [
    "Municipal Water Systems",
    "Chapter 10 topic in Water Supply Systems: Owned and operated by a local government agency",
    "ch10"
  ],
  [
    "Fire Hydrants",
    "Chapter 10 topic in Water Supply Systems: Fire Hydrants",
    "ch10"
  ],
  [
    "Fire Hydrant Locations",
    "Chapter 10 topic in Water Supply Systems: Located according to local standards and nationally recognized practices",
    "ch10"
  ],
  [
    "Fire Hydrant Operation",
    "Chapter 10 topic in Water Supply Systems: Firefighters must be proficient in operating fire hydrants.",
    "ch10"
  ],
  [
    "Fire Hydraulics",
    "Chapter 10 topic in Water Supply Systems: The procedures for testing hydrants are relatively simple, but a basic understanding of the concepts of hydraulics and careful attention to detail are required.",
    "ch10"
  ],
  [
    "Inspecting, Maintaining, and Testing Fire Hydrants",
    "Chapter 10 topic in Water Supply Systems: When inspecting a fire hydrant, the first thing to check is its visibility and accessibility",
    "ch10"
  ],
  [
    "Ch 10 Municipal Water Systems",
    "Remember: Owned and operated by a local government agency",
    "ch10"
  ],
  [
    "Ch 10 Fire Hydrants",
    "Remember: Fire Hydrants",
    "ch10"
  ],
  [
    "Ch 10 Fire Hydrant Locations",
    "Remember: Located according to local standards and nationally recognized practices",
    "ch10"
  ],
  [
    "Ch 10 Fire Hydrant Operation",
    "Remember: Firefighters must be proficient in operating fire hydrants.",
    "ch10"
  ],
  [
    "Fire Hose",
    "Chapter 11 topic in Fire Hose, Fire Appliances and Tools, and Nozzles: Fire Hose",
    "ch11"
  ],
  [
    "Hose Sizes",
    "Chapter 11 topic in Fire Hose, Fire Appliances and Tools, and Nozzles: Hose Sizes",
    "ch11"
  ],
  [
    "Hose Construction",
    "Chapter 11 topic in Fire Hose, Fire Appliances and Tools, and Nozzles: Hose Construction",
    "ch11"
  ],
  [
    "Hose Couplings",
    "Chapter 11 topic in Fire Hose, Fire Appliances and Tools, and Nozzles: Hose Couplings",
    "ch11"
  ],
  [
    "Types of Hose",
    "Chapter 11 topic in Fire Hose, Fire Appliances and Tools, and Nozzles: Supply Hose",
    "ch11"
  ],
  [
    "Hose Rolls",
    "Chapter 11 topic in Fire Hose, Fire Appliances and Tools, and Nozzles: An efficient way to transport a single section of fire hose is in the form of a roll.",
    "ch11"
  ],
  [
    "Ch 11 Fire Hose",
    "Remember: Fire Hose",
    "ch11"
  ],
  [
    "Ch 11 Hose Sizes",
    "Remember: Hose Sizes",
    "ch11"
  ],
  [
    "Ch 11 Hose Construction",
    "Remember: Hose Construction",
    "ch11"
  ],
  [
    "Ch 11 Hose Couplings",
    "Remember: Hose Couplings",
    "ch11"
  ],
  [
    "Use of Ladders",
    "Chapter 12 topic in Ladders: At a fire scene, ground ladders are used to gain access to upper floors to search for possible victims, to remove victims, or to give firefighters emergency egress",
    "ch12"
  ],
  [
    "Ladder Construction and Components",
    "Chapter 12 topic in Ladders: All ladders have two beams connected by a series of parallel rungs.",
    "ch12"
  ],
  [
    "Types of Ladders",
    "Chapter 12 topic in Ladders: Ladders used in the fire service can be classified into two broad categories: ground and aerial",
    "ch12"
  ],
  [
    "Cleaning, Inspection, Maintenance, Service Testing, and Storing",
    "Chapter 12 topic in Ladders: Ground ladders must be able to withstand extreme conditions",
    "ch12"
  ],
  [
    "Using Ground Ladders",
    "Chapter 12 topic in Ladders: Ground ladders are often urgently needed during emergency incidents",
    "ch12"
  ],
  [
    "Ladder Safety",
    "Chapter 12 topic in Ladders: As you work on learning the skills needed to perform ladder operations, do not lose sight of the dangers inherent in working with ladders",
    "ch12"
  ],
  [
    "Ch 12 Use of Ladders",
    "Remember: At a fire scene, ground ladders are used to gain access to upper floors to search for possible victims, to remove victims, or to give firefighters emergency egress",
    "ch12"
  ],
  [
    "Ch 12 Ladder Construction and Components",
    "Remember: All ladders have two beams connected by a series of parallel rungs.",
    "ch12"
  ],
  [
    "Ch 12 Types of Ladders",
    "Remember: Ladders used in the fire service can be classified into two broad categories: ground and aerial",
    "ch12"
  ],
  [
    "Ch 12 Cleaning, Inspection, Maintenance, Service Testing, and Storing",
    "Remember: Ground ladders must be able to withstand extreme conditions",
    "ch12"
  ],
  [
    "Supply Line Evolutions",
    "Chapter 13 topic in Supply Line and Attack Line Evolutions: Evolutions",
    "ch13"
  ],
  [
    "Attack Line Evolutions",
    "Chapter 13 topic in Supply Line and Attack Line Evolutions: Attack Line Evolutions (Operations)",
    "ch13"
  ],
  [
    "Connecting Lines to Standpipes",
    "Chapter 13 topic in Supply Line and Attack Line Evolutions: Standpipe: vertical pipe that connects a water supply to hose outlets in a multilevel building",
    "ch13"
  ],
  [
    "Replacing a Defective Section of Hose",
    "Chapter 13 topic in Supply Line and Attack Line Evolutions: Each length of hose should be tested annually",
    "ch13"
  ],
  [
    "Draining and Picking Up Hose",
    "Chapter 13 topic in Supply Line and Attack Line Evolutions: Drain hose of water before it is put back into service",
    "ch13"
  ],
  [
    "Unloading the Hose Bed",
    "Chapter 13 topic in Supply Line and Attack Line Evolutions: Hose should be unloaded from the hose bed and reloaded on a regular basis to place bends in different positions",
    "ch13"
  ],
  [
    "Ch 13 Supply Line Evolutions",
    "Remember: Evolutions",
    "ch13"
  ],
  [
    "Ch 13 Attack Line Evolutions",
    "Remember: Attack Line Evolutions (Operations)",
    "ch13"
  ],
  [
    "Ch 13 Connecting Lines to Standpipes",
    "Remember: Standpipe: vertical pipe that connects a water supply to hose outlets in a multilevel building",
    "ch13"
  ],
  [
    "Ch 13 Replacing a Defective Section of Hose",
    "Remember: Each length of hose should be tested annually",
    "ch13"
  ],
  [
    "Fire Attack Strategies",
    "Chapter 14 topic in Fire Suppression: Assessment of the Fire Attack Strategies",
    "ch14"
  ],
  [
    "Handlines and Master Stream Appliances",
    "Chapter 14 topic in Fire Suppression: Before operating a handline, decide which type of nozzle and stream to use",
    "ch14"
  ],
  [
    "Shutting Off Building Utilities",
    "Chapter 14 topic in Fire Suppression: Shutting Off Gas Service",
    "ch14"
  ],
  [
    "Specific Operations on the Fire Ground",
    "Chapter 14 topic in Fire Suppression: Fire attack depends on fire location",
    "ch14"
  ],
  [
    "Origin and Cause of Fires",
    "Chapter 14 topic in Fire Suppression: Make observations and gather information",
    "ch14"
  ],
  [
    "Ch 14 Fire Attack Strategies",
    "Remember: Assessment of the Fire Attack Strategies",
    "ch14"
  ],
  [
    "Ch 14 Handlines and Master Stream Appliances",
    "Remember: Before operating a handline, decide which type of nozzle and stream to use",
    "ch14"
  ],
  [
    "Ch 14 Shutting Off Building Utilities",
    "Remember: Shutting Off Gas Service",
    "ch14"
  ],
  [
    "Ch 14 Specific Operations on the Fire Ground",
    "Remember: Fire attack depends on fire location",
    "ch14"
  ],
  [
    "Size-Up and Priority of Entry",
    "Chapter 15 topic in Forcible Entry: Company officer decides when and where to force entry and the tactics used",
    "ch15"
  ],
  [
    "Building Components Relevant to Forcible Entry",
    "Chapter 15 topic in Forcible Entry: To negotiate the physical obstacles barring firefighters from entry, it\u2019s important to understand:",
    "ch15"
  ],
  [
    "Rules of Forcible Entry",
    "Chapter 15 topic in Forcible Entry: Try before you pry",
    "ch15"
  ],
  [
    "Forcible Entry Categories",
    "Chapter 15 topic in Forcible Entry: Forcible Entry Categories",
    "ch15"
  ],
  [
    "Ch 15 Size-Up and Priority of Entry",
    "Remember: Company officer decides when and where to force entry and the tactics used",
    "ch15"
  ],
  [
    "Ch 15 Building Components Relevant to Forcible Entry",
    "Remember: To negotiate the physical obstacles barring firefighters from entry, it\u2019s important to understand:",
    "ch15"
  ],
  [
    "Ch 15 Rules of Forcible Entry",
    "Remember: Try before you pry",
    "ch15"
  ],
  [
    "Ch 15 Forcible Entry Categories",
    "Remember: Forcible Entry Categories",
    "ch15"
  ],
  [
    "Ventilation and Fire Behavior",
    "Chapter 16 topic in Ventilation: Fire service ventilation can be looked at as a two-step process of assessment and execution.",
    "ch16"
  ],
  [
    "Size-Up and Ventilation",
    "Chapter 16 topic in Ventilation: Thorough size-up is important and determines which actions need to be taken and the order",
    "ch16"
  ],
  [
    "Timing and Coordination of Ventilation and Suppression",
    "Chapter 16 topic in Ventilation: Portable fire extinguishers are classified and rated based on their extinguishing properties and capabilities",
    "ch16"
  ],
  [
    "Minimizing Backdrafts and Flashovers",
    "Chapter 16 topic in Ventilation: Ventilation is a major factor in backdrafts and flashovers",
    "ch16"
  ],
  [
    "Principles of Ventilation",
    "Chapter 16 topic in Ventilation: To remove the products of combustion and other airborne contaminants from a structure, firefighters use horizontal and vertical ventilation",
    "ch16"
  ],
  [
    "Horizontal Ventilation",
    "Chapter 16 topic in Ventilation: Uses doors, windows, and other openings at the same level as the fire",
    "ch16"
  ],
  [
    "Ch 16 Ventilation and Fire Behavior",
    "Remember: Fire service ventilation can be looked at as a two-step process of assessment and execution.",
    "ch16"
  ],
  [
    "Ch 16 Size-Up and Ventilation",
    "Remember: Thorough size-up is important and determines which actions need to be taken and the order",
    "ch16"
  ],
  [
    "Ch 16 Timing and Coordination of Ventilation and Suppression",
    "Remember: Portable fire extinguishers are classified and rated based on their extinguishing properties and capabilities",
    "ch16"
  ],
  [
    "Ch 16 Minimizing Backdrafts and Flashovers",
    "Remember: Ventilation is a major factor in backdrafts and flashovers",
    "ch16"
  ]
];

const addedChapterSections = [
  {
    "id": "ch17-operations",
    "chapter": "ch17",
    "focus": "Chapter 17 Operations",
    "title": "Search and rescue work together",
    "listen": "Search means locating victims. Rescue means physically removing a victim from a hazardous environment. Never assume a building is unoccupied. The incident commander decides whether conditions are safe enough to enter and search. Search and rescue must be coordinated with fire attack, ventilation, ladders, lighting, and the fire flow path. Transitional attack may cool the interior first, then crews transition inside for final suppression and search.",
    "mustKnow": [
      "Never assume the building is empty.",
      "Search locates victims; rescue removes them.",
      "Coordinate search with ventilation, attack lines, ladders, and lighting.",
      "Victims close to the fire, above the fire, or in the flow path are higher priority."
    ],
    "examTip": "If the question mentions life safety and search priority, choose the answer that protects the most savable lives first."
  },
  {
    "id": "ch17-sizeup",
    "chapter": "ch17",
    "focus": "Chapter 17 Sizeup",
    "title": "Search size-up and victim priority",
    "listen": "Size-up considers the number and location of occupants, their risk level, the probability of finding them, and whether they can self-evacuate. When occupant information is not available, use occupancy type, building size, construction, arrangement, time of day, and day of week. Cars in a driveway, toys outside, locked doors, and an overflowing mailbox can all suggest possible occupants.",
    "mustKnow": [
      "Evaluate occupants, fire location, fire spread, wind, smoke, and fire intensity.",
      "Young children, elderly people, and people confined to beds or wheelchairs are higher risk.",
      "Search areas near the fire, above the fire, and in the flow path early.",
      "High-rise searches can be affected by stack effect."
    ],
    "examTip": "Never assume no victims just because nobody is visible."
  },
  {
    "id": "ch17-safety",
    "chapter": "ch17",
    "focus": "Chapter 17 Safety",
    "title": "Search safety and team contact",
    "listen": "Search and rescue creates high firefighter risk. Teams should wear PPE and SCBA, carry a radio, light, TIC when available, forcible-entry or exit tools, hose lines or ladders when needed, webbing or rope, and marking tools. Maintain direct visual, voice, or physical contact. At least one team member needs a radio. Continually monitor air, heat, smoke, fire location, flashover signs, and escape routes.",
    "mustKnow": [
      "Search in teams of two or more.",
      "Stay in contact with your partner.",
      "Identify a secondary escape route before conditions change.",
      "Thermal imagers display heat patterns, but they do not see structural integrity."
    ],
    "examTip": "Primary search questions usually reward quick, systematic, team-based searching with an escape plan."
  },
  {
    "id": "ch17-methods",
    "chapter": "ch17",
    "focus": "Chapter 17 Methods",
    "title": "Primary and secondary search methods",
    "listen": "A primary search is quick and targets victims in danger. The outline says it should be completed in 15 minutes or less. Search methods include standard search, oriented search, oriented-vent-enter-isolate-search, and team or rope search. A secondary search is slower and more methodical after fire control or extinguishment. Wear PPE and SCBA during secondary search because carbon monoxide, collapse, and rekindle hazards may remain.",
    "mustKnow": [
      "Primary search is quick and high priority.",
      "Standard searches often use left-hand or right-hand wall contact.",
      "O-VEIS means oriented, vent, enter, isolate, search.",
      "Secondary search is slow, systematic, and done after conditions improve."
    ],
    "examTip": "Primary equals fast life search. Secondary equals methodical confirmation."
  },
  {
    "id": "ch17-rescue",
    "chapter": "ch17",
    "focus": "Chapter 17 Rescue",
    "title": "Rescue techniques and victim movement",
    "listen": "Responsive victims may need a one-person or two-person walking assist. Carries move conscious victims who cannot walk, including extremity, seat, chair, and cradle-in-arms carries. Drags move unconscious or heavy victims from danger, including clothes drag, blanket drag, standing drag, webbing sling drag, firefighter drag, and emergency vehicle drag. Ladder rescues require enough firefighters, secure ladder placement, and calm communication with the victim.",
    "mustKnow": [
      "Assist a walking victim so they do not fall or separate from you.",
      "Use a chair carry for narrow corridors or stairs when appropriate.",
      "Emergency drags should pull in line with the body axis when possible.",
      "Shelter-in-place may be used when occupants are protected from fire."
    ],
    "examTip": "For rescue technique questions, match the method to victim condition: walking, unable to walk, unconscious, window, ladder, or vehicle."
  },
  {
    "id": "ch18-lighting",
    "chapter": "ch18",
    "focus": "Chapter 18 Lighting",
    "title": "Lighting keeps crews safe",
    "listen": "Firefighters need to see where they are going, what they are doing, and what hazards are present. Spotlights provide a narrow concentrated beam, while floodlights illuminate wider areas. Battery-powered lights are fast and portable. Apparatus-mounted lights and light towers can create strong scene lighting. Smoke diffuses light, so lighting does not magically penetrate heavy smoke.",
    "mustKnow": [
      "Spotlight equals narrow beam.",
      "Floodlight equals wide-area light.",
      "Battery lights are portable and immediate.",
      "Electrical lighting must be grounded and protected from shock hazards."
    ],
    "examTip": "Lighting questions often ask the difference between spot and flood beams."
  },
  {
    "id": "ch18-salvage",
    "chapter": "ch18",
    "focus": "Chapter 18 Salvage",
    "title": "Salvage limits secondary damage",
    "listen": "Salvage protects property from smoke, water, suppression damage, and weather. It includes removing smoke and heat, controlling runoff, removing water, securing buildings, covering broken openings, and protecting evidence near the area of origin. Commercial and industrial occupancies may have special priorities identified in preincident plans.",
    "mustKnow": [
      "Salvage limits smoke, water, and suppression damage.",
      "Preserve evidence near the area of origin.",
      "Use full PPE during salvage when hazards remain.",
      "Forcible entry decisions can affect salvage damage."
    ],
    "examTip": "Salvage is not just covers. It is limiting secondary loss."
  },
  {
    "id": "ch18-water",
    "chapter": "ch18",
    "focus": "Chapter 18 Water",
    "title": "Preventing water damage",
    "listen": "The best way to prevent water damage is to use only the water needed to cool surfaces and knock down fire. Shut nozzles when not flowing, tighten leaking couplings, and look for leaking pipes. Sprinklers should not be shut down until the fire is completely extinguished and the IC orders it. Wedges, sprinkler stops, main control valves, drains, and zone valves may be used.",
    "mustKnow": [
      "Limit unnecessary water use.",
      "Do not shut sprinklers until fire is extinguished and ordered by IC.",
      "Common sprinkler valves include OS&Y, butterfly, and PIV.",
      "Water chutes, catch-alls, wet vacs, and pumps control water."
    ],
    "examTip": "If a sprinkler is flowing, remember: control the fire first, then shut down by order."
  },
  {
    "id": "ch18-smoke",
    "chapter": "ch18",
    "focus": "Chapter 18 Smoke",
    "title": "Limiting smoke and heat damage",
    "listen": "Closing doors and properly timed ventilation can keep smoke and heat out of uninvolved areas. Salvage covers protect contents. Furniture may be moved to the center of the room and covered. Floor runners protect carpets and hardwood from water, debris, boots, and equipment. Removed property should be placed in one dry, secure area and protected from further damage.",
    "mustKnow": [
      "Ventilation timing matters; do not use fans until fire is confirmed extinguished.",
      "Salvage covers protect contents.",
      "Floor runners protect floors.",
      "Moved property may contain evidence and may need investigator supervision."
    ],
    "examTip": "For smoke damage questions, pick door control and properly timed ventilation."
  },
  {
    "id": "ch18-overhaul",
    "chapter": "ch18",
    "focus": "Chapter 18 Overhaul",
    "title": "Overhaul confirms extinguishment",
    "listen": "Fire is not fully extinguished until overhaul is complete. Overhaul exposes hidden fire, finds smoldering material, protects evidence, and reduces rekindle risk. Hazards include collapse, toxic smoke, soot, carcinogens, sharp objects, utilities, and weakened materials. Full PPE and SCBA may still be required. Gas detection and rehab matter during this physically demanding phase.",
    "mustKnow": [
      "Overhaul starts after fire control.",
      "Expose void spaces and hidden hot spots.",
      "Wear PPE and SCBA when hazards remain.",
      "Protect origin-and-cause evidence."
    ],
    "examTip": "Overhaul equals hidden fire plus firefighter health hazards."
  },
  {
    "id": "ch19-risk",
    "chapter": "ch19",
    "focus": "Chapter 19 Risk",
    "title": "Risk-benefit analysis",
    "listen": "Firefighter survival depends on good decisions and practiced habits. Risk-benefit analysis compares possible positive results with the probability and severity of harm. A useful rule is risk a lot to save a lot, risk a little to save a little, and risk nothing for what is already lost. The IC and all firefighters continually assess changing conditions.",
    "mustKnow": [
      "Risk-benefit analysis is a decision tool.",
      "Do not risk life for lives or property that cannot be saved.",
      "Risk should match savable life or property.",
      "Everyone must report unsafe practices or conditions."
    ],
    "examTip": "Risk questions usually test whether the life or property is actually savable."
  },
  {
    "id": "ch19-hazards",
    "chapter": "ch19",
    "focus": "Chapter 19 Hazards",
    "title": "Hazard indicators",
    "listen": "Hazardous conditions may directly or indirectly harm firefighters. Direct hazards include heat, smoke, unstable structures, electricity, sharp objects, and chemicals. Indirect hazards include stress, fatigue, and exhaustion. Building construction, occupancy, warning placards, weather, wind, snow, rain, ice, and heat can all change firefighter risk.",
    "mustKnow": [
      "Wind can change flow path and intensify fire.",
      "Snow adds roof weight.",
      "Hot weather increases fatigue.",
      "Building construction knowledge helps predict collapse and fire behavior."
    ],
    "examTip": "Weather is not background trivia. It can change survival decisions."
  },
  {
    "id": "ch19-rules",
    "chapter": "ch19",
    "focus": "Chapter 19 Rules",
    "title": "Rules of engagement and team integrity",
    "listen": "Firefighters should size up their tactical area, determine occupant survival profile, go in together, stay together, and come out together. Monitor air supply, location, and fire conditions. Listen for critical radio traffic. Retreat before conditions trap you. Declare a mayday as soon as you think you are in danger. Crew integrity means no firefighter freelances or separates from the team.",
    "mustKnow": [
      "Go in together, stay together, come out together.",
      "Maintain air, location, and condition awareness.",
      "Abandon positions before deteriorating conditions harm you.",
      "Declare mayday early."
    ],
    "examTip": "For survival questions, early communication beats waiting until it is too late."
  },
  {
    "id": "ch19-survival",
    "chapter": "ch19",
    "focus": "Chapter 19 Survival",
    "title": "Survival actions",
    "listen": "Survival procedures include staying oriented, following hose lines or walls, using lights or tools to extend reach, calling mayday, activating PASS, conserving air, controlling breathing, breaching when trained and necessary, and seeking protected spaces when trapped. Firefighters must train until these actions become habits.",
    "mustKnow": [
      "Stay oriented to exits, hose lines, walls, and partners.",
      "Use PASS and radio when in trouble.",
      "Conserve air and control breathing.",
      "Training makes survival actions automatic."
    ],
    "examTip": "If lost, trapped, low on air, or injured: communicate early and start survival procedures."
  },
  {
    "id": "ch19-ric",
    "chapter": "ch19",
    "focus": "Chapter 19 Ric",
    "title": "Rescuing a downed firefighter",
    "listen": "Rapid intervention crews need tools and tactics to locate, access, supply air to, disentangle, package, and remove a firefighter in trouble. Downed firefighter rescue is physically demanding and communication-heavy. Crews need to know location, air status, obstacles, hazards, and removal route.",
    "mustKnow": [
      "RIC exists for firefighters in trouble.",
      "Mayday information guides rescue.",
      "Air supply is a major priority.",
      "Removal can require disentanglement and packaging."
    ],
    "examTip": "RIC questions often ask what the crew must accomplish: find, access, air, free, and remove."
  },
  {
    "id": "ch20-purpose",
    "chapter": "ch20",
    "focus": "Chapter 20 Purpose",
    "title": "Purpose of rehab",
    "listen": "Rehabilitation restores firefighters to a condition where they can continue safely or be removed from work if they are not fit to return. Rehab provides rest, cooling or warming, hydration, calories, electrolyte replacement, medical monitoring, and EMS treatment when needed. Firefighting stresses the body and mind, and PPE traps heat while adding weight.",
    "mustKnow": [
      "Rehab helps firefighters recover and continue safely.",
      "PPE protects but traps body heat.",
      "Rehab supports health, safety, and performance.",
      "EMS may monitor or treat members in rehab."
    ],
    "examTip": "Rehab is a safety function, not a break as a reward."
  },
  {
    "id": "ch20-stressors",
    "chapter": "ch20",
    "focus": "Chapter 20 Stressors",
    "title": "Heat, dehydration, energy, and stress",
    "listen": "PPE can weigh 40 pounds or more and reduces heat loss. Dehydration occurs when fluid loss is greater than intake and can reduce strength, endurance, and judgment. Firefighters need water, electrolytes, calories, and appropriate food. Stress tolerance varies by age, physical condition, mental condition, workload, and environment.",
    "mustKnow": [
      "Dehydration can impair judgment.",
      "Food provides energy for muscles.",
      "Lean proteins, complex carbohydrates, fruits, and vegetables are useful fuel.",
      "Even fit firefighters can become exhausted."
    ],
    "examTip": "Any answer that ignores dehydration or heat stress is probably weak."
  },
  {
    "id": "ch20-when",
    "chapter": "ch20",
    "focus": "Chapter 20 When",
    "title": "When rehab is needed",
    "listen": "Self-rehab should last at least 20 minutes after one SCBA cylinder, after 40 minutes of intense SCBA work, whenever a fully encapsulating suit is worn, and whenever department guidelines require it. Bigger or longer incidents may need a full rehab area and a time recorder. Structured rehab reduces heat stress and exhaustion injuries.",
    "mustKnow": [
      "Minimum self-rehab is 20 minutes.",
      "Triggered after one SCBA cylinder.",
      "Triggered after 40 minutes intense work in SCBA.",
      "Triggered after wearing a full encapsulating suit."
    ],
    "examTip": "Memorize the test numbers: one bottle, forty minutes, twenty-minute rehab."
  },
  {
    "id": "ch20-area",
    "chapter": "ch20",
    "focus": "Chapter 20 Area",
    "title": "How rehab works",
    "listen": "A rehab area should be away from smoke, traffic, apparatus exhaust, falling debris, and operational hazards. It should have entry and exit control, shade or warmth, seating, water, electrolyte replacement, food when needed, medical monitoring, and a path for transport if a member needs treatment. Members must report to rehab when directed and cannot self-release if they are not cleared.",
    "mustKnow": [
      "Rehab location must be safe and protected.",
      "Track who enters and leaves rehab.",
      "Medical monitoring helps decide return-to-duty.",
      "Members should not skip rehab to look tough."
    ],
    "examTip": "If a question asks where to place rehab, choose the clean, safe, controlled area."
  },
  {
    "id": "ch20-personal",
    "chapter": "ch20",
    "focus": "Chapter 20 Personal",
    "title": "Personal responsibility",
    "listen": "Firefighters should pre-hydrate, eat appropriately, rest, dress for weather, report symptoms, and watch partners. Personal readiness before the call is sometimes called pre-habilitation. Rehab is also mental; stress, traumatic events, and exhaustion can affect decision-making and health.",
    "mustKnow": [
      "Pre-habilitation means readiness before the call.",
      "Hydration, nutrition, rest, and weather-appropriate clothing matter.",
      "Report dizziness, nausea, chest pain, confusion, or unusual fatigue.",
      "Look out for other crew members."
    ],
    "examTip": "Personal responsibility starts before dispatch."
  },
  {
    "id": "ch21-anatomy",
    "chapter": "ch21",
    "focus": "Chapter 21 Anatomy",
    "title": "Anatomy of a wildland fire",
    "listen": "Wildland fire parts include area of origin, head, heel or rear, flanks, fingers, pockets, islands, spot fires, black area, and green area. The head is the fastest-moving edge. The heel is near the origin. Flanks run between head and heel. Pockets are unburned fuel surrounded on three sides and are dangerous. Black is burned area and is usually safer than green unburned fuel.",
    "mustKnow": [
      "Head is the fastest-moving area.",
      "Heel is near the origin.",
      "Flanks are the sides.",
      "Spot fires start outside the main perimeter."
    ],
    "examTip": "Know the map terms. Wildland questions love vocabulary."
  },
  {
    "id": "ch21-behavior",
    "chapter": "ch21",
    "focus": "Chapter 21 Behavior",
    "title": "Fuel, weather, and topography",
    "listen": "Wildland fire behavior is driven by fuel, weather, and topography. Rate of spread is how fast the flaming front moves. One chain equals 66 feet. Grass has fast rate of spread and variable flame length. Brush can slow spread but produce longer flame lengths. Weather is the most powerful and dangerous influence because wind, humidity, temperature, and storms can change fire behavior quickly.",
    "mustKnow": [
      "Wildland triangle: fuel, weather, topography.",
      "Rate of spread is front movement speed.",
      "One chain equals 66 feet.",
      "Weather can change conditions rapidly."
    ],
    "examTip": "If choices include weather as strongest wildland influence, that is often the answer."
  },
  {
    "id": "ch21-strategy",
    "chapter": "ch21",
    "focus": "Chapter 21 Strategy",
    "title": "Attack strategy",
    "listen": "Direct attack works on or near the burning edge when conditions allow. Indirect attack uses barriers or control lines away from the fire edge. Anchor points keep a fireline from being outflanked. Crews may use hand tools, engines, hose lays, water, foam, aircraft, and natural or constructed barriers. Strategy depends on fuel, topography, weather, values at risk, and crew safety.",
    "mustKnow": [
      "Direct attack works near the fire edge.",
      "Indirect attack works from a distance or barrier.",
      "Anchor points prevent being outflanked.",
      "Strategy must fit fuels, terrain, weather, and safety."
    ],
    "examTip": "Anchor point is a high-yield term. It keeps the line from being flanked."
  },
  {
    "id": "ch21-safety",
    "chapter": "ch21",
    "focus": "Chapter 21 Safety",
    "title": "Wildland safety",
    "listen": "Wildland firefighters need lookouts, communication, escape routes, and safety zones. Safety zones must be large enough for flame length and radiant heat; a common guide is at least four times the flame height in every direction. Watch for slope, wind shifts, pockets, spot fires, rolling material, snags, fatigue, dehydration, and changing fuel groups.",
    "mustKnow": [
      "LCES: lookouts, communications, escape routes, safety zones.",
      "Safety zones must account for flame length.",
      "Green fuel can still become involved.",
      "Pockets and spot fires are dangerous."
    ],
    "examTip": "LCES is one of the best wildland memory hooks."
  },
  {
    "id": "ch21-wui",
    "chapter": "ch21",
    "focus": "Chapter 21 Wui",
    "title": "Wildland/urban interface",
    "listen": "The wildland/urban interface combines vegetation fires with threatened structures. Structure triage considers defensible space, access, water supply, construction, exposures, weather, and whether the structure can be saved safely. Crews may protect structures, evacuate occupants, or withdraw when conditions exceed safe operating limits.",
    "mustKnow": [
      "WUI means wildland fuel meets structures.",
      "Defensible space matters.",
      "Access and water supply matter.",
      "Do not commit to unsavable structures."
    ],
    "examTip": "In WUI questions, choose firefighter safety and defensible, savable structures."
  },
  {
    "id": "ch22-ff2",
    "chapter": "ch22",
    "focus": "Chapter 22 Ff2",
    "title": "Firefighter II command role",
    "listen": "Firefighter II responsibilities can include scene analysis, determining the needed ICS level, arranging and coordinating command until transfer, communicating need for help, preparing reports, coordinating interior attack teams, and supporting specialized tasks. The key is not acting as a lone commander forever; it is setting up safe command and transferring it properly.",
    "mustKnow": [
      "Firefighter II may establish initial command.",
      "Scene analysis drives ICS needs.",
      "Request assistance early when needed.",
      "Reports and communication matter."
    ],
    "examTip": "Think organize, communicate, transfer."
  },
  {
    "id": "ch22-ics",
    "chapter": "ch22",
    "focus": "Chapter 22 Ics",
    "title": "ICS and NIMS basics",
    "listen": "The incident command system gives a standard approach, structure, terminology, and operating procedure for managing incidents. The incident commander is responsible for all aspects of managing the incident. Unified command creates one set of objectives when multiple agencies have jurisdiction. ICS is part of NIMS and can be used for incidents of any size or type.",
    "mustKnow": [
      "ICS standardizes command.",
      "IC manages the incident.",
      "Unified command coordinates multiple agencies.",
      "NIMS includes ICS."
    ],
    "examTip": "If more than one agency has authority, think unified command."
  },
  {
    "id": "ch22-organization",
    "chapter": "ch22",
    "focus": "Chapter 22 Organization",
    "title": "ICS organization",
    "listen": "ICS uses standard titles and can expand or shrink. Terms include command, command staff, section, branch, division, group, task force, strike team, crew, and unit. Span of control means one supervisor should manage a reasonable number of people or resources. Functional groups handle tasks; geographic divisions handle areas.",
    "mustKnow": [
      "ICS is adaptable.",
      "Use standard position titles.",
      "Divisions are geographic.",
      "Groups are functional."
    ],
    "examTip": "Division equals place; group equals job."
  },
  {
    "id": "ch22-implement",
    "chapter": "ch22",
    "focus": "Chapter 22 Implement",
    "title": "Implementing and transferring command",
    "listen": "Initial command includes assuming command, identifying the command location, giving an initial report, developing an incident action plan, assigning resources, and tracking accountability. Transfer of command should be face-to-face when possible and include incident conditions, strategy, assignments, resources, hazards, safety concerns, and communications.",
    "mustKnow": [
      "Command must be announced.",
      "Command post location should be clear.",
      "Transfer should include current situation and resources.",
      "Accountability continues through transfer."
    ],
    "examTip": "Command transfer is not just saying you have it. It needs a briefing."
  },
  {
    "id": "ch22-reports",
    "chapter": "ch22",
    "focus": "Chapter 22 Reports",
    "title": "Reports and crew resource management",
    "listen": "Incident reports document what happened, resources used, actions taken, injuries, losses, and other required information. Crew resource management uses the whole crew to improve decisions, communication, situational awareness, and safety. Every member can speak up about hazards or errors.",
    "mustKnow": [
      "Reports create the official incident record.",
      "CRM improves communication and safety.",
      "Members should speak up about concerns.",
      "Good command depends on clear information flow."
    ],
    "examTip": "CRM questions reward communication, teamwork, and speaking up."
  },
  {
    "id": "ch24-systems",
    "chapter": "ch24",
    "focus": "Chapter 24 Systems",
    "title": "Types of fire protection systems",
    "listen": "Fire protection systems help keep people safe and support emergency operations. Major categories include fire alarm systems, fire detection systems, fire suppression systems, and smoke control systems. Firefighters need to understand what each system can do, what it cannot do, and how to explain it to owners and occupants.",
    "mustKnow": [
      "Systems include alarm, detection, suppression, and smoke control.",
      "Know capabilities and limitations.",
      "Systems support life safety and property protection.",
      "Firefighters should not silence or reset alarms before identifying the cause."
    ],
    "examTip": "System questions often test purpose and limitations."
  },
  {
    "id": "ch24-alarm",
    "chapter": "ch24",
    "focus": "Chapter 24 Alarm",
    "title": "Fire alarm systems",
    "listen": "The fire alarm control unit, also called FACP or FACU, manages initiating devices, notification appliances, and primary and backup power. Systems can be noncoded, coded, zoned, or addressable. Remote annunciators near entrances display information for arriving firefighters. FACUs should stay locked, and alarms should not be silenced or reset until the source is identified.",
    "mustKnow": [
      "FACU or FACP manages the fire alarm system.",
      "Zoned systems identify an area or zone.",
      "Addressable systems identify individual devices.",
      "Secondary power is required."
    ],
    "examTip": "Addressable means specific device; zoned means area."
  },
  {
    "id": "ch24-detectors",
    "chapter": "ch24",
    "focus": "Chapter 24 Detectors",
    "title": "Initiating and notification devices",
    "listen": "Initiating devices can be manual, automatic, or activated by suppression systems. Manual pull stations stay activated until reset. Automatic devices include smoke, heat, flame, gas, air-sampling, and carbon monoxide detectors. Notification appliances alert occupants using horns, bells, strobes, speakers, or other signals.",
    "mustKnow": [
      "Manual pull stations are human activated.",
      "Smoke, heat, flame, gas, air sampling, and CO detectors are automatic initiating devices.",
      "Notification appliances warn occupants.",
      "CO alarms are especially important in residences."
    ],
    "examTip": "Initiating starts the alarm; notification alerts people."
  },
  {
    "id": "ch24-sprinklers",
    "chapter": "ch24",
    "focus": "Chapter 24 Sprinklers",
    "title": "Suppression systems",
    "listen": "Suppression systems include automatic sprinklers, standpipes, fire pumps, commercial kitchen systems, clean-agent systems, foam systems, and special extinguishing systems. Sprinkler systems control or suppress fire, but firefighters must know system type and status. Water-based sprinkler systems may be wet, dry, preaction, or deluge. Control valves should be open and supervised.",
    "mustKnow": [
      "Sprinklers control or suppress fire.",
      "Wet, dry, preaction, and deluge are sprinkler types.",
      "Standpipes support hose operations in larger buildings.",
      "Control valves should be supervised and open."
    ],
    "examTip": "A closed sprinkler valve can defeat the system."
  },
  {
    "id": "ch24-smoke",
    "chapter": "ch24",
    "focus": "Chapter 24 Smoke",
    "title": "Smoke control systems",
    "listen": "Smoke control systems manage smoke movement to protect occupants and evacuation routes. They may use fans, dampers, stair pressurization, smoke barriers, or HVAC controls. Firefighters must coordinate with command before changing system settings because ventilation and smoke movement affect fire behavior and life safety.",
    "mustKnow": [
      "Smoke control protects evacuation paths.",
      "Stair pressurization can keep stairs tenable.",
      "Fans and dampers may control smoke movement.",
      "Coordinate system changes with command."
    ],
    "examTip": "Smoke control is about where smoke goes and whether people can get out."
  },
  {
    "id": "ch25-education",
    "chapter": "ch25",
    "focus": "Chapter 25 Education",
    "title": "Fire and life safety education",
    "listen": "Community risk reduction uses education to prevent deaths, injuries, and property damage. EDITH means Exit Drills in the Home. Families should have and practice an escape plan, know two ways out, sleep with doors closed, keep working smoke alarms, call the fire department after getting out, and meet at a designated outside location.",
    "mustKnow": [
      "EDITH is Exit Drills in the Home.",
      "Two ways out of each room matter.",
      "Working smoke alarms matter.",
      "Closed bedroom doors can improve survivability."
    ],
    "examTip": "EDITH questions usually ask home escape basics."
  },
  {
    "id": "ch25-prevention",
    "chapter": "ch25",
    "focus": "Chapter 25 Prevention",
    "title": "Fire safety versus prevention",
    "listen": "Fire safety keeps people safe if a fire occurs. Fire prevention reduces the number of fires in the community. Prevention messages can be built from NFIRS reports, census data, Vision 20/20, UL FSRI, PSEAG, Fire is Everyone\u2019s Fight, Safe Kids, CDC, Red Cross, and other resources.",
    "mustKnow": [
      "Fire safety is surviving when fire occurs.",
      "Fire prevention reduces fire occurrence.",
      "NFIRS and census data help target messages.",
      "Use current research-based messages."
    ],
    "examTip": "Safety helps during fire; prevention stops fires from starting."
  },
  {
    "id": "ch25-crr",
    "chapter": "ch25",
    "focus": "Chapter 25 Crr",
    "title": "The five Es of CRR",
    "listen": "CRR is a comprehensive approach to reduce emergency frequency and impact. The five Es are education, enforcement, engineering, economic incentives, and emergency response. Education is often the least expensive. Enforcement gives consequences through codes and laws. Engineering changes products or environments. Economic incentives reward safer choices. Emergency response reduces impact when events occur.",
    "mustKnow": [
      "Five Es: education, enforcement, engineering, economic incentives, emergency response.",
      "Enforcement is the teeth of the five Es.",
      "Codes are legally adopted rules.",
      "Fire codes set minimum fire safety requirements."
    ],
    "examTip": "The five Es keep coming back across chapters. Memorize them cold."
  },
  {
    "id": "ch25-tours",
    "chapter": "ch25",
    "focus": "Chapter 25 Tours",
    "title": "Station tours and home surveys",
    "listen": "Station tours can promote safety but must be supervised and appropriate for the audience. Firefighters should keep visitors out of hazardous areas, control apparatus movement, and use age-appropriate messages. Residential fire safety surveys identify hazards and reinforce smoke alarms, escape planning, cooking safety, heating safety, electrical safety, and special needs planning.",
    "mustKnow": [
      "Tours must be safe and supervised.",
      "Messages should fit the audience.",
      "Home surveys identify hazards and educate residents.",
      "Smoke alarms and escape plans are core survey topics."
    ],
    "examTip": "For tours and surveys, think safety plus education."
  },
  {
    "id": "ch25-preincident",
    "chapter": "ch25",
    "focus": "Chapter 25 Preincident",
    "title": "Preincident plans",
    "listen": "Preincident plans gather information about commercial properties and public locations before an emergency. Plans may include occupancy, construction, access, water supply, fire protection systems, hazards, utilities, floor plans, contacts, and special rescue needs. Information must be kept current because buildings, hazards, and occupants change.",
    "mustKnow": [
      "Preincident plans support faster safer operations.",
      "Include access, water, construction, hazards, and systems.",
      "Occupancy considerations matter.",
      "Plans must be updated."
    ],
    "examTip": "Preincident planning is prevention work that improves emergency response."
  },
  {
    "id": "ch26-anatomy",
    "chapter": "ch26",
    "focus": "Chapter 26 Anatomy",
    "title": "Vehicle anatomy",
    "listen": "Use standard vehicle terminology. Driver side is left; passenger side is right. Vehicle areas include engine compartment, firewall or bulkhead, passenger compartment or occupant cage, trunk, posts or pillars, rocker panels, dash reinforcement, and frames. A-, B-, and C-posts support the roof. Modern vehicles may use advanced high-strength steel, carbon fiber, laminated glass, tempered glass, unibody, body-over-frame, or space frame construction.",
    "mustKnow": [
      "Driver side equals left.",
      "Passenger side equals right.",
      "A-post is toward the front; B-post is between doors; C-post is behind rear doors.",
      "Know laminated versus tempered glass."
    ],
    "examTip": "Vehicle anatomy questions are usually vocabulary."
  },
  {
    "id": "ch26-power",
    "chapter": "ch26",
    "focus": "Chapter 26 Power",
    "title": "Vehicle power hazards",
    "listen": "Conventional and electric-drive vehicles usually have a 12-volt system, while electric-drive vehicles also have high-voltage batteries for propulsion. High-voltage cabling is commonly orange. Batteries can leak corrosive acid, release explosive gases, or retain charge even after shutdown. Approach modern vehicles as if alternative fuel until identified.",
    "mustKnow": [
      "Orange cabling usually means high voltage.",
      "Turn off ignition and disconnect low-voltage battery when appropriate.",
      "Move proximity keys at least 16 feet away.",
      "ERG can help identify hazards."
    ],
    "examTip": "Orange cable equals stop and think: high voltage."
  },
  {
    "id": "ch26-scene",
    "chapter": "ch26",
    "focus": "Chapter 26 Scene",
    "title": "Response, size-up, and surveys",
    "listen": "Position apparatus to protect the scene. Look for traffic, fire, fluids, downed wires, unstable vehicles, airbags, SRS hazards, hazardous materials, and ejected victims. Inner and outer surveys build the rescue picture. The inner survey checks the vehicle, victims, entry points, drive system, and stability from 3 to 5 feet away when possible. The outer survey checks the larger crash area for hazards and additional victims.",
    "mustKnow": [
      "Approach at 45 degrees when appropriate.",
      "Inner survey checks the vehicle and victims.",
      "Outer survey checks the wider scene.",
      "Withdraw from IDLH hazards until mitigated."
    ],
    "examTip": "Extrication starts with scene safety, not cutting metal."
  },
  {
    "id": "ch26-stabilize",
    "chapter": "ch26",
    "focus": "Chapter 26 Stabilize",
    "title": "Stabilization and incident action plan",
    "listen": "The incident action plan has primary access, secondary access, and emergency escape route. Stabilize vehicles in the position found to prevent movement. Primary stabilization allows medical access. Secondary stabilization supports later cutting, spreading, lifting, or displacement. Tools include step chocks, box cribs, wedges, struts, and ratchet straps.",
    "mustKnow": [
      "Primary access is Plan A for medical access.",
      "Secondary access is Plan B for victim removal.",
      "Emergency escape route protects rescuers and victim.",
      "Stabilization expands the base and lowers center of gravity."
    ],
    "examTip": "Try to make the vehicle stop moving before making it move apart."
  },
  {
    "id": "ch26-access",
    "chapter": "ch26",
    "focus": "Chapter 26 Access",
    "title": "Access, disentanglement, and termination",
    "listen": "Try before you pry: attempt doors first. If glass must be removed, protect the victim and break or cut the farthest window when possible. Create purchase points and force doors when needed. Disentanglement removes vehicle parts trapping the victim, such as seats, glass, steering wheel, dashboard, or roof. Victim removal should be directed by one person with clear commands. Termination includes scene safety, equipment inventory, cleaning, service, and awareness of delayed hazards such as high-voltage battery fires.",
    "mustKnow": [
      "Try doors before forcing them.",
      "Protect victims from glass and sharp edges.",
      "Common disentanglement includes seat, glass, steering wheel, dash, and roof.",
      "Do not abandon scene safety after victim removal."
    ],
    "examTip": "Plan A gets care in. Plan B gets the victim out."
  },
  {
    "id": "ems-precautions",
    "chapter": "ems",
    "focus": "EMS Precautions",
    "title": "Infectious disease and standard precautions",
    "listen": "Firefighters can be exposed to infectious disease through blood and other potentially infectious materials, airborne droplets, and direct contact. Bloodborne pathogens include HIV, hepatitis B, and hepatitis C. Airborne droplet diseases include COVID-19, influenza, TB, whooping cough, and SARS. Direct contact concerns include MRSA. Standard precautions mean treating blood and body fluids as potentially infectious and using PPE every time risk exists.",
    "mustKnow": [
      "Wear approved non-latex gloves when handling victims.",
      "Change gloves between victims.",
      "Wash hands after glove removal.",
      "Use N95, eye protection, or face shield when splatter or droplets are possible."
    ],
    "examTip": "Standard precautions are automatic, not optional."
  },
  {
    "id": "ems-decon",
    "chapter": "ems",
    "focus": "EMS Decon",
    "title": "Decontamination and waste",
    "listen": "Blood or OPIM spills must be cleaned by trained personnel using PPE and disinfectant. Decontamination may use one part bleach to ten parts water or an EPA-registered tuberculocidal disinfectant, with proper contact time. Do not pick up contaminated sharps by hand. Dripping soft items go in red biohazard bags; sharps go in biohazard sharps containers.",
    "mustKnow": [
      "Use PPE during cleanup.",
      "Bleach solution ratio is 1 to 10.",
      "Let disinfectant stand for the required contact time.",
      "Sharps go in sharps containers."
    ],
    "examTip": "Sharps questions are simple: never pick them up with bare hands."
  },
  {
    "id": "ems-assessment",
    "chapter": "ems",
    "focus": "EMS Assessment",
    "title": "Initial assessment",
    "listen": "After confirming scene safety, check responsiveness and normal breathing. Identify yourself and ask if help is needed. If the scene is unsafe, request appropriate resources. If it is safe for you but not the victim, move the victim to safety. If the victim is unresponsive, place them on a firm flat surface, support head and neck if trauma is suspected, and check breathing.",
    "mustKnow": [
      "Scene safety comes first.",
      "Check responsiveness and breathing.",
      "Call for resources beyond your ability.",
      "Move unsafe victims only when needed for safety."
    ],
    "examTip": "Medical care starts with scene safety and initial assessment."
  },
  {
    "id": "ems-cpr",
    "chapter": "ems",
    "focus": "EMS Cpr",
    "title": "CPR, AED, and recovery position",
    "listen": "If a victim is unresponsive and not breathing normally, begin hands-only CPR and use an AED when available. Brain damage can begin within 4 to 6 minutes, and damage may become irreversible after 8 to 10 minutes. Stop CPR only if the victim begins breathing or moving, trained help takes over, a physician orders you to stop, you are too exhausted, or continuing puts people at risk. If an unresponsive victim is breathing and has no trauma, place them in the recovery position.",
    "mustKnow": [
      "Cardiac arrest needs CPR.",
      "AED analyzes rhythm and advises shock when appropriate.",
      "Stop CPR only for accepted reasons.",
      "Recovery position helps keep the airway open."
    ],
    "examTip": "Do not stop CPR just because ribs may be injured."
  },
  {
    "id": "ems-bleeding",
    "chapter": "ems",
    "focus": "EMS Bleeding",
    "title": "Bleeding control and shock",
    "listen": "Firefighters must rapidly identify life-threatening bleeding by looking and feeling from head to toe, including arms, legs, neck, armpits, and groin. Life-threatening bleeding may flow continuously, pump, or pool. Control external bleeding with direct pressure, wound packing when appropriate, and tourniquets for severe arm or leg bleeding not controlled by pressure. Shock is circulatory failure and may show confusion, anxiety, cold clammy skin, rapid breathing, weak pulse, delayed capillary refill, nausea, weakness, thirst, and mental-status changes.",
    "mustKnow": [
      "Use direct continuous pressure first.",
      "Pack deep wounds when appropriate, but not chest or abdomen.",
      "Tourniquets are for severe extremity bleeding not controlled by pressure.",
      "Treat shock by positioning, maintaining temperature, and giving nothing by mouth."
    ],
    "examTip": "Bleeding control is direct pressure, pack, tourniquet. Keep it in that order."
  }
];

const addedChapterQuizQuestions = [
  {
    "chapter": "ch17",
    "tag": "Chapter 17",
    "q": "What is the difference between search and rescue?",
    "choices": [
      "Search locates victims and rescue removes them",
      "Search always happens after overhaul",
      "Rescue means checking hydrants",
      "Search only applies outdoors"
    ],
    "answer": 0,
    "why": "Search is finding victims; rescue is removing them from danger."
  },
  {
    "chapter": "ch17",
    "tag": "Chapter 17",
    "q": "What should firefighters never assume about a building?",
    "choices": [
      "That it is unoccupied",
      "That it has no doors",
      "That it has no windows",
      "That ventilation is complete"
    ],
    "answer": 0,
    "why": "The outline stresses never assuming a building is unoccupied."
  },
  {
    "chapter": "ch17",
    "tag": "Chapter 17",
    "q": "Who decides if it is safe to enter for search?",
    "choices": [
      "The incident commander",
      "The newest firefighter alone",
      "A bystander",
      "The victim"
    ],
    "answer": 0,
    "why": "The IC manages the risk and determines if entry is appropriate."
  },
  {
    "chapter": "ch17",
    "tag": "Chapter 17",
    "q": "Which occupants are in greater danger?",
    "choices": [
      "Those close to the fire, above it, or in the flow path",
      "Those outside at the mailbox",
      "Those already with EMS",
      "Those in an uninvolved exposure with no smoke"
    ],
    "answer": 0,
    "why": "Location near fire and flow path drives search priority."
  },
  {
    "chapter": "ch17",
    "tag": "Chapter 17",
    "q": "How fast should a primary search generally be completed according to the outline?",
    "choices": [
      "15 minutes or less",
      "One hour",
      "After all overhaul",
      "Only after reports are written"
    ],
    "answer": 0,
    "why": "The outline says primary search is completed in 15 minutes or less."
  },
  {
    "chapter": "ch17",
    "tag": "Chapter 17",
    "q": "What does O-VEIS stand for?",
    "choices": [
      "Oriented, vent, enter, isolate, search",
      "Open, ventilate, evacuate, inspect, salvage",
      "Overhaul, vent, enter, investigate, stabilize",
      "Operate, verify, exit, identify, secure"
    ],
    "answer": 0,
    "why": "O-VEIS is oriented-vent-enter-isolate-search."
  },
  {
    "chapter": "ch17",
    "tag": "Chapter 17",
    "q": "Why wear SCBA during secondary search?",
    "choices": [
      "CO, collapse, and rekindle hazards may remain",
      "It makes documentation easier",
      "It replaces the radio",
      "It silences alarms"
    ],
    "answer": 0,
    "why": "Secondary search can still contain toxic gases and structural hazards."
  },
  {
    "chapter": "ch17",
    "tag": "Chapter 17",
    "q": "What must search partners maintain?",
    "choices": [
      "Direct visual, voice, or physical contact",
      "Complete separation",
      "Radio silence",
      "No escape route"
    ],
    "answer": 0,
    "why": "Team integrity is essential during search."
  },
  {
    "chapter": "ch17",
    "tag": "Chapter 17",
    "q": "What rescue method uses a strong chair?",
    "choices": [
      "Two-person chair carry",
      "Blanket drag",
      "O-VEIS",
      "Standard search"
    ],
    "answer": 0,
    "why": "The chair carry uses a chair to move a victim through doors, corridors, or stairs."
  },
  {
    "chapter": "ch17",
    "tag": "Chapter 17",
    "q": "When can shelter-in-place be considered?",
    "choices": [
      "When occupants are conscious and protected from the fire",
      "Whenever victims are unconscious in the fire room",
      "Only after CPR starts",
      "Only outside the building"
    ],
    "answer": 0,
    "why": "Shelter-in-place can be appropriate in protected areas away from the fire."
  },
  {
    "chapter": "ch18",
    "tag": "Chapter 18",
    "q": "What does salvage mainly try to prevent?",
    "choices": [
      "Secondary damage from smoke, water, and suppression work",
      "Radio problems",
      "All dispatch delays",
      "Fuel use in apparatus"
    ],
    "answer": 0,
    "why": "Salvage limits secondary loss."
  },
  {
    "chapter": "ch18",
    "tag": "Chapter 18",
    "q": "What is the best way to prevent water damage?",
    "choices": [
      "Use only enough water to cool and knock down the fire",
      "Flow every nozzle continuously",
      "Shut sprinklers before checking the fire",
      "Open every pipe"
    ],
    "answer": 0,
    "why": "The outline says limiting unnecessary water is the best prevention."
  },
  {
    "chapter": "ch18",
    "tag": "Chapter 18",
    "q": "Who should order sprinkler shutdown?",
    "choices": [
      "The incident commander",
      "A bystander",
      "The newest firefighter alone",
      "The building owner only"
    ],
    "answer": 0,
    "why": "The IC gives the order, and not until the fire is extinguished."
  },
  {
    "chapter": "ch18",
    "tag": "Chapter 18",
    "q": "Which valve has an indicator that reads OPEN or SHUT?",
    "choices": [
      "Post indicator valve",
      "Seat carry valve",
      "Halligan valve",
      "TIC valve"
    ],
    "answer": 0,
    "why": "A PIV shows open or shut."
  },
  {
    "chapter": "ch18",
    "tag": "Chapter 18",
    "q": "What is a spotlight?",
    "choices": [
      "A narrow concentrated beam",
      "A wide diffuse beam",
      "A sprinkler wedge",
      "A salvage cover"
    ],
    "answer": 0,
    "why": "Spotlights project a narrow concentrated beam."
  },
  {
    "chapter": "ch18",
    "tag": "Chapter 18",
    "q": "What is a floodlight?",
    "choices": [
      "A diffuse light over a wide area",
      "A seat carry",
      "A water chute",
      "A radio report"
    ],
    "answer": 0,
    "why": "Floodlights spread light over a broad area."
  },
  {
    "chapter": "ch18",
    "tag": "Chapter 18",
    "q": "What do salvage covers protect?",
    "choices": [
      "Furniture and contents",
      "SCBA cylinders only",
      "Radio channels",
      "Hydrant threads only"
    ],
    "answer": 0,
    "why": "Salvage covers protect contents from damage."
  },
  {
    "chapter": "ch18",
    "tag": "Chapter 18",
    "q": "What do floor runners protect?",
    "choices": [
      "Carpets and hardwood floors",
      "Only roof trusses",
      "Only ladders",
      "Only dispatch records"
    ],
    "answer": 0,
    "why": "Floor runners protect floors from water, debris, boots, and equipment."
  },
  {
    "chapter": "ch18",
    "tag": "Chapter 18",
    "q": "When is fire considered fully extinguished?",
    "choices": [
      "After overhaul is complete",
      "As soon as smoke is visible",
      "Before the first hose line operates",
      "When the alarm is reset"
    ],
    "answer": 0,
    "why": "Overhaul confirms hidden fire is extinguished."
  },
  {
    "chapter": "ch18",
    "tag": "Chapter 18",
    "q": "Why protect the area of origin during overhaul?",
    "choices": [
      "It may contain fire-cause evidence",
      "It is always safe storage",
      "It never needs inspection",
      "It prevents CPR"
    ],
    "answer": 0,
    "why": "Evidence can be damaged if firefighters disturb the origin area unnecessarily."
  },
  {
    "chapter": "ch19",
    "tag": "Chapter 19",
    "q": "What is risk-benefit analysis?",
    "choices": [
      "Comparing possible benefits with probability and severity of harm",
      "Choosing the fastest route to the station",
      "Calculating fuel usage",
      "Resetting an alarm panel"
    ],
    "answer": 0,
    "why": "It is a decision tool for comparing action benefits with risk."
  },
  {
    "chapter": "ch19",
    "tag": "Chapter 19",
    "q": "Which phrase matches firefighter survival risk guidance?",
    "choices": [
      "Risk a lot to save a lot",
      "Risk everything for property already lost",
      "Never evaluate conditions",
      "Always enter alone"
    ],
    "answer": 0,
    "why": "Risk level should match savable life or property."
  },
  {
    "chapter": "ch19",
    "tag": "Chapter 19",
    "q": "Which is a direct hazard?",
    "choices": [
      "Heat or smoke",
      "A meal schedule",
      "A clean hose bed",
      "A training calendar"
    ],
    "answer": 0,
    "why": "Heat and smoke can cause immediate harm."
  },
  {
    "chapter": "ch19",
    "tag": "Chapter 19",
    "q": "Which is an indirect hazard?",
    "choices": [
      "Fatigue",
      "A hydrant cap",
      "A salvage cover",
      "A badge label"
    ],
    "answer": 0,
    "why": "Fatigue can indirectly harm firefighters."
  },
  {
    "chapter": "ch19",
    "tag": "Chapter 19",
    "q": "What can wind change?",
    "choices": [
      "Fire flow path and intensity",
      "The chapter number",
      "The CPR hand position",
      "The name of a valve"
    ],
    "answer": 0,
    "why": "Wind can alter flow path and fire intensity."
  },
  {
    "chapter": "ch19",
    "tag": "Chapter 19",
    "q": "What should a firefighter do as soon as they think they are in danger?",
    "choices": [
      "Declare a mayday",
      "Wait until out of air",
      "Turn off the radio",
      "Remove PPE"
    ],
    "answer": 0,
    "why": "The outline says declare mayday as soon as you think you are in danger."
  },
  {
    "chapter": "ch19",
    "tag": "Chapter 19",
    "q": "What does crew integrity require?",
    "choices": [
      "Team members stay together and know each other\u2019s location and condition",
      "Everyone searches alone",
      "One member turns off the radio",
      "Members split without telling command"
    ],
    "answer": 0,
    "why": "Crew integrity keeps the team oriented to one another."
  },
  {
    "chapter": "ch19",
    "tag": "Chapter 19",
    "q": "What should firefighters continuously monitor?",
    "choices": [
      "Air supply, location, and fire conditions",
      "Only the wall color",
      "Only the apparatus paint",
      "Only the station clock"
    ],
    "answer": 0,
    "why": "Air, location, and conditions are core survival awareness items."
  },
  {
    "chapter": "ch19",
    "tag": "Chapter 19",
    "q": "What is one RIC priority?",
    "choices": [
      "Provide breathing air to a firefighter in trouble",
      "Write public education flyers",
      "Inspect restaurants",
      "Choose fire code editions"
    ],
    "answer": 0,
    "why": "RIC may need to supply air and remove a firefighter."
  },
  {
    "chapter": "ch19",
    "tag": "Chapter 19",
    "q": "When should crews retreat?",
    "choices": [
      "Before deteriorating conditions can harm them",
      "Only after collapse occurs",
      "Never",
      "Only after all reports are written"
    ],
    "answer": 0,
    "why": "Retreat before conditions trap or harm you."
  },
  {
    "chapter": "ch20",
    "tag": "Chapter 20",
    "q": "What is the goal of firefighter rehab?",
    "choices": [
      "Restore members so they can work safely or be removed from duty",
      "Punish tired firefighters",
      "Replace incident command",
      "Avoid EMS monitoring"
    ],
    "answer": 0,
    "why": "Rehab supports safe performance and health."
  },
  {
    "chapter": "ch20",
    "tag": "Chapter 20",
    "q": "What does PPE do besides protect firefighters?",
    "choices": [
      "Traps body heat and adds weight",
      "Cools the body automatically",
      "Eliminates dehydration",
      "Replaces rehab"
    ],
    "answer": 0,
    "why": "PPE traps heat and can weigh 40 pounds or more."
  },
  {
    "chapter": "ch20",
    "tag": "Chapter 20",
    "q": "What is dehydration?",
    "choices": [
      "Fluid loss greater than fluid intake",
      "Too much radio traffic",
      "A type of sprinkler valve",
      "A search pattern"
    ],
    "answer": 0,
    "why": "Dehydration happens when the body loses more fluid than it takes in."
  },
  {
    "chapter": "ch20",
    "tag": "Chapter 20",
    "q": "What can dehydration reduce?",
    "choices": [
      "Strength, endurance, and judgment",
      "Only helmet color",
      "Only hose diameter",
      "Only ladder length"
    ],
    "answer": 0,
    "why": "The outline lists reduced strength, endurance, and mental judgment."
  },
  {
    "chapter": "ch20",
    "tag": "Chapter 20",
    "q": "Minimum self-rehab should occur after how many SCBA cylinders?",
    "choices": [
      "One",
      "Five",
      "Ten",
      "None"
    ],
    "answer": 0,
    "why": "One depleted SCBA cylinder triggers rehab."
  },
  {
    "chapter": "ch20",
    "tag": "Chapter 20",
    "q": "How long is minimum self-rehab?",
    "choices": [
      "20 minutes",
      "2 minutes",
      "90 seconds",
      "3 hours"
    ],
    "answer": 0,
    "why": "The outline says at least 20 minutes."
  },
  {
    "chapter": "ch20",
    "tag": "Chapter 20",
    "q": "After how much intense SCBA work is rehab needed?",
    "choices": [
      "40 minutes",
      "5 minutes",
      "3 hours",
      "Only after overhaul reports"
    ],
    "answer": 0,
    "why": "Forty minutes of intense SCBA work is a trigger."
  },
  {
    "chapter": "ch20",
    "tag": "Chapter 20",
    "q": "What should a rehab area avoid?",
    "choices": [
      "Smoke, traffic, exhaust, and operational hazards",
      "Shade",
      "Seating",
      "Medical monitoring"
    ],
    "answer": 0,
    "why": "Rehab should be in a safe clean area."
  },
  {
    "chapter": "ch20",
    "tag": "Chapter 20",
    "q": "What is pre-habilitation?",
    "choices": [
      "Maintaining readiness before the call",
      "A type of hydrant wrench",
      "A rescue drag",
      "A smoke detector"
    ],
    "answer": 0,
    "why": "Pre-habilitation is readiness through hydration, nutrition, rest, and clothing."
  },
  {
    "chapter": "ch20",
    "tag": "Chapter 20",
    "q": "Who should report symptoms during rehab?",
    "choices": [
      "The firefighter experiencing them",
      "Nobody",
      "Only civilians",
      "Only dispatch"
    ],
    "answer": 0,
    "why": "Members must report concerning symptoms so they can be evaluated."
  },
  {
    "chapter": "ch21",
    "tag": "Chapter 21",
    "q": "What is the head of a wildland fire?",
    "choices": [
      "The fastest-moving edge",
      "The area near the origin",
      "A burned island",
      "A water source"
    ],
    "answer": 0,
    "why": "The head is the traveling edge or most rapidly moving area."
  },
  {
    "chapter": "ch21",
    "tag": "Chapter 21",
    "q": "What is the heel of a wildland fire?",
    "choices": [
      "Area near the origin",
      "Fastest moving edge",
      "Unburned fuel on three sides",
      "A spot fire"
    ],
    "answer": 0,
    "why": "The heel or rear is close to the area of origin."
  },
  {
    "chapter": "ch21",
    "tag": "Chapter 21",
    "q": "What is a spot fire?",
    "choices": [
      "A fire starting outside the main perimeter",
      "A safe zone",
      "A control valve",
      "A roof collapse"
    ],
    "answer": 0,
    "why": "Spot fires ignite outside the main fire perimeter."
  },
  {
    "chapter": "ch21",
    "tag": "Chapter 21",
    "q": "What are the three major wildland fire behavior factors?",
    "choices": [
      "Fuel, weather, and topography",
      "Water, radios, and reports",
      "PPE, salvage, and CPR"
    ],
    "answer": 0,
    "why": "The wildland fire triangle is fuel, weather, and topography."
  },
  {
    "chapter": "ch21",
    "tag": "Chapter 21",
    "q": "What is rate of spread?",
    "choices": [
      "Speed of the flaming front",
      "Weight of PPE",
      "Amount of hose carried",
      "Number of firefighters on duty"
    ],
    "answer": 0,
    "why": "ROS is the speed at which the flaming front moves."
  },
  {
    "chapter": "ch21",
    "tag": "Chapter 21",
    "q": "One chain equals how many feet?",
    "choices": [
      "66 feet",
      "10 feet",
      "100 feet",
      "5280 feet"
    ],
    "answer": 0,
    "why": "The outline states one chain equals 66 feet."
  },
  {
    "chapter": "ch21",
    "tag": "Chapter 21",
    "q": "Which influence is especially powerful and dangerous in wildland fire behavior?",
    "choices": [
      "Weather",
      "Paint color",
      "Station location",
      "Report format"
    ],
    "answer": 0,
    "why": "Weather can rapidly change wildland conditions."
  },
  {
    "chapter": "ch21",
    "tag": "Chapter 21",
    "q": "What does LCES stand for?",
    "choices": [
      "Lookouts, communications, escape routes, safety zones",
      "Ladders, cans, engines, sprinklers",
      "Lift, carry, exit, salvage"
    ],
    "answer": 0,
    "why": "LCES is the wildland safety system."
  },
  {
    "chapter": "ch21",
    "tag": "Chapter 21",
    "q": "What is an anchor point used for?",
    "choices": [
      "To prevent a fireline from being outflanked",
      "To silence an alarm panel",
      "To perform CPR"
    ],
    "answer": 0,
    "why": "Anchor points help keep control lines secure."
  },
  {
    "chapter": "ch21",
    "tag": "Chapter 21",
    "q": "What does WUI mean?",
    "choices": [
      "Wildland/urban interface",
      "Water utility inspection",
      "Wet unprotected interior"
    ],
    "answer": 0,
    "why": "WUI is where wildland fuels and structures meet."
  },
  {
    "chapter": "ch22",
    "tag": "Chapter 22",
    "q": "What does ICS provide?",
    "choices": [
      "Standard approach, structure, terminology, and procedures",
      "Only a payroll system",
      "Only radio repairs"
    ],
    "answer": 0,
    "why": "ICS standardizes incident management."
  },
  {
    "chapter": "ch22",
    "tag": "Chapter 22",
    "q": "Who manages all aspects of an incident?",
    "choices": [
      "Incident commander",
      "Only the dispatcher",
      "Only the building owner"
    ],
    "answer": 0,
    "why": "The IC is responsible for incident management."
  },
  {
    "chapter": "ch22",
    "tag": "Chapter 22",
    "q": "When is unified command used?",
    "choices": [
      "When multiple agencies share jurisdiction or responsibility",
      "For every single-engine trash fire only",
      "Only during station tours"
    ],
    "answer": 0,
    "why": "Unified command creates shared objectives among agencies."
  },
  {
    "chapter": "ch22",
    "tag": "Chapter 22",
    "q": "ICS is part of what national model?",
    "choices": [
      "NIMS",
      "CPAT",
      "EDITH"
    ],
    "answer": 0,
    "why": "The chapter identifies ICS as part of NIMS."
  },
  {
    "chapter": "ch22",
    "tag": "Chapter 22",
    "q": "What is a division in ICS usually based on?",
    "choices": [
      "Geographic area",
      "Only a task function",
      "Only EMS level"
    ],
    "answer": 0,
    "why": "Divisions are geographic."
  },
  {
    "chapter": "ch22",
    "tag": "Chapter 22",
    "q": "What is a group in ICS usually based on?",
    "choices": [
      "Function or task",
      "Only a floor number",
      "Only a street address"
    ],
    "answer": 0,
    "why": "Groups perform functions."
  },
  {
    "chapter": "ch22",
    "tag": "Chapter 22",
    "q": "What should happen during transfer of command?",
    "choices": [
      "A briefing on conditions, strategy, assignments, resources, and hazards",
      "Only a handshake with no information",
      "Immediate silence on the radio"
    ],
    "answer": 0,
    "why": "Transfer requires a meaningful situation briefing."
  },
  {
    "chapter": "ch22",
    "tag": "Chapter 22",
    "q": "What should initial command identify?",
    "choices": [
      "Who has command and where command is located",
      "Only the lunch order",
      "Only salvage cover size"
    ],
    "answer": 0,
    "why": "Command must be clearly established and located."
  },
  {
    "chapter": "ch22",
    "tag": "Chapter 22",
    "q": "What do incident reports document?",
    "choices": [
      "Actions, resources, injuries, losses, and required details",
      "Only the weather forecast",
      "Only personal opinions"
    ],
    "answer": 0,
    "why": "Reports are the official incident record."
  },
  {
    "chapter": "ch22",
    "tag": "Chapter 22",
    "q": "What does crew resource management encourage?",
    "choices": [
      "Communication, situational awareness, teamwork, and speaking up",
      "Freelancing",
      "Ignoring hazards"
    ],
    "answer": 0,
    "why": "CRM improves safety through team communication."
  },
  {
    "chapter": "ch24",
    "tag": "Chapter 24",
    "q": "Which is a fire protection system category?",
    "choices": [
      "Fire alarm system",
      "Seat carry system",
      "CPAT system"
    ],
    "answer": 0,
    "why": "Fire alarm systems are one of the major categories."
  },
  {
    "chapter": "ch24",
    "tag": "Chapter 24",
    "q": "What does FACU or FACP manage?",
    "choices": [
      "The fire alarm system",
      "Only the fire hose",
      "Only the ladder company"
    ],
    "answer": 0,
    "why": "The fire alarm control unit manages alarm devices, power, and signals."
  },
  {
    "chapter": "ch24",
    "tag": "Chapter 24",
    "q": "What does an addressable alarm system identify?",
    "choices": [
      "Individual initiating devices or appliances",
      "Only the weather",
      "Only the city"
    ],
    "answer": 0,
    "why": "Addressable systems assign numbers to individual devices or appliances."
  },
  {
    "chapter": "ch24",
    "tag": "Chapter 24",
    "q": "Where are remote annunciators commonly located?",
    "choices": [
      "Near building entrances",
      "Under every tire",
      "Inside SCBA cylinders"
    ],
    "answer": 0,
    "why": "Annunciators near entrances help arriving firefighters read system information."
  },
  {
    "chapter": "ch24",
    "tag": "Chapter 24",
    "q": "When should alarms be silenced or reset?",
    "choices": [
      "After the source has been identified",
      "Immediately on arrival no matter what",
      "Before anyone checks the panel"
    ],
    "answer": 0,
    "why": "Do not silence or reset until the source is identified."
  },
  {
    "chapter": "ch24",
    "tag": "Chapter 24",
    "q": "Which is an automatic initiating device?",
    "choices": [
      "Smoke detector",
      "Salvage cover",
      "Pike pole"
    ],
    "answer": 0,
    "why": "Smoke detectors automatically initiate alarms when smoke is detected."
  },
  {
    "chapter": "ch24",
    "tag": "Chapter 24",
    "q": "What is a manual pull station?",
    "choices": [
      "A manual alarm initiating device",
      "A sprinkler valve wrench",
      "A hose load"
    ],
    "answer": 0,
    "why": "A person activates a manual pull station."
  },
  {
    "chapter": "ch24",
    "tag": "Chapter 24",
    "q": "Which is a water-based sprinkler type?",
    "choices": [
      "Wet pipe",
      "Dry radio",
      "Search rope"
    ],
    "answer": 0,
    "why": "Wet pipe is a sprinkler system type."
  },
  {
    "chapter": "ch24",
    "tag": "Chapter 24",
    "q": "What should sprinkler control valves normally be?",
    "choices": [
      "Open and supervised",
      "Hidden and closed",
      "Removed from service"
    ],
    "answer": 0,
    "why": "Valves must be open and monitored for system readiness."
  },
  {
    "chapter": "ch24",
    "tag": "Chapter 24",
    "q": "What do smoke control systems manage?",
    "choices": [
      "Movement of smoke",
      "Fuel level in chainsaws",
      "CPAT scoring"
    ],
    "answer": 0,
    "why": "Smoke control systems manage smoke movement for life safety."
  },
  {
    "chapter": "ch25",
    "tag": "Chapter 25",
    "q": "What does EDITH stand for?",
    "choices": [
      "Exit Drills in the Home",
      "Emergency Dispatch in the Hall",
      "Engine Deployment in the Home"
    ],
    "answer": 0,
    "why": "EDITH means Exit Drills in the Home."
  },
  {
    "chapter": "ch25",
    "tag": "Chapter 25",
    "q": "How many escape routes should each room have when possible?",
    "choices": [
      "At least two",
      "Exactly one",
      "None"
    ],
    "answer": 0,
    "why": "Home escape planning stresses two ways out."
  },
  {
    "chapter": "ch25",
    "tag": "Chapter 25",
    "q": "When should the fire department be called in a home fire plan?",
    "choices": [
      "After exiting the residence",
      "Before waking others only",
      "After going back inside"
    ],
    "answer": 0,
    "why": "Get out first, then ensure the fire department is called."
  },
  {
    "chapter": "ch25",
    "tag": "Chapter 25",
    "q": "What is fire safety?",
    "choices": [
      "Keeping people safe if a fire occurs",
      "Only reducing firefighter payroll",
      "Only washing apparatus"
    ],
    "answer": 0,
    "why": "Fire safety focuses on survival if fire occurs."
  },
  {
    "chapter": "ch25",
    "tag": "Chapter 25",
    "q": "What is fire prevention?",
    "choices": [
      "Reducing the number of fires",
      "Only carrying victims",
      "Only resetting alarms"
    ],
    "answer": 0,
    "why": "Prevention reduces fire occurrence."
  },
  {
    "chapter": "ch25",
    "tag": "Chapter 25",
    "q": "What are the five Es of CRR?",
    "choices": [
      "Education, enforcement, engineering, economic incentives, emergency response",
      "Engines, elevators, exits, EMS, extinguishers",
      "Entry, escape, exposure, overhaul, oxygen"
    ],
    "answer": 0,
    "why": "Those are the five CRR categories."
  },
  {
    "chapter": "ch25",
    "tag": "Chapter 25",
    "q": "Which E is described as the teeth of the five Es?",
    "choices": [
      "Enforcement",
      "Education",
      "Economic incentives"
    ],
    "answer": 0,
    "why": "Enforcement uses codes, laws, fees, or fines."
  },
  {
    "chapter": "ch25",
    "tag": "Chapter 25",
    "q": "What is a code?",
    "choices": [
      "Legally adopted rules",
      "A hose drag event",
      "A type of rescue carry"
    ],
    "answer": 0,
    "why": "Codes are legally adopted rules with minimum requirements."
  },
  {
    "chapter": "ch25",
    "tag": "Chapter 25",
    "q": "What should station tours be?",
    "choices": [
      "Safe, supervised, and audience-appropriate",
      "Unsupervised around apparatus",
      "Focused on dangerous shortcuts"
    ],
    "answer": 0,
    "why": "Tours promote safety only when controlled and appropriate."
  },
  {
    "chapter": "ch25",
    "tag": "Chapter 25",
    "q": "Why keep preincident plans current?",
    "choices": [
      "Buildings, hazards, and occupants change",
      "Because reports never matter",
      "Because alarms reset themselves"
    ],
    "answer": 0,
    "why": "Plans are useful only when current."
  },
  {
    "chapter": "ch26",
    "tag": "Chapter 26",
    "q": "Which side is the driver side?",
    "choices": [
      "Left side",
      "Right side",
      "Rear only"
    ],
    "answer": 0,
    "why": "Driver side is the left side."
  },
  {
    "chapter": "ch26",
    "tag": "Chapter 26",
    "q": "Which post is closest to the front of the vehicle?",
    "choices": [
      "A-post",
      "B-post",
      "C-post"
    ],
    "answer": 0,
    "why": "A-post is the front pillar."
  },
  {
    "chapter": "ch26",
    "tag": "Chapter 26",
    "q": "What type of glass is usually in windshields?",
    "choices": [
      "Laminated safety glass",
      "Tempered only",
      "No glass"
    ],
    "answer": 0,
    "why": "Windshields usually use laminated safety glass."
  },
  {
    "chapter": "ch26",
    "tag": "Chapter 26",
    "q": "What color often identifies high-voltage vehicle cabling?",
    "choices": [
      "Orange",
      "White",
      "Clear"
    ],
    "answer": 0,
    "why": "The outline lists orange for more than 60 volts."
  },
  {
    "chapter": "ch26",
    "tag": "Chapter 26",
    "q": "How far should proximity keys be moved from the vehicle?",
    "choices": [
      "At least 16 feet",
      "1 foot",
      "3 inches"
    ],
    "answer": 0,
    "why": "Move proximity keys at least 16 feet away."
  },
  {
    "chapter": "ch26",
    "tag": "Chapter 26",
    "q": "What should rescuers do before touching a vehicle when possible?",
    "choices": [
      "Determine it is safe and stabilize or immobilize it",
      "Immediately cut every post",
      "Stand in front of airbags"
    ],
    "answer": 0,
    "why": "Scene safety and stabilization come first."
  },
  {
    "chapter": "ch26",
    "tag": "Chapter 26",
    "q": "What does the inner survey identify?",
    "choices": [
      "Vehicle drive system, victims, entrapment, access points, and stability",
      "Only station staffing",
      "Only weather history"
    ],
    "answer": 0,
    "why": "The inner survey checks vehicle and victim details."
  },
  {
    "chapter": "ch26",
    "tag": "Chapter 26",
    "q": "What are the three parts of the incident action plan?",
    "choices": [
      "Primary access, secondary access, emergency escape route",
      "Salvage, overhaul, public education",
      "CPR, AED, DNR"
    ],
    "answer": 0,
    "why": "The IAP for extrication includes those three parts."
  },
  {
    "chapter": "ch26",
    "tag": "Chapter 26",
    "q": "What does try before you pry mean?",
    "choices": [
      "Try to open doors before forcing them",
      "Always use hydraulic tools first",
      "Never check handles"
    ],
    "answer": 0,
    "why": "Attempt normal access before destructive access."
  },
  {
    "chapter": "ch26",
    "tag": "Chapter 26",
    "q": "What should happen during victim removal?",
    "choices": [
      "One person directs with clear commands",
      "Everyone gives conflicting orders",
      "No plan is needed"
    ],
    "answer": 0,
    "why": "Victim removal should be coordinated and clearly commanded."
  },
  {
    "chapter": "ems",
    "tag": "EMS",
    "q": "Which are common firefighter infectious exposure routes?",
    "choices": [
      "Blood or OPIM, airborne droplets, and direct contact",
      "Only loud noises",
      "Only heat stress"
    ],
    "answer": 0,
    "why": "The appendix lists blood/body fluids, droplets, and direct contact."
  },
  {
    "chapter": "ems",
    "tag": "EMS",
    "q": "Which is a bloodborne pathogen?",
    "choices": [
      "Hepatitis B",
      "Influenza",
      "MRSA"
    ],
    "answer": 0,
    "why": "Hepatitis B is bloodborne."
  },
  {
    "chapter": "ems",
    "tag": "EMS",
    "q": "Which is spread by airborne droplets?",
    "choices": [
      "Influenza",
      "HIV",
      "Hepatitis C"
    ],
    "answer": 0,
    "why": "Influenza is listed with droplet-spread diseases."
  },
  {
    "chapter": "ems",
    "tag": "EMS",
    "q": "What should you do after removing gloves?",
    "choices": [
      "Wash hands with soap and warm water",
      "Recap needles",
      "Skip cleaning"
    ],
    "answer": 0,
    "why": "Handwashing after glove removal is standard precaution practice."
  },
  {
    "chapter": "ems",
    "tag": "EMS",
    "q": "What bleach ratio is listed for decontamination?",
    "choices": [
      "1 part bleach to 10 parts water",
      "10 parts bleach to 1 part water",
      "No disinfectant"
    ],
    "answer": 0,
    "why": "The appendix lists 1:10 bleach solution."
  },
  {
    "chapter": "ems",
    "tag": "EMS",
    "q": "Where do contaminated sharps go?",
    "choices": [
      "Biohazard-marked sharps container",
      "Regular soft trash bag",
      "A pocket"
    ],
    "answer": 0,
    "why": "Sharps require a marked sharps container."
  },
  {
    "chapter": "ems",
    "tag": "EMS",
    "q": "What comes first in initial assessment?",
    "choices": [
      "Determine scene safety and victim needs",
      "Apply a tourniquet to everyone",
      "Reset a fire alarm"
    ],
    "answer": 0,
    "why": "Scene safety and determining care needs begin assessment."
  },
  {
    "chapter": "ems",
    "tag": "EMS",
    "q": "When should hands-only CPR begin?",
    "choices": [
      "When the victim is unresponsive and not breathing normally",
      "When the victim is alert and walking",
      "Only after transport"
    ],
    "answer": 0,
    "why": "Unresponsive plus not breathing normally suggests cardiac arrest."
  },
  {
    "chapter": "ems",
    "tag": "EMS",
    "q": "What does an AED do?",
    "choices": [
      "Analyzes rhythm and advises shock if appropriate",
      "Splints fractures",
      "Measures fuel level"
    ],
    "answer": 0,
    "why": "AEDs identify rhythms that may benefit from defibrillation."
  },
  {
    "chapter": "ems",
    "tag": "EMS",
    "q": "What is the most common cause of shock listed?",
    "choices": [
      "Excessive bleeding causing fluid loss",
      "A broken radio",
      "A station tour"
    ],
    "answer": 0,
    "why": "Fluid loss from bleeding is listed as the most common cause."
  }
];

const addedChapterFlashcards = [
  [
    "Search",
    "Locating victims or people trapped, injured, or in danger.",
    "ch17"
  ],
  [
    "Rescue",
    "Removing a victim from a hazardous environment.",
    "ch17"
  ],
  [
    "Primary search",
    "Quick search for victims in danger, generally 15 minutes or less.",
    "ch17"
  ],
  [
    "Secondary search",
    "Slow, systematic search after fire control or extinguishment.",
    "ch17"
  ],
  [
    "O-VEIS",
    "Oriented, vent, enter, isolate, search.",
    "ch17"
  ],
  [
    "Stack effect",
    "Vertical airflow caused by indoor and outdoor temperature differences.",
    "ch17"
  ],
  [
    "Thermal imager",
    "Tool that displays heat patterns; it does not prove structural integrity.",
    "ch17"
  ],
  [
    "Two-person walking assist",
    "Assist for a victim who cannot stand or bear weight alone.",
    "ch17"
  ],
  [
    "Blanket drag",
    "Drag using a sheet, blanket, curtain, or rug.",
    "ch17"
  ],
  [
    "Shelter-in-place",
    "Protecting occupants in an isolated safe area when evacuation is not best.",
    "ch17"
  ],
  [
    "Salvage",
    "Operations to limit secondary damage from smoke, water, heat, weather, and suppression.",
    "ch18"
  ],
  [
    "Overhaul",
    "Process of exposing and extinguishing hidden fire after knockdown.",
    "ch18"
  ],
  [
    "Spotlight",
    "Narrow concentrated beam.",
    "ch18"
  ],
  [
    "Floodlight",
    "Wide, diffuse illumination.",
    "ch18"
  ],
  [
    "OS&Y valve",
    "Outside screw and yoke sprinkler control valve.",
    "ch18"
  ],
  [
    "PIV",
    "Post indicator valve marked open or shut.",
    "ch18"
  ],
  [
    "Sprinkler wedge",
    "Small wedge used to stop water from a sprinkler head.",
    "ch18"
  ],
  [
    "Water chute",
    "Temporary channel that directs leaking water to a drain or outside.",
    "ch18"
  ],
  [
    "Salvage cover",
    "Canvas or plastic cover used to protect contents.",
    "ch18"
  ],
  [
    "Floor runner",
    "Protective runner for floors during salvage.",
    "ch18"
  ],
  [
    "Risk-benefit analysis",
    "Weighing expected gain against probability and severity of harm.",
    "ch19"
  ],
  [
    "Rules of engagement",
    "Survival decision rules for risk, awareness, retreat, and mayday.",
    "ch19"
  ],
  [
    "Crew integrity",
    "Team members stay together and remain aware of each other.",
    "ch19"
  ],
  [
    "Mayday",
    "Emergency radio message when a firefighter is in danger.",
    "ch19"
  ],
  [
    "Direct hazard",
    "Condition that can immediately harm firefighters.",
    "ch19"
  ],
  [
    "Indirect hazard",
    "Condition such as fatigue or stress that can lead to harm.",
    "ch19"
  ],
  [
    "Occupant survival profile",
    "Assessment of whether victims can still be saved.",
    "ch19"
  ],
  [
    "RIC",
    "Rapid intervention crew assigned to rescue firefighters.",
    "ch19"
  ],
  [
    "PASS",
    "Alarm device used to help locate a firefighter in trouble.",
    "ch19"
  ],
  [
    "Freelancing",
    "Operating alone or outside assignment, which breaks team integrity.",
    "ch19"
  ],
  [
    "Rehab",
    "Rest, recovery, hydration, temperature control, nutrition, and medical monitoring.",
    "ch20"
  ],
  [
    "Pre-habilitation",
    "Readiness before the incident through hydration, nutrition, rest, and proper clothing.",
    "ch20"
  ],
  [
    "Dehydration",
    "Fluid losses greater than intake.",
    "ch20"
  ],
  [
    "Electrolytes",
    "Minerals replaced with fluids during heavy sweating.",
    "ch20"
  ],
  [
    "Self-rehab trigger",
    "One SCBA cylinder, 40 minutes intense SCBA work, or encapsulating suit use.",
    "ch20"
  ],
  [
    "Minimum rehab time",
    "At least 20 minutes in the listed triggers.",
    "ch20"
  ],
  [
    "Heat stress",
    "Body stress from heat, workload, PPE, and environment.",
    "ch20"
  ],
  [
    "Medical monitoring",
    "Checking firefighters to decide if they can safely return.",
    "ch20"
  ],
  [
    "Return to duty",
    "Cleared release back to work after rehab.",
    "ch20"
  ],
  [
    "Time recorder",
    "Person tracking members during larger rehab operations.",
    "ch20"
  ],
  [
    "Head",
    "Fastest-moving edge of a wildland fire.",
    "ch21"
  ],
  [
    "Heel",
    "Rear area near the origin.",
    "ch21"
  ],
  [
    "Flank",
    "Side between the head and heel.",
    "ch21"
  ],
  [
    "Finger",
    "Long narrow extension of fire.",
    "ch21"
  ],
  [
    "Pocket",
    "Unburned fuel surrounded on three sides by fire.",
    "ch21"
  ],
  [
    "Spot fire",
    "Fire starting outside the main perimeter.",
    "ch21"
  ],
  [
    "Black area",
    "Already burned area, usually safer.",
    "ch21"
  ],
  [
    "Green area",
    "Unburned fuel that can become involved.",
    "ch21"
  ],
  [
    "ROS",
    "Rate of spread of the flaming front.",
    "ch21"
  ],
  [
    "LCES",
    "Lookouts, communications, escape routes, safety zones.",
    "ch21"
  ],
  [
    "Anchor point",
    "Starting point that prevents the line from being outflanked.",
    "ch21"
  ],
  [
    "WUI",
    "Wildland/urban interface.",
    "ch21"
  ],
  [
    "ICS",
    "Incident Command System for managing incidents with standard roles and terms.",
    "ch22"
  ],
  [
    "NIMS",
    "National Incident Management System.",
    "ch22"
  ],
  [
    "Incident commander",
    "Person responsible for all incident management.",
    "ch22"
  ],
  [
    "Unified command",
    "Multiple agencies managing with shared objectives.",
    "ch22"
  ],
  [
    "Division",
    "Geographic ICS assignment.",
    "ch22"
  ],
  [
    "Group",
    "Functional ICS assignment.",
    "ch22"
  ],
  [
    "Span of control",
    "Number of people or resources one supervisor can manage effectively.",
    "ch22"
  ],
  [
    "Command post",
    "Location where command manages the incident.",
    "ch22"
  ],
  [
    "Transfer of command",
    "Formal handoff with situation and resource briefing.",
    "ch22"
  ],
  [
    "Incident report",
    "Official record of incident actions and facts.",
    "ch22"
  ],
  [
    "CRM",
    "Crew resource management: teamwork and communication for safety.",
    "ch22"
  ],
  [
    "FACU/FACP",
    "Fire alarm control unit or panel that manages the alarm system.",
    "ch24"
  ],
  [
    "Initiating device",
    "Device that starts an alarm signal.",
    "ch24"
  ],
  [
    "Notification appliance",
    "Device that warns occupants, such as horn, strobe, or speaker.",
    "ch24"
  ],
  [
    "Zoned system",
    "Alarm system that identifies a zone or area.",
    "ch24"
  ],
  [
    "Addressable system",
    "Alarm system that identifies individual devices.",
    "ch24"
  ],
  [
    "Manual pull station",
    "Manual fire alarm initiating device.",
    "ch24"
  ],
  [
    "Smoke detector",
    "Automatic detector that senses smoke.",
    "ch24"
  ],
  [
    "Wet sprinkler",
    "Sprinkler piping normally filled with water.",
    "ch24"
  ],
  [
    "Dry sprinkler",
    "Sprinkler piping normally filled with pressurized air or nitrogen.",
    "ch24"
  ],
  [
    "Preaction system",
    "Sprinkler system requiring detection before water enters piping.",
    "ch24"
  ],
  [
    "Deluge system",
    "Open sprinkler heads with water released through all heads.",
    "ch24"
  ],
  [
    "Smoke control",
    "Systems that manage smoke movement and tenability.",
    "ch24"
  ],
  [
    "EDITH",
    "Exit Drills in the Home.",
    "ch25"
  ],
  [
    "Fire safety",
    "Protecting people if a fire occurs.",
    "ch25"
  ],
  [
    "Fire prevention",
    "Reducing the number of fires.",
    "ch25"
  ],
  [
    "CRR",
    "Community risk reduction.",
    "ch25"
  ],
  [
    "Education",
    "CRR method that teaches safer behavior.",
    "ch25"
  ],
  [
    "Enforcement",
    "CRR method with legal consequences; the teeth of the five Es.",
    "ch25"
  ],
  [
    "Engineering",
    "Designing safer products, buildings, or environments.",
    "ch25"
  ],
  [
    "Economic incentive",
    "Reward or cost structure that encourages safer choices.",
    "ch25"
  ],
  [
    "Home safety survey",
    "Residential visit to identify hazards and educate occupants.",
    "ch25"
  ],
  [
    "Preincident plan",
    "Information gathered before an emergency to support response.",
    "ch25"
  ],
  [
    "NFIRS",
    "Reporting data source used for community risk information.",
    "ch25"
  ],
  [
    "Close before you doze",
    "Bedroom-door safety message.",
    "ch25"
  ],
  [
    "A-post",
    "Front roof support pillar.",
    "ch26"
  ],
  [
    "B-post",
    "Pillar between front and rear doors.",
    "ch26"
  ],
  [
    "C-post",
    "Pillar behind rear doors.",
    "ch26"
  ],
  [
    "Occupant cage",
    "Passenger compartment designed to protect occupants.",
    "ch26"
  ],
  [
    "Laminated glass",
    "Glass that tends to stay bonded together; common in windshields.",
    "ch26"
  ],
  [
    "Tempered glass",
    "Glass designed to break into small pieces; common in side and rear windows.",
    "ch26"
  ],
  [
    "Orange cable",
    "High-voltage vehicle cabling warning.",
    "ch26"
  ],
  [
    "Inner survey",
    "Close vehicle survey for victims, access, drive system, and stability.",
    "ch26"
  ],
  [
    "Outer survey",
    "Wider scene survey for hazards and additional victims.",
    "ch26"
  ],
  [
    "Primary access",
    "Plan A: access for medical care.",
    "ch26"
  ],
  [
    "Secondary access",
    "Plan B: victim removal path.",
    "ch26"
  ],
  [
    "Box crib",
    "Layered cribbing used for stabilization.",
    "ch26"
  ],
  [
    "Try before you pry",
    "Attempt normal door access first.",
    "ch26"
  ],
  [
    "Dash roll",
    "Moving dash/firewall up and away with hydraulic tools.",
    "ch26"
  ],
  [
    "Termination",
    "Scene wrap-up, equipment service, and safety handoff.",
    "ch26"
  ],
  [
    "OPIM",
    "Other potentially infectious materials.",
    "ems"
  ],
  [
    "Bloodborne pathogen",
    "Disease-causing agent spread through blood, such as HIV or hepatitis.",
    "ems"
  ],
  [
    "MRSA",
    "Drug-resistant staph infection spread by contact.",
    "ems"
  ],
  [
    "Standard precautions",
    "Assume blood and body fluids may be infectious and use PPE.",
    "ems"
  ],
  [
    "1:10 bleach",
    "One part bleach to ten parts water for listed decontamination.",
    "ems"
  ],
  [
    "Sharps container",
    "Biohazard container for needles or sharp contaminated objects.",
    "ems"
  ],
  [
    "Initial assessment",
    "Check scene safety, responsiveness, and breathing.",
    "ems"
  ],
  [
    "Hands-only CPR",
    "Chest compressions for unresponsive victim not breathing normally.",
    "ems"
  ],
  [
    "AED",
    "Device that analyzes heart rhythm and advises shock when indicated.",
    "ems"
  ],
  [
    "Recovery position",
    "Side-lying position for unresponsive breathing non-trauma victim.",
    "ems"
  ],
  [
    "Tourniquet",
    "Device to stop severe arm or leg bleeding.",
    "ems"
  ],
  [
    "Shock",
    "Failure of the circulatory system to deliver enough blood.",
    "ems"
  ]
];

const finalChapterSections = [
  {
    "id": "ch23-tactical-decision-making-and-size-up",
    "chapter": "ch23",
    "focus": "Ch 23 Tactical Decision Making and Size-Up",
    "title": "Tactical Decision Making and Size-Up",
    "listen": "Chapter 23, Advanced Fire Suppression. Focus on Tactical Decision Making and Size-Up. Begin with a decision on strategy Strategy: description of the tactics to use to achieve broad goals of the incident Tactics: specific actions taken to achieve those goals Establishing an incident action plan (IAP) begins with: Preplanning",
    "mustKnow": [
      "Begin with a decision on strategy",
      "Strategy: description of the tactics to use to achieve broad goals of the incident",
      "Tactics: specific actions taken to achieve those goals",
      "Establishing an incident action plan (IAP) begins with:",
      "Preplanning"
    ],
    "examTip": "For Chapter 23, test questions usually reward safe sequence, hazard recognition, and correct terminology for tactical decision making and size-up."
  },
  {
    "id": "ch23-implementation-of-tactics",
    "chapter": "ch23",
    "focus": "Ch 23 Implementation of Tactics",
    "title": "Implementation of Tactics",
    "listen": "Chapter 23, Advanced Fire Suppression. Focus on Implementation of Tactics. Hose Line and Stream Selection After size-up is complete, crew leader/IC develops the IAP with an initial determination of strategy and communicates it to all Offensive or defensive strategy chosen Hose line with appropriate gallonage, length, and nozzle must be selected and deployed Volume and location of the fire will determine the volume of water required and maneuverability needed",
    "mustKnow": [
      "Hose Line and Stream Selection",
      "After size-up is complete, crew leader/IC develops the IAP with an initial determination of strategy and communicates it to all",
      "Offensive or defensive strategy chosen",
      "Hose line with appropriate gallonage, length, and nozzle must be selected and deployed",
      "Volume and location of the fire will determine the volume of water required and maneuverability needed"
    ],
    "examTip": "For Chapter 23, test questions usually reward safe sequence, hazard recognition, and correct terminology for implementation of tactics."
  },
  {
    "id": "ch23-flammable-gases",
    "chapter": "ch23",
    "focus": "Ch 23 Flammable Gases",
    "title": "Flammable Gases",
    "listen": "Chapter 23, Advanced Fire Suppression. Focus on Flammable Gases. Flammable gases burn in the presence of an oxidant when provided with a source of ignition Liquified petroleum gas (propane) Methane (natural gas) Hydrogen Ethylene",
    "mustKnow": [
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition",
      "Liquified petroleum gas (propane)",
      "Methane (natural gas)",
      "Hydrogen",
      "Ethylene"
    ],
    "examTip": "For Chapter 23, test questions usually reward safe sequence, hazard recognition, and correct terminology for flammable gases."
  },
  {
    "id": "ch23-liquid-fuel-fires",
    "chapter": "ch23",
    "focus": "Ch 23 Liquid-Fuel Fires",
    "title": "Liquid-Fuel Fires",
    "listen": "Chapter 23, Advanced Fire Suppression. Focus on Liquid-Fuel Fires. Class B fires involving combustible and flammable liquids are among the most dangerous and challenging to extinguish Produce huge amounts of heat energy Can be dangerous to approach Are difficult to extinguish May accelerate fire growth in Class A fuels",
    "mustKnow": [
      "Class B fires involving combustible and flammable liquids are among the most dangerous and challenging to extinguish",
      "Produce huge amounts of heat energy",
      "Can be dangerous to approach",
      "Are difficult to extinguish",
      "May accelerate fire growth in Class A fuels"
    ],
    "examTip": "For Chapter 23, test questions usually reward safe sequence, hazard recognition, and correct terminology for liquid-fuel fires."
  },
  {
    "id": "ch23-firefighting-foam",
    "chapter": "ch23",
    "focus": "Ch 23 Firefighting Foam",
    "title": "Firefighting Foam",
    "listen": "Chapter 23, Advanced Fire Suppression. Focus on Firefighting Foam. Fire control and extinguishment of flammable and combustible liquids requires: Proper foam application Understanding physical characteristics of foam Foam concentrate + water = a foam solution Foam solution mixes with air to create foam",
    "mustKnow": [
      "Fire control and extinguishment of flammable and combustible liquids requires:",
      "Proper foam application",
      "Understanding physical characteristics of foam",
      "Foam concentrate + water = a foam solution",
      "Foam solution mixes with air to create foam"
    ],
    "examTip": "For Chapter 23, test questions usually reward safe sequence, hazard recognition, and correct terminology for firefighting foam."
  },
  {
    "id": "ch23-hose-testing-and-records",
    "chapter": "ch23",
    "focus": "Ch 23 Hose Testing and Records",
    "title": "Hose Testing and Records",
    "listen": "Chapter 23, Advanced Fire Suppression. Focus on Hose Testing and Records. Hose Testing and Records Firefighter II hose testing procedures are complicated and require special equipment Written history of each length of fire hose Each length should be identified with a unique number on it Records should contain:",
    "mustKnow": [
      "Hose Testing and Records",
      "Firefighter II hose testing procedures are complicated and require special equipment",
      "Written history of each length of fire hose",
      "Each length should be identified with a unique number on it",
      "Records should contain:"
    ],
    "examTip": "For Chapter 23, test questions usually reward safe sequence, hazard recognition, and correct terminology for hose testing and records."
  },
  {
    "id": "ch27-types-of-rescues-encountered-by-firefighters",
    "chapter": "ch27",
    "focus": "Ch 27 Types of Rescues Encountered by Firefighters",
    "title": "Types of Rescues Encountered by Firefighters",
    "listen": "Chapter 27, Assisting Special Rescue Teams. Focus on Types of Rescues Encountered by Firefighters. Technical Rescue Incident (TRI) Rescue incident that requires firefighters who have been trained and equipped with specialized tools and techniques and work together as a team within the ICS Technical Rescue Incident Categories Vehicle rescue Machinery rescue",
    "mustKnow": [
      "Technical Rescue Incident (TRI)",
      "Rescue incident that requires firefighters who have been trained and equipped with specialized tools and techniques and work together as a team within the ICS",
      "Technical Rescue Incident Categories",
      "Vehicle rescue",
      "Machinery rescue"
    ],
    "examTip": "For Chapter 27, test questions usually reward safe sequence, hazard recognition, and correct terminology for types of rescues encountered by firefighters."
  },
  {
    "id": "ch27-steps-of-technical-rescue",
    "chapter": "ch27",
    "focus": "Ch 27 Steps of Technical Rescue",
    "title": "Steps of Technical Rescue",
    "listen": "Chapter 27, Assisting Special Rescue Teams. Focus on Steps of Technical Rescue. Steps of Technical Rescue Preparation Response Arrival and size-up Stabilization",
    "mustKnow": [
      "Steps of Technical Rescue",
      "Preparation",
      "Response",
      "Arrival and size-up",
      "Stabilization"
    ],
    "examTip": "For Chapter 27, test questions usually reward safe sequence, hazard recognition, and correct terminology for steps of technical rescue."
  },
  {
    "id": "ch27-general-rescue-scene-procedures",
    "chapter": "ch27",
    "focus": "Ch 27 General Rescue Scene Procedures",
    "title": "General Rescue Scene Procedures",
    "listen": "Chapter 27, Assisting Special Rescue Teams. Focus on General Rescue Scene Procedures. At any incident scene, the safety of everyone is most important At a TRI, many issues need to be considered: they can be dangerous Consider your own safety! Approaching the Scene Information received on the call is often incomplete",
    "mustKnow": [
      "At any incident scene, the safety of everyone is most important",
      "At a TRI, many issues need to be considered: they can be dangerous",
      "Consider your own safety!",
      "Approaching the Scene",
      "Information received on the call is often incomplete"
    ],
    "examTip": "For Chapter 27, test questions usually reward safe sequence, hazard recognition, and correct terminology for general rescue scene procedures."
  },
  {
    "id": "ch27-assisting-rescue-crews",
    "chapter": "ch27",
    "focus": "Ch 27 Assisting Rescue Crews",
    "title": "Assisting Rescue Crews",
    "listen": "Chapter 27, Assisting Special Rescue Teams. Focus on Assisting Rescue Crews. Most important thing you can do is prepare for a TRI At any TRI, follow orders of the company officer Many tasks will involve moving equipment and objects Other tasks: protecting team and victims or retrieve specialized tools and equipment (be familiar) All of these tasks are essential",
    "mustKnow": [
      "Most important thing you can do is prepare for a TRI",
      "At any TRI, follow orders of the company officer",
      "Many tasks will involve moving equipment and objects",
      "Other tasks: protecting team and victims or retrieve specialized tools and equipment (be familiar)",
      "All of these tasks are essential"
    ],
    "examTip": "For Chapter 27, test questions usually reward safe sequence, hazard recognition, and correct terminology for assisting rescue crews."
  },
  {
    "id": "ch27-categories-of-specialized-technical-rescue",
    "chapter": "ch27",
    "focus": "Ch 27 Categories of Specialized Technical Rescue",
    "title": "Categories of Specialized Technical Rescue",
    "listen": "Chapter 27, Assisting Special Rescue Teams. Focus on Categories of Specialized Technical Rescue. Many categories of specialized technical rescue Many problems, hazards, tools, and techniques are shared between categories In other TRIs, tools and techniques from several different categories may be required Many incidents fall into more than one category Vehicle and Machinery Rescue: Safe Approach",
    "mustKnow": [
      "Many categories of specialized technical rescue",
      "Many problems, hazards, tools, and techniques are shared between categories",
      "In other TRIs, tools and techniques from several different categories may be required",
      "Many incidents fall into more than one category",
      "Vehicle and Machinery Rescue: Safe Approach"
    ],
    "examTip": "For Chapter 27, test questions usually reward safe sequence, hazard recognition, and correct terminology for categories of specialized technical rescue."
  },
  {
    "id": "ch27-tools-and-equipment",
    "chapter": "ch27",
    "focus": "Ch 27 Tools and Equipment",
    "title": "Tools and Equipment",
    "listen": "Chapter 27, Assisting Special Rescue Teams. Focus on Tools and Equipment. Power tools and equipment are used for: Lighting Ventilation Overhaul Powerful emergency scene lighting requires a separate source of electricity (generator)",
    "mustKnow": [
      "Power tools and equipment are used for:",
      "Lighting",
      "Ventilation",
      "Overhaul",
      "Powerful emergency scene lighting requires a separate source of electricity (generator)"
    ],
    "examTip": "For Chapter 27, test questions usually reward safe sequence, hazard recognition, and correct terminology for tools and equipment."
  },
  {
    "id": "ch29-what-is-a-hazardous-material",
    "chapter": "ch29",
    "focus": "Ch 29 What is a Hazardous Material?",
    "title": "What is a Hazardous Material?",
    "listen": "Chapter 29, Regulations, Standards, and Laws. Focus on What is a Hazardous Material?. Recognize a Hazardous Materials or WMD Incident Your ability to recognize a potential hazardous materials/weapons of mass destruction incident is a critical first step to ensuring safety for all involved Handling Hazardous Materials Hazardous materials incidents must be handled deliberately: Unknown substances",
    "mustKnow": [
      "Recognize a Hazardous Materials or WMD Incident",
      "Your ability to recognize a potential hazardous materials/weapons of mass destruction incident is a critical first step to ensuring safety for all involved",
      "Handling Hazardous Materials",
      "Hazardous materials incidents must be handled deliberately:",
      "Unknown substances"
    ],
    "examTip": "For Chapter 29, test questions usually reward safe sequence, hazard recognition, and correct terminology for what is a hazardous material?."
  },
  {
    "id": "ch29-regulations-and-standards",
    "chapter": "ch29",
    "focus": "Ch 29 Regulations and Standards",
    "title": "Regulations and Standards",
    "listen": "Chapter 29, Regulations, Standards, and Laws. Focus on Regulations and Standards. Regulations Mandates that are issued and enforced by governmental bodies OSHA regulations are the law that governs hazardous materials/WMD responders Standards Iissued by non-governmental entities and are usually consensus based. They are voluntary or mandatory",
    "mustKnow": [
      "Regulations",
      "Mandates that are issued and enforced by governmental bodies",
      "OSHA regulations are the law that governs hazardous materials/WMD responders",
      "Standards",
      "Iissued by non-governmental entities and are usually consensus based. They are voluntary or mandatory"
    ],
    "examTip": "For Chapter 29, test questions usually reward safe sequence, hazard recognition, and correct terminology for regulations and standards."
  },
  {
    "id": "ch29-levels-of-training",
    "chapter": "ch29",
    "focus": "Ch 29 Levels of Training",
    "title": "Levels of Training",
    "listen": "Chapter 29, Regulations, Standards, and Laws. Focus on Levels of Training. The training levels found in HAZWOPER are like the training levels found in the NFPA 470 standard and are identified as awareness, operations, technician, specialist, and incident commander. HAZWOPER and NFPA 470 HAZWOPER Hazardous Waste Operations and Emergency Response NFPA 470",
    "mustKnow": [
      "The training levels found in HAZWOPER are like the training levels found in the NFPA 470 standard and are identified as awareness, operations, technician, specialist, and incident commander.",
      "HAZWOPER and NFPA 470",
      "HAZWOPER",
      "Hazardous Waste Operations and Emergency Response",
      "NFPA 470"
    ],
    "examTip": "For Chapter 29, test questions usually reward safe sequence, hazard recognition, and correct terminology for levels of training."
  },
  {
    "id": "ch29-preplanning",
    "chapter": "ch29",
    "focus": "Ch 29 Preplanning",
    "title": "Preplanning",
    "listen": "Chapter 29, Regulations, Standards, and Laws. Focus on Preplanning. It is a mistake to assume that a response to a hazardous materials/WMD incident begins when the alarm sounds The response to a hazardous materials/WMD incident begins much before the alarm sounds It begins with initial training, continuing education, and preplanning activities Preplanning activities Focus on the real threats that exist in the community",
    "mustKnow": [
      "It is a mistake to assume that a response to a hazardous materials/WMD incident begins when the alarm sounds",
      "The response to a hazardous materials/WMD incident begins much before the alarm sounds",
      "It begins with initial training, continuing education, and preplanning activities",
      "Preplanning activities",
      "Focus on the real threats that exist in the community"
    ],
    "examTip": "For Chapter 29, test questions usually reward safe sequence, hazard recognition, and correct terminology for preplanning."
  },
  {
    "id": "ch30-basic-scene-size-up",
    "chapter": "ch30",
    "focus": "Ch 30 Basic Scene Size-Up",
    "title": "Basic Scene Size-Up",
    "listen": "Chapter 30, Recognizing and Identifying the Hazards. Focus on Basic Scene Size-Up. Risk-Based Response Process: A systematic process Based on the facts, science, and circumstances Incident Action Plan (IAP): Oral or Written Plan Containing the Incident Objectives Reflecting the Overall Strategy for Managing the Incident Carried out as safely as possible",
    "mustKnow": [
      "Risk-Based Response Process:",
      "A systematic process",
      "Based on the facts, science, and circumstances",
      "Incident Action Plan (IAP): Oral or Written Plan Containing the Incident Objectives Reflecting the Overall Strategy for Managing the Incident",
      "Carried out as safely as possible"
    ],
    "examTip": "For Chapter 30, test questions usually reward safe sequence, hazard recognition, and correct terminology for basic scene size-up."
  },
  {
    "id": "ch30-basic-container-recognition",
    "chapter": "ch30",
    "focus": "Ch 30 Basic Container Recognition",
    "title": "Basic Container Recognition",
    "listen": "Chapter 30, Recognizing and Identifying the Hazards. Focus on Basic Container Recognition. Container: A Receptacle, Piping, or Pipeline Used for Storing or Transporting Material of Any Kind Container size, type, and material of construction provide clues to the substance inside Chemical containers Found in almost all manufacturing facilities 55-gallon drums",
    "mustKnow": [
      "Container: A Receptacle, Piping, or Pipeline Used for Storing or Transporting Material of Any Kind",
      "Container size, type, and material of construction provide clues to the substance inside",
      "Chemical containers",
      "Found in almost all manufacturing facilities",
      "55-gallon drums"
    ],
    "examTip": "For Chapter 30, test questions usually reward safe sequence, hazard recognition, and correct terminology for basic container recognition."
  },
  {
    "id": "ch30-transportation-and-facility-markings-and-information",
    "chapter": "ch30",
    "focus": "Ch 30 Transportation and Facility Markings and Information Sheets",
    "title": "Transportation and Facility Markings and Information Sheets",
    "listen": "Chapter 30, Recognizing and Identifying the Hazards. Focus on Transportation and Facility Markings and Information Sheets. Marking systems and safety data sheets (SDS) help to identify a released chemical Environmental hazard Inhalation hazard Elevated temperature Consumer commodity",
    "mustKnow": [
      "Marking systems and safety data sheets (SDS) help to identify a released chemical",
      "Environmental hazard",
      "Inhalation hazard",
      "Elevated temperature",
      "Consumer commodity"
    ],
    "examTip": "For Chapter 30, test questions usually reward safe sequence, hazard recognition, and correct terminology for transportation and facility markings and information sheets."
  },
  {
    "id": "ch30-harmful-substances-routes-of-entry-into-the-human-bo",
    "chapter": "ch30",
    "focus": "Ch 30 Harmful Substances\u2019 Routes of Entry into the Human Body",
    "title": "Harmful Substances\u2019 Routes of Entry into the Human Body",
    "listen": "Chapter 30, Recognizing and Identifying the Hazards. Focus on Harmful Substances\u2019 Routes of Entry into the Human Body. For a substance to cause harm to a person or animal, it must first get into or onto the body Chemical substances can enter in four ways Inhalation (lungs) Absorption (skin) Ingestion (gastrointestinal tract)",
    "mustKnow": [
      "For a substance to cause harm to a person or animal, it must first get into or onto the body",
      "Chemical substances can enter in four ways",
      "Inhalation (lungs)",
      "Absorption (skin)",
      "Ingestion (gastrointestinal tract)"
    ],
    "examTip": "For Chapter 30, test questions usually reward safe sequence, hazard recognition, and correct terminology for harmful substances\u2019 routes of entry into the human body."
  },
  {
    "id": "ch30-managing-exposure-to-harmful-substances",
    "chapter": "ch30",
    "focus": "Ch 30 Managing Exposure to Harmful Substances",
    "title": "Managing Exposure to Harmful Substances",
    "listen": "Chapter 30, Recognizing and Identifying the Hazards. Focus on Managing Exposure to Harmful Substances. Managing Exposure to Harmful Substances Damage that hazardous materials and WMDs inflict is a function of: The physical and chemical properties of the released substance The conditions under which it was released The duration of the exposure",
    "mustKnow": [
      "Managing Exposure to Harmful Substances",
      "Damage that hazardous materials and WMDs inflict is a function of:",
      "The physical and chemical properties of the released substance",
      "The conditions under which it was released",
      "The duration of the exposure"
    ],
    "examTip": "For Chapter 30, test questions usually reward safe sequence, hazard recognition, and correct terminology for managing exposure to harmful substances."
  },
  {
    "id": "ch31-physical-and-chemical-changes",
    "chapter": "ch31",
    "focus": "Ch 31 Physical and Chemical Changes",
    "title": "Physical and Chemical Changes",
    "listen": "Chapter 31, Properties and Effects. Focus on Physical and Chemical Changes. To safely mitigate hazardous materials/weapons of mass destruction (WMD) incidents, it is important to understand the chemical and physical properties of the substances involved Chemical and physical properties are the characteristics of a substance that are measurable Examples of chemical and physical properties: Vapor density Flammability",
    "mustKnow": [
      "To safely mitigate hazardous materials/weapons of mass destruction (WMD) incidents, it is important to understand the chemical and physical properties of the substances involved",
      "Chemical and physical properties are the characteristics of a substance that are measurable",
      "Examples of chemical and physical properties:",
      "Vapor density",
      "Flammability"
    ],
    "examTip": "For Chapter 31, test questions usually reward safe sequence, hazard recognition, and correct terminology for physical and chemical changes."
  },
  {
    "id": "ch31-critical-characteristics-of-flammable-liquids",
    "chapter": "ch31",
    "focus": "Ch 31 Critical Characteristics of Flammable Liquids",
    "title": "Critical Characteristics of Flammable Liquids",
    "listen": "Chapter 31, Properties and Effects. Focus on Critical Characteristics of Flammable Liquids. All materials must be in a gaseous or vapor state prior to flaming combustion: Solids and liquids do not burn, but rather give off a gas or vapor that is ultimately ignited When considering the fire potential of a flammable liquid, you should consider: Flash point Ignition temperature Flammable range",
    "mustKnow": [
      "All materials must be in a gaseous or vapor state prior to flaming combustion: Solids and liquids do not burn, but rather give off a gas or vapor that is ultimately ignited",
      "When considering the fire potential of a flammable liquid, you should consider:",
      "Flash point",
      "Ignition temperature",
      "Flammable range"
    ],
    "examTip": "For Chapter 31, test questions usually reward safe sequence, hazard recognition, and correct terminology for critical characteristics of flammable liquids."
  },
  {
    "id": "ch31-vapor-density",
    "chapter": "ch31",
    "focus": "Ch 31 Vapor Density",
    "title": "Vapor Density",
    "listen": "Chapter 31, Properties and Effects. Focus on Vapor Density. Why is it important to know vapor density of a substance? Vapor density tells us if a gas will: Float up into the air or ventilation system Settle near the ground or inside of a building It can influence the severity of an incident depending on location",
    "mustKnow": [
      "Why is it important to know vapor density of a substance?",
      "Vapor density tells us if a gas will:",
      "Float up into the air or ventilation system",
      "Settle near the ground or inside of a building",
      "It can influence the severity of an incident depending on location"
    ],
    "examTip": "For Chapter 31, test questions usually reward safe sequence, hazard recognition, and correct terminology for vapor density."
  },
  {
    "id": "ch31-specific-gravity",
    "chapter": "ch31",
    "focus": "Ch 31 Specific Gravity",
    "title": "Specific Gravity",
    "listen": "Chapter 31, Properties and Effects. Focus on Specific Gravity. Specific gravity is to liquids what vapor density is to gases and vapors\u2014namely, a comparison value A comparison between the weight of a liquid chemical and the weight of water Materials that float on water have a specific gravity of < 1.0 Materials that sink in water have a specific gravity > 1.0",
    "mustKnow": [
      "Specific gravity is to liquids what vapor density is to gases and vapors\u2014namely, a comparison value",
      "A comparison between the weight of a liquid chemical and the weight of water",
      "Materials that float on water have a specific gravity of < 1.0",
      "Materials that sink in water have a specific gravity > 1.0"
    ],
    "examTip": "For Chapter 31, test questions usually reward safe sequence, hazard recognition, and correct terminology for specific gravity."
  },
  {
    "id": "ch31-water-solubility",
    "chapter": "ch31",
    "focus": "Ch 31 Water Solubility",
    "title": "Water Solubility",
    "listen": "Chapter 31, Properties and Effects. Focus on Water Solubility. The ability of a substance to dissolve in water Water is most commonly used agent, but may not be a good choice to use to extinguish a fire in a chemical emergency because it can react violently with certain chemicals Examples of substances that will react violently with water: Concentrated sulfuric acid Metallic sodium",
    "mustKnow": [
      "The ability of a substance to dissolve in water",
      "Water is most commonly used agent, but may not be a good choice to use to extinguish a fire in a chemical emergency because it can react violently with certain chemicals",
      "Examples of substances that will react violently with water:",
      "Concentrated sulfuric acid",
      "Metallic sodium"
    ],
    "examTip": "For Chapter 31, test questions usually reward safe sequence, hazard recognition, and correct terminology for water solubility."
  },
  {
    "id": "ch31-corrosivity-ph",
    "chapter": "ch31",
    "focus": "Ch 31 Corrosivity (pH)",
    "title": "Corrosivity (pH)",
    "listen": "Chapter 31, Properties and Effects. Focus on Corrosivity (pH). Corrosivity is a property of a material that reflects its ability to cause damage on contact with skin, eyes, or other parts of the body Reflects a material\u2019s ability to cause damage on contact with skin, eyes, or other parts of the body Corrosive materials Acids (pH < 7) Bases (pH > 7)",
    "mustKnow": [
      "Corrosivity is a property of a material that reflects its ability to cause damage on contact with skin, eyes, or other parts of the body",
      "Reflects a material\u2019s ability to cause damage on contact with skin, eyes, or other parts of the body",
      "Corrosive materials",
      "Acids (pH < 7)",
      "Bases (pH > 7)"
    ],
    "examTip": "For Chapter 31, test questions usually reward safe sequence, hazard recognition, and correct terminology for corrosivity (ph)."
  },
  {
    "id": "ch32-operations-level-container-recognition",
    "chapter": "ch32",
    "focus": "Ch 32 Operations-Level Container Recognition",
    "title": "Operations-Level Container Recognition",
    "listen": "Chapter 32, Understanding the Hazards. Focus on Operations-Level Container Recognition. Capacities Greater Than: 119 gallons of liquid Water capacity greater than 1000 lb (for gas) Stationary or Portable Exception: intermodal tank",
    "mustKnow": [
      "Capacities Greater Than:",
      "119 gallons of liquid",
      "Water capacity greater than 1000 lb (for gas)",
      "Stationary or Portable",
      "Exception: intermodal tank"
    ],
    "examTip": "For Chapter 32, test questions usually reward safe sequence, hazard recognition, and correct terminology for operations-level container recognition."
  },
  {
    "id": "ch32-transporting-hazardous-materials",
    "chapter": "ch32",
    "focus": "Ch 32 Transporting Hazardous Materials",
    "title": "Transporting Hazardous Materials",
    "listen": "Chapter 32, Understanding the Hazards. Focus on Transporting Hazardous Materials. It is essential that responders become familiar with the types of chemical transport vehicles they might encounter during a transportation emergency Roadway Transportation: Cargo Tank Bulk packaging Some are permanently attached to a motor vehicle, others are not It is loaded or unloaded without being removed from the motor vehicle",
    "mustKnow": [
      "It is essential that responders become familiar with the types of chemical transport vehicles they might encounter during a transportation emergency",
      "Roadway Transportation: Cargo Tank",
      "Bulk packaging",
      "Some are permanently attached to a motor vehicle, others are not",
      "It is loaded or unloaded without being removed from the motor vehicle"
    ],
    "examTip": "For Chapter 32, test questions usually reward safe sequence, hazard recognition, and correct terminology for transporting hazardous materials."
  },
  {
    "id": "ch32-collecting-hazard-and-response-information",
    "chapter": "ch32",
    "focus": "Ch 32 Collecting Hazard and Response Information",
    "title": "Collecting Hazard and Response Information",
    "listen": "Chapter 32, Understanding the Hazards. Focus on Collecting Hazard and Response Information. Resources that Provide Technical Information Responsible person for any chemical substances maintains the source(s) of information about hazardous cargo When encountering a chemical release, take time to find this responsible person The person who finds or has this information for you is likely to be a great resource The train crew will have information about all the cars on the train",
    "mustKnow": [
      "Resources that Provide Technical Information",
      "Responsible person for any chemical substances maintains the source(s) of information about hazardous cargo",
      "When encountering a chemical release, take time to find this responsible person",
      "The person who finds or has this information for you is likely to be a great resource",
      "The train crew will have information about all the cars on the train"
    ],
    "examTip": "For Chapter 32, test questions usually reward safe sequence, hazard recognition, and correct terminology for collecting hazard and response information."
  },
  {
    "id": "ch32-potential-terrorist-incidents",
    "chapter": "ch32",
    "focus": "Ch 32 Potential Terrorist Incidents",
    "title": "Potential Terrorist Incidents",
    "listen": "Chapter 32, Understanding the Hazards. Focus on Potential Terrorist Incidents. Terrorist Threats Terrorism has changed the way public safety agencies operate First responders are part of a much larger response Any terrorist incident requires assistance and cooperation of: Local resources",
    "mustKnow": [
      "Terrorist Threats",
      "Terrorism has changed the way public safety agencies operate",
      "First responders are part of a much larger response",
      "Any terrorist incident requires assistance and cooperation of:",
      "Local resources"
    ],
    "examTip": "For Chapter 32, test questions usually reward safe sequence, hazard recognition, and correct terminology for potential terrorist incidents."
  },
  {
    "id": "ch33-estimating-the-potential-harm-or-severity-of-the-inc",
    "chapter": "ch33",
    "focus": "Ch 33 Estimating the Potential Harm or Severity of the incident",
    "title": "Estimating the Potential Harm or Severity of the incident",
    "listen": "Chapter 33, Estimating Potential Harm and Planning A Response. Focus on Estimating the Potential Harm or Severity of the incident. Hazardous materials/WMD incident response objectives should be based on the need to protect and reduce the threat to life, property, critical systems, and the environment Two main organizations establish and publish the toxicological data used by hazardous materials/WMD responders to understand the health effects of an identified pool of chemical substances: American Conference of Governmental Industrial Hygienists (ACGIH) Occupational Safety and Health Administration (OSHA)",
    "mustKnow": [
      "Hazardous materials/WMD incident response objectives should be based on the need to protect and reduce the threat to life, property, critical systems, and the environment",
      "Two main organizations establish and publish the toxicological data used by hazardous materials/WMD responders to understand the health effects of an identified pool of chemical substances:",
      "American Conference of Governmental Industrial Hygienists (ACGIH)",
      "Occupational Safety and Health Administration (OSHA)"
    ],
    "examTip": "For Chapter 33, test questions usually reward safe sequence, hazard recognition, and correct terminology for estimating the potential harm or severity of the incident."
  },
  {
    "id": "ch33-plan-an-initial-response",
    "chapter": "ch33",
    "focus": "Ch 33 Plan an Initial Response",
    "title": "Plan an Initial Response",
    "listen": "Chapter 33, Estimating Potential Harm and Planning A Response. Focus on Plan an Initial Response. Understanding the nature of an incident and determining a course of action that will favorable change the outcome When planning an initial hazardous materials/WMD incident response, it is important to be mindful of the safety of the responding personnel The responders are there to: And/or remedy the problem Do NOT become part of the problem",
    "mustKnow": [
      "Understanding the nature of an incident and determining a course of action that will favorable change the outcome",
      "When planning an initial hazardous materials/WMD incident response, it is important to be mindful of the safety of the responding personnel",
      "The responders are there to:",
      "And/or remedy the problem",
      "Do NOT become part of the problem"
    ],
    "examTip": "For Chapter 33, test questions usually reward safe sequence, hazard recognition, and correct terminology for plan an initial response."
  },
  {
    "id": "ch33-protective-actions-at-the-operations-level",
    "chapter": "ch33",
    "focus": "Ch 33 Protective Actions at the Operations Level",
    "title": "Protective Actions at the Operations Level",
    "listen": "Chapter 33, Estimating Potential Harm and Planning A Response. Focus on Protective Actions at the Operations Level. Number one response priority at a hazardous materials incident: evaluating the threat of life If there is no life threat, immediate or anticipated: the severity of the incident is diminished Life safety actions include: Ensuring your own safety Searching for and possibly rescuing persons who were immediately exposed to the substance or those who may now be in harm\u2019s way",
    "mustKnow": [
      "Number one response priority at a hazardous materials incident: evaluating the threat of life",
      "If there is no life threat, immediate or anticipated: the severity of the incident is diminished",
      "Life safety actions include:",
      "Ensuring your own safety",
      "Searching for and possibly rescuing persons who were immediately exposed to the substance or those who may now be in harm\u2019s way"
    ],
    "examTip": "For Chapter 33, test questions usually reward safe sequence, hazard recognition, and correct terminology for protective actions at the operations level."
  },
  {
    "id": "ch33-reporting-the-size-and-scope-of-the-incident",
    "chapter": "ch33",
    "focus": "Ch 33 Reporting the Size and Scope of the Incident",
    "title": "Reporting the Size and Scope of the Incident",
    "listen": "Chapter 33, Estimating Potential Harm and Planning A Response. Focus on Reporting the Size and Scope of the Incident. Terrorist Threats Terrorism has changed the way public safety agencies operate Evacuation The removal or relocation of those individuals who may be affected by an approaching release of a hazardous materials If people need to be evacuated, a risk-based method of decision making should be employed",
    "mustKnow": [
      "Terrorist Threats",
      "Terrorism has changed the way public safety agencies operate",
      "Evacuation",
      "The removal or relocation of those individuals who may be affected by an approaching release of a hazardous materials",
      "If people need to be evacuated, a risk-based method of decision making should be employed"
    ],
    "examTip": "For Chapter 33, test questions usually reward safe sequence, hazard recognition, and correct terminology for reporting the size and scope of the incident."
  },
  {
    "id": "ch33-personal-protective-equipment",
    "chapter": "ch33",
    "focus": "Ch 33 Personal Protective Equipment",
    "title": "Personal Protective Equipment",
    "listen": "Chapter 33, Estimating Potential Harm and Planning A Response. Focus on Personal Protective Equipment. Determination of PPE needed is based on: The hazardous material involved Specific hazards present Physical state of the material Consideration of the tasks to be performed by the operations-level responder",
    "mustKnow": [
      "Determination of PPE needed is based on:",
      "The hazardous material involved",
      "Specific hazards present",
      "Physical state of the material",
      "Consideration of the tasks to be performed by the operations-level responder"
    ],
    "examTip": "For Chapter 33, test questions usually reward safe sequence, hazard recognition, and correct terminology for personal protective equipment."
  },
  {
    "id": "ch33-respiratory-protection",
    "chapter": "ch33",
    "focus": "Ch 33 Respiratory Protection",
    "title": "Respiratory Protection",
    "listen": "Chapter 33, Estimating Potential Harm and Planning A Response. Focus on Respiratory Protection. Positive-Pressure Self-Contained Breathing Apparatus Commonly provided by SCBA Prevents inhalation and ingestion exposures Should be mandatory for fire service personnel Supplied air respirator is referred to as a positive-pressure air-line respirator",
    "mustKnow": [
      "Positive-Pressure Self-Contained Breathing Apparatus",
      "Commonly provided by SCBA",
      "Prevents inhalation and ingestion exposures",
      "Should be mandatory for fire service personnel",
      "Supplied air respirator is referred to as a positive-pressure air-line respirator"
    ],
    "examTip": "For Chapter 33, test questions usually reward safe sequence, hazard recognition, and correct terminology for respiratory protection."
  },
  {
    "id": "ch34-scene-control-procedures",
    "chapter": "ch34",
    "focus": "Ch 34 Scene Control Procedures",
    "title": "Scene Control Procedures",
    "listen": "Chapter 34, Implementing the Planned Response. Focus on Scene Control Procedures. Size-up is the process of: Rapidly evaluating the critical visual indicators of an incident (what is happening now) Analyzing that information based on your training and experience (what might happen next) Arriving at a conclusion that will serve as the basis for forming and implementing an action plan (what are you going to do about the situation) Size-up methods:",
    "mustKnow": [
      "Size-up is the process of:",
      "Rapidly evaluating the critical visual indicators of an incident (what is happening now)",
      "Analyzing that information based on your training and experience (what might happen next)",
      "Arriving at a conclusion that will serve as the basis for forming and implementing an action plan (what are you going to do about the situation)",
      "Size-up methods:"
    ],
    "examTip": "For Chapter 34, test questions usually reward safe sequence, hazard recognition, and correct terminology for scene control procedures."
  },
  {
    "id": "ch34-the-buddy-system-and-backup-personnel",
    "chapter": "ch34",
    "focus": "Ch 34 The Buddy System and Backup Personnel",
    "title": "The Buddy System and Backup Personnel",
    "listen": "Chapter 34, Implementing the Planned Response. Focus on The Buddy System and Backup Personnel. The Buddy System Without a partner, a responder has no one to assist if they are hurt or exposed to a chemical It will take longer to reach and rescue a responder if they are alone Many tasks require multiple people for safety reasons A single perspective limits situational awareness of on-scene hazards",
    "mustKnow": [
      "The Buddy System",
      "Without a partner, a responder has no one to assist if they are hurt or exposed to a chemical",
      "It will take longer to reach and rescue a responder if they are alone",
      "Many tasks require multiple people for safety reasons",
      "A single perspective limits situational awareness of on-scene hazards"
    ],
    "examTip": "For Chapter 34, test questions usually reward safe sequence, hazard recognition, and correct terminology for the buddy system and backup personnel."
  },
  {
    "id": "ch34-the-incident-command-system",
    "chapter": "ch34",
    "focus": "Ch 34 The Incident Command System",
    "title": "The Incident Command System",
    "listen": "Chapter 34, Implementing the Planned Response. Focus on The Incident Command System. CAN Report The CAN report allows you to distill a message to its most basic parts Conditions Use a CAN Report: To brief others about a task",
    "mustKnow": [
      "CAN Report",
      "The CAN report allows you to distill a message to its most basic parts",
      "Conditions",
      "Use a CAN Report:",
      "To brief others about a task"
    ],
    "examTip": "For Chapter 34, test questions usually reward safe sequence, hazard recognition, and correct terminology for the incident command system."
  },
  {
    "id": "ch35-specific-ppe-for-hazardous-materials-response",
    "chapter": "ch35",
    "focus": "Ch 35 Specific PPE for Hazardous Materials Response",
    "title": "Specific PPE for Hazardous Materials Response",
    "listen": "Chapter 35, Hazardous Materials Responder Personal Protective Equipment. Focus on Specific PPE for Hazardous Materials Response. There are four levels of PPE A through D Operations-level responders wear chemical-protective clothing and equipment for a variety of reasons Level A: Vapor Protective The highest level of protection",
    "mustKnow": [
      "There are four levels of PPE",
      "A through D",
      "Operations-level responders wear chemical-protective clothing and equipment for a variety of reasons",
      "Level A: Vapor Protective",
      "The highest level of protection"
    ],
    "examTip": "For Chapter 35, test questions usually reward safe sequence, hazard recognition, and correct terminology for specific ppe for hazardous materials response."
  },
  {
    "id": "ch35-safety",
    "chapter": "ch35",
    "focus": "Ch 35 Safety",
    "title": "Safety",
    "listen": "Chapter 35, Hazardous Materials Responder Personal Protective Equipment. Focus on Safety. PPE Safety PPE provides protection from hazardous materials, but it comes with risks Hazardous materials suits are specialized PPE, but they do not make the wearer invincible! Risks posed by: Environmental hazards",
    "mustKnow": [
      "PPE Safety",
      "PPE provides protection from hazardous materials, but it comes with risks",
      "Hazardous materials suits are specialized PPE, but they do not make the wearer invincible!",
      "Risks posed by:",
      "Environmental hazards"
    ],
    "examTip": "For Chapter 35, test questions usually reward safe sequence, hazard recognition, and correct terminology for safety."
  },
  {
    "id": "ch35-reporting-and-documenting",
    "chapter": "ch35",
    "focus": "Ch 35 Reporting and Documenting",
    "title": "Reporting and Documenting",
    "listen": "Chapter 35, Hazardous Materials Responder Personal Protective Equipment. Focus on Reporting and Documenting. Documentation is important for many reasons Documents potential exposures for long-term health monitoring Provides exposure history Supports compensation claims Identifies PPE issues",
    "mustKnow": [
      "Documentation is important for many reasons",
      "Documents potential exposures for long-term health monitoring",
      "Provides exposure history",
      "Supports compensation claims",
      "Identifies PPE issues"
    ],
    "examTip": "For Chapter 35, test questions usually reward safe sequence, hazard recognition, and correct terminology for reporting and documenting."
  },
  {
    "id": "ch36-control-options-infectious",
    "chapter": "ch36",
    "focus": "Ch 36 Control Options Infectious",
    "title": "Control Options Infectious",
    "listen": "Chapter 36, Product Control. Focus on Control Options Infectious. Influences on Product Control Strategies Features of released material influence product control strategies: What is the chemical? What is the potential size of the release? What hazards does the material present?",
    "mustKnow": [
      "Influences on Product Control Strategies",
      "Features of released material influence product control strategies:",
      "What is the chemical?",
      "What is the potential size of the release?",
      "What hazards does the material present?"
    ],
    "examTip": "For Chapter 36, test questions usually reward safe sequence, hazard recognition, and correct terminology for control options infectious."
  },
  {
    "id": "ch36-recovery",
    "chapter": "ch36",
    "focus": "Ch 36 Recovery",
    "title": "Recovery",
    "listen": "Chapter 36, Product Control. Focus on Recovery. Objectives: Return the area to preincident condition Return the facility or mode of transportation to the responsible party Dispose of the hazardous material Recovery of the material",
    "mustKnow": [
      "Objectives:",
      "Return the area to preincident condition",
      "Return the facility or mode of transportation to the responsible party",
      "Dispose of the hazardous material",
      "Recovery of the material"
    ],
    "examTip": "For Chapter 36, test questions usually reward safe sequence, hazard recognition, and correct terminology for recovery."
  }
];

const finalChapterQuizQuestions = [
  {
    "chapter": "ch23",
    "tag": "Ch 23",
    "q": "What is the main subject of Chapter 23?",
    "choices": [
      "Advanced Fire Suppression",
      "Assisting Special Rescue Teams",
      "Regulations, Standards, and Laws",
      "Recognizing and Identifying the Hazards"
    ],
    "answer": 0,
    "why": "Chapter 23 is titled Advanced Fire Suppression."
  },
  {
    "chapter": "ch23",
    "tag": "Ch 23",
    "q": "In Chapter 23, which point belongs with Tactical Decision Making and Size-Up?",
    "choices": [
      "Begin with a decision on strategy",
      "Technical Rescue Incident (TRI)",
      "Steps of Technical Rescue",
      "At any incident scene, the safety of everyone is most important"
    ],
    "answer": 0,
    "why": "This point appears under Tactical Decision Making and Size-Up in Chapter 23."
  },
  {
    "chapter": "ch23",
    "tag": "Ch 23",
    "q": "In Chapter 23, which point belongs with Implementation of Tactics?",
    "choices": [
      "Hose Line and Stream Selection",
      "Technical Rescue Incident (TRI)",
      "Steps of Technical Rescue",
      "At any incident scene, the safety of everyone is most important"
    ],
    "answer": 0,
    "why": "This point appears under Implementation of Tactics in Chapter 23."
  },
  {
    "chapter": "ch23",
    "tag": "Ch 23",
    "q": "In Chapter 23, which point belongs with Flammable Gases?",
    "choices": [
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition",
      "Technical Rescue Incident (TRI)",
      "Steps of Technical Rescue",
      "At any incident scene, the safety of everyone is most important"
    ],
    "answer": 0,
    "why": "This point appears under Flammable Gases in Chapter 23."
  },
  {
    "chapter": "ch23",
    "tag": "Ch 23",
    "q": "In Chapter 23, which point belongs with Liquid-Fuel Fires?",
    "choices": [
      "Class B fires involving combustible and flammable liquids are among the most dangerous and challenging to extinguish",
      "Technical Rescue Incident (TRI)",
      "Steps of Technical Rescue",
      "At any incident scene, the safety of everyone is most important"
    ],
    "answer": 0,
    "why": "This point appears under Liquid-Fuel Fires in Chapter 23."
  },
  {
    "chapter": "ch23",
    "tag": "Ch 23",
    "q": "In Chapter 23, which point belongs with Firefighting Foam?",
    "choices": [
      "Fire control and extinguishment of flammable and combustible liquids requires:",
      "Technical Rescue Incident (TRI)",
      "Steps of Technical Rescue",
      "At any incident scene, the safety of everyone is most important"
    ],
    "answer": 0,
    "why": "This point appears under Firefighting Foam in Chapter 23."
  },
  {
    "chapter": "ch23",
    "tag": "Ch 23",
    "q": "In Chapter 23, which point belongs with Hose Testing and Records?",
    "choices": [
      "Hose Testing and Records",
      "Technical Rescue Incident (TRI)",
      "Steps of Technical Rescue",
      "At any incident scene, the safety of everyone is most important"
    ],
    "answer": 0,
    "why": "This point appears under Hose Testing and Records in Chapter 23."
  },
  {
    "chapter": "ch27",
    "tag": "Ch 27",
    "q": "What is the main subject of Chapter 27?",
    "choices": [
      "Assisting Special Rescue Teams",
      "Advanced Fire Suppression",
      "Regulations, Standards, and Laws",
      "Recognizing and Identifying the Hazards"
    ],
    "answer": 0,
    "why": "Chapter 27 is titled Assisting Special Rescue Teams."
  },
  {
    "chapter": "ch27",
    "tag": "Ch 27",
    "q": "In Chapter 27, which point belongs with Types of Rescues Encountered by Firefighters?",
    "choices": [
      "Technical Rescue Incident (TRI)",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Types of Rescues Encountered by Firefighters in Chapter 27."
  },
  {
    "chapter": "ch27",
    "tag": "Ch 27",
    "q": "In Chapter 27, which point belongs with Steps of Technical Rescue?",
    "choices": [
      "Steps of Technical Rescue",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Steps of Technical Rescue in Chapter 27."
  },
  {
    "chapter": "ch27",
    "tag": "Ch 27",
    "q": "In Chapter 27, which point belongs with General Rescue Scene Procedures?",
    "choices": [
      "At any incident scene, the safety of everyone is most important",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under General Rescue Scene Procedures in Chapter 27."
  },
  {
    "chapter": "ch27",
    "tag": "Ch 27",
    "q": "In Chapter 27, which point belongs with Assisting Rescue Crews?",
    "choices": [
      "Most important thing you can do is prepare for a TRI",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Assisting Rescue Crews in Chapter 27."
  },
  {
    "chapter": "ch27",
    "tag": "Ch 27",
    "q": "In Chapter 27, which point belongs with Categories of Specialized Technical Rescue?",
    "choices": [
      "Many categories of specialized technical rescue",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Categories of Specialized Technical Rescue in Chapter 27."
  },
  {
    "chapter": "ch27",
    "tag": "Ch 27",
    "q": "In Chapter 27, which point belongs with Tools and Equipment?",
    "choices": [
      "Power tools and equipment are used for:",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Tools and Equipment in Chapter 27."
  },
  {
    "chapter": "ch29",
    "tag": "Ch 29",
    "q": "What is the main subject of Chapter 29?",
    "choices": [
      "Regulations, Standards, and Laws",
      "Advanced Fire Suppression",
      "Assisting Special Rescue Teams",
      "Recognizing and Identifying the Hazards"
    ],
    "answer": 0,
    "why": "Chapter 29 is titled Regulations, Standards, and Laws."
  },
  {
    "chapter": "ch29",
    "tag": "Ch 29",
    "q": "In Chapter 29, which point belongs with What is a Hazardous Material??",
    "choices": [
      "Recognize a Hazardous Materials or WMD Incident",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under What is a Hazardous Material? in Chapter 29."
  },
  {
    "chapter": "ch29",
    "tag": "Ch 29",
    "q": "In Chapter 29, which point belongs with Regulations and Standards?",
    "choices": [
      "Regulations",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Regulations and Standards in Chapter 29."
  },
  {
    "chapter": "ch29",
    "tag": "Ch 29",
    "q": "In Chapter 29, which point belongs with Levels of Training?",
    "choices": [
      "The training levels found in HAZWOPER are like the training levels found in the NFPA 470 standard and are identified as awareness, operations, technician, specialist, and incident commander.",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Levels of Training in Chapter 29."
  },
  {
    "chapter": "ch29",
    "tag": "Ch 29",
    "q": "In Chapter 29, which point belongs with Preplanning?",
    "choices": [
      "It is a mistake to assume that a response to a hazardous materials/WMD incident begins when the alarm sounds",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Preplanning in Chapter 29."
  },
  {
    "chapter": "ch30",
    "tag": "Ch 30",
    "q": "What is the main subject of Chapter 30?",
    "choices": [
      "Recognizing and Identifying the Hazards",
      "Advanced Fire Suppression",
      "Assisting Special Rescue Teams",
      "Regulations, Standards, and Laws"
    ],
    "answer": 0,
    "why": "Chapter 30 is titled Recognizing and Identifying the Hazards."
  },
  {
    "chapter": "ch30",
    "tag": "Ch 30",
    "q": "In Chapter 30, which point belongs with Basic Scene Size-Up?",
    "choices": [
      "Risk-Based Response Process:",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Basic Scene Size-Up in Chapter 30."
  },
  {
    "chapter": "ch30",
    "tag": "Ch 30",
    "q": "In Chapter 30, which point belongs with Basic Container Recognition?",
    "choices": [
      "Container: A Receptacle, Piping, or Pipeline Used for Storing or Transporting Material of Any Kind",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Basic Container Recognition in Chapter 30."
  },
  {
    "chapter": "ch30",
    "tag": "Ch 30",
    "q": "In Chapter 30, which point belongs with Transportation and Facility Markings and Information Sheets?",
    "choices": [
      "Marking systems and safety data sheets (SDS) help to identify a released chemical",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Transportation and Facility Markings and Information Sheets in Chapter 30."
  },
  {
    "chapter": "ch30",
    "tag": "Ch 30",
    "q": "In Chapter 30, which point belongs with Harmful Substances\u2019 Routes of Entry into the Human Body?",
    "choices": [
      "For a substance to cause harm to a person or animal, it must first get into or onto the body",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Harmful Substances\u2019 Routes of Entry into the Human Body in Chapter 30."
  },
  {
    "chapter": "ch30",
    "tag": "Ch 30",
    "q": "In Chapter 30, which point belongs with Managing Exposure to Harmful Substances?",
    "choices": [
      "Managing Exposure to Harmful Substances",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Managing Exposure to Harmful Substances in Chapter 30."
  },
  {
    "chapter": "ch31",
    "tag": "Ch 31",
    "q": "What is the main subject of Chapter 31?",
    "choices": [
      "Properties and Effects",
      "Advanced Fire Suppression",
      "Assisting Special Rescue Teams",
      "Regulations, Standards, and Laws"
    ],
    "answer": 0,
    "why": "Chapter 31 is titled Properties and Effects."
  },
  {
    "chapter": "ch31",
    "tag": "Ch 31",
    "q": "In Chapter 31, which point belongs with Physical and Chemical Changes?",
    "choices": [
      "To safely mitigate hazardous materials/weapons of mass destruction (WMD) incidents, it is important to understand the chemical and physical properties of the substances involved",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Physical and Chemical Changes in Chapter 31."
  },
  {
    "chapter": "ch31",
    "tag": "Ch 31",
    "q": "In Chapter 31, which point belongs with Critical Characteristics of Flammable Liquids?",
    "choices": [
      "All materials must be in a gaseous or vapor state prior to flaming combustion: Solids and liquids do not burn, but rather give off a gas or vapor that is ultimately ignited",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Critical Characteristics of Flammable Liquids in Chapter 31."
  },
  {
    "chapter": "ch31",
    "tag": "Ch 31",
    "q": "In Chapter 31, which point belongs with Vapor Density?",
    "choices": [
      "Why is it important to know vapor density of a substance?",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Vapor Density in Chapter 31."
  },
  {
    "chapter": "ch31",
    "tag": "Ch 31",
    "q": "In Chapter 31, which point belongs with Specific Gravity?",
    "choices": [
      "Specific gravity is to liquids what vapor density is to gases and vapors\u2014namely, a comparison value",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Specific Gravity in Chapter 31."
  },
  {
    "chapter": "ch31",
    "tag": "Ch 31",
    "q": "In Chapter 31, which point belongs with Water Solubility?",
    "choices": [
      "The ability of a substance to dissolve in water",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Water Solubility in Chapter 31."
  },
  {
    "chapter": "ch31",
    "tag": "Ch 31",
    "q": "In Chapter 31, which point belongs with Corrosivity (pH)?",
    "choices": [
      "Corrosivity is a property of a material that reflects its ability to cause damage on contact with skin, eyes, or other parts of the body",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Corrosivity (pH) in Chapter 31."
  },
  {
    "chapter": "ch32",
    "tag": "Ch 32",
    "q": "What is the main subject of Chapter 32?",
    "choices": [
      "Understanding the Hazards",
      "Advanced Fire Suppression",
      "Assisting Special Rescue Teams",
      "Regulations, Standards, and Laws"
    ],
    "answer": 0,
    "why": "Chapter 32 is titled Understanding the Hazards."
  },
  {
    "chapter": "ch32",
    "tag": "Ch 32",
    "q": "In Chapter 32, which point belongs with Operations-Level Container Recognition?",
    "choices": [
      "Capacities Greater Than:",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Operations-Level Container Recognition in Chapter 32."
  },
  {
    "chapter": "ch32",
    "tag": "Ch 32",
    "q": "In Chapter 32, which point belongs with Transporting Hazardous Materials?",
    "choices": [
      "It is essential that responders become familiar with the types of chemical transport vehicles they might encounter during a transportation emergency",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Transporting Hazardous Materials in Chapter 32."
  },
  {
    "chapter": "ch32",
    "tag": "Ch 32",
    "q": "In Chapter 32, which point belongs with Collecting Hazard and Response Information?",
    "choices": [
      "Resources that Provide Technical Information",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Collecting Hazard and Response Information in Chapter 32."
  },
  {
    "chapter": "ch32",
    "tag": "Ch 32",
    "q": "In Chapter 32, which point belongs with Potential Terrorist Incidents?",
    "choices": [
      "Terrorist Threats",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Potential Terrorist Incidents in Chapter 32."
  },
  {
    "chapter": "ch33",
    "tag": "Ch 33",
    "q": "What is the main subject of Chapter 33?",
    "choices": [
      "Estimating Potential Harm and Planning A Response",
      "Advanced Fire Suppression",
      "Assisting Special Rescue Teams",
      "Regulations, Standards, and Laws"
    ],
    "answer": 0,
    "why": "Chapter 33 is titled Estimating Potential Harm and Planning A Response."
  },
  {
    "chapter": "ch33",
    "tag": "Ch 33",
    "q": "In Chapter 33, which point belongs with Estimating the Potential Harm or Severity of the incident?",
    "choices": [
      "Hazardous materials/WMD incident response objectives should be based on the need to protect and reduce the threat to life, property, critical systems, and the environment",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Estimating the Potential Harm or Severity of the incident in Chapter 33."
  },
  {
    "chapter": "ch33",
    "tag": "Ch 33",
    "q": "In Chapter 33, which point belongs with Plan an Initial Response?",
    "choices": [
      "Understanding the nature of an incident and determining a course of action that will favorable change the outcome",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Plan an Initial Response in Chapter 33."
  },
  {
    "chapter": "ch33",
    "tag": "Ch 33",
    "q": "In Chapter 33, which point belongs with Protective Actions at the Operations Level?",
    "choices": [
      "Number one response priority at a hazardous materials incident: evaluating the threat of life",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Protective Actions at the Operations Level in Chapter 33."
  },
  {
    "chapter": "ch33",
    "tag": "Ch 33",
    "q": "In Chapter 33, which point belongs with Reporting the Size and Scope of the Incident?",
    "choices": [
      "Terrorist Threats",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Reporting the Size and Scope of the Incident in Chapter 33."
  },
  {
    "chapter": "ch33",
    "tag": "Ch 33",
    "q": "In Chapter 33, which point belongs with Personal Protective Equipment?",
    "choices": [
      "Determination of PPE needed is based on:",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Personal Protective Equipment in Chapter 33."
  },
  {
    "chapter": "ch33",
    "tag": "Ch 33",
    "q": "In Chapter 33, which point belongs with Respiratory Protection?",
    "choices": [
      "Positive-Pressure Self-Contained Breathing Apparatus",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Respiratory Protection in Chapter 33."
  },
  {
    "chapter": "ch34",
    "tag": "Ch 34",
    "q": "What is the main subject of Chapter 34?",
    "choices": [
      "Implementing the Planned Response",
      "Advanced Fire Suppression",
      "Assisting Special Rescue Teams",
      "Regulations, Standards, and Laws"
    ],
    "answer": 0,
    "why": "Chapter 34 is titled Implementing the Planned Response."
  },
  {
    "chapter": "ch34",
    "tag": "Ch 34",
    "q": "In Chapter 34, which point belongs with Scene Control Procedures?",
    "choices": [
      "Size-up is the process of:",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Scene Control Procedures in Chapter 34."
  },
  {
    "chapter": "ch34",
    "tag": "Ch 34",
    "q": "In Chapter 34, which point belongs with The Buddy System and Backup Personnel?",
    "choices": [
      "The Buddy System",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under The Buddy System and Backup Personnel in Chapter 34."
  },
  {
    "chapter": "ch34",
    "tag": "Ch 34",
    "q": "In Chapter 34, which point belongs with The Incident Command System?",
    "choices": [
      "CAN Report",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under The Incident Command System in Chapter 34."
  },
  {
    "chapter": "ch35",
    "tag": "Ch 35",
    "q": "What is the main subject of Chapter 35?",
    "choices": [
      "Hazardous Materials Responder Personal Protective Equipment",
      "Advanced Fire Suppression",
      "Assisting Special Rescue Teams",
      "Regulations, Standards, and Laws"
    ],
    "answer": 0,
    "why": "Chapter 35 is titled Hazardous Materials Responder Personal Protective Equipment."
  },
  {
    "chapter": "ch35",
    "tag": "Ch 35",
    "q": "In Chapter 35, which point belongs with Specific PPE for Hazardous Materials Response?",
    "choices": [
      "There are four levels of PPE",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Specific PPE for Hazardous Materials Response in Chapter 35."
  },
  {
    "chapter": "ch35",
    "tag": "Ch 35",
    "q": "In Chapter 35, which point belongs with Safety?",
    "choices": [
      "PPE Safety",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Safety in Chapter 35."
  },
  {
    "chapter": "ch35",
    "tag": "Ch 35",
    "q": "In Chapter 35, which point belongs with Reporting and Documenting?",
    "choices": [
      "Documentation is important for many reasons",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Reporting and Documenting in Chapter 35."
  },
  {
    "chapter": "ch36",
    "tag": "Ch 36",
    "q": "What is the main subject of Chapter 36?",
    "choices": [
      "Product Control",
      "Advanced Fire Suppression",
      "Assisting Special Rescue Teams",
      "Regulations, Standards, and Laws"
    ],
    "answer": 0,
    "why": "Chapter 36 is titled Product Control."
  },
  {
    "chapter": "ch36",
    "tag": "Ch 36",
    "q": "In Chapter 36, which point belongs with Control Options Infectious?",
    "choices": [
      "Influences on Product Control Strategies",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Control Options Infectious in Chapter 36."
  },
  {
    "chapter": "ch36",
    "tag": "Ch 36",
    "q": "In Chapter 36, which point belongs with Recovery?",
    "choices": [
      "Objectives:",
      "Begin with a decision on strategy",
      "Hose Line and Stream Selection",
      "Flammable gases burn in the presence of an oxidant when provided with a source of ignition"
    ],
    "answer": 0,
    "why": "This point appears under Recovery in Chapter 36."
  }
];

const finalChapterFlashcards = [
  [
    "Tactical Decision Making and Size-Up",
    "Chapter 23 topic in Advanced Fire Suppression: Begin with a decision on strategy",
    "ch23"
  ],
  [
    "Ch 23 Tactical Decision Making and Size-Up",
    "Strategy: description of the tactics to use to achieve broad goals of the incident",
    "ch23"
  ],
  [
    "Implementation of Tactics",
    "Chapter 23 topic in Advanced Fire Suppression: Hose Line and Stream Selection",
    "ch23"
  ],
  [
    "Ch 23 Implementation of Tactics",
    "After size-up is complete, crew leader/IC develops the IAP with an initial determination of strategy and communicates it to all",
    "ch23"
  ],
  [
    "Flammable Gases",
    "Chapter 23 topic in Advanced Fire Suppression: Flammable gases burn in the presence of an oxidant when provided with a source of ignition",
    "ch23"
  ],
  [
    "Ch 23 Flammable Gases",
    "Liquified petroleum gas (propane)",
    "ch23"
  ],
  [
    "Liquid-Fuel Fires",
    "Chapter 23 topic in Advanced Fire Suppression: Class B fires involving combustible and flammable liquids are among the most dangerous and challenging to extinguish",
    "ch23"
  ],
  [
    "Ch 23 Liquid-Fuel Fires",
    "Produce huge amounts of heat energy",
    "ch23"
  ],
  [
    "Firefighting Foam",
    "Chapter 23 topic in Advanced Fire Suppression: Fire control and extinguishment of flammable and combustible liquids requires:",
    "ch23"
  ],
  [
    "Ch 23 Firefighting Foam",
    "Proper foam application",
    "ch23"
  ],
  [
    "Hose Testing and Records",
    "Chapter 23 topic in Advanced Fire Suppression: Hose Testing and Records",
    "ch23"
  ],
  [
    "Ch 23 Hose Testing and Records",
    "Firefighter II hose testing procedures are complicated and require special equipment",
    "ch23"
  ],
  [
    "Types of Rescues Encountered by Firefighters",
    "Chapter 27 topic in Assisting Special Rescue Teams: Technical Rescue Incident (TRI)",
    "ch27"
  ],
  [
    "Ch 27 Types of Rescues Encountered by Firefighters",
    "Rescue incident that requires firefighters who have been trained and equipped with specialized tools and techniques and work together as a team within the ICS",
    "ch27"
  ],
  [
    "Steps of Technical Rescue",
    "Chapter 27 topic in Assisting Special Rescue Teams: Steps of Technical Rescue",
    "ch27"
  ],
  [
    "Ch 27 Steps of Technical Rescue",
    "Preparation",
    "ch27"
  ],
  [
    "General Rescue Scene Procedures",
    "Chapter 27 topic in Assisting Special Rescue Teams: At any incident scene, the safety of everyone is most important",
    "ch27"
  ],
  [
    "Ch 27 General Rescue Scene Procedures",
    "At a TRI, many issues need to be considered: they can be dangerous",
    "ch27"
  ],
  [
    "Assisting Rescue Crews",
    "Chapter 27 topic in Assisting Special Rescue Teams: Most important thing you can do is prepare for a TRI",
    "ch27"
  ],
  [
    "Ch 27 Assisting Rescue Crews",
    "At any TRI, follow orders of the company officer",
    "ch27"
  ],
  [
    "Categories of Specialized Technical Rescue",
    "Chapter 27 topic in Assisting Special Rescue Teams: Many categories of specialized technical rescue",
    "ch27"
  ],
  [
    "Ch 27 Categories of Specialized Technical Rescue",
    "Many problems, hazards, tools, and techniques are shared between categories",
    "ch27"
  ],
  [
    "Tools and Equipment",
    "Chapter 27 topic in Assisting Special Rescue Teams: Power tools and equipment are used for:",
    "ch27"
  ],
  [
    "Ch 27 Tools and Equipment",
    "Lighting",
    "ch27"
  ],
  [
    "What is a Hazardous Material?",
    "Chapter 29 topic in Regulations, Standards, and Laws: Recognize a Hazardous Materials or WMD Incident",
    "ch29"
  ],
  [
    "Ch 29 What is a Hazardous Material?",
    "Your ability to recognize a potential hazardous materials/weapons of mass destruction incident is a critical first step to ensuring safety for all involved",
    "ch29"
  ],
  [
    "Regulations and Standards",
    "Chapter 29 topic in Regulations, Standards, and Laws: Regulations",
    "ch29"
  ],
  [
    "Ch 29 Regulations and Standards",
    "Mandates that are issued and enforced by governmental bodies",
    "ch29"
  ],
  [
    "Levels of Training",
    "Chapter 29 topic in Regulations, Standards, and Laws: The training levels found in HAZWOPER are like the training levels found in the NFPA 470 standard and are identified as awareness, operations, technician, specialist, and incident commander.",
    "ch29"
  ],
  [
    "Ch 29 Levels of Training",
    "HAZWOPER and NFPA 470",
    "ch29"
  ],
  [
    "Preplanning",
    "Chapter 29 topic in Regulations, Standards, and Laws: It is a mistake to assume that a response to a hazardous materials/WMD incident begins when the alarm sounds",
    "ch29"
  ],
  [
    "Ch 29 Preplanning",
    "The response to a hazardous materials/WMD incident begins much before the alarm sounds",
    "ch29"
  ],
  [
    "Basic Scene Size-Up",
    "Chapter 30 topic in Recognizing and Identifying the Hazards: Risk-Based Response Process:",
    "ch30"
  ],
  [
    "Ch 30 Basic Scene Size-Up",
    "A systematic process",
    "ch30"
  ],
  [
    "Basic Container Recognition",
    "Chapter 30 topic in Recognizing and Identifying the Hazards: Container: A Receptacle, Piping, or Pipeline Used for Storing or Transporting Material of Any Kind",
    "ch30"
  ],
  [
    "Ch 30 Basic Container Recognition",
    "Container size, type, and material of construction provide clues to the substance inside",
    "ch30"
  ],
  [
    "Transportation and Facility Markings and Information Sheets",
    "Chapter 30 topic in Recognizing and Identifying the Hazards: Marking systems and safety data sheets (SDS) help to identify a released chemical",
    "ch30"
  ],
  [
    "Ch 30 Transportation and Facility Markings and Information Sheets",
    "Environmental hazard",
    "ch30"
  ],
  [
    "Harmful Substances\u2019 Routes of Entry into the Human Body",
    "Chapter 30 topic in Recognizing and Identifying the Hazards: For a substance to cause harm to a person or animal, it must first get into or onto the body",
    "ch30"
  ],
  [
    "Ch 30 Harmful Substances\u2019 Routes of Entry into the Human Body",
    "Chemical substances can enter in four ways",
    "ch30"
  ],
  [
    "Managing Exposure to Harmful Substances",
    "Chapter 30 topic in Recognizing and Identifying the Hazards: Managing Exposure to Harmful Substances",
    "ch30"
  ],
  [
    "Ch 30 Managing Exposure to Harmful Substances",
    "Damage that hazardous materials and WMDs inflict is a function of:",
    "ch30"
  ],
  [
    "Physical and Chemical Changes",
    "Chapter 31 topic in Properties and Effects: To safely mitigate hazardous materials/weapons of mass destruction (WMD) incidents, it is important to understand the chemical and physical properties of the substances involved",
    "ch31"
  ],
  [
    "Ch 31 Physical and Chemical Changes",
    "Chemical and physical properties are the characteristics of a substance that are measurable",
    "ch31"
  ],
  [
    "Critical Characteristics of Flammable Liquids",
    "Chapter 31 topic in Properties and Effects: All materials must be in a gaseous or vapor state prior to flaming combustion: Solids and liquids do not burn, but rather give off a gas or vapor that is ultimately ignited",
    "ch31"
  ],
  [
    "Ch 31 Critical Characteristics of Flammable Liquids",
    "When considering the fire potential of a flammable liquid, you should consider:",
    "ch31"
  ],
  [
    "Vapor Density",
    "Chapter 31 topic in Properties and Effects: Why is it important to know vapor density of a substance?",
    "ch31"
  ],
  [
    "Ch 31 Vapor Density",
    "Vapor density tells us if a gas will:",
    "ch31"
  ],
  [
    "Specific Gravity",
    "Chapter 31 topic in Properties and Effects: Specific gravity is to liquids what vapor density is to gases and vapors\u2014namely, a comparison value",
    "ch31"
  ],
  [
    "Ch 31 Specific Gravity",
    "A comparison between the weight of a liquid chemical and the weight of water",
    "ch31"
  ],
  [
    "Water Solubility",
    "Chapter 31 topic in Properties and Effects: The ability of a substance to dissolve in water",
    "ch31"
  ],
  [
    "Ch 31 Water Solubility",
    "Water is most commonly used agent, but may not be a good choice to use to extinguish a fire in a chemical emergency because it can react violently with certain chemicals",
    "ch31"
  ],
  [
    "Corrosivity (pH)",
    "Chapter 31 topic in Properties and Effects: Corrosivity is a property of a material that reflects its ability to cause damage on contact with skin, eyes, or other parts of the body",
    "ch31"
  ],
  [
    "Ch 31 Corrosivity (pH)",
    "Reflects a material\u2019s ability to cause damage on contact with skin, eyes, or other parts of the body",
    "ch31"
  ],
  [
    "Operations-Level Container Recognition",
    "Chapter 32 topic in Understanding the Hazards: Capacities Greater Than:",
    "ch32"
  ],
  [
    "Ch 32 Operations-Level Container Recognition",
    "119 gallons of liquid",
    "ch32"
  ],
  [
    "Transporting Hazardous Materials",
    "Chapter 32 topic in Understanding the Hazards: It is essential that responders become familiar with the types of chemical transport vehicles they might encounter during a transportation emergency",
    "ch32"
  ],
  [
    "Ch 32 Transporting Hazardous Materials",
    "Roadway Transportation: Cargo Tank",
    "ch32"
  ],
  [
    "Collecting Hazard and Response Information",
    "Chapter 32 topic in Understanding the Hazards: Resources that Provide Technical Information",
    "ch32"
  ],
  [
    "Ch 32 Collecting Hazard and Response Information",
    "Responsible person for any chemical substances maintains the source(s) of information about hazardous cargo",
    "ch32"
  ],
  [
    "Potential Terrorist Incidents",
    "Chapter 32 topic in Understanding the Hazards: Terrorist Threats",
    "ch32"
  ],
  [
    "Ch 32 Potential Terrorist Incidents",
    "Terrorism has changed the way public safety agencies operate",
    "ch32"
  ],
  [
    "Estimating the Potential Harm or Severity of the incident",
    "Chapter 33 topic in Estimating Potential Harm and Planning A Response: Hazardous materials/WMD incident response objectives should be based on the need to protect and reduce the threat to life, property, critical systems, and the environment",
    "ch33"
  ],
  [
    "Ch 33 Estimating the Potential Harm or Severity of the incident",
    "Two main organizations establish and publish the toxicological data used by hazardous materials/WMD responders to understand the health effects of an identified pool of chemical substances:",
    "ch33"
  ],
  [
    "Plan an Initial Response",
    "Chapter 33 topic in Estimating Potential Harm and Planning A Response: Understanding the nature of an incident and determining a course of action that will favorable change the outcome",
    "ch33"
  ],
  [
    "Ch 33 Plan an Initial Response",
    "When planning an initial hazardous materials/WMD incident response, it is important to be mindful of the safety of the responding personnel",
    "ch33"
  ],
  [
    "Protective Actions at the Operations Level",
    "Chapter 33 topic in Estimating Potential Harm and Planning A Response: Number one response priority at a hazardous materials incident: evaluating the threat of life",
    "ch33"
  ],
  [
    "Ch 33 Protective Actions at the Operations Level",
    "If there is no life threat, immediate or anticipated: the severity of the incident is diminished",
    "ch33"
  ],
  [
    "Reporting the Size and Scope of the Incident",
    "Chapter 33 topic in Estimating Potential Harm and Planning A Response: Terrorist Threats",
    "ch33"
  ],
  [
    "Ch 33 Reporting the Size and Scope of the Incident",
    "Terrorism has changed the way public safety agencies operate",
    "ch33"
  ],
  [
    "Personal Protective Equipment",
    "Chapter 33 topic in Estimating Potential Harm and Planning A Response: Determination of PPE needed is based on:",
    "ch33"
  ],
  [
    "Ch 33 Personal Protective Equipment",
    "The hazardous material involved",
    "ch33"
  ],
  [
    "Respiratory Protection",
    "Chapter 33 topic in Estimating Potential Harm and Planning A Response: Positive-Pressure Self-Contained Breathing Apparatus",
    "ch33"
  ],
  [
    "Ch 33 Respiratory Protection",
    "Commonly provided by SCBA",
    "ch33"
  ],
  [
    "Scene Control Procedures",
    "Chapter 34 topic in Implementing the Planned Response: Size-up is the process of:",
    "ch34"
  ],
  [
    "Ch 34 Scene Control Procedures",
    "Rapidly evaluating the critical visual indicators of an incident (what is happening now)",
    "ch34"
  ],
  [
    "The Buddy System and Backup Personnel",
    "Chapter 34 topic in Implementing the Planned Response: The Buddy System",
    "ch34"
  ],
  [
    "Ch 34 The Buddy System and Backup Personnel",
    "Without a partner, a responder has no one to assist if they are hurt or exposed to a chemical",
    "ch34"
  ],
  [
    "The Incident Command System",
    "Chapter 34 topic in Implementing the Planned Response: CAN Report",
    "ch34"
  ],
  [
    "Ch 34 The Incident Command System",
    "The CAN report allows you to distill a message to its most basic parts",
    "ch34"
  ],
  [
    "Specific PPE for Hazardous Materials Response",
    "Chapter 35 topic in Hazardous Materials Responder Personal Protective Equipment: There are four levels of PPE",
    "ch35"
  ],
  [
    "Ch 35 Specific PPE for Hazardous Materials Response",
    "A through D",
    "ch35"
  ],
  [
    "Safety",
    "Chapter 35 topic in Hazardous Materials Responder Personal Protective Equipment: PPE Safety",
    "ch35"
  ],
  [
    "Ch 35 Safety",
    "PPE provides protection from hazardous materials, but it comes with risks",
    "ch35"
  ],
  [
    "Reporting and Documenting",
    "Chapter 35 topic in Hazardous Materials Responder Personal Protective Equipment: Documentation is important for many reasons",
    "ch35"
  ],
  [
    "Ch 35 Reporting and Documenting",
    "Documents potential exposures for long-term health monitoring",
    "ch35"
  ],
  [
    "Control Options Infectious",
    "Chapter 36 topic in Product Control: Influences on Product Control Strategies",
    "ch36"
  ],
  [
    "Ch 36 Control Options Infectious",
    "Features of released material influence product control strategies:",
    "ch36"
  ],
  [
    "Recovery",
    "Chapter 36 topic in Product Control: Objectives:",
    "ch36"
  ],
  [
    "Ch 36 Recovery",
    "Return the area to preincident condition",
    "ch36"
  ]
];

const chapter28Sections = [
  {
    id: "ch28-why-investigate",
    chapter: "ch28",
    focus: "Ch 28 Investigation",
    title: "Why fires are investigated",
    listen:
      "Chapter 28 is understanding fire investigation. Fires are investigated to determine origin and cause, identify accidental hazards, find possible criminal activity, improve fire prevention, support reports, and help prevent similar fires. Firefighters are often the first people to see the scene before conditions are changed by suppression, overhaul, ventilation, weather, and cleanup.",
    mustKnow: [
      "Fire investigation seeks the fire's origin and cause.",
      "Investigation supports prevention, safety, reporting, and possible criminal cases.",
      "Firefighters may observe important evidence before the formal investigator arrives.",
      "Scene observations should be communicated and documented accurately."
    ],
    examTip: "Investigation questions often reward preserving evidence and reporting observations, not guessing the cause."
  },
  {
    id: "ch28-firefighter-role",
    chapter: "ch28",
    focus: "Ch 28 Firefighter Role",
    title: "The firefighter's role",
    listen:
      "A firefighter's role is to protect life, control the fire, preserve possible evidence, observe conditions, and report what they saw. Firefighters should note fire location, smoke and flame conditions, doors and windows, unusual odors, blocked exits, people on scene, statements made, and anything moved during operations. During overhaul, disturb only what is necessary and protect the suspected area of origin when possible.",
    mustKnow: [
      "Observe fire, smoke, heat, odors, people, and conditions on arrival.",
      "Report unusual findings through the chain of command.",
      "Avoid unnecessary disturbance of the area of origin.",
      "Document items moved, doors opened, windows broken, and suppression actions when relevant."
    ],
    examTip: "The firefighter does not have to solve the case. The firefighter protects, observes, preserves, and reports."
  },
  {
    id: "ch28-after-fire",
    chapter: "ch28",
    focus: "Ch 28 After Fire",
    title: "After the fire is out",
    listen:
      "After extinguishment, the scene can still be dangerous and legally important. Firefighters should watch for rekindle, collapse, utilities, toxic products, and sharp debris while also protecting evidence. Injuries and fatalities require careful documentation and preservation of the scene. Access may need to be controlled so evidence is not lost, contaminated, or moved before investigators complete their work.",
    mustKnow: [
      "Post-fire scenes still contain safety hazards.",
      "Fire-related injuries and fatalities increase the need to preserve the scene.",
      "Control access to protect evidence and maintain scene integrity.",
      "Overhaul should be balanced with evidence preservation."
    ],
    examTip: "After knockdown, think two tracks: firefighter safety and evidence protection."
  },
  {
    id: "ch28-formal-investigation",
    chapter: "ch28",
    focus: "Ch 28 Formal Investigation",
    title: "Formal investigation and legal authority",
    listen:
      "Formal fire investigation is performed by trained fire investigators or other authorized officials. They determine point of origin, fire cause, fire spread, and whether the fire was accidental, natural, incendiary, or undetermined. Legal authority matters when entering, securing, or transferring property. Firefighters should follow department policy and avoid giving unsupported opinions about origin, cause, or responsibility.",
    mustKnow: [
      "Trained investigators conduct the formal investigation.",
      "Investigators determine point of origin and fire cause.",
      "Cause classifications include accidental, natural, incendiary, and undetermined.",
      "Legal authority matters when entering, securing, or transferring property."
    ],
    examTip: "If the question asks who determines cause, choose trained investigators or authorized officials."
  },
  {
    id: "ch28-arson-youth",
    chapter: "ch28",
    focus: "Ch 28 Arson",
    title: "Arson and youth fire-setters",
    listen:
      "Arson is the crime of intentionally setting a fire or causing an explosion under unlawful circumstances. Firefighters should treat suspicious indicators carefully, preserve evidence, and report observations. Youth fire-setters are a special concern because the response may include education, intervention, family involvement, and referral through approved local programs, not just punishment.",
    mustKnow: [
      "Arson involves intentionally setting a fire or causing an explosion unlawfully.",
      "Suspicious indicators should be reported and preserved.",
      "Do not handle or move possible evidence unless necessary for safety.",
      "Youth fire-setter cases may require education, intervention, and referral."
    ],
    examTip: "For suspicious fires, preserve and report. Do not improvise an investigation."
  }
];

const chapter28QuizQuestions = [
  {
    chapter: "ch28",
    tag: "Ch 28 Investigation",
    q: "What is one major purpose of fire investigation?",
    choices: ["Determine the fire's origin and cause", "Replace SCBA inspections", "Choose hose color", "Skip reports"],
    answer: 0,
    why: "Fire investigation seeks to determine where and why the fire started."
  },
  {
    chapter: "ch28",
    tag: "Ch 28 Role",
    q: "What is a firefighter's role at a possible fire investigation scene?",
    choices: ["Observe, preserve, and report", "Guess the final cause immediately", "Move all evidence outside", "Let anyone enter"],
    answer: 0,
    why: "Firefighters should protect life, preserve evidence when possible, and report observations."
  },
  {
    chapter: "ch28",
    tag: "Ch 28 Role",
    q: "Which observation may be important to report?",
    choices: ["Unusual odors or fire conditions", "Only the lunch schedule", "Only the apparatus paint", "Only the weather a week later"],
    answer: 0,
    why: "Unusual odors, smoke, flame, doors, windows, and people on scene can matter."
  },
  {
    chapter: "ch28",
    tag: "Ch 28 Evidence",
    q: "What should firefighters avoid during overhaul when possible?",
    choices: ["Unnecessary disturbance of the area of origin", "Wearing PPE", "Communicating through command", "Watching for rekindle"],
    answer: 0,
    why: "The suspected origin area may contain evidence."
  },
  {
    chapter: "ch28",
    tag: "Ch 28 Safety",
    q: "What remains a concern after the fire is out?",
    choices: ["Scene hazards and evidence protection", "Only station chores", "Only the chapter title", "No safety concerns at all"],
    answer: 0,
    why: "Post-fire scenes can still contain collapse, toxic, utility, rekindle, and evidence concerns."
  },
  {
    chapter: "ch28",
    tag: "Ch 28 Investigation",
    q: "Who conducts the formal fire investigation?",
    choices: ["Trained investigators or authorized officials", "Any bystander", "Only the property owner", "Only the newest firefighter"],
    answer: 0,
    why: "Formal investigation is handled by trained or legally authorized personnel."
  },
  {
    chapter: "ch28",
    tag: "Ch 28 Cause",
    q: "Which is a fire cause classification?",
    choices: ["Accidental", "Hydraulic", "Ventilated", "Combination department"],
    answer: 0,
    why: "Cause classifications include accidental, natural, incendiary, and undetermined."
  },
  {
    chapter: "ch28",
    tag: "Ch 28 Cause",
    q: "What does incendiary mean in fire investigation?",
    choices: ["A fire intentionally set under unlawful circumstances", "A fire caused only by weather", "A sprinkler valve", "A CPR method"],
    answer: 0,
    why: "Incendiary fires involve intentional unlawful ignition."
  },
  {
    chapter: "ch28",
    tag: "Ch 28 Legal",
    q: "Why does legal authority matter at a fire investigation?",
    choices: ["It affects entering, securing, and transferring property", "It changes hose diameter", "It replaces scene safety", "It chooses firefighter rank"],
    answer: 0,
    why: "Investigators and departments must follow legal authority when handling property and scenes."
  },
  {
    chapter: "ch28",
    tag: "Ch 28 Youth",
    q: "What may youth fire-setter cases require?",
    choices: ["Education, intervention, and referral", "Ignoring the event", "Only painting tools", "Only shutting off sprinklers"],
    answer: 0,
    why: "Youth fire-setter response may include approved education, intervention, and referral."
  }
];

const chapter28Flashcards = [
  ["Fire investigation", "Process of determining fire origin, cause, spread, and related circumstances.", "ch28"],
  ["Origin", "Location where the fire began.", "ch28"],
  ["Cause", "The event, action, or condition that brought ignition source, fuel, and oxidizer together.", "ch28"],
  ["Firefighter role", "Protect life, observe, preserve evidence when possible, and report findings.", "ch28"],
  ["Area of origin", "Suspected area where the fire began and where evidence may be concentrated.", "ch28"],
  ["Scene integrity", "Protecting the scene from unnecessary movement, contamination, or access.", "ch28"],
  ["Formal investigation", "Investigation conducted by trained investigators or legally authorized officials.", "ch28"],
  ["Accidental cause", "Fire cause without intentional human act to start a fire.", "ch28"],
  ["Natural cause", "Fire cause from natural events such as lightning.", "ch28"],
  ["Incendiary cause", "Fire intentionally set under unlawful circumstances.", "ch28"],
  ["Undetermined cause", "Cause classification used when evidence does not support a specific cause.", "ch28"],
  ["Arson", "Crime of intentionally setting a fire or causing an explosion unlawfully.", "ch28"],
  ["Youth fire-setter", "Young person involved in fire-setting who may need education, intervention, or referral.", "ch28"]
];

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
sections.push(...middleChapterSections);
quizQuestions.push(...middleChapterQuizQuestions);
flashcards.push(...middleChapterFlashcards);
sections.push(...addedChapterSections);
quizQuestions.push(...addedChapterQuizQuestions);
flashcards.push(...addedChapterFlashcards);
sections.push(...chapter28Sections);
quizQuestions.push(...chapter28QuizQuestions);
flashcards.push(...chapter28Flashcards);
sections.push(...finalChapterSections);
quizQuestions.push(...finalChapterQuizQuestions);
flashcards.push(...finalChapterFlashcards);

const CHAPTER_LABELS = {
  "": "Select a chapter",
  all: "All Chapters",
  ch1: "Chapter 1",
  ch2: "Chapter 2",
  ch3: "Chapter 3",
  ch4: "Chapter 4",
  ch5: "Chapter 5",
  ch6: "Chapter 6",
  ch7: "Chapter 7",
  ch8: "Chapter 8",
  ch9: "Chapter 9",
  ch10: "Chapter 10",
  ch11: "Chapter 11",
  ch12: "Chapter 12",
  ch13: "Chapter 13",
  ch14: "Chapter 14",
  ch15: "Chapter 15",
  ch16: "Chapter 16",
  ch17: "Chapter 17",
  ch18: "Chapter 18",
  ch19: "Chapter 19",
  ch20: "Chapter 20",
  ch21: "Chapter 21",
  ch22: "Chapter 22",
  ch23: "Chapter 23",
  ch24: "Chapter 24",
  ch25: "Chapter 25",
  ch26: "Chapter 26",
  ch27: "Chapter 27",
  ch28: "Chapter 28",
  ch29: "Chapter 29",
  ch30: "Chapter 30",
  ch31: "Chapter 31",
  ch32: "Chapter 32",
  ch33: "Chapter 33",
  ch34: "Chapter 34",
  ch35: "Chapter 35",
  ch36: "Chapter 36",
  ems: "EMS"
};
const CHAPTER_ORDER = ["ch1", "ch2", "ch3", "ch4", "ch5", "ch6", "ch7", "ch8", "ch9", "ch10", "ch11", "ch12", "ch13", "ch14", "ch15", "ch16", "ch17", "ch18", "ch19", "ch20", "ch21", "ch22", "ch23", "ch24", "ch25", "ch26", "ch27", "ch28", "ch29", "ch30", "ch31", "ch32", "ch33", "ch34", "ch35", "ch36", "ems"];
const CHAPTER_RANK = new Map(CHAPTER_ORDER.map((chapter, index) => [chapter, index]));
const compareByChapter = (left, right) => (CHAPTER_RANK.get(left.chapter ?? left[2]) ?? 999) - (CHAPTER_RANK.get(right.chapter ?? right[2]) ?? 999);
sections.sort(compareByChapter);
quizQuestions.sort(compareByChapter);
flashcards.sort(compareByChapter);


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
