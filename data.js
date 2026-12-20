/* =========================================================
   data.js - ALL sample content lives here (no backend needed).
   To add an event/member/news item, add an object to an array.
   ========================================================= */

const CLUB = { name: "Tech Innovators Club", short: "TIC", email: "tic@betu.edu.eg", phone: "+20 3 459 0000", location: "IT Building, Room B-204, Borg El Arab Technological University" };

/* Events: date format YYYY-MM-DD, time is display text.
   To add a photo, put it in images/ and add at the end of the event:  img: "images/hackathon.jpg" */
const EVENTS = [
  { id: 1, title: "Intro to Web Development Bootcamp", category: "Workshop", date: "2027-01-10", time: "10:00 AM - 2:00 PM", location: "Lab 3, IT Building", seats: 40, speaker: "Eng. Mona Hassan", desc: "A hands-on day covering HTML, CSS and JavaScript basics. Participants build and publish a small personal page by the end of the session.", color: ["#1565c0", "#0d9488"], icon: "💻" },
  { id: 2, title: "Cybersecurity Awareness Seminar", category: "Seminar", date: "2027-01-18", time: "12:00 PM - 2:00 PM", location: "Main Hall", seats: 120, speaker: "Dr. Tamer Fouad", desc: "Learn how phishing, weak passwords and unsafe networks put your data at risk, and how to protect yourself and your university accounts.", color: ["#0f2f4f", "#1565c0"], icon: "🔐" },
  { id: 3, title: "Inter-Level Hackathon 2027", category: "Competition", date: "2027-02-05", time: "9:00 AM - 9:00 PM", location: "Innovation Lab", seats: 60, speaker: "Club Mentors", desc: "Teams of four solve a real campus problem in twelve hours. Prizes for the best prototype, best design and best teamwork.", color: ["#f5a524", "#c2410c"], icon: "🏆", img: "images/kk.png" },
  { id: 4, title: "Git & GitHub for Teams", category: "Workshop", date: "2027-02-14", time: "11:00 AM - 1:00 PM", location: "Lab 2, IT Building", seats: 35, speaker: "Eng. Karim Adel", desc: "Branches, commits, pull requests and code review. Learn the workflow used by professional teams and apply it to a shared project.", color: ["#0d9488", "#0f2f4f"], icon: "🌿" },
  { id: 5, title: "Career Talk: Life as a Junior Developer", category: "Seminar", date: "2027-02-22", time: "1:00 PM - 3:00 PM", location: "Conference Room A", seats: 80, speaker: "Eng. Salma Youssef (Alumna)", desc: "An alumna shares her first year in industry, what interviews look like, and which skills to build while still studying.", color: ["#7c3aed", "#1565c0"], icon: "🎤" },
  { id: 6, title: "UI/UX Design Sprint", category: "Workshop", date: "2027-03-03", time: "10:00 AM - 3:00 PM", location: "Design Studio", seats: 30, speaker: "Eng. Nour Ibrahim", desc: "Go from a user problem to a clickable prototype in one day using sketching, wireframes and usability testing.", color: ["#db2777", "#7c3aed"], icon: "🎨" },
  { id: 7, title: "Club Game Night & Networking", category: "Social", date: "2027-03-12", time: "5:00 PM - 8:00 PM", location: "Student Activity Center", seats: 100, speaker: "Club Board", desc: "Board games, quick coding puzzles and snacks. A relaxed evening to meet members from every level and department.", color: ["#ea580c", "#db2777"], icon: "🎮" },
  { id: 8, title: "Intro to Python & Data Analysis", category: "Workshop", date: "2027-03-20", time: "10:00 AM - 1:00 PM", location: "Lab 1, IT Building", seats: 40, speaker: "Dr. Heba Mostafa", desc: "Write your first Python scripts and analyse a small dataset with simple charts. No prior experience needed.", color: ["#0369a1", "#0d9488"], icon: "📊" }
];

/* Members
   To add a photo, put it in images/ and add:  photo: "images/ahmed.jpg"  (square photo works best) */
const MEMBERS = [
  { name: "Amr Hazem", role: "President", level: "Level 4", bio: "Leads the club strategy and represents TIC in university meetings. Loves backend development.",photo: "images/gg.png" },
  { name: "Omar Haliem", role: "Vice President", level: "Level 4", bio: "Coordinates between committees and keeps projects on schedule. Interested in cloud computing.",photo: "images/Pp.png" },
  { name: "Omar Nabil", role: "Events Manager", level: "Level 3", bio: "Plans workshops, books venues and manages event day logistics." },
  { name: "Yasmin Adel", role: "Technical Lead", level: "Level 3", bio: "Mentors members on web projects and reviews code. Enjoys JavaScript and accessibility." },
  { name: "Hassan Mahmoud", role: "Media & Design", level: "Level 2", bio: "Creates posters, photographs events and runs the club social pages." },
  { name: "Nada Tarek", role: "Secretary", level: "Level 2", bio: "Writes meeting notes, tracks attendance and handles member records." },
  { name: "Mostafa Ali", role: "Treasurer", level: "Level 3", bio: "Manages the club budget and sponsorship requests." },
  { name: "Reem Ashraf", role: "Content Writer", level: "Level 2", bio: "Writes news, event summaries and tutorials for the club blog." },
  { name: "Dr. Heba Mostafa", role: "Faculty Advisor", level: "Staff", bio: "IT Department lecturer who supervises the club and approves activities." }
];

/* News (shown on the home page) */
const NEWS = [
  { title: "TIC wins second place at the Regional Student Tech Fair", date: "2026-12-08", text: "Our smart attendance project impressed the judges and earned second place among 24 university teams." },
  { title: "Registration is open for the 2027 Hackathon", date: "2026-12-14", text: "Teams of four can now sign up. Mentors from industry will join us on the day." },
  { title: "New members welcome session this week", date: "2026-12-17", text: "Over 45 new students joined this semester. Come meet the board and choose a committee." }
];

/* Projects: progress is a percentage */
const PROJECTS = [
  { title: "Smart Attendance System", status: "Ongoing", progress: 70, team: "Technical Lead + 5 members", desc: "A web app that lets lecturers record attendance with QR codes and export reports." },
  { title: "Campus Event App", status: "Ongoing", progress: 45, team: "Events + Tech committees", desc: "A mobile-friendly app that shows campus events and sends reminders to students." },
  { title: "Club Portal Website", status: "Ongoing", progress: 90, team: "Web Development I teams", desc: "This website, built with HTML, CSS and JavaScript to showcase the club and manage registrations." },
  { title: "Open Library Catalog", status: "Completed", progress: 100, team: "Level 2 and 3 members", desc: "A searchable catalog of the department's shared books and lecture notes." },
  { title: "Free Coding Basics Course", status: "Completed", progress: 100, team: "Mentors committee", desc: "An eight-week beginner course taught to 60 first-year students." },
  { title: "Lab Network Mapping", status: "Completed", progress: 100, team: "Networking group", desc: "Documented and labelled the department lab network for easier maintenance." }
];

/* Gallery: color + icon are used to draw placeholder pictures (no image files needed).
   To use real photos, add an "img" field and see renderGallery() in main.js. */
const GALLERY = [
  { title: "Python workshop group photo", category: "Workshops", color: ["#0369a1", "#0d9488"], icon: "🐍" },
  { title: "Hackathon 2026 winners", category: "Competitions", color: ["#f5a524", "#c2410c"], icon: "🏆" },
  { title: "Welcome day for new members", category: "Social", color: ["#db2777", "#7c3aed"], icon: "🎉" },
  { title: "Security seminar Q&A", category: "Seminars", color: ["#0f2f4f", "#1565c0"], icon: "🔐" },
  { title: "Teams building prototypes", category: "Competitions", color: ["#0d9488", "#15803d"], icon: "🛠️" },
  { title: "Git workshop in Lab 2", category: "Workshops", color: ["#1565c0", "#0f2f4f"], icon: "🌿" },
  { title: "Alumni career talk", category: "Seminars", color: ["#7c3aed", "#1565c0"], icon: "🎤" },
  { title: "End of semester gathering", category: "Social", color: ["#ea580c", "#db2777"], icon: "🍕" }
];

/* FAQ for about.html */
const FAQS = [
  { q: "Who can join the club?", a: "Any student at Borg El Arab Technological University can join. Most members are from the IT Department, but all departments are welcome." },
  { q: "Is there a membership fee?", a: "No. Membership is free. Some special events may ask for a small material fee, which is always announced in advance." },
  { q: "Do I need programming experience?", a: "No. We run beginner workshops every semester, and mentors help new members get started." },
  { q: "How do I register for an event?", a: "Open the Events page, choose an event, and press Register. Fill in the form and you will see a confirmation message." },
  { q: "How often does the club meet?", a: "General meetings are held every second Thursday at 1:00 PM in Room B-204. Committees meet weekly." }
];
