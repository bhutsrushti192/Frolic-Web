

// import React, { useState, useRef, useEffect } from 'react';
// import {
//   Card,
//   CardActions,
//   CardContent,
//   CardMedia,
//   Button,
//   Typography,
//   Box
// } from '@mui/material';

// function Events() {
//   const [expandedCard, setExpandedCard] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [slideDirection, setSlideDirection] = useState('right');

//   const containerRef = useRef(null);
//   const [containerWidth, setContainerWidth] = useState(0);

//   useEffect(() => {
//     const observer = new ResizeObserver(entries => {
//       setContainerWidth(entries[0].contentRect.width);
//     });
//     if (containerRef.current) observer.observe(containerRef.current);
//     return () => observer.disconnect();
//   }, []);

//   const EVENTS_PER_PAGE = containerWidth >= 1200 ? 8 : 6;

//   const eventsData = [
//              {
//       id: 1,
//       title: "STICK MANIA",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755580052_Poster.jpg",
//       description:
//         "This event is a technical and team event where innovation meets strength! Teams will craft a frame structure using given material, aiming to build the highest weight-bearing structure.The stronger your design, the greater your chances of victory!"
//     },
//     {
//       id: 2,
//       title: "Seismo-Struct",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755323855_Final%20Poster-Seismo-Struct-Frolic-2025-2.jpeg",
//       description:
//         "Participants design and build a 3-storey structure and test it on a shake table to study earthquake resistance."
//     },
//     {
//       id: 3,
//       title: "SECRET HITLER",
//       category: "Nontecnical",
//       image: "https://frolic.aswdc.in/images/1755585528_SECRET%20HITLER%20POSTER.jpg",
//       description:
//         "Secret Hitler is a strategy game where everyone has a secret role and nobody can be trusted. Think fast, trust your instinct, and watch out for enemies. Can you find the Secret Hitler before it's too late? Get ready to bluff, surprise, and make smart moves. Every choice matters!"
//     },
    
//     {
//       id: 4,
//       title: "RAISING RADIANTS 2.0",
//       category: "Nontecnical",
//       image: "https://frolic.aswdc.in/images/1755577138_frolic_banner_2025%20(1).jpg",
//       description:
//         "Secret Hitler is a strategy game where everyone has a secret role and nobody can be trusted. Think fast, trust your instinct, and watch out for enemies. Can you find the Secret Hitler before it's too late? Get ready to bluff, surprise, and make smart moves. Every choice matters!"
//     },

//     {
//       id: 5,
//       title: "CATAPULT CHAOS",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755711284_A3_Caatapult_Chaos_poster.jpg",
//       description:
//         "Catapult Chaos is an engineering event designed to challenge participants' creativity, problem-solving skills, and fundamental knowledge of physics and mechanics."
//     },
//     {
//       id: 6,
//       title: "Cricket",
//       category: "Nontecnical",
//       image: "https://frolic.aswdc.in/images/1755756972_A3%20Poster%20-%20Gully%20Cricket.jpg",
//       description:
//         "Secret Hitler is a strategy game where everyone has a secret role and nobody can be trusted. Think fast, trust your instinct, and watch out for enemies. Can you find the Secret Hitler before it's too late? Get ready to bluff, surprise, and make smart moves. Every choice matters!."
//     },

//     {
//       id: 7,
//       title: "CADxplore",
//       category: "tecnical",
//       image: "https://frolic.aswdc.in/images/1755752646_A3%20Poster%20CADxplore.jpg",
//       description:
//         "CAD (computer-aided design) is the use of computer-based software to aid in design processes. AutoCAD software is frequently used by different types of engineers and designers. AutoCAD software can be used to create two-dimensional (2-D) drawings or three-dimensional (3-D) models. Students will be required to exhibit their skills of 3-D drafting & assembling."
//     },

//     {
//       id: 8,
//       title: "Robo Race",
//       category: "tecnical",
//       image: "https://frolic.aswdc.in/images/1755578949_Final%20with%20QR%20code.jpeg",
//       description:
//         "In this Event the Participant must come with their robot and must finish his race within the time limit with some obstacle on the track. The event will be conducted in three rounds."
//     },
//     {
//       id: 9,
//       title: "RAISING RADIANTS 2.0",
//       category: "Nontecnical",
//       image: "https://frolic.aswdc.in/images/1755577138_frolic_banner_2025%20(1).jpg",
//       description:
//         "Raising Radiants 2.0 is an exciting Valorant gaming tournament where teams battle with strategy, skill, and teamwork to claim victory. Experience the thrill of competitive gameplay, intense rounds, and electrifying moments. Get ready to aim high and shine bright in this ultimate esports challenge! Raising Radiants"
//     },
//     {
//       id: 10,
//       title: "Code-A-Thon",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755767061_IMG-20250821-WA0004.jpg",
//       description:
//         "App-A-Thon is a competition where participants have to make an appealing and enthralling mobile/Web app based on the topic given to them. It is an opportunity for the students to showcase their design and development skills. "
//     },
//      {
//       id: 11,
//       title: "WebArtisan Clash",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755574647_Poster_WebArtisan%20Clash.jpg",
//       description:
//         "WebArtisan Clash” is a competitive event focusing on web development skills, specifically in HTML and CSS. The event consists of three rounds designed to test participants' knowledge, problem-solving abilities, and creativity in web design. "
//     },
//      {
//       id: 12,
//       title: "Codifica Tezauriza",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1756104744_Codifica-Poster_new.jpeg",
//       description:
//         "Codifica Tezauriza is an exciting technical treasure hunt where participants use brainpower and algorithm tracing skills to hunt for the final treasure.  "
//     },
//      {
//       id: 13,
//       title: "MindQuest",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755591735_MindQuest.png",
//       description:
//         "MindQuest is a quiz competition designed for IT enthusiastic students who are passionate about technology. It will help test their knowledge on the latest tech trends and dive into the ultimate quest of information technology and its related areas with this engaging quiz event. Participants in groups of three in three rounds will tackle challenging questions on various IT topics including fundamentals of the IT field, software, hardware, programming, networking, emerging technologies, trending topics and general information about the IT field. "
//     },
//     {
//       id: 14,
//       title: "WebFrontier",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755675507_web.jpg",
//       description:
//         "Web Frontier is a technical event that challenges participants to showcase their creativity and technical skills by designing a static website based on a given theme. It’s a great opportunity to apply HTML and CSS knowledge and create innovative web designs. "
//     },
//     {
//       id: 15,
//       title: "CodeConflux",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755675648_code.jpg",
//       description:
//         "CodeConflux is a event for diploma students where participants have to develop a program for the given problem statements. It is an opportunity for the students to showcase their logic and development skill. "
//     },
//     {
//       id: 16,
//       title: "CIRCUIT - QUIZ - CLASH",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755591287_A3%20Poster%20Departmental.1.jpg",
//       description:
//         "This event is designed to challenge participants to use their fundamental knowledge regarding electrical engineering and solve problems related to it with proper time management. "
//     },
//      {
//       id: 17,
//       title: "BRAND COP 2025",
//       category: "NonTecnical",
//       image: "https://frolic.aswdc.in/images/1755248833_Brand%20Cop%20Logo%20Final.jpg",
//       description:
//         " This event is for identifying the brand with gestures & posture ."
//     },
//     {
//       id: 18,
//       title: "Extempore",
//       category: "NonTecnical",
//       image: "https://frolic.aswdc.in/images/1755338682_EXTEMPORE%202025%20%20(2)_page-0001.jpg",
//       description:
//         "Extempore is an event where the person delivers his/her thought process in front of everyone with little or no preparations or forethoughts "
//     },
//     {
//       id: 19,
//       title: "ACCATHON",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1756202550_ACCATHON%20-%202025%20with%20QR.png_11zon.png",
//       description:
//         "ACCATHON is a competitive accounting event where participants create a company, record journal entries, and prepare Trading, Profit & Loss Accounts, and Balance Sheets using Tally Prime.It is designed to test and showcase students’ accounting skills in a real-world scenario.Each team will have two participants, with a maximum of 70 teams on a first-come basis.Basic knowledge of Tally Prime, accounting concepts, and journal entries is essential.A registration fee of Rs.60/- per person will be charged."
//     },
//     {
//       id: 20,
//       title: "Start-up Sutradhar",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755847414_Resize%20Start-up%20Sutradhar%20poster_page-0001.jpg",
//       description:
//         "Startup Sutradhar is a national-level inter-university business plan competition hosted by Darshan Institute of Management as part of Frolic 2025. "
//     },
//     {
//       id: 21,
//       title: "Sankalp 2025",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755591559_2025_Sankalp_A3%20Poster-02.png",
//       description:
//         "Sanklap 2025 is a Summer Internship Project Presentation Competition. It is an Individual based participation. This competition is only for MBA/PGDM Batch 2024-26 Students only. Students need to register through the Google form. There are 3 Rounds: 1st Screening of the Reports, 2nd Presentation of the Report on the day of the event, 3rd - Presenatation + Q&A round. Your Learnings, Analytical Mindset and your Presenatation skills will be tested. "
//     },
//     {
//       id: 22,
//       title: "Ad Mad Show",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755628203_AD-MAD%20SHOW%20-%202025.jpg",
//       description:
//         "The Ad-Mad Show is a fun and exciting event where college students get to show off their creativity and marketing skills. It includes three rounds: a quiz on brands, poster making, and a skit-style ad performance. Teams will compete by thinking quickly, entertaining the audience, and coming up with unique ideas. It’s a perfect mix of fun, humour, and imagination "
//     },
//     {
//       id: 23,
//       title:"The talent Show",
//       category: "NonTecnical",
//       image: "https://frolic.aswdc.in/images/1755869903_Frolic%20(1)_compressed.png",
//       description:
//         "The Talent Show is a vibrant stage where creativity takes the spotlight. Whether it’s dancing with passion, singing from the soul, acting with flair, or making the crowd laugh till they drop — this is your moment to shine. It's not just a competition; it's a celebration of expression, confidence, and raw talent. Come, perform, and let your brilliance light up Frolic 2025!  "
//     },

//     {
//       id: 24,
//       title:"Case Masters",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755857242_A3%20Poster%20Departmental%20-%20Case%20Masters.jpg",
//       description:
//         "The ‘Case Masters’ competition is designed to challenge the participants with real-world business problems that require critical thinking, analytical reasoning, and innovative solutions. "
//     },
//     {
//       id: 25,
//       title:"CTRL+Excel",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755868628_IMG-20250801-WA0017.jpg",
//       description:
//         "Ctrl + Excel is an exciting MS Excel competition at Frolic 2025 for individual participants. The event will test your speed, accuracy, and creativity with spreadsheets. It has 3 fun and challenging rounds, starting from basics and ending with complex tasks. Participants will solve problems, use formulas, and create smart solutions in Excel. "
//     },
//     {
//       id: 26,
//       title:"Biz-Quiz",
//       category: "NonTecnical",
//       image: "https://frolic.aswdc.in/images/1756284543_WhatsApp%20Image%202025-08-20%20at%208.53.00%20AM.jpeg",
//       description:
//         "Business Quiz is a competition where participants have to give answer to different question like identify the Personality, Logo, Tagline related to business etc. It is an opportunity for the students to showcase their business knowledge. "
//     },
//     {
//       id: 27,
//       title:"Kalaसंगम",
//       category: "NonTecnical",
//       image: "https://frolic.aswdc.in/images/1755582812_WhatsApp%20Image%202025-08-13%20at%2012.27.07%20PM.jpeg",
//       description:
//         "Kalaसंगम is a unique multi-arts event celebrating the vibrant diversity of visual arts. Divided into three major categories.The event invites participants from all backgrounds to showcase their creative spirit through hands-on artistic expression. This event provides a platform for budding artists and seasoned creators alike to explore, compete, and express themselves through various art mediums. "
//     },
//     {
//       id: 28,
//       title:"The Filmy Paglu",
//       category: "NonTecnical",
//       image: "https://frolic.aswdc.in/images/1755586143_Filmy_paglu%20poster.png",
//       description:
//         "Filmy Paglu is a high energy, multi-round quiz and hunt event where teams dive into the world of films, music, and literature through rapid fire questions, emoji decoding, and thrilling clue based challenges. From Bollywood beats to bookish riddles, it’s a race of wit, speed, and cinematic flair! "
//     },
//     {
//       id: 29,
//       title:"Ex-Quiz-It",
//       category: "NonTecnical",
//       image: "https://frolic.aswdc.in/images/1755586304_Ex-Quiz-It%20A3%20poster-01.png",
//       description:
//         "Ex-Quiz-It is an electrifying quiz competition that ignites curiosity and pushes minds to their limits! Participants battle through intense rounds of challenging questions while building powerful teamwork bonds. Every moment is packed with suspense, excitement, and the thrill of discovery. This isn't just a quiz - it's an epic journey where knowledge becomes your weapon and learning transforms into an unforgettable adventure that will leave everyone inspired and amazed! I "
//     },
//     {
//       id: 30,
//       title:"Biothon- Science Driven Solution for Viksit Bharat",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755582934_DIS_Technical_Poster[1]%20(1).jpg",
//       description:
//         "Biothon is a dynamic and intellectually stimulating competition where teams tackle real world problems and case studies grounded in science and society. Topics may include bioethics, public health, environmental sustainability, or the societal impacts of technology. Participants must analyze the assigned problem and propose practical, science-backed, and innovative solutions "
//     },
//     {
//       id: 31,
//       title:"Shape Master",
//       category: "NonTecnical",
//       image: "https://frolic.aswdc.in/images/1755587275_1000456909.jpg",
//       description:
//         "Shape Master is a fun game where you have to find, count, and guess shapes shown on the screen. It’s all about quick eyes and smart thinking – no technical knowledge needed! Play in a group of 3 students and enjoy the exciting challenge. This game helps improve observation skills, memory power, and quick decision-making – useful in studies and daily life. "
//     },


//   ];

//   const totalPages = Math.ceil(eventsData.length / EVENTS_PER_PAGE);

//   // 🔥 AUTO SLIDE EVERY 4s
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setSlideDirection('right');
//       setCurrentPage(p => (p === totalPages ? 1 : p + 1));
//       setExpandedCard(null);
//     }, 6000);
//     return () => clearInterval(interval);
//   }, [totalPages]);

//   const startIndex = (currentPage - 1) * EVENTS_PER_PAGE;
//   const currentEvents = eventsData.slice(startIndex, startIndex + EVENTS_PER_PAGE);

//   const goToPage = (page) => {
//     setSlideDirection(page > currentPage ? 'right' : 'left');
//     setCurrentPage(page);
//     setExpandedCard(null);
//   };

//   return (
//     <>
//       {/* SLIDER WRAPPER */}
//       <Box
//         ref={containerRef}
//         sx={{
//           overflow: 'hidden',
//           width: '100%',
//         }}
//       >
//         <Box
//           key={currentPage}
//           sx={{
//             display: 'flex',
//             gap: 3,
//             justifyContent: 'center',
//             flexWrap: 'wrap',
//             transform:
//               slideDirection === 'right'
//                 ? 'translateX(0)'
//                 : 'translateX(0)',
//             animation: `${slideDirection === 'right' ? 'slideInRight' : 'slideInLeft'} 0.6s ease`,
//           }}
//         >
//           {currentEvents.map(event => (
//             <Card key={event.id} sx={{ maxWidth: 300 }}>
//               <CardMedia component="img" height="200" image={event.image} />
//               <CardContent>
//                 <Typography variant="h6">{event.title}</Typography>
//                 <Typography variant="body2" color="text.secondary">
//                   {event.category}
//                 </Typography>
//                 {expandedCard === event.id && (
//                   <Typography variant="body2" sx={{ mt: 1 }}>
//                     {event.description}
//                   </Typography>
//                 )}
//               </CardContent>
//               <CardActions>
//                 <Button size="small">Register</Button>
//                 <Button size="small" onClick={() => setExpandedCard(expandedCard === event.id ? null : event.id)}>
//                   {expandedCard === event.id ? 'Show Less' : 'Learn More'}
//                 </Button>
//               </CardActions>
//             </Card>
//           ))}
//         </Box>
//       </Box>

//       {/* PAGINATION */}
//       <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, gap: 1 }}>
//         <Button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} sx={paginationStyle}>&lt;</Button>
//         {Array.from({ length: totalPages }).map((_, i) => {
//           const page = i + 1;
//           return (
//             <Button
//               key={page}
//               onClick={() => goToPage(page)}
//               sx={{
//                 ...paginationStyle,
//                 bgcolor: currentPage === page ? 'primary.main' : 'transparent',
//                 color: currentPage === page ? '#fff' : 'text.primary',
//               }}
//             >
//               {page}
//             </Button>
//           );
//         })}
//         <Button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} sx={paginationStyle}>&gt;</Button>
//       </Box>

//       {/* KEYFRAMES */}
//       <style>
//         {`
//           @keyframes slideInRight {
//             from { transform: translateX(100%); opacity: 0 }
//             to { transform: translateX(0); opacity: 1 }
//           }
//           @keyframes slideInLeft {
//             from { transform: translateX(-100%); opacity: 0 }
//             to { transform: translateX(0); opacity: 1 }
//           }
//         `}
//       </style>
//     </>
//   );
// }

// const paginationStyle = {
//   minWidth: 40,
//   height: 40,
//   borderRadius: '50%',
//   border: '1px solid',
// };

// export default Events;













// import React, { useState, useRef, useEffect } from "react";
// import {
//   Card,
//   CardActions,
//   CardContent,
//   CardMedia,
//   Button,
//   Typography,
//   Box,
//   TextField,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions
// } from "@mui/material";

// function Events() {
//   const [expandedCard, setExpandedCard] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [slideDirection, setSlideDirection] = useState("right");

//   const [events, setEvents] = useState([
//     {
//       id: 1,
//       title: "STICK MANIA",
//       category: "Technical",
//       image: "https://frolic.aswdc.in/images/1755580052_Poster.jpg",
//       description:
//         "Teams build a structure using given materials to hold maximum weight."
//     },
//     {
//       id: 2,
//       title: "Seismo-Struct",
//       category: "Technical",
//       image:
//         "https://frolic.aswdc.in/images/1755323855_Final%20Poster-Seismo-Struct-Frolic-2025-2.jpeg",
//       description:
//         "Participants design a structure and test earthquake resistance."
//     },
//     {
//       id: 3,
//       title: "SECRET HITLER",
//       category: "Non Technical",
//       image:
//         "https://frolic.aswdc.in/images/1755585528_SECRET%20HITLER%20POSTER.jpg",
//       description:
//         "Strategy game where players must find the secret hitler."
//     },

//      {
//       id: 4,
//       title: "RAISING RADIANTS 2.0",
//       category: "Nontecnical",
//       image: "https://frolic.aswdc.in/images/1755577138_frolic_banner_2025%20(1).jpg",
//       description:
//         "Secret Hitler is a strategy game where everyone has a secret role and nobody can be trusted. Think fast, trust your instinct, and watch out for enemies. Can you find the Secret Hitler before it's too late? Get ready to bluff, surprise, and make smart moves. Every choice matters!"
//     },

//     {
//       id: 5,
//       title: "CATAPULT CHAOS",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755711284_A3_Caatapult_Chaos_poster.jpg",
//       description:
//         "Catapult Chaos is an engineering event designed to challenge participants' creativity, problem-solving skills, and fundamental knowledge of physics and mechanics."
//     },
//     {
//       id: 6,
//       title: "Cricket",
//       category: "Nontecnical",
//       image: "https://frolic.aswdc.in/images/1755756972_A3%20Poster%20-%20Gully%20Cricket.jpg",
//       description:
//         "Secret Hitler is a strategy game where everyone has a secret role and nobody can be trusted. Think fast, trust your instinct, and watch out for enemies. Can you find the Secret Hitler before it's too late? Get ready to bluff, surprise, and make smart moves. Every choice matters!."
//     },

//     {
//       id: 7,
//       title: "CADxplore",
//       category: "tecnical",
//       image: "https://frolic.aswdc.in/images/1755752646_A3%20Poster%20CADxplore.jpg",
//       description:
//         "CAD (computer-aided design) is the use of computer-based software to aid in design processes. AutoCAD software is frequently used by different types of engineers and designers. AutoCAD software can be used to create two-dimensional (2-D) drawings or three-dimensional (3-D) models. Students will be required to exhibit their skills of 3-D drafting & assembling."
//     },

//     {
//       id: 8,
//       title: "Robo Race",
//       category: "tecnical",
//       image: "https://frolic.aswdc.in/images/1755578949_Final%20with%20QR%20code.jpeg",
//       description:
//         "In this Event the Participant must come with their robot and must finish his race within the time limit with some obstacle on the track. The event will be conducted in three rounds."
//     },
//     {
//       id: 9,
//       title: "RAISING RADIANTS 2.0",
//       category: "Nontecnical",
//       image: "https://frolic.aswdc.in/images/1755577138_frolic_banner_2025%20(1).jpg",
//       description:
//         "Raising Radiants 2.0 is an exciting Valorant gaming tournament where teams battle with strategy, skill, and teamwork to claim victory. Experience the thrill of competitive gameplay, intense rounds, and electrifying moments. Get ready to aim high and shine bright in this ultimate esports challenge! Raising Radiants"
//     },
//     {
//       id: 10,
//       title: "Code-A-Thon",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755767061_IMG-20250821-WA0004.jpg",
//       description:
//         "App-A-Thon is a competition where participants have to make an appealing and enthralling mobile/Web app based on the topic given to them. It is an opportunity for the students to showcase their design and development skills. "
//     },
//      {
//       id: 11,
//       title: "WebArtisan Clash",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755574647_Poster_WebArtisan%20Clash.jpg",
//       description:
//         "WebArtisan Clash” is a competitive event focusing on web development skills, specifically in HTML and CSS. The event consists of three rounds designed to test participants' knowledge, problem-solving abilities, and creativity in web design. "
//     },
//      {
//       id: 12,
//       title: "Codifica Tezauriza",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1756104744_Codifica-Poster_new.jpeg",
//       description:
//         "Codifica Tezauriza is an exciting technical treasure hunt where participants use brainpower and algorithm tracing skills to hunt for the final treasure.  "
//     },
//      {
//       id: 13,
//       title: "MindQuest",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755591735_MindQuest.png",
//       description:
//         "MindQuest is a quiz competition designed for IT enthusiastic students who are passionate about technology. It will help test their knowledge on the latest tech trends and dive into the ultimate quest of information technology and its related areas with this engaging quiz event. Participants in groups of three in three rounds will tackle challenging questions on various IT topics including fundamentals of the IT field, software, hardware, programming, networking, emerging technologies, trending topics and general information about the IT field. "
//     },
//     {
//       id: 14,
//       title: "WebFrontier",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755675507_web.jpg",
//       description:
//         "Web Frontier is a technical event that challenges participants to showcase their creativity and technical skills by designing a static website based on a given theme. It’s a great opportunity to apply HTML and CSS knowledge and create innovative web designs. "
//     },
//     {
//       id: 15,
//       title: "CodeConflux",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755675648_code.jpg",
//       description:
//         "CodeConflux is a event for diploma students where participants have to develop a program for the given problem statements. It is an opportunity for the students to showcase their logic and development skill. "
//     },
//     {
//       id: 16,
//       title: "CIRCUIT - QUIZ - CLASH",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755591287_A3%20Poster%20Departmental.1.jpg",
//       description:
//         "This event is designed to challenge participants to use their fundamental knowledge regarding electrical engineering and solve problems related to it with proper time management. "
//     },
//      {
//       id: 17,
//       title: "BRAND COP 2025",
//       category: "NonTecnical",
//       image: "https://frolic.aswdc.in/images/1755248833_Brand%20Cop%20Logo%20Final.jpg",
//       description:
//         " This event is for identifying the brand with gestures & posture ."
//     },
//     {
//       id: 18,
//       title: "Extempore",
//       category: "NonTecnical",
//       image: "https://frolic.aswdc.in/images/1755338682_EXTEMPORE%202025%20%20(2)_page-0001.jpg",
//       description:
//         "Extempore is an event where the person delivers his/her thought process in front of everyone with little or no preparations or forethoughts "
//     },
//     {
//       id: 19,
//       title: "ACCATHON",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1756202550_ACCATHON%20-%202025%20with%20QR.png_11zon.png",
//       description:
//         "ACCATHON is a competitive accounting event where participants create a company, record journal entries, and prepare Trading, Profit & Loss Accounts, and Balance Sheets using Tally Prime.It is designed to test and showcase students’ accounting skills in a real-world scenario.Each team will have two participants, with a maximum of 70 teams on a first-come basis.Basic knowledge of Tally Prime, accounting concepts, and journal entries is essential.A registration fee of Rs.60/- per person will be charged."
//     },
//     {
//       id: 20,
//       title: "Start-up Sutradhar",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755847414_Resize%20Start-up%20Sutradhar%20poster_page-0001.jpg",
//       description:
//         "Startup Sutradhar is a national-level inter-university business plan competition hosted by Darshan Institute of Management as part of Frolic 2025. "
//     },
//     {
//       id: 21,
//       title: "Sankalp 2025",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755591559_2025_Sankalp_A3%20Poster-02.png",
//       description:
//         "Sanklap 2025 is a Summer Internship Project Presentation Competition. It is an Individual based participation. This competition is only for MBA/PGDM Batch 2024-26 Students only. Students need to register through the Google form. There are 3 Rounds: 1st Screening of the Reports, 2nd Presentation of the Report on the day of the event, 3rd - Presenatation + Q&A round. Your Learnings, Analytical Mindset and your Presenatation skills will be tested. "
//     },
//     {
//       id: 22,
//       title: "Ad Mad Show",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755628203_AD-MAD%20SHOW%20-%202025.jpg",
//       description:
//         "The Ad-Mad Show is a fun and exciting event where college students get to show off their creativity and marketing skills. It includes three rounds: a quiz on brands, poster making, and a skit-style ad performance. Teams will compete by thinking quickly, entertaining the audience, and coming up with unique ideas. It’s a perfect mix of fun, humour, and imagination "
//     },
//     {
//       id: 23,
//       title:"The talent Show",
//       category: "NonTecnical",
//       image: "https://frolic.aswdc.in/images/1755869903_Frolic%20(1)_compressed.png",
//       description:
//         "The Talent Show is a vibrant stage where creativity takes the spotlight. Whether it’s dancing with passion, singing from the soul, acting with flair, or making the crowd laugh till they drop — this is your moment to shine. It's not just a competition; it's a celebration of expression, confidence, and raw talent. Come, perform, and let your brilliance light up Frolic 2025!  "
//     },

//     {
//       id: 24,
//       title:"Case Masters",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755857242_A3%20Poster%20Departmental%20-%20Case%20Masters.jpg",
//       description:
//         "The ‘Case Masters’ competition is designed to challenge the participants with real-world business problems that require critical thinking, analytical reasoning, and innovative solutions. "
//     },
//     {
//       id: 25,
//       title:"CTRL+Excel",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755868628_IMG-20250801-WA0017.jpg",
//       description:
//         "Ctrl + Excel is an exciting MS Excel competition at Frolic 2025 for individual participants. The event will test your speed, accuracy, and creativity with spreadsheets. It has 3 fun and challenging rounds, starting from basics and ending with complex tasks. Participants will solve problems, use formulas, and create smart solutions in Excel. "
//     },
//     {
//       id: 26,
//       title:"Biz-Quiz",
//       category: "NonTecnical",
//       image: "https://frolic.aswdc.in/images/1756284543_WhatsApp%20Image%202025-08-20%20at%208.53.00%20AM.jpeg",
//       description:
//         "Business Quiz is a competition where participants have to give answer to different question like identify the Personality, Logo, Tagline related to business etc. It is an opportunity for the students to showcase their business knowledge. "
//     },
//     {
//       id: 27,
//       title:"Kalaसंगम",
//       category: "NonTecnical",
//       image: "https://frolic.aswdc.in/images/1755582812_WhatsApp%20Image%202025-08-13%20at%2012.27.07%20PM.jpeg",
//       description:
//         "Kalaसंगम is a unique multi-arts event celebrating the vibrant diversity of visual arts. Divided into three major categories.The event invites participants from all backgrounds to showcase their creative spirit through hands-on artistic expression. This event provides a platform for budding artists and seasoned creators alike to explore, compete, and express themselves through various art mediums. "
//     },
//     {
//       id: 28,
//       title:"The Filmy Paglu",
//       category: "NonTecnical",
//       image: "https://frolic.aswdc.in/images/1755586143_Filmy_paglu%20poster.png",
//       description:
//         "Filmy Paglu is a high energy, multi-round quiz and hunt event where teams dive into the world of films, music, and literature through rapid fire questions, emoji decoding, and thrilling clue based challenges. From Bollywood beats to bookish riddles, it’s a race of wit, speed, and cinematic flair! "
//     },
//     {
//       id: 29,
//       title:"Ex-Quiz-It",
//       category: "NonTecnical",
//       image: "https://frolic.aswdc.in/images/1755586304_Ex-Quiz-It%20A3%20poster-01.png",
//       description:
//         "Ex-Quiz-It is an electrifying quiz competition that ignites curiosity and pushes minds to their limits! Participants battle through intense rounds of challenging questions while building powerful teamwork bonds. Every moment is packed with suspense, excitement, and the thrill of discovery. This isn't just a quiz - it's an epic journey where knowledge becomes your weapon and learning transforms into an unforgettable adventure that will leave everyone inspired and amazed! I "
//     },
//     {
//       id: 30,
//       title:"Biothon- Science Driven Solution for Viksit Bharat",
//       category: "Tecnical",
//       image: "https://frolic.aswdc.in/images/1755582934_DIS_Technical_Poster[1]%20(1).jpg",
//       description:
//         "Biothon is a dynamic and intellectually stimulating competition where teams tackle real world problems and case studies grounded in science and society. Topics may include bioethics, public health, environmental sustainability, or the societal impacts of technology. Participants must analyze the assigned problem and propose practical, science-backed, and innovative solutions "
//     },
//     {
//       id: 31,
//       title:"Shape Master",
//       category: "NonTecnical",
//       image: "https://frolic.aswdc.in/images/1755587275_1000456909.jpg",
//       description:
//         "Shape Master is a fun game where you have to find, count, and guess shapes shown on the screen. It’s all about quick eyes and smart thinking – no technical knowledge needed! Play in a group of 3 students and enjoy the exciting challenge. This game helps improve observation skills, memory power, and quick decision-making – useful in studies and daily life. "
//     },
//   ]);

//   const [openForm, setOpenForm] = useState(false);

//   const [newEvent, setNewEvent] = useState({
//     title: "",
//     category: "",
//     image: "",
//     description: ""
//   });

//   const containerRef = useRef(null);
//   const [containerWidth, setContainerWidth] = useState(0);

//   useEffect(() => {
//     const observer = new ResizeObserver((entries) => {
//       setContainerWidth(entries[0].contentRect.width);
//     });

//     if (containerRef.current) observer.observe(containerRef.current);

//     return () => observer.disconnect();
//   }, []);

//   const EVENTS_PER_PAGE = containerWidth >= 1200 ? 8 : 6;

//   const totalPages = Math.ceil(events.length / EVENTS_PER_PAGE);

//   // AUTO SLIDE (Stops when Learn More open)
//   useEffect(() => {
//     if (expandedCard !== null) return;

//     const interval = setInterval(() => {
//       setSlideDirection("right");
//       setCurrentPage((p) => (p === totalPages ? 1 : p + 1));
//     }, 6000);

//     return () => clearInterval(interval);
//   }, [totalPages, expandedCard]);

//   const startIndex = (currentPage - 1) * EVENTS_PER_PAGE;
//   const currentEvents = events.slice(startIndex, startIndex + EVENTS_PER_PAGE);

//   const goToPage = (page) => {
//     setSlideDirection(page > currentPage ? "right" : "left");
//     setCurrentPage(page);
//     setExpandedCard(null);
//   };

//   // ADD EVENT
//   const handleAddEvent = () => {
//     const event = {
//       id: events.length + 1,
//       ...newEvent
//     };

//     setEvents([...events, event]);

//     setNewEvent({
//       title: "",
//       category: "",
//       image: "",
//       description: ""
//     });

//     setOpenForm(false);
//   };

//   return (
//     <>
//       {/* ADD EVENT BUTTON */}
//       <Box sx={{ textAlign: "center", mb: 3 }}>
//         <Button variant="contained" onClick={() => setOpenForm(true)}>
//           Add Event
//         </Button>
//       </Box>

//       {/* SLIDER */}
//       <Box
//         ref={containerRef}
//         sx={{
//           overflow: "hidden",
//           width: "100%"
//         }}
//       >
//         <Box
//           key={currentPage}
//           sx={{
//             display: "flex",
//             gap: 3,
//             justifyContent: "center",
//             flexWrap: "wrap",
//             animation: `${
//               slideDirection === "right" ? "slideInRight" : "slideInLeft"
//             } 0.6s ease`
//           }}
//         >
//           {currentEvents.map((event) => (
//             <Card key={event.id} sx={{ maxWidth: 300 }}>
//               <CardMedia component="img" height="200" image={event.image} />

//               <CardContent>
//                 <Typography variant="h6">{event.title}</Typography>

//                 <Typography variant="body2" color="text.secondary">
//                   {event.category}
//                 </Typography>

//                 {expandedCard === event.id && (
//                   <Typography variant="body2" sx={{ mt: 1 }}>
//                     {event.description}
//                   </Typography>
//                 )}
//               </CardContent>

//               <CardActions>
//                 <Button size="small">Register</Button>

//                 <Button
//                   size="small"
//                   onClick={() =>
//                     setExpandedCard(
//                       expandedCard === event.id ? null : event.id
//                     )
//                   }
//                 >
//                   {expandedCard === event.id ? "Show Less" : "Learn More"}
//                 </Button>
//               </CardActions>
//             </Card>
//           ))}
//         </Box>
//       </Box>

//       {/* PAGINATION */}
//       <Box sx={{ display: "flex", justifyContent: "center", mt: 4, gap: 1 }}>
//         <Button
//           onClick={() => goToPage(currentPage - 1)}
//           disabled={currentPage === 1}
//           sx={paginationStyle}
//         >
//           &lt;
//         </Button>

//         {Array.from({ length: totalPages }).map((_, i) => {
//           const page = i + 1;

//           return (
//             <Button
//               key={page}
//               onClick={() => goToPage(page)}
//               sx={{
//                 ...paginationStyle,
//                 bgcolor: currentPage === page ? "primary.main" : "transparent",
//                 color: currentPage === page ? "#fff" : "text.primary"
//               }}
//             >
//               {page}
//             </Button>
//           );
//         })}

//         <Button
//           onClick={() => goToPage(currentPage + 1)}
//           disabled={currentPage === totalPages}
//           sx={paginationStyle}
//         >
//           &gt;
//         </Button>
//       </Box>

//       {/* ADD EVENT FORM */}
//       <Dialog open={openForm} onClose={() => setOpenForm(false)}>
//         <DialogTitle>Add Event</DialogTitle>

//         <DialogContent>
//           <TextField
//             fullWidth
//             label="Event Name"
//             margin="dense"
//             value={newEvent.title}
//             onChange={(e) =>
//               setNewEvent({ ...newEvent, title: e.target.value })
//             }
//           />

//           <TextField
//             fullWidth
//             label="Category"
//             margin="dense"
//             value={newEvent.category}
//             onChange={(e) =>
//               setNewEvent({ ...newEvent, category: e.target.value })
//             }
//           />

//           <TextField
//             fullWidth
//             label="Image URL"
//             margin="dense"
//             value={newEvent.image}
//             onChange={(e) =>
//               setNewEvent({ ...newEvent, image: e.target.value })
//             }
//           />

//           <TextField
//             fullWidth
//             multiline
//             rows={3}
//             label="Description"
//             margin="dense"
//             value={newEvent.description}
//             onChange={(e) =>
//               setNewEvent({ ...newEvent, description: e.target.value })
//             }
//           />
//         </DialogContent>

//         <DialogActions>
//           <Button onClick={() => setOpenForm(false)}>Cancel</Button>

//           <Button variant="contained" onClick={handleAddEvent}>
//             Add
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* ANIMATION */}
//       <style>
//         {`
//         @keyframes slideInRight {
//           from { transform: translateX(100%); opacity:0 }
//           to { transform: translateX(0); opacity:1 }
//         }

//         @keyframes slideInLeft {
//           from { transform: translateX(-100%); opacity:0 }
//           to { transform: translateX(0); opacity:1 }
//         }
//         `}
//       </style>
//     </>
//   );
// }

// const paginationStyle = {
//   minWidth: 40,
//   height: 40,
//   borderRadius: "50%",
//   border: "1px solid"
// };

// export default Events;




import React, { useEffect, useState } from 'react';

function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/events')
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Events List</h2>

      {events.map((event) => (
        <div key={event._id}>
          <h3>{event.name}</h3>
          {/* <p>{event.description}</p> */}
        </div>
      ))}
    </div>
  );
}

export default Events;

