const IMG = "https://www.kolorshealthcare.com/assets/images";
const heroDesktop = `${IMG}/Kolors_Fat2Fit_TeluguStreaming_DTP_20.webp`;
const heroMobile = `${IMG}/Kolors_Fat2Fit_TeluguStreaming_MBL_20.webp`;
const logo = "https://kolors-revamp.vercel.app/img/logo.webp";
const results = [3, 4, 5, 8, 6, 7, 1, 2].map((n) => `${IMG}/results/bf${n}.webp`);
const branches = [
  "Bhimavaram",
  "Gajuwaka (Visakhapatnam)",
  "Guntur",
  "Kadapa",
  "Kakinada",
  "Rajahmundry",
  "Srikakulam",
  "Tirupati",
  "Vijayawada",
  "Visakhapatnam",
  "Vizianagaram",
  "Nellore",
  "Attapur (Hyd)",
  "Banjarahills",
  "Dilsukhnagar (Hyd)",
  "Gachibowli (Hyd)",
  "Himayathnagar",
  "Miyapur (Hyd)",
  "Secunderabad",
  "Uppal (Hyd)"
];
const reasons = [
  { n: "20+", t: "Proven expertise, personalised results", d: "Over 20 years, Kolors has helped 10 lakh+ people reach their weight loss goals with plans built for every body type." },
  { n: "1500+", t: "Certified experts, dedicated support", d: "Certified dietitians and experts guide you from your first consultation to your final result, keeping you on track." },
  { n: "1:1", t: "Personalised diagnosis", d: "We find the root causes of your weight concerns and create a customised treatment plan for effective results." },
  { n: "FDA", t: "Safe treatments, advanced technology", d: "FDA-approved equipment combined with proven techniques, so you get the most effective solutions safely." }
];
const treatments = [
  { t: "Weight Loss", d: "Personalised programs combining expert dietary guidance and targeted treatments for sustainable results." },
  { t: "Inch Loss", d: "Targeted fat reduction and contouring to refine your silhouette in specific areas." },
  { t: "Figure Correction", d: "Reshape and sculpt specific areas to enhance your natural curves." },
  { t: "Body Toning", d: "Strengthen and define your muscles for overall firmness and shape." },
  { t: "Lipo Gel", d: "Advanced lipo gel treatments that target stubborn fat for a smoother, contoured look." },
  { t: "Cryomatic", d: "Cryotherapy that targets fat cells and promotes a more sculpted physique." }
];
const testimonials = [
  { q: "I tried for several years to lose weight, but I was unsuccessful. I joined Kolors three months ago, and as of now, I have lost 10 kgs. Ambika and Afreen were excellent.", n: "Priya Ranganathan" },
  { q: "My weight was 95 kgs and I booked the package for 15 kgs of weight loss. Till now, I have had a 12 kgs result with no side effects.", n: "Vandana Vani" },
  { q: "A lot of people commented on my being overweight. I took the 15 kgs package at my friend's suggestion. Kolors gave me excellent service and permanent results.", n: "Samhitha Budimala" },
  { q: "I signed up for the Kolors weight loss program, and the results were fantastic. Grateful for the excellent support from their Rajahmundry branch.", n: "Ramesh" }
];
const faqs = [
  { q: "Which treatment is best for weight loss?", a: "It depends on your body type, goals and lifestyle. Popular options include non-surgical fat reduction, cool sculpting and inch loss." },
  { q: "What is the best way to lose belly fat?", a: "A healthy diet, regular exercise and lifestyle changes. Non-surgical fat reduction therapies can help speed up the process." },
  { q: "How soon can I see the results?", a: "Results vary from person to person, but most clients notice changes within a few weeks. Our team ensures steady, sustainable progress." },
  { q: "Will I gain weight again after stopping the treatment?", a: "Our goal is long-term weight management. We provide post-treatment guidance and lifestyle recommendations to maintain your results." },
  { q: "Can I undergo treatment if I have medical conditions?", a: "Yes. We do a thorough health assessment first, and tailor the program for conditions like diabetes, thyroid issues or PCOS." },
  { q: "How do I get started?", a: "Fill out the form on this page or call us directly. Our team will guide you through the next steps." }
];
export {
  branches,
  faqs,
  heroDesktop,
  heroMobile,
  logo,
  reasons,
  results,
  testimonials,
  treatments
};
