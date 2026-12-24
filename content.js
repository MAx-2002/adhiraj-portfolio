/* ============================================================
   EDIT THIS FILE TO UPDATE YOUR PORTFOLIO.
   You never need to touch index.html.

   Keep the quotes "..." and the comma at the end of each line.
   ============================================================ */

const SITE = {
  name: "Adhiraj Das",
  role: "Graphic designer and motion graphics creator",
  intro: "I design social media posts, YouTube thumbnails, book covers and standees, and make motion graphics for brands, coaching institutes and music releases.",
  about: "I'm a freelance designer and video creator from Sualkuchi, Assam. I work in Assamese, English and Hindi, so your post, cover or video reads right in the language your audience speaks.",
  whatsapp: "+91 60025 77336",
  email: "dasadhiraj17@gmail.com",
  instagram: "https://www.instagram.com/adhiraj.psd/",
  behance: "https://www.behance.net/adhirajdas2",
  tools: ["Photoshop", "Illustrator", "Premiere Pro", "After Effects", "Filmora", "MS Office"],
  motion: ["Kinetic typography", "Glitch effects", "Particle animation", "Branded social videos"]
};

/* ------------------------------------------------------------
   GOOGLE DRIVE
   Paste your Apps Script web app address between the quotes.
   It ends in /exec. Setup steps: google-drive/README.md
   ------------------------------------------------------------ */

const DRIVE_URL = "https://script.google.com/macros/s/AKfycbxUeOjrMOPwDPKW3_usrn0uz01OBrGRyaFzUniSqQBaN-BivbJ9DSuSVtiaK3vjH3ZlYQ/exec";

/* ------------------------------------------------------------
   VIDEOS
   Copy one of these lines into the right list below:

   { title: "Brand intro", type: "Motion graphics", link: "https://youtu.be/XXXXXXXXXXX" },
   { title: "Brand intro", type: "Motion graphics", file: "videos/brand-intro.mp4", cover: "images/brand-intro.jpg" },

   link  = a YouTube video or Short (plays on the site),
           or an Instagram / Behance / Drive link (opens in a new tab)
   file  = an MP4 you uploaded to a "videos" folder (keep it under 25 MB)
   cover = optional picture shown before it plays

   While a list is empty the site shows "Coming soon" frames.
   ------------------------------------------------------------ */

const VIDEOS_16x9 = [

];

const VIDEOS_9x16 = [

];

/* ------------------------------------------------------------
   DESIGN WORK
   Upload the picture to the "images" folder, then add a line:
   ["Category", "file-name.jpg", "Title"],
   A new category name creates its own filter button.
   The first 20 show straight away, the rest under "Show all".
   ------------------------------------------------------------ */

const WORK = [
  ["Photo manipulation", "lost-in-space.jpg", "Lost in Space"],
  ["Social posts", "janmashtami.jpg", "Krishna Janmashtami"],
  ["YouTube thumbnails", "exam-postponed.jpg", "TET exam postponed"],
  ["Book covers", "book-csat.jpg", "CSAT Essentials"],
  ["Vector art", "flame-hair.jpg", "Flame hair"],
  ["Social posts", "ram-navami.jpg", "Ram Navami"],
  ["Photo manipulation", "double-exposure.jpg", "Double exposure portrait"],
  ["YouTube thumbnails", "music-video.jpg", "Music video thumbnail"],
  ["Standees", "standee-college.jpg", "Blueprint for Excellence"],
  ["Social posts", "maha-shivaratri.jpg", "Maha Shivaratri"],
  ["Vector art", "robot.jpg", "Robot"],
  ["Social posts", "environment-day.jpg", "World Environment Day"],
  ["Book covers", "book-art-culture.jpg", "Art and Culture"],
  ["YouTube thumbnails", "sattras-of-assam.jpg", "Sattras of Assam"],
  ["Photo manipulation", "fire-face.jpg", "Fire portrait"],
  ["Social posts", "cricket-tournament.jpg", "Cricket tournament"],
  ["Vector art", "leaf.jpg", "Leaf study"],
  ["YouTube thumbnails", "song-poster.jpg", "Music release thumbnail"],
  ["Social posts", "chilarai-divas.jpg", "Bir Chilarai Divas"],
  ["Photo manipulation", "ship.jpg", "Ship at sea"],
  ["Social posts", "foundation-batch.jpg", "Foundation Batch, Advait IAS"],
  ["Social posts", "self-study.jpg", "Self Study, Advait IAS"],
  ["Social posts", "film-release.jpg", "Release poster"],
  ["Social posts", "rongali-bihu.jpg", "Rongali Bihu"],
  ["Social posts", "birth-anniversary.jpg", "Birth anniversary tribute"],
  ["Social posts", "mother-language-day.jpg", "Mother Language Day"],
  ["Social posts", "christmas.jpg", "Christmas greeting"],
  ["Social posts", "csat-course.jpg", "CSAT special course"],
  ["Social posts", "assam-course-post.jpg", "Assam special course"],
  ["Social posts", "prelims-test-series.jpg", "Prelims test series"],
  ["Social posts", "summer-camp.jpg", "Virtual summer camp, NE Shiksha"],
  ["Social posts", "independence-day.jpg", "Independence Day offer"],
  ["YouTube thumbnails", "gk-mock-test.jpg", "GK mock test"],
  ["YouTube thumbnails", "assam-course-thumb.jpg", "Assam specific course"],
  ["YouTube thumbnails", "film-thumb.jpg", "Release thumbnail"],
  ["YouTube thumbnails", "general-science.jpg", "General Science live class"],
  ["Book covers", "book-arithmetic.jpg", "Arithmetic"],
  ["Book covers", "book-mcq.jpg", "MCQ Essentials"],
  ["Book covers", "book-general-studies.jpg", "General Studies V"],
  ["Standees", "standee-books.jpg", "One Book, One Paper"],
  ["Standees", "standee-join.jpg", "Join Advait IAS"],
  ["Photo manipulation", "dhoni.jpg", "Dhoni tribute"],
  ["Photo manipulation", "captain.jpg", "Hero fan poster"],
  ["Photo manipulation", "phone-breakout.jpg", "Phone breakout"],
  ["Vector art", "profile.jpg", "Profile in violet"]
];
