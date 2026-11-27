/**
 * Jnana Sagara School - Master Database & State Store
 * Persistent storage with LocalStorage sync
 */

const JS_INITIAL_DATA = {
  schoolInfo: {
    name: "Jnana Sagara International School",
    shortName: "Jnana Sagara",
    motto: "Jnanam Paramam Balam • Nurturing Wisdom, Inspiring Excellence",
    affiliation: "Affiliated to CBSE, New Delhi (Affiliation No: 1930482 | School Code: 41290)",
    established: 1998,
    address: "Jnana Sagara Knowledge Park, Vidyanagar, Bengaluru, Karnataka - 560064",
    phone: "+91 80 2846 1199 / +91 98450 12345",
    email: "admissions@jnanasagara.edu.in",
    website: "www.jnanasagara.edu.in",
    principal: "Dr. Radhika Sundaram, M.Sc., M.Ed., Ph.D.",
    academicYear: "2026 - 2027",
    stats: {
      studentsCount: 2450,
      teachersCount: 140,
      classroomsCount: 85,
      boardPassRate: "100%",
      distinctionsRate: "92.4%",
      sportsTrophies: 185
    }
  },

  houseStandings: [
    { name: "Prithvi House", color: "#10b981", bg: "bg-emerald-500", text: "text-emerald-700", border: "border-emerald-300", points: 1450, rank: 1, emblem: "🌿" },
    { name: "Agni House", color: "#ef4444", bg: "bg-red-500", text: "text-red-700", border: "border-red-300", points: 1420, rank: 2, emblem: "🔥" },
    { name: "Vayu House", color: "#3b82f6", bg: "bg-blue-500", text: "text-blue-700", border: "border-blue-300", points: 1380, rank: 3, emblem: "💨" },
    { name: "Jal House", color: "#f59e0b", bg: "bg-amber-500", text: "text-amber-700", border: "border-amber-300", points: 1310, rank: 4, emblem: "🌊" }
  ],

  classes: [
    "Class 6-A", "Class 6-B",
    "Class 7-A", "Class 7-B",
    "Class 8-A", "Class 8-B",
    "Class 9-A", "Class 9-B",
    "Class 10-A", "Class 10-B",
    "Class 11-Science", "Class 11-Commerce",
    "Class 12-Science", "Class 12-Commerce"
  ],

  subjects: [
    { code: "ENG101", name: "English Language & Lit", maxTheory: 80, maxIA: 20 },
    { code: "MAT102", name: "Mathematics", maxTheory: 80, maxIA: 20 },
    { code: "SCI103", name: "Science (Phy/Chem/Bio)", maxTheory: 80, maxIA: 20 },
    { code: "SOC104", name: "Social Science", maxTheory: 80, maxIA: 20 },
    { code: "LAN105", name: "Second Language (Kan/Hin)", maxTheory: 80, maxIA: 20 },
    { code: "COM106", name: "Computer App & AI", maxTheory: 50, maxIA: 50 }
  ],

  students: [
    {
      id: "JS-2026-1001",
      rollNo: 1,
      name: "Aarav Sharma",
      class: "Class 10-A",
      gender: "Male",
      dob: "2011-04-12",
      bloodGroup: "O+",
      fatherName: "Rajesh Sharma",
      motherName: "Sunita Sharma",
      phone: "+91 98451 22334",
      email: "rajesh.sharma@example.com",
      address: "No 42, Lotus Boulevard, Sahakar Nagar, Bengaluru",
      house: "Agni House",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 188,
        absentDays: 7,
        lateDays: 3,
        statusToday: "Present"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 74, ia: 19 },
          "MAT102": { theory: 78, ia: 20 },
          "SCI103": { theory: 76, ia: 19 },
          "SOC104": { theory: 72, ia: 18 },
          "LAN105": { theory: 75, ia: 19 },
          "COM106": { theory: 48, ia: 49 }
        },
        "Mid-Term (SA-1)": {
          "ENG101": { theory: 72, ia: 18 },
          "MAT102": { theory: 75, ia: 19 },
          "SCI103": { theory: 74, ia: 18 },
          "SOC104": { theory: 70, ia: 18 },
          "LAN105": { theory: 71, ia: 17 },
          "COM106": { theory: 46, ia: 48 }
        }
      },
      coScholastic: {
        workEducation: "A",
        artEducation: "A",
        healthPhysical: "A",
        discipline: "A"
      },
      teacherRemarks: "Exemplary academic focus with commendable leadership in robotics club.",
      feesStatus: "Paid"
    },
    {
      id: "JS-2026-1002",
      rollNo: 2,
      name: "Ananya Rao",
      class: "Class 10-A",
      gender: "Female",
      dob: "2011-08-25",
      bloodGroup: "B+",
      fatherName: "K. S. Rao",
      motherName: "Vidya Rao",
      phone: "+91 97412 88765",
      email: "ksrao.eng@example.com",
      address: "Villa 12, Green Glen Layout, Bellandur, Bengaluru",
      house: "Prithvi House",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 194,
        absentDays: 3,
        lateDays: 1,
        statusToday: "Present"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 78, ia: 20 },
          "MAT102": { theory: 80, ia: 20 },
          "SCI103": { theory: 79, ia: 20 },
          "SOC104": { theory: 77, ia: 19 },
          "LAN105": { theory: 79, ia: 20 },
          "COM106": { theory: 50, ia: 50 }
        },
        "Mid-Term (SA-1)": {
          "ENG101": { theory: 76, ia: 19 },
          "MAT102": { theory: 79, ia: 20 },
          "SCI103": { theory: 78, ia: 19 },
          "SOC104": { theory: 75, ia: 19 },
          "LAN105": { theory: 76, ia: 19 },
          "COM106": { theory: 49, ia: 49 }
        }
      },
      coScholastic: {
        workEducation: "A",
        artEducation: "A",
        healthPhysical: "A",
        discipline: "A"
      },
      teacherRemarks: "Outstanding school topper! Shows remarkable analytical and oratory prowess.",
      feesStatus: "Paid"
    },
    {
      id: "JS-2026-1003",
      rollNo: 3,
      name: "Rohan Kulkarni",
      class: "Class 10-A",
      gender: "Male",
      dob: "2011-02-14",
      bloodGroup: "A+",
      fatherName: "Anand Kulkarni",
      motherName: "Meera Kulkarni",
      phone: "+91 99801 44552",
      email: "anand.kulkarni@example.com",
      address: "Flat 304, Prestige Misty Waters, Hebbal, Bengaluru",
      house: "Vayu House",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 172,
        absentDays: 18,
        lateDays: 8,
        statusToday: "Late"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 62, ia: 16 },
          "MAT102": { theory: 58, ia: 15 },
          "SCI103": { theory: 64, ia: 17 },
          "SOC104": { theory: 60, ia: 16 },
          "LAN105": { theory: 65, ia: 16 },
          "COM106": { theory: 42, ia: 44 }
        },
        "Mid-Term (SA-1)": {
          "ENG101": { theory: 59, ia: 15 },
          "MAT102": { theory: 55, ia: 14 },
          "SCI103": { theory: 60, ia: 15 },
          "SOC104": { theory: 58, ia: 15 },
          "LAN105": { theory: 62, ia: 15 },
          "COM106": { theory: 40, ia: 42 }
        }
      },
      coScholastic: {
        workEducation: "B",
        artEducation: "A",
        healthPhysical: "A",
        discipline: "B"
      },
      teacherRemarks: "Energetic sports participant. Needs more consistency in Mathematics practice.",
      feesStatus: "Partial"
    },
    {
      id: "JS-2026-1004",
      rollNo: 4,
      name: "Priya Nair",
      class: "Class 10-A",
      gender: "Female",
      dob: "2011-06-19",
      bloodGroup: "AB+",
      fatherName: "Santhosh Nair",
      motherName: "Deepa Nair",
      phone: "+91 94481 33221",
      email: "santhosh.nair@example.com",
      address: "18/A, 5th Cross, Indiranagar, Bengaluru",
      house: "Jal House",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 185,
        absentDays: 10,
        lateDays: 3,
        statusToday: "Present"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 75, ia: 19 },
          "MAT102": { theory: 70, ia: 18 },
          "SCI103": { theory: 73, ia: 19 },
          "SOC104": { theory: 76, ia: 19 },
          "LAN105": { theory: 78, ia: 20 },
          "COM106": { theory: 45, ia: 47 }
        }
      },
      coScholastic: {
        workEducation: "A",
        artEducation: "A",
        healthPhysical: "B",
        discipline: "A"
      },
      teacherRemarks: "Very polite and creative. Strong grasp in languages and social studies.",
      feesStatus: "Paid"
    },
    {
      id: "JS-2026-1005",
      rollNo: 5,
      name: "Mohammed Zaid",
      class: "Class 10-A",
      gender: "Male",
      dob: "2011-11-03",
      bloodGroup: "O-",
      fatherName: "Tariq Zaid",
      motherName: "Shabana Zaid",
      phone: "+91 98860 77112",
      email: "tariq.zaid@example.com",
      address: "7th Block, Koramangala, Bengaluru",
      house: "Agni House",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 168,
        absentDays: 25,
        lateDays: 5,
        statusToday: "Absent"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 68, ia: 17 },
          "MAT102": { theory: 65, ia: 17 },
          "SCI103": { theory: 69, ia: 18 },
          "SOC104": { theory: 64, ia: 16 },
          "LAN105": { theory: 67, ia: 17 },
          "COM106": { theory: 44, ia: 46 }
        }
      },
      coScholastic: {
        workEducation: "A",
        artEducation: "B",
        healthPhysical: "A",
        discipline: "B"
      },
      teacherRemarks: "Capable student. Irregular attendance affects performance. PTM scheduled.",
      feesStatus: "Pending"
    },
    {
      id: "JS-2026-1006",
      rollNo: 6,
      name: "Sneha Patil",
      class: "Class 10-A",
      gender: "Female",
      dob: "2011-05-30",
      bloodGroup: "B+",
      fatherName: "Basavaraj Patil",
      motherName: "Gangambika Patil",
      phone: "+91 94800 66554",
      email: "b.patil@example.com",
      address: "Plot 88, Judicial Layout, Yelahanka, Bengaluru",
      house: "Prithvi House",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 191,
        absentDays: 5,
        lateDays: 2,
        statusToday: "Present"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 76, ia: 19 },
          "MAT102": { theory: 74, ia: 19 },
          "SCI103": { theory: 75, ia: 19 },
          "SOC104": { theory: 78, ia: 20 },
          "LAN105": { theory: 80, ia: 20 },
          "COM106": { theory: 47, ia: 48 }
        }
      },
      coScholastic: {
        workEducation: "A",
        artEducation: "A",
        healthPhysical: "A",
        discipline: "A"
      },
      teacherRemarks: "Diligent, soft-spoken, and shines brightly in classical music and Kannada literature.",
      feesStatus: "Paid"
    },
    {
      id: "JS-2026-0901",
      rollNo: 1,
      name: "Tanvi Hegde",
      class: "Class 9-A",
      gender: "Female",
      dob: "2012-07-14",
      bloodGroup: "O+",
      fatherName: "Manjunath Hegde",
      motherName: "Poornima Hegde",
      phone: "+91 97311 22889",
      email: "m.hegde@example.com",
      address: "Cross 4, Malleshwaram, Bengaluru",
      house: "Prithvi House",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 192,
        absentDays: 4,
        lateDays: 2,
        statusToday: "Present"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 77, ia: 20 },
          "MAT102": { theory: 76, ia: 19 },
          "SCI103": { theory: 78, ia: 20 },
          "SOC104": { theory: 74, ia: 19 },
          "LAN105": { theory: 77, ia: 19 },
          "COM106": { theory: 49, ia: 49 }
        }
      },
      coScholastic: {
        workEducation: "A",
        artEducation: "A",
        healthPhysical: "A",
        discipline: "A"
      },
      teacherRemarks: "National Taekwondo champion & academic star. Tremendous pride of the school.",
      feesStatus: "Paid"
    },
    {
      id: "JS-2026-0902",
      rollNo: 2,
      name: "Aditya Deshmukh",
      class: "Class 9-A",
      gender: "Male",
      dob: "2012-09-09",
      bloodGroup: "A-",
      fatherName: "Sameer Deshmukh",
      motherName: "Anita Deshmukh",
      phone: "+91 98453 99881",
      email: "sameer.deshmukh@example.com",
      address: "HSR Layout Sector 2, Bengaluru",
      house: "Vayu House",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 189,
        absentDays: 7,
        lateDays: 2,
        statusToday: "Present"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 71, ia: 18 },
          "MAT102": { theory: 75, ia: 19 },
          "SCI103": { theory: 73, ia: 18 },
          "SOC104": { theory: 69, ia: 17 },
          "LAN105": { theory: 72, ia: 18 },
          "COM106": { theory: 48, ia: 48 }
        }
      },
      coScholastic: {
        workEducation: "A",
        artEducation: "B",
        healthPhysical: "A",
        discipline: "A"
      },
      teacherRemarks: "Strong in Coding and Mathematics. Very active participant in science fairs.",
      feesStatus: "Paid"
    },
    {
      id: "JS-2026-0801",
      rollNo: 1,
      name: "Keerthana Gowda",
      class: "Class 8-A",
      gender: "Female",
      dob: "2013-03-21",
      bloodGroup: "B+",
      fatherName: "Naveen Gowda",
      motherName: "Sowmya Gowda",
      phone: "+91 99002 11345",
      email: "naveen.gowda@example.com",
      address: "Vijayanagar 2nd Stage, Bengaluru",
      house: "Jal House",
      avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 195,
        absentDays: 2,
        lateDays: 1,
        statusToday: "Present"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 76, ia: 19 },
          "MAT102": { theory: 78, ia: 20 },
          "SCI103": { theory: 77, ia: 19 },
          "SOC104": { theory: 75, ia: 19 },
          "LAN105": { theory: 79, ia: 20 },
          "COM106": { theory: 47, ia: 49 }
        }
      },
      coScholastic: {
        workEducation: "A",
        artEducation: "A",
        healthPhysical: "A",
        discipline: "A"
      },
      teacherRemarks: "Very sincere, neat presentations and great conduct.",
      feesStatus: "Paid"
    },
    {
      id: "JS-2026-0802",
      rollNo: 2,
      name: "Chirag Bhat",
      class: "Class 8-A",
      gender: "Male",
      dob: "2013-10-11",
      bloodGroup: "O+",
      fatherName: "Sridhar Bhat",
      motherName: "Lalitha Bhat",
      phone: "+91 96115 33442",
      email: "sridhar.bhat@example.com",
      address: "RT Nagar Post, Bengaluru",
      house: "Agni House",
      avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 182,
        absentDays: 12,
        lateDays: 4,
        statusToday: "Present"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 69, ia: 17 },
          "MAT102": { theory: 72, ia: 18 },
          "SCI103": { theory: 70, ia: 18 },
          "SOC104": { theory: 68, ia: 17 },
          "LAN105": { theory: 71, ia: 18 },
          "COM106": { theory: 45, ia: 46 }
        }
      },
      coScholastic: {
        workEducation: "A",
        artEducation: "B",
        healthPhysical: "A",
        discipline: "A"
      },
      teacherRemarks: "Active in athletics and chess. Keeps good academic progress.",
      feesStatus: "Paid"
    }
  ],

  teachers: [
    {
      id: "TCH-101",
      name: "Mrs. Meenakshi Sundaresan",
      gender: "Female",
      designation: "Senior Mathematics Teacher & HOD",
      department: "Mathematics",
      qualification: "M.Sc. (Maths), B.Ed.",
      experience: "14 Years",
      phone: "+91 98450 11221",
      email: "meenakshi.s@jnanasagara.edu.in",
      assignedClass: "Class 10-A",
      checkInTime: "07:52 AM",
      statusToday: "Present",
      leaveBalance: { casual: 6, medical: 8, earned: 14 },
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "TCH-102",
      name: "Dr. K. V. Narayana",
      gender: "Male",
      designation: "Senior Science Teacher (Physics)",
      department: "Science",
      qualification: "M.Sc., Ph.D. (Physics)",
      experience: "18 Years",
      phone: "+91 98452 44331",
      email: "narayana.kv@jnanasagara.edu.in",
      assignedClass: "Class 10-B",
      checkInTime: "07:45 AM",
      statusToday: "Present",
      leaveBalance: { casual: 5, medical: 10, earned: 15 },
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "TCH-103",
      name: "Ms. Shalini Thomas",
      gender: "Female",
      designation: "English Language Specialist",
      department: "Languages",
      qualification: "M.A. (English Lit), B.Ed.",
      experience: "9 Years",
      phone: "+91 97410 55662",
      email: "shalini.t@jnanasagara.edu.in",
      assignedClass: "Class 9-A",
      checkInTime: "08:02 AM",
      statusToday: "Late",
      leaveBalance: { casual: 8, medical: 6, earned: 10 },
      avatar: "https://images.unsplash.com/photo-1580894732454-d1000632ecff?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "TCH-104",
      name: "Mr. Suresh Babu",
      gender: "Male",
      designation: "Social Science & Heritage Club Coordinator",
      department: "Social Studies",
      qualification: "M.A. (History), M.Ed.",
      experience: "12 Years",
      phone: "+91 94480 33991",
      email: "suresh.babu@jnanasagara.edu.in",
      assignedClass: "Class 9-B",
      checkInTime: "--",
      statusToday: "On Leave",
      leaveBalance: { casual: 4, medical: 5, earned: 12 },
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "TCH-105",
      name: "Mrs. Revathi Prasad",
      gender: "Female",
      designation: "Second Language Coordinator (Kannada/Hindi)",
      department: "Languages",
      qualification: "M.A., Vidwan, B.Ed.",
      experience: "16 Years",
      phone: "+91 99801 88772",
      email: "revathi.p@jnanasagara.edu.in",
      assignedClass: "Class 8-A",
      checkInTime: "07:50 AM",
      statusToday: "Present",
      leaveBalance: { casual: 7, medical: 9, earned: 16 },
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "TCH-106",
      name: "Mr. Vikram Joshi",
      gender: "Male",
      designation: "Lead Computer Science & AI Instructor",
      department: "Information Technology",
      qualification: "M.Tech (CSE)",
      experience: "8 Years",
      phone: "+91 98457 22001",
      email: "vikram.j@jnanasagara.edu.in",
      assignedClass: "Robotics Lab Lead",
      checkInTime: "07:55 AM",
      statusToday: "Present",
      leaveBalance: { casual: 9, medical: 8, earned: 11 },
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "TCH-107",
      name: "Coach Raghavendra Rao",
      gender: "Male",
      designation: "Director of Physical Education & Sports",
      department: "Physical Education",
      qualification: "M.P.Ed., NIS Coach",
      experience: "15 Years",
      phone: "+91 94801 77663",
      email: "sports@jnanasagara.edu.in",
      assignedClass: "Athletic Director",
      checkInTime: "07:30 AM",
      statusToday: "Present",
      leaveBalance: { casual: 8, medical: 10, earned: 12 },
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "TCH-108",
      name: "Mrs. Geetha Venkatesh",
      gender: "Female",
      designation: "Senior Chemistry & Biology Teacher",
      department: "Science",
      qualification: "M.Sc. (Chem), B.Ed.",
      experience: "11 Years",
      phone: "+91 99003 44551",
      email: "geetha.v@jnanasagara.edu.in",
      assignedClass: "Class 8-B",
      checkInTime: "07:54 AM",
      statusToday: "Present",
      leaveBalance: { casual: 6, medical: 8, earned: 13 },
      avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80"
    }
  ],

  sportsEvents: [
    {
      id: "SP-01",
      title: "Annual Sports Meet 2026 'Khelotsav'",
      date: "December 18-20, 2026",
      status: "Upcoming Flagship",
      category: "Athletics & Track",
      description: "3-day Olympic style track & field event featuring 100m, 200m, 4x100m relay, long jump, shot put, and house championship parade.",
      venue: "Jnana Sagara Synthetic Athletic Stadium",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "SP-02",
      title: "Inter-School Basketball Cup 2026",
      date: "October 12, 2026",
      status: "Completed - Gold Trophy",
      category: "Basketball",
      description: "Jnana Sagara U-16 Boys & Girls teams secured the 1st position among 32 participating schools across South India.",
      venue: "Indoor Sports Complex, Court 1",
      image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "SP-03",
      title: "Karnataka State Swimming Championship",
      date: "September 04, 2026",
      status: "Medals: 4 Gold, 2 Silver",
      category: "Aquatics",
      description: "Our junior swimmers swept 4 gold medals in freestyle and backstroke relays at the State Aquatics Meet.",
      venue: "Jnana Sagara Olympic Size Pool",
      image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "SP-04",
      title: "Inter-School Football Championship",
      date: "August 22, 2026",
      status: "Runners-Up Trophy",
      category: "Football",
      description: "Electrifying performance by our Senior Football team on FIFA-standard turf, scoring 18 goals in the tournament.",
      venue: "Green Turf Arena",
      image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=80"
    }
  ],

  culturalEvents: [
    {
      id: "CL-01",
      title: "Pratibha Sagara 2026 - Annual Cultural Extravaganza",
      date: "November 28, 2026",
      status: "Upcoming Highlight",
      category: "Performing Arts",
      description: "Theme: 'Echoes of Heritage, Horizons of Tomorrow'. A spectacular showcase of classical Bharatanatyam, symphony orchestra, theatrical drama, and fusion dance by 800+ student artists.",
      venue: "Jnana Sagara Open Air Amphitheatre",
      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "CL-02",
      title: "National Science & Robotics Expo 2026",
      date: "October 24, 2026",
      status: "Recent Success",
      category: "Innovation & STEM",
      description: "Over 120 student inventions showcased including AI-powered water purifier, solar drone, and smart assistive gloves.",
      venue: "Dr. APJ Abdul Kalam Science Centre",
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "CL-03",
      title: "Kannada Rajyotsava & Folk Heritage Festival",
      date: "November 01, 2026",
      status: "Celebrated with Pomp",
      category: "Cultural Heritage",
      description: "Soulful rendition of Naada Geethe, Dollu Kunitha dance, Yakshagana drama, and traditional Karnataka handicraft exhibition.",
      venue: "Central Assembly Grounds",
      image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "CL-04",
      title: "Jnana Sagara Model United Nations (JSMUN 2026)",
      date: "August 14-16, 2026",
      status: "Over 450 Delegates",
      category: "Debate & Diplomacy",
      description: "Diplomatic debate on Global Climate Accords, Cyber Security, and Sustainable Education attended by 30 top schools.",
      venue: "Conference Hall A & B",
      image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&auto=format&fit=crop&q=80"
    }
  ],

  circulars: [
    {
      id: "CIR-2026-104",
      date: "November 02, 2026",
      title: "Admissions Open for Academic Year 2026-27 (Pre-KG to Grade XI)",
      target: "Prospective Parents",
      category: "Admissions",
      urgent: true,
      downloadUrl: "#",
      summary: "Online registrations for admissions to Pre-KG, Kindergarten, Primary, and Class XI (Science & Commerce) are officially open."
    },
    {
      id: "CIR-2026-103",
      date: "October 28, 2026",
      title: "Schedule for Periodic Assessment - II & Term Exams",
      target: "Classes VI to XII",
      category: "Academics",
      urgent: false,
      downloadUrl: "#",
      summary: "Detailed date-sheet, syllabus coverage, and reporting timings for Periodic Assessment - II commencing December 05, 2026."
    },
    {
      id: "CIR-2026-102",
      date: "October 18, 2026",
      title: "Annual Sports Day 'Khelotsav' Trials & House Auditions",
      target: "All Students",
      category: "Sports",
      urgent: false,
      downloadUrl: "#",
      summary: "Track selection trials for Agni, Vayu, Prithvi, and Jal houses will be held every evening between 3:45 PM and 5:15 PM."
    },
    {
      id: "CIR-2026-101",
      date: "October 10, 2026",
      title: "Parent-Teacher Meeting (PTM) & Mid-Term Progress Discussion",
      target: "Parents of Grade VI to X",
      category: "Administration",
      urgent: true,
      downloadUrl: "#",
      summary: "One-on-one progress review session with class teachers and subject faculty on Saturday, 10:00 AM to 1:30 PM."
    }
  ],

  admissionsGuide: {
    eligibility: [
      { grade: "Pre-KG / Nursery", minAge: "3 Years as of June 1, 2026", docs: "Birth Certificate, Vaccination card, 4 Photos" },
      { grade: "LKG / UKG", minAge: "4 to 5 Years as of June 1, 2026", docs: "Birth Certificate, Previous Nursery report, Photos" },
      { grade: "Grade 1 to 5", minAge: "6+ Years for Grade 1", docs: "Transfer Certificate (TC), Marks card, Aadhaar, Caste certificate (if applicable)" },
      { grade: "Grade 6 to 9", minAge: "Equivalent standard passed", docs: "TC from recognized school, Final Marks card, Conduct certificate, Aadhaar" },
      { grade: "Grade 11 (Sci/Comm)", minAge: "Class 10 CBSE/ICSE/State Board passed", docs: "10th Board Marks Sheet, Migration Certificate, Character Certificate" }
    ],
    feeStructure: [
      { level: "Pre-Primary (Pre-KG, LKG, UKG)", tuitionAnnual: "₹ 58,000", labStem: "₹ 8,000", sportsActivity: "₹ 12,000", totalAnnual: "₹ 78,000" },
      { level: "Primary (Grade 1 to 5)", tuitionAnnual: "₹ 68,000", labStem: "₹ 12,000", sportsActivity: "₹ 15,000", totalAnnual: "₹ 95,000" },
      { level: "Middle School (Grade 6 to 8)", tuitionAnnual: "₹ 78,000", labStem: "₹ 16,000", sportsActivity: "₹ 18,000", totalAnnual: "₹ 1,12,000" },
      { level: "Secondary (Grade 9 & 10)", tuitionAnnual: "₹ 88,000", labStem: "₹ 20,000", sportsActivity: "₹ 20,000", totalAnnual: "₹ 1,28,000" },
      { level: "Senior Secondary (Grade 11 & 12)", tuitionAnnual: "₹ 98,000", labStem: "₹ 26,000", sportsActivity: "₹ 22,000", totalAnnual: "₹ 1,46,000" }
    ],
    steps: [
      { step: "01", title: "Online Inquiry & Registration", desc: "Submit the online registration form with basic student & parent information." },
      { step: "02", title: "Campus Tour & Interaction", desc: "Visit our picturesque campus; friendly informal interaction for kindergarten/primary or baseline aptitude assessment for senior grades." },
      { step: "03", title: "Document Verification", desc: "Submit birth certificate, previous school records, and transfer certificates." },
      { step: "04", title: "Enrollment & Welcome Kit", desc: "Secure the seat, receive student ID, uniform, textbook kit, and welcome pack." }
    ]
  },

  timetable: {
    "Class 10-A": [
      { period: "Period 1 (08:30 - 09:15)", mon: "Mathematics", tue: "Physics", wed: "English", thu: "Chemistry", fri: "Mathematics", sat: "Social Science" },
      { period: "Period 2 (09:15 - 10:00)", mon: "Science (Biology)", tue: "Mathematics", wed: "Social Science", thu: "Mathematics", fri: "English", sat: "Physics" },
      { period: "Period 3 (10:15 - 11:00)", mon: "English Lit", tue: "Second Lang", wed: "Mathematics", thu: "Biology", fri: "Social Science", sat: "Computer AI" },
      { period: "Period 4 (11:00 - 11:45)", mon: "Social Science", tue: "English", wed: "Science Lab", thu: "Second Lang", fri: "Second Lang", sat: "Robotics Club" },
      { period: "Period 5 (12:30 - 01:15)", mon: "Computer AI", tue: "Science Lab", wed: "Physics", thu: "English", fri: "Physics Lab", sat: "Physical Ed / Sports" },
      { period: "Period 6 (01:15 - 02:00)", mon: "Second Lang", tue: "Social Science", wed: "Chemistry", thu: "Computer AI", fri: "Chemistry Lab", sat: "Arts & Music" },
      { period: "Period 7 (02:10 - 02:55)", mon: "Sports / PE", tue: "Robotics", wed: "Library", thu: "Sports / PE", fri: "Mathematics", sat: "Remedial / Mentoring" },
      { period: "Period 8 (02:55 - 03:30)", mon: "Club Activity", tue: "Doubt Clearance", wed: "Quiz Club", thu: "Art & Craft", fri: "Value Education", sat: "House Assembly" }
    ]
  }
};

/**
 * Storage Helper
 */
class SchoolStore {
  constructor() {
    this.STORAGE_KEY = 'JS_SCHOOL_PORTAL_STATE_V1';
    this.init();
  }

  init() {
    const existing = localStorage.getItem(this.STORAGE_KEY);
    if (!existing) {
      this.state = JSON.parse(JSON.stringify(JS_INITIAL_DATA));
      this.save();
    } else {
      try {
        this.state = JSON.parse(existing);
      } catch (e) {
        console.error("Corrupted state, resetting to initial", e);
        this.state = JSON.parse(JSON.stringify(JS_INITIAL_DATA));
        this.save();
      }
    }
  }

  save() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.state));
  }

  reset() {
    this.state = JSON.parse(JSON.stringify(JS_INITIAL_DATA));
    this.save();
    return this.state;
  }

  getStudents(className = null) {
    if (!className || className === 'ALL') return this.state.students;
    return this.state.students.filter(s => s.class === className);
  }

  getStudentById(id) {
    return this.state.students.find(s => s.id === id);
  }

  updateStudentAttendance(studentId, newStatus) {
    const student = this.getStudentById(studentId);
    if (student) {
      student.attendance.statusToday = newStatus;
      this.save();
      return true;
    }
    return false;
  }

  markAllStudentsAttendance(className, status) {
    const targetStudents = this.getStudents(className);
    targetStudents.forEach(s => {
      s.attendance.statusToday = status;
    });
    this.save();
  }

  getTeachers(dept = null) {
    if (!dept || dept === 'ALL') return this.state.teachers;
    return this.state.teachers.filter(t => t.department === dept);
  }

  getTeacherById(id) {
    return this.state.teachers.find(t => t.id === id);
  }

  updateTeacherStatus(teacherId, newStatus) {
    const teacher = this.getTeacherById(teacherId);
    if (teacher) {
      teacher.statusToday = newStatus;
      if (newStatus === 'Present' && teacher.checkInTime === '--') {
        const now = new Date();
        teacher.checkInTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      } else if (newStatus !== 'Present') {
        teacher.checkInTime = '--';
      }
      this.save();
      return true;
    }
    return false;
  }

  updateStudentMarks(studentId, examName, subjectCode, theoryMarks, iaMarks) {
    const student = this.getStudentById(studentId);
    if (student) {
      if (!student.marks[examName]) {
        student.marks[examName] = {};
      }
      student.marks[examName][subjectCode] = {
        theory: Number(theoryMarks),
        ia: Number(iaMarks)
      };
      this.save();
      return true;
    }
    return false;
  }

  addAdmissionApplication(appData) {
    if (!this.state.admissionApplications) {
      this.state.admissionApplications = [];
    }
    const refId = 'JS-ADM-' + Math.floor(100000 + Math.random() * 900000);
    const newRecord = {
      refId,
      submittedAt: new Date().toISOString(),
      ...appData
    };
    this.state.admissionApplications.unshift(newRecord);
    this.save();
    return newRecord;
  }

  getAdmissionApplications() {
    return this.state.admissionApplications || [];
  }
}

// Global state instance
window.jsStore = new SchoolStore();
