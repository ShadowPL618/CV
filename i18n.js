/* ==============================
   i18n — English / Dutch translations
   ============================== */
const i18n = {
  en: {
    /* Navigation / Toggle */
    "lang.label": "EN",

    /* Download */
    "download.btn": "📄 Download / Print PDF",

    /* Left Column - Personal Info */
    "personal.title": "Personal Info",
    "personal.location": "Helmond, Netherlands",
    "personal.email": "juliuszkrajewski2009@gmail.com",

    /* Left Column - Languages */
    "languages.title": "Languages",

    /* Left Column - Education */
    "education.title": "Education & Accreditations",
    "education.item1": "<strong>Software Engineering</strong> – Ter AA, Helmond <em>(2025–2028)</em>",
    "education.item2": "Tech Makers Certificate – <em>2025</em>",
    "education.item3": "Helmond DigiDebat – <em>2025</em>",
    "education.item4": "Drone Team Co‑Pilot / 3D Designer / EBSY Engineer – <em>2026</em>",
    "education.item5": "Energy Challenges – <em>2026</em>",

    /* Left Column - Key Highlights */
    "highlights.title": "Key Highlights",
    "highlights.item1": "Stadstuin Volunteer",

    /* Right Column - Summary */
    "summary.title": "Summary",
    "summary.content":
      "Multilingual Software Engineering Student with a focus on Web Development and Embedded Systems. I have a proven track record in technical problem‑solving through high‑stakes competitions and community‑driven projects. Passionate about building functional, user‑centric applications and optimising hardware‑software integration.\
      \
      On a personal note, I pride myself on being a punctual and focused professional who thrives in collaborative team environments. I bring a creative approach to technical challenges and maintain a disciplined, results-oriented work ethic.",

    /* Technical Skills */
    "skills.title": "Technical Skills",
    "skills.lang_label": "Programming languages",
    "skills.tools_label": "Frameworks and tools",
    "skills.soft_label": "Soft skills",
    "skills.communication": "Communication",
    "skills.teamwork": "Team Collaboration",
    "skills.problem_solving": "Problem‑Solving",

    /* Projects - heading */
    "projects.title": "Projects",

    /* Web Development group */
    "projects.wede": "🟦 Web Development (WEDE)",
    "projects.calculator": "<strong>Calculator++</strong> — Advanced calculator with converter, projects, and forms. Combines front‑end design (HTML/CSS) with server‑side PHP logic for multi‑function mathematical operations.",
    "projects.gameworld": "<strong>GameWorld</strong> — Full‑stack e‑commerce gaming platform built with PHP, MySQL, and CSS. Features a dynamic database for games, registration system, and admin tools with multiple product categories.",
    "projects.radiogaga": "<strong>RadioGaga</strong> — A professional music information portal with database‑driven navigation, multiple content pages, CRUD operations, and responsive design using CSS FlexBox.",

    /* Embedded Systems group */
    "projects.ebsy": "🟩 Embedded Systems (EBSY)",
    "projects.ev_charging": "<strong>EV Charging System</strong> — Developed logic for a variable charging system, integrating hardware sensors with software control loops to optimise power delivery and user safety. Designed for the <a href=\"https://www.battpulse.com/\" target=\"_blank\" rel=\"noopener\">BattPulse</a> SolarSync EV Charger platform.",
    "projects.marine": "<strong>Marine Electrification</strong> — Drafted comprehensive electrical schematics for a boat motor conversion, focusing on high-voltage power distribution and component integration.",
    "projects.bms_tester": "<strong>BMS Tester Project</strong> — Engineered a diagnostic tool to monitor cell voltages and thermal data, ensuring battery pack longevity and operational safety.",
    "projects.can_rs485": "<strong>Industrial Protocols (CAN/RS485)</strong> — Implemented robust data communication between microcontrollers using CAN bus and RS485, mirroring industry standards for automotive and industrial networking.",
    "projects.safe": "<strong>Safe</strong> — Arduino‑based three‑digit passcode security system using digital I/O, tactile button inputs, LED feedback, sequence validation logic, and timed error‑handling animations.",
    "projects.bike_lamp": "<strong>Bike Lamp</strong> — Arduino‑based multi‑functional bike light system with four distinct modes (Off, On, Blinking, Wave) controlled through iterative button presses.",
    "projects.lcd_controller": "<strong>C‑Controler‑LCD‑I2C</strong> — Arduino UNO R4 WiFi project that reads joystick input, displays directional data on an I2C LCD, and streams movement commands over serial to a connected PC application.",

    /* App Programming group */
    "projects.appr": "🟧 Application Programming (APPR)",
    "projects.python_tools": "<strong>Production-Ready Python Tools</strong> — Architected a Python-based GUI for internal tools, focusing on \"boxing\" the software for seamless deployment and end-user accessibility.",
    "projects.guess_number": "<strong>Guess Number</strong> — Interactive Windows Forms (C#) game where players guess a randomly generated number with real‑time “temperature” feedback, sound effects, and progress tracking.",
    "projects.race": "<strong>Race</strong> — C# Windows Forms derby racing simulation using OOP with class‑based racers, randomised speeds, hidden tab navigation, automated ranking, CSV persistence, and sound integration.",
    "projects.astroidinator": "<strong>Astroidinator</strong> — Fallout‑themed side‑scrolling C# shooter with Arduino joystick controller support, featuring a lore slideshow, multiple enemy types, and a two‑round boss mechanic.",

    /* Project link labels */
    "projects.view_github": "🐙 View on GitHub",
    "projects.private_code": "💼 Code Private / Professional Reference",
    "projects.view_site": "🔌 View Project Site",
    "projects.collab_tag": "🤝 Collaborative Project",

    /* Tech Talent Team */
    "team.title": "Tech Talent Team",
    "team.content":
      "Embedded Systems Engineering for the Ter AA Drone Team. Designed autonomous systems, created 3D‑printed parts, programmed robotic functions, and contributed to competition‑level challenges.",

    /* Interests */
    "interests.title": "Interests",
    "interests.item1": "3D Design (Fusion 360)",
    "interests.item2": "Drone Engineering",
    "interests.item3": "Gaming",
    "interests.item4": "Open‑Source",

    /* Quote */
    "quote.text": "“I will find a way or make one.” — Hannibal Barca",

    /* Skill tags (static - left untranslated in HTML but provided here) */
    "skill.php": "PHP",
    "skill.csharp": "C#",
    "skill.html": "HTML",
    "skill.css": "CSS",
    "skill.mysql": "MySQL",
    "skill.js": "JavaScript",
    "skill.python": "Python",
    "skill.cpp": "C++",
    "skill.git": "Git",
    "skill.github": "GitHub",
    "skill.mysqlwb": "MySQL Workbench",
    "skill.fusion360": "Fusion 360",
    "skill.vscode": "VS Code",

    /* Tech tags inside projects */
    "projects.tech.php": "PHP",
    "projects.tech.html": "HTML",
    "projects.tech.css": "CSS",
    "projects.tech.mysql": "MySQL",
    "projects.tech.js": "JavaScript",
    "projects.tech.cpp": "C++",
    "projects.tech.arduino": "Arduino",
    "projects.tech.sensor": "Sensor Integration",
    "projects.tech.control": "Control Loops",
    "projects.tech.schematics": "Electrical Schematics",
    "projects.tech.power": "Power Distribution",
    "projects.tech.bms": "Battery Management",
    "projects.tech.diagnostics": "Diagnostics",
    "projects.tech.can": "CAN Bus",
    "projects.tech.rs485": "RS485",
    "projects.tech.python": "Python",
    "projects.tech.gui": "GUI Development",
    "projects.tech.deployment": "Deployment",
    "projects.tech.dotnet": ".NET",
  },

  nl: {
    /* Navigation / Toggle */
    "lang.label": "NL",

    /* Download */
    "download.btn": "📄 Download / Afdrukken PDF",

    /* Left Column - Personal Info */
    "personal.title": "Persoonlijke Info",
    "personal.location": "Helmond, Nederland",
    "personal.email": "juliuszkrajewski2009@gmail.com",

    /* Left Column - Languages */
    "languages.title": "Talen",

    /* Left Column - Education */
    "education.title": "Opleiding & Accreditaties",
    "education.item1": "<strong>Software Engineering</strong> – Ter AA, Helmond <em>(2025–2028)</em>",
    "education.item2": "Tech Makers Certificaat – <em>2025</em>",
    "education.item3": "Helmond DigiDebat – <em>2025</em>",
    "education.item4": "Drone Team Co‑Piloot / 3D Ontwerper / EBSY Engineer – <em>2026</em>",
    "education.item5": "Energy Challenges – <em>2026</em>",

    /* Left Column - Key Highlights */
    "highlights.title": "Hoogtepunten",
    "highlights.item1": "Stadstuin Vrijwilliger",

    /* Right Column - Summary */
    "summary.title": "Samenvatting",
    "summary.content":
      "Meertalige Software Engineering student met een focus op Webontwikkeling en Embedded Systems. Ik heb een bewezen staat van dienst in technische probleemoplossing via competities en community-gedreven projecten. Gepassioneerd door het bouwen van functionele, gebruikersgerichte applicaties en het optimaliseren van hardware-software integratie.\
      \
      Persoonlijk ben ik een punctuele en gefocuste professional die floreert in samenwerkende teamomgevingen. Ik breng een creatieve benadering van technische uitdagingen en handhaaf een gedisciplineerde, resultaatgerichte werkethiek.",

    /* Technical Skills */
    "skills.title": "Technische Vaardigheden",
    "skills.lang_label": "Programmeertalen",
    "skills.tools_label": "Frameworks en tools",
    "skills.soft_label": "Soft skills",
    "skills.communication": "Communicatie",
    "skills.teamwork": "Team Samenwerking",
    "skills.problem_solving": "Probleemoplossing",

    /* Projects - heading */
    "projects.title": "Projecten",

    /* Web Development group */
    "projects.wede": "🟦 Web Development (WEDE)",
    "projects.calculator": "<strong>Calculator++</strong> — Geavanceerde rekenmachine met converter, projecten en formulieren. Combineert front‑end ontwerp (HTML/CSS) met server‑side PHP-logica voor multifunctionele wiskundige bewerkingen.",
    "projects.gameworld": "<strong>GameWorld</strong> — Full‑stack e‑commerce gamingplatform gebouwd met PHP, MySQL en CSS. Beschikt over een dynamische database voor games, registratiesysteem en beheertools met meerdere productcategorieën.",
    "projects.radiogaga": "<strong>RadioGaga</strong> — Een professioneel muziekinformatieportaal met database-gestuurde navigatie, meerdere contentpagina's, CRUD-operaties en responsief ontwerp met CSS FlexBox.",

    /* Embedded Systems group */
    "projects.ebsy": "🟩 Embedded Systems (EBSY)",
    "projects.ev_charging": "<strong>EV Laadsysteem</strong> — Ontwikkelde logica voor een variabel laadsysteem, waarbij hardwaresensoren worden geïntegreerd met software-regellussen om de stroomtoevoer en gebruikersveiligheid te optimaliseren. Ontworpen voor het <a href=\"https://www.battpulse.com/\" target=\"_blank\" rel=\"noopener\">BattPulse</a> SolarSync EV Charger platform.",
    "projects.marine": "<strong>Marine Elektrificatie</strong> — Opgestelde uitgebreide elektrische schema's voor een bootmotorconversie, gericht op hoogspanningsstroomverdeling en componentintegratie.",
    "projects.bms_tester": "<strong>BMS Tester Project</strong> — Ontworpen een diagnostische tool om celspanningen en thermische gegevens te monitoren, ter waarborging van de levensduur en operationele veiligheid van accupakketten.",
    "projects.can_rs485": "<strong>Industriële Protocollen (CAN/RS485)</strong> — Implementeerde robuuste datacommunicatie tussen microcontrollers via CAN-bus en RS485, volgens industrienormen voor automobiel- en industriële netwerken.",
    "projects.safe": "<strong>Kluis</strong> — Arduino-gebaseerd driecijferig toegangscode beveiligingssysteem met digitale I/O, tactiele drukknoppen, LED-feedback, sequentievalidatie-logica en getimede foutafhandelingsanimaties.",
    "projects.bike_lamp": "<strong>Fietslamp</strong> — Arduino-gebaseerd multifunctioneel fietsverlichtingssysteem met vier verschillende modi (Uit, Aan, Knipperen, Golf) bediend via iteratieve knopdrukken.",
    "projects.lcd_controller": "<strong>C-Controller-LCD-I2C</strong> — Arduino UNO R4 WiFi-project dat joystickinvoer leest, richtingsgegevens weergeeft op een I2C LCD en bewegingscommando's via serieel naar een aangesloten PC-applicatie streamt.",

    /* App Programming group */
    "projects.appr": "🟧 Application Programming (APPR)",
    "projects.python_tools": "<strong>Productieklare Python Tools</strong> — Ontwierp een Python-gebaseerde GUI voor interne tools, gericht op het \"inpakken\" van de software voor naadloze implementatie en eindgebruikertoegankelijkheid.",
    "projects.guess_number": "<strong>Raad het Getal</strong> — Interactief Windows Forms (C#) spel waarbij spelers een willekeurig gegenereerd getal raden met real‑time “temperatuur”-feedback, geluidseffecten en voortgangsregistratie.",
    "projects.race": "<strong>Race</strong> — C# Windows Forms derby racesimulatie met OOP, klasse-gebaseerde racers, willekeurige snelheden, verborgen tabnavigatie, geautomatiseerde rangschikking, CSV-persistentie en geluidsintegratie.",
    "projects.astroidinator": "<strong>Astroidinator</strong> — Fallout-gerelateerde side‑scrolling C# shooter met Arduino joystick controller ondersteuning, met een lore-diavoorstelling, meerdere vijandtypen en een tweerondes eindbaasmechaniek.",

    /* Project link labels */
    "projects.view_github": "🐙 Bekijk op GitHub",
    "projects.private_code": "💼 Code Privé / Professionele Referentie",
    "projects.view_site": "🔌 Bekijk Project Site",
    "projects.collab_tag": "🤝 Samenwerkingsproject",

    /* Tech Talent Team */
    "team.title": "Tech Talent Team",
    "team.content":
      "Embedded Systems Engineering voor het Ter AA Drone Team. Ontwierp autonome systemen, creëerde 3D-geprinte onderdelen, programmeerde robotfuncties en droeg bij aan uitdagingen op competitieniveau.",

    /* Interests */
    "interests.title": "Interesses",
    "interests.item1": "3D Ontwerp (Fusion 360)",
    "interests.item2": "Drone Techniek",
    "interests.item3": "Gamen",
    "interests.item4": "Open‑Source",

    /* Quote */
    "quote.text": "“Ik zal een weg vinden of er een maken.” — Hannibal Barca",

    /* Skill tags */
    "skill.php": "PHP",
    "skill.csharp": "C#",
    "skill.html": "HTML",
    "skill.css": "CSS",
    "skill.mysql": "MySQL",
    "skill.js": "JavaScript",
    "skill.python": "Python",
    "skill.cpp": "C++",
    "skill.git": "Git",
    "skill.github": "GitHub",
    "skill.mysqlwb": "MySQL Workbench",
    "skill.fusion360": "Fusion 360",
    "skill.vscode": "VS Code",

    /* Tech tags inside projects */
    "projects.tech.php": "PHP",
    "projects.tech.html": "HTML",
    "projects.tech.css": "CSS",
    "projects.tech.mysql": "MySQL",
    "projects.tech.js": "JavaScript",
    "projects.tech.cpp": "C++",
    "projects.tech.arduino": "Arduino",
    "projects.tech.sensor": "Sensor Integratie",
    "projects.tech.control": "Regellussen",
    "projects.tech.schematics": "Elektrische Schema's",
    "projects.tech.power": "Stroomverdeling",
    "projects.tech.bms": "Accubeheer",
    "projects.tech.diagnostics": "Diagnostiek",
    "projects.tech.can": "CAN Bus",
    "projects.tech.rs485": "RS485",
    "projects.tech.python": "Python",
    "projects.tech.gui": "GUI Ontwikkeling",
    "projects.tech.deployment": "Implementatie",
    "projects.tech.dotnet": ".NET",
  }
};