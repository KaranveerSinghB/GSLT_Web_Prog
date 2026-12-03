// Sample data for the Member Portal (can be replaced with real GSLT info later)

const defaultPortalData = {
    announcements: [
        {
            title: "Monday Meeting Recap",
            date: "Nov 16, 2026",
            body: "Reminder to log your fall Ram Closet and Ram Pantry volunteer hours before finals week."
        },
        {
            title: "Winter Cultural Showcase Planning",
            date: "Nov 20, 2026",
            body: "Submit festival and table ideas in the Suggestion Box tab so committees can finalize rooms."
        }
    ],
    hoursLog: [
        { id: 1, date: "2026-10-18", event: "Ram Pantry Restocking", category: "Ram Pantry", hours: 4 },
        { id: 2, date: "2026-10-25", event: "Ram Closet Sorting Shift", category: "Ram Closet", hours: 3.5 },
        { id: 3, date: "2026-11-08", event: "Student Center Tabling", category: "Campus Event", hours: 2.5 }
    ],
    volunteerShifts: [
        {
            id: 1,
            title: "Ram Closet Organizing & Intake",
            date: "Nov 23, 2026",
            time: "2:00 PM - 4:00 PM",
            location: "Gardiner Hall",
            maxSpots: 6,
            volunteers: ["Student 1", "Student 2", "Student 3"],
            joined: false
        },
        {
            id: 2,
            title: "Ram Pantry Food Distribution",
            date: "Nov 25, 2026",
            time: "11:00 AM - 1:30 PM",
            location: "Student Center Lower Level",
            maxSpots: 5,
            volunteers: ["Student 1", "Student 4"],
            joined: false
        },
        {
            id: 3,
            title: "Intercultural Festival Setup",
            date: "Dec 2, 2026",
            time: "3:00 PM - 5:00 PM",
            location: "Student Center Ballroom",
            maxSpots: 8,
            volunteers: ["Student 2", "Student 3", "Student 5"],
            joined: false
        },
        {
            id: 4,
            title: "Ram Pantry Weekend Inventory",
            date: "Dec 5, 2026",
            time: "10:00 AM - 12:00 PM",
            location: "Student Center Lower Level",
            maxSpots: 4,
            volunteers: ["Student 1"],
            joined: false
        }
    ],
    presentations: [
        { date: "2026-11-16", member: "Student 1", type: "Team Presentation", topic: "Global Perspectives on Civility" },
        { date: "2026-11-30", member: "Student 2", type: "Community Presentation", topic: "Building Bridges Across Campus Clubs" }
    ],
    ideas: [
        { category: "Cultural Event", author: "Student 1", text: "Host a Spring Global Tea & Snacks afternoon during midterms." },
        { category: "Volunteer Idea", author: "Anonymous", text: "Partner with Ram Closet for a winter coat drive before break." }
    ],
    checklist: [
        { label: "Team Presentation (1 required)", done: true },
        { label: "Community Presentation #1", done: false },
        { label: "Community Presentation #2", done: false }
    ]
};
