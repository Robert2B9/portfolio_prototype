/*
  content.js: every fact shown in the portfolio lives here, and nowhere else.

  Source: 04-content-bank.md (approved by Robert, 23 Dec 2026).
  Rule: never add a fact that is not in 04. Anything unknown is written as
  the string "TODO", which the page shows as a grey TODO mark.

  Requirement D (connected story) is defined by the `skills` arrays on each
  project: [skillId, "How I used it" line]. The Skills page, the skill filter
  and the skill tags are all generated from these, so links always match.

  This is a plain script that sets one global object, instead of a .json file,
  because browsers refuse to load .json from a file opened straight off disk.
*/
window.PORTFOLIO = {

  person: {
    name: "Robert Sahlqvist",
    tagline: "MSc in Software Engineering and Technology from Chalmers (2024), now studying for an MSc in Interaction Design and Technology at Chalmers. Based in Gothenburg.",
    overview: "I want to work in a team that builds software people actually use. I can contribute to both how something works and how it is to use.",
    photo: { src: "images/robert.jpg", alt: "Portrait of Robert Sahlqvist in a dark suit, green tie and white student cap." }
  },

  /* Contact details are stored scrambled (reversed, then base64) so that bots
     scanning the public repo for emails and phone numbers don't find them.
     app.js puts them together only when someone opens Contact me. */
  contact: {
    emailEnc: "bW9jLmxpYW10b2hAdHNpdnFsaGFzLnRyZWJvcg==",
    phoneEnc: "NDAgOTcgODQ4IDM3IDY0Kw==",
    telEnc: "NDA5Nzg0ODM3NjQr",
    linkedin: "https://www.linkedin.com/in/robert-sahlqvist-789501227/",
    github: "https://github.com/Robert2B9"
  },

  /* Skill catalogue. `extra` = evidence outside Projects (shown on the Skills page). */
  skillList: [
    ["ai-proto", "AI-assisted prototyping"],
    ["feasibility", "Requirements and feasibility"],
    ["dsys", "Design systems"],
    ["wireframing", "Wireframing"],
    ["ia", "Information architecture"],
    ["latex", "LaTeX"],
    ["csharp", "C# / .NET MAUI, MVVM"],
    ["ai-int", "AI integration"],
    ["java", "Java"],
    ["python", "Python"],
    ["testing", "Software testing"],
    ["research", "Research and analysis"],
    ["dataviz", "Data visualisation"],
    ["detail", "Attention to detail"],
    ["proofreading", "Proofreading"],
    ["organising", "Organising"],
    ["mentoring", "Mentoring"],
    ["printing", "Rapid prototyping and functional design", { extra: [["3D printing (Personal)", "i-printing", "Designed functional 3D-printed parts together with Claude, an AI assistant"]] }],
    ["intl", "Working in international teams"],
    ["teamwork", "Teamwork in groups of 4 to 7"],
    ["scrum", "Scrum"],
    ["gui", "Graphical interfaces"]
  ],

  /* Skill map on the landing page: how the skills are grouped, and on which side.
     A name instead of a skill id = a skill from `education` that has no project yet. */
  skillGroups: [
    { name: "Design", side: "left", skills: ["ia", "wireframing", "dsys", "ai-proto", "printing", "gui", "Interaction design methods"] },
    { name: "Analysis and detail", side: "left", skills: ["research", "feasibility", "latex", "detail", "proofreading", "Requirements engineering"] },
    { name: "Development", side: "right", skills: ["java", "csharp", "python", "ai-int", "dataviz", "testing", "Computer graphics", "Software engineering principles", "Security"] },
    { name: "Working with others", side: "right", skills: ["intl", "teamwork", "mentoring", "organising", "scrum", "Project management"] }
  ],

  projects: [
    {
      id: "notice-tuve", name: "Notice TuVe", type: "School", year: "2026", team: "4, international",
      role: "Built the interactive prototype",
      overview: "A location-based digital noticeboard at Tuve Torg, made to bring Tuve residents closer. Social Gothenburg course, group Milky Way: Jia Wei Chow, Mercy Kramlich, Lisa Wadenbrant and me.",
      part: "I built the interactive prototype, using AI tools. I was critical of the posting machine and paper scanner in our early concept from the start, and during planning the whole group agreed to drop them.",
      approach: "The group made paper prototypes and a Figma prototype and tested them with Tuve residents. I then built the interactive prototype of the MVP.",
      result: "In the group's usability test, 8 Tuve residents gave a SUS score of 76.56.",
      lessons: "Raising a practical concern early is worth it, even if the group only gets there later.",
      image: { src: "images/notice-tuve.jpg", alt: "Screenshot of the Notice TuVe prototype: a cork noticeboard with pinned event notices, category buttons and an idea box." },
      demo: { src: "demos/notice-tuve.html", label: "Notice TuVe interactive prototype of the MVP, group Milky Way" },
      skills: [
        ["ai-proto", "Built the interactive prototype with AI tools"],
        ["feasibility", "Questioned the posting machine and scanner early; the group later dropped them"],
        ["intl", "International team of 4"],
        ["teamwork", "Team of 4"]
      ]
    },
    {
      id: "ar-glasses", name: "AR glasses concept", type: "School", year: "2026", team: "4, international",
      role: "Helped with the LaTeX for the report",
      overview: "An AR glasses concept for autistic young adults. Interaction design methodology course.",
      part: "I helped with the LaTeX for the report, in the ACM format, using AI tools.",
      approach: "The group prototyped the concept as a paper sketch, a Figma UI, a cardboard mockup and a 3D-printed frame.",
      result: "A written report on the concept, in the ACM format.",
      lessons: "TODO",
      skills: [
        ["latex", "Helped set up the report in the ACM format"],
        ["intl", "International team of 4"],
        ["teamwork", "Team of 4"]
      ]
    },
    {
      id: "ai-planner", name: "AI planner (DAT595)", type: "School", year: "2026", team: "4, international",
      role: "Did all the prompting for the prototype",
      overview: "An AI-based planner and calendar desktop app. Group project in the Graphical Interfaces course (DAT595), ongoing.",
      part: "I did all the prompting for the prototype, while we discussed as a group what to change. I built our group's design system into the prototype, in light and dark mode.",
      approach: "Paper sketches, then our own design system with light and dark modes, then the prototype.",
      result: "Ongoing.",
      lessons: "TODO",
      image: { src: "images/ai-planner.jpg", alt: "Screenshot of the AI planner prototype: a month view of December 2026 with coloured entries and an assistant panel on the right." },
      demo: { src: "demos/ai-planner.html", label: "AI planner prototype, DAT595 group project", mobileNote: "This prototype was made for computer screens, so it is cramped on a phone." },
      skills: [
        ["ai-proto", "Did all the prompting for the prototype, based on group discussions"],
        ["dsys", "Built our group's design system into the prototype, in light and dark mode"],
        ["gui", "The group project in the course: the interface of a calendar and planner"],
        ["intl", "International team of 4"],
        ["teamwork", "Team of 4"]
      ]
    },
    {
      id: "recipe-app", name: "Recipe app (hackathon)", type: "Personal", year: "2026", team: "Solo",
      role: "Built all the code",
      overview: "A step-by-step cooking app with a timer for each step and AI recipe suggestions from Gemini, built at a hackathon.",
      part: "I wrote all the code.",
      approach: "C# with .NET MAUI and the MVVM pattern. I later refactored it into a separate domain library.",
      result: "The presentation went well.",
      lessons: "TODO",
      link: { label: "The hackathon code on GitHub", href: "https://github.com/Robert2B9/HackChalmers2026" },
      code: {
        caption: "From the class that keeps track of which step of the recipe you are on (C#).",
        text: `public bool IsFirstStep
{
    get { return CurrentStepIndex == 0; }
}
public bool IsLastStep
{
    get { return CurrentStepIndex == Recipe.Steps.Count - 1; }
}
public int StepNumber
{
    get { return CurrentStepIndex + 1; }
}

public void Next()
{
    if (!IsLastStep) CurrentStepIndex++;
}

public void Previous()
{
    if(!IsFirstStep) CurrentStepIndex--;
}`
      },
      skills: [
        ["csharp", "Wrote all the code for a step-by-step cooking app with timers"],
        ["ai-int", "Added recipe suggestions using Gemini"]
      ]
    },
    {
      id: "llm-thesis", name: "Master's thesis: LLM integration patterns", type: "School", year: "2024", team: "2, international",
      role: "Documented the projects",
      overview: "Master's thesis \"Exploring Patterns in LLM Integration\", with S. Ganesh, supervised by Dr. Robert Feldt.",
      part: "I documented the projects and contacted developers for a few informal interviews over Discord.",
      approach: "We reviewed 15 open-source LLM projects and analysed 9 of them. It was an academic investigation; nothing was implemented.",
      result: "A catalogue of 12 design patterns in Gang-of-Four format, published by Chalmers.",
      lessons: "TODO",
      link: { label: "Read the thesis (Chalmers Open Digital Repository)", href: "https://odr.chalmers.se/items/937e2040-cd9a-4798-9d33-52a815d482bd" },
      skills: [
        ["research", "Documented open-source projects for a catalogue of 12 design patterns"],
        ["intl", "International team of 2"]
      ]
    },
    {
      id: "megagame", name: "Bachelor's thesis: classroom megagame", type: "School", year: "2022", team: "6",
      role: "Java backend",
      overview: "Bachelor's thesis: A Classroom Compatible Megagame.",
      part: "I worked on the Java backend and implemented a polymorphic class hierarchy for solar systems, with stars, black holes and planets. I also wrote the classes for the technology tree and for rolling dice, and a first version of a generator for random stars and planets.",
      approach: "A Java backend that used Spring to a modest degree.",
      result: "Our bachelor's thesis report.",
      lessons: "TODO",
      code: {
        caption: "From my part of the class hierarchy: a planet can have moons, as long as there is room for them in its orbits (Java).",
        text: `public void addSatellite(Planetoid satellite) {
    if (satellite.size >= this.size) {
        throw new IllegalArgumentException("Satellite is too large");
    }
    if (satelliteWeight + satellite.size >= size){
        throw new IllegalArgumentException("Satellite is either too large or the orbits are full");
    }
    this.satellites.add(satellite);
    satelliteWeight += satellite.size;
}`
      },
      skills: [
        ["java", "Wrote the class hierarchy for solar systems in the backend"],
        ["teamwork", "Team of 6"]
      ]
    },
    {
      id: "vasttrafik", name: "Home Assistant Västtrafik plugin", type: "School", year: "2023", team: "6",
      role: "Built the trip functionality",
      overview: "Västtrafik runs the public transport around Gothenburg, and Home Assistant is an open-source smart home system. We extended the existing plugin that connects them, written in Python. Software Evolution Project course.",
      part: "I built the trip functionality: listing possible trips, reducing each trip to its useful details, estimating arrival times and finding the coordinates of the stops along the way. I also prototyped some of the UI.",
      approach: "TODO",
      result: "A working plugin that plans journeys with changes, shows how full the vehicles are, alerts you when your stop is coming up, and shows routes, nearby stops and the traffic situation.",
      lessons: "TODO",
      code: {
        caption: "From my part of the plugin: the arrival time for each leg of a trip with changes (Python, my first version from December 2023).",
        text: `def get_eta_transfer(trip):
    trip_eta_with_transfer = []
    for x in range(len(trip)):
        estTime = datetime.fromisoformat(trip[x]["estimatedArrivalTime"])
        formatted_timestamp = estTime.strftime('%H:%M')
        trip_eta_with_transfer.append(formatted_timestamp)
    return trip_eta_with_transfer`
      },
      skills: [
        ["python", "Built the trip functionality and cleaned up the trip data"],
        ["teamwork", "Team of 6"]
      ]
    },
    {
      id: "dat321", name: "Quality assurance and testing (DAT321)", type: "School", year: "2022", team: "Individual and 4",
      role: "SonarQube analysis, mutation testing report",
      overview: "Quality assurance and testing course.",
      part: "On my own, I analysed Flask, Scrapy and Tornado with SonarQube. In a group of four, I wrote parts Q2 and Q3 of a report on PIT mutation testing of Apache Commons CLI.",
      approach: "Static analysis with SonarQube and mutation testing with PIT.",
      result: "The group's report on mutation testing.",
      lessons: "TODO",
      skills: [
        ["testing", "Analysed three projects with SonarQube and wrote two parts of the mutation testing report"],
        ["teamwork", "Group of 4"]
      ]
    },
    {
      id: "agile", name: "Agile software project", type: "School", year: "2021", team: "7",
      role: "Built and tested the data visualisation",
      overview: "An agile software project for a real client, a hedge fund that kept track of all its stocks in one Excel file. The goal was a web app with tags, filters, statistics and charts.",
      part: "I worked on the charts that visualised the data, in JavaScript with React and D3. I built a bar chart, a distribution chart and the first version of the pie chart, which my teammates then developed further for the app.",
      approach: "TODO",
      result: "The team did not deliver anything very useful to the client. I include the project anyway, because it is part of the full picture.",
      lessons: "I like this type of work and would take the same part again.",
      skills: [
        ["dataviz", "Built and tested the charts that visualised the data"],
        ["scrum", "Our team worked with Scrum. We used it in most courses after this one too"],
        ["teamwork", "Team of 7"]
      ]
    },
    {
      id: "songbook", name: "Choir songbooks (Gröna boken 3)", type: "Association", year: "2020", team: "5 editors",
      role: "Responsible for all sheet music",
      overview: "Sheet music for the Chalmers men's choir songbooks. Gröna boken 3 has 150 songs on 368 pages.",
      part: "The sheet music had barely moved in years and nobody else was willing to take it on, so I did. I transcribed about two thirds of the songs in Sibelius, standardised all of them and applied the proofreading corrections. I finished it in a few months.",
      approach: "Transcription and standardisation in Sibelius.",
      result: "Published, and listed in Libris with me as an editor.",
      lessons: "TODO",
      skills: [
        ["detail", "Transcribed about two thirds of 150 songs and standardised all of them"],
        ["proofreading", "Applied the proofreading corrections to the sheet music"]
      ]
    },
    {
      id: "tour", name: "Choir tour committee", type: "Association", year: "2023", team: "3",
      role: "Accommodation and travel",
      overview: "The committee for the men's choir's yearly trip abroad.",
      part: "I found accommodation and booked train and plane tickets.",
      approach: "TODO",
      result: "The trip went well.",
      lessons: "TODO",
      skills: [
        ["organising", "Found accommodation and booked trains and flights"]
      ]
    },
    {
      id: "phadder", name: "Phadder (student mentor)", type: "Association", year: "2023", team: "14 mentors",
      role: "Student mentor",
      overview: "Student mentor for new students on the IT programme during the introduction weeks.",
      part: "I was one of 14 mentors looking after a group of new students. I showed them where to go and helped them understand university life.",
      approach: "TODO",
      result: "It was a pleasant time, and I feel that people enjoyed my company.",
      lessons: "TODO",
      skills: [
        ["mentoring", "Helped new students find their way in their first weeks"]
      ]
    },
    {
      id: "portfolio", name: "This portfolio", type: "School", year: "2026", team: "Solo",
      role: "Everything",
      overview: "This portfolio, for the Graphical Interfaces course.",
      part: "I chose the file explorer theme, decided the structure and drew the first wireframes in draw.io.",
      approach: "The clickable wireframe and this prototype were built with AI assistance, from my wireframes and direction.",
      result: "In progress.",
      lessons: "TODO",
      image: { src: "images/portfolio.jpg", alt: "Screenshot of this portfolio's Projects page, a file explorer with a sidebar, a project list and a preview pane." },
      skills: [
        ["wireframing", "Drew the first wireframes in draw.io"],
        ["ia", "Decided the five main places and how skills link to projects"],
        ["gui", "The individual project in the course: this website"]
      ]
    }
  ],

  /* What the courses behind the skills cover, in short, based on Chalmers' public course syllabi.
     They describe the course, not what Robert did in it. */
  courses: {
    "Interaction design methodology": "Design methods for user experience and aesthetics, with exercises and a group project.",
    "Graphical Interfaces": "Layout, interaction sequences, and look and feel, with a group project and an individual one.",
    "Computer Graphics": "Algorithms for 3D graphics, from real-time to photorealistic rendering, with labs.",
    "Design and implementation of graphical interfaces": "Guidelines and common patterns for easy-to-use interfaces, and a group project building an application for a specific user group.",
    "Agile software project management": "Following a structured development process as a team, in a practical project.",
    "Software engineering principles for complex systems": "Modelling and building large software systems that exist in many variants.",
    "Testing, debugging and verification": "Unit tests, debugging, and formal specification and verification of programs.",
    "Quality assurance and testing": "Software quality and metrics, test planning, and automated testing.",
    "Advanced requirements engineering": "Finding, negotiating, documenting and checking requirements, and handling changes to them.",
    "Project management": "Organising, leading, planning and controlling projects in technology companies.",
    "Computer security": "Threats and protection: access control, cryptography, network security and risk analysis, with labs."
  },

  /* Education. Skill chips: [skillId or "", label, course]. "" = no linked project, shown as grey text.
     course = the course (or list of courses) it comes from, where known (shown in the skill map). short = name used in the skill map. */
  education: [
    {
      name: "MSc Interaction Design and Technology", short: "MSc Interaction Design and Technology", where: "Chalmers", when: "Aug 2026 to present",
      skills: [["", "Interaction design methods", "Interaction design methodology"], ["ai-proto", "AI-assisted prototyping"], ["wireframing", "Wireframing"], ["ia", "Information architecture"], ["gui", "Graphical interfaces", "Graphical Interfaces"], ["", "Computer graphics", "Computer Graphics"]]
    },
    {
      name: "Civilingenjör, Information Technology; MSc Software Engineering and Technology (300 credits)", short: "MSc Software Engineering and Technology", where: "Chalmers", when: "Autumn 2019 to May 2024 (degree dated 31 July 2024)",
      note: "Top grade (5) in Software engineering principles for complex systems, and in Professional development for engineers and English.",
      skills: [["java", "Java"], ["csharp", "C#"], ["python", "Python"], ["", "Software engineering principles", "Software engineering principles for complex systems"], ["testing", "Software testing", ["Quality assurance and testing", "Testing, debugging and verification"]], ["gui", "Graphical interfaces", "Design and implementation of graphical interfaces"], ["", "Requirements engineering", "Advanced requirements engineering"], ["", "Security", "Computer security"], ["", "Project management", "Project management"], ["scrum", "Scrum", "Agile software project management"]]
    },
    {
      name: "Foundation year (basår)", where: "Chalmers", when: "2018 to 2019",
      note: "Mostly, it gave me friends.",
      skills: [["", "Chemistry"], ["", "Maths"], ["", "Physics"]]
    },
    {
      name: "Chemical engineering, bachelor's programme (left after 1 year)", where: "Chalmers", when: "2017 to 2018",
      note: "About 33 credits of chemistry were later counted towards my MSc.",
      skills: [["", "Organic, inorganic and physical chemistry"], ["", "Laboratory work"]]
    }
  ],

  /* Experience: [what, type, when, related links [[label, route]]] */
  experience: [
    ["Grounds assistant, HSB Brf Ängen", "Summer job", "Summers 2017 and 2018", "Weeding and mowing", []],
    ["Kitchen helper, Gunnebo slott och trädgårdar", "Summer job", "Summer 2016", "Food prep, bread and dishes", []],
    ["Phadder (student mentor), IT programme", "Association", "2023", "", [["Phadder", "p-phadder"]]],
    ["Chalmers men's choir", "Association", "Since 2017", "", [["Songbooks", "p-songbook"], ["Tour committee", "p-tour"]]],
    ["Chalmers chamber choir", "Association", "Since September 2025", "", []]
  ],

  /* Personal: interest folders. Leaf folders without `photos` show placeholders. */
  interests: [
    { id: "plants", name: "Plants", text: "I grow plants in raised beds." },
    {
      id: "printing", name: "3D printing",
      text: "I design functional parts and 3D print them. The models are made in OpenSCAD together with Claude, an AI assistant, so they show rapid prototyping and functional design more than 3D modelling.",
      children: [
        { id: "can-box", name: "Can box with hidden locks",
          text: "A carrying box for six 33 cl cans, with two locks built into the front. There is also a version for four cans. The click switch inside the locks is not my design: it is a fidget toy by kriswillcode. The original model has about 220,000 triangles and crashed OpenSCAD, so Claude rebuilt it as a lighter model, under my direction and to my requirements.",
          link: { label: "The original switch by kriswillcode (Printables)", href: "https://www.printables.com/model/883531-print-in-place-fidget-toggle-switch" },
          turn: { dir: "images/turn/can-box", start: 3, alt: "3D model of the can box, open, with six compartments" },
          photos: [
            { kind: "Photo", src: "images/can-box-photo.jpg", caption: "The printed box, in dark red and black. The two knobs on the front work the locks." },
            { kind: "Render", src: "images/can-box-1.jpg", caption: "Closed and locked. Only the two knobs show; pushing them outwards, towards the open padlocks, unlocks the lid." },
            { kind: "Render", src: "images/can-box-2.jpg", caption: "Open. The round grooves beside the cans leave room for your fingers when you lift one out." },
            { kind: "Render", src: "images/can-box-3.jpg", caption: "The back, with a fold-down handle. Carried by the handle, the weight goes through the back wall and not through the lid or the locks." }
          ] },
        { id: "bottle-box", name: "Gift box for a whisky bottle",
          text: "A gift box for a 35 cl whisky bottle, printed in two colours. The lid slides up in grooves and clicks shut. The greeting on the lid is a setting in the model, so each box can be made for a different person.",
          turn: { dir: "images/turn/bottle-box", start: 3, alt: "3D model of the gift box standing up, brown with a gold floral pattern" },
          photos: [
            { kind: "Photo", src: "images/bottle-box-photo.jpg", caption: "The top half of the printed box, in brown and gold. The two slots make a springy tab that clicks the lid shut." },
            { kind: "Render", src: "images/bottle-box-1.jpg", caption: "Closed. The gold pattern is set into the brown so the surface is flat. The greeting and name are placeholders." },
            { kind: "Render", src: "images/bottle-box-2.jpg", caption: "Half open. The lid slides up and out through the top." },
            { kind: "Render", src: "images/bottle-box-3.jpg", caption: "Inside, without the lid. Two ribs are cut to the shape of the bottle, and a springy clip holds its neck so it stays in place when the box stands open." },
            { kind: "Render", src: "images/bottle-box-4.jpg", caption: "The back, with its own pattern. The vines on the sides are separate panels, glued into recesses." }
          ] },
        { id: "glue-box", name: "Box for a tube of superglue",
          text: "A small box with a sliding lid and no screws or other hardware.",
          turn: { dir: "images/turn/glue-box", start: 3, alt: "3D model of the glue box with its sliding lid half open" },
          photos: [
            { kind: "Render", src: "images/glue-box-1.jpg", caption: "Closed. A springy finger in the lid clicks into place, so the lid stays shut." },
            { kind: "Render", src: "images/glue-box-2.jpg", caption: "Half open. The lid slides in grooves along the side walls." }
          ] },
        { id: "rimfire-box", name: "Box for .22 LR cartridges",
          text: "A storage box for .22 LR, the small calibre used by everyone from youth shooters to Olympic biathletes. I shot air rifle and .22 LR rifle myself in my early teens. The box holds 50 cartridges, and a sliding plate uncovers one row of five at a time.",
          turn: { dir: "images/turn/rimfire-box", start: 3, alt: "3D model of the .22 LR box, open, with the plate pulled out three rows" },
          photos: [
            { kind: "Photo", src: "images/rimfire-box-photo.jpg", caption: "The printed box, closed. The lid turns on a metal rod along the back." },
            { kind: "Render", src: "images/rimfire-box-1.jpg", caption: "Open, with the plate pulled out three rows. It clicks at each row, and the notches along the edge show how many rows are open." },
            { kind: "Render", src: "images/rimfire-box-2.jpg", caption: "Closed. A tab on the lid blocks the plate, so it can't slide out while the box is shut." }
          ] }
      ]
    },
    {
      id: "crafts", name: "Handcrafted items",
      text: "Woodworking, metalwork and antique restoration. I am a member of the T-RAX workshop at Chalmers. Each project has its own folder with progress photos.",
      children: [
        { id: "small-hammer", name: "Small cross peen hammer", text: "Making a new wooden handle for a hammer.",
          photos: [
            { kind: "Photo", src: "images/small-hammer-1.jpg", focus: "8%", caption: "The blank, cut to a rough shape along the pencil lines, next to the hammer head." },
            { kind: "Photo", src: "images/small-hammer-2.jpg", focus: "0%", caption: "The corners rounded off, with the centre line still showing." },
            { kind: "Photo", src: "images/small-hammer-3.jpg", focus: "4%", caption: "Smoothed." },
            { kind: "Photo", src: "images/small-hammer-4.jpg", focus: "10%", caption: "The head on the handle, while the handle was still thick." },
            { kind: "Photo", src: "images/small-hammer-5.jpg", focus: "14%", caption: "Later, with the handle made much thinner." }
          ] },
        { id: "big-hammer", name: "Big cross peen hammer", text: "Making a new wooden handle for a hammer.",
          photos: [{ kind: "Photo", src: "images/hammer-handle-1.jpg", focus: "0%", caption: "The handle blank marked out in pencil, next to the hammer." }] },
        { id: "axe-handle", name: "Axe handle", text: "Making a new wooden handle for an axe.",
          photos: [
            { kind: "Photo", src: "images/axe-handle-1.jpg", caption: "Shaping the handle with a drawknife." },
            { kind: "Photo", src: "images/axe-handle-2.jpg", caption: "Refining the shape with a spokeshave." },
            { kind: "Photo", src: "images/axe-handle-slot.jpg", focus: "80%", caption: "A slot sawn in the top of the handle, for the wedge that holds the axe head." },
            { kind: "Photo", src: "images/axe-handle-scraper.jpg", focus: "8%", caption: "The shaped handle on the shaving horse, next to a card scraper." },
            { kind: "Photo", src: "images/axe-handle-3.jpg", focus: "85%", caption: "The axe head fitted on the new handle, with the wedge driven in." },
            { kind: "Photo", src: "images/axe-handle-done.jpg", focus: "14%", caption: "The finished axe." }
          ] }
      ]
    },
    {
      id: "choir", name: "Choir",
      text: "I sing in the Chalmers men's choir (since 2017) and the Chalmers chamber choir (since September 2025). I also arrange music for SATB choir. Each arrangement has its own folder with the score and a MIDI file.",
      children: [
        { id: "arr-1", name: "Arrangement 1 (placeholder)", arrangement: true, text: "Placeholder until the score and MIDI files are added." }
      ]
    },
    { id: "godot", name: "Godot", text: "I am teaching myself the Godot game engine." },
    { id: "writing", name: "Fiction writing", text: "I write fiction and build an invented world." }
  ],

  /* Personal documents. Each block: { h: heading, p: [paragraphs], links: [[label, route]] } */
  documents: [
    {
      id: "from", name: "Where I'm from",
      blocks: [
        { p: ["I was born and raised in Mölndal, and I now live in Gothenburg."] },
        { h: "Languages", p: ["Swedish is my native language, and my English is at full professional level. I studied German and Japanese at school, but I don't speak either of them conversationally."] }
      ]
    },
    {
      id: "values", name: "What I value",
      blocks: [
        { h: "Completion", p: ["When something needs doing, I see it through. The sheet music for the Chalmers men's choir songbooks had barely moved in years and nobody else was willing to take it on. I did, and finished it in a few months.", "When I do coding tests for job applications, I set everything else aside until they are done."], links: [["Choir songbooks", "p-songbook"]] },
        { h: "Efficiency", p: ["I would rather finish a job properly once than let it drag on. The songbook work is my clearest example: stalled for years, then done in a few months."], links: [["Choir songbooks", "p-songbook"]] },
        { h: "Honesty", p: ["I don't like lying, and I want to be upfront about any detail people may need to know, even if it would make my position weaker.", "That is why the agile software project is in this portfolio even though our team did not deliver anything very useful, and why any project I recreate as a web demo will say that it is a web recreation made with AI assistance. In teams, it means owning my mistakes."], links: [["Agile software project", "p-agile"], ["How I work in a team", "d-team"]] },
        { h: "A decision a value guided", p: ["Taking on the songbook sheet music when nobody else would. That was completion."], links: [["Choir songbooks", "p-songbook"]] }
      ]
    },
    {
      id: "team", name: "How I work in a team",
      blocks: [
        { p: ["I take on what I'm best at, or what the group needs from me. I'm a better proofreader than writer, and I'm often the one who works with AI tools: I built the interactive prototype for Notice TuVe, helped with the LaTeX for the AR glasses report, and did all the prompting for the AI planner prototype while we discussed as a group what to change."], links: [["Notice TuVe", "p-notice-tuve"], ["AR glasses concept", "p-ar-glasses"], ["AI planner", "p-ai-planner"]] },
        { p: ["Disagreements in my teams have been rare and friendly. When there has been friction, it was usually because I had missed something. I owned it and made sure it didn't happen again.", "One example of a disagreement is Notice TuVe. I was critical of the posting machine and the paper scanner in our early concept from the start. During planning, the whole group agreed to drop them."], links: [["Notice TuVe", "p-notice-tuve"]] },
        { p: ["When I take on a task, people can count on it getting done."], links: [["Choir songbooks", "p-songbook"]] }
      ]
    },
    {
      id: "intl", name: "International and interdisciplinary experience",
      blocks: [
        { p: ["Most of my project teams during both master's programmes have been international, including my master's thesis. In my current programme I work with people from design as well as computer science. I'm often the one who asks what an idea needs in order to work, what it would cost to build, and which requirements it has to meet."], links: [["Master's thesis", "p-llm-thesis"], ["AR glasses concept", "p-ar-glasses"], ["AI planner", "p-ai-planner"]] },
        { p: ["In Notice TuVe, our early concept included a posting machine and a paper scanner. I was critical of them from the start, and during planning the whole group agreed to drop them. It taught me that raising a practical concern early is worth it, even if the group only gets there later."], links: [["Notice TuVe", "p-notice-tuve"]] },
        { p: ["I'm happy to be working with people again."] }
      ]
    },
    {
      id: "ambitions", name: "Ambitions",
      blocks: [
        { p: ["I want to work in a team that builds software people actually use. I have a master's degree in software engineering and am studying for a second one in interaction design, so I can contribute to both how something works and how it is to use. I'm open to different roles, from development and testing to interaction design, and I'm willing to relocate."], links: [["Education", "education"]] },
        { p: ["In five years, I want to have a steady place in a team I enjoy working with, and to be someone who helps turn ideas into things that can be built."], links: [["Notice TuVe", "p-notice-tuve"]] },
        { p: ["Right now I'm learning more web development. After this course, I'll rebuild this portfolio as a full website."], links: [["This portfolio", "p-portfolio"]] }
      ]
    }
  ]
};
