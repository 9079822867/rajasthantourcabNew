/* ============================================================
   Rajasthan Tour Cabs — shared site script
   Renders header + footer, runs slider / reveal / booking,
   and builds inner service / package / taxi pages from data.
   ============================================================ */
(function () {
  "use strict";

  /* ---- Business config (edit here to update everywhere) ---- */
  const SITE = {
    name: "Rajasthan Tour Cabs",
    tagline: "Best Taxi Services",
    phone: "+91 7688864868",
    phoneRaw: "917688864868",
    email: "info@rajasthantourcab.com",
    address: "Shop No 9, Opp S.B.I Bank, Murlipura Scheme, Jaipur, Rajasthan",
    waText: "Hello, Rajasthan Tour Cab — I want your taxi services?"
  };
  const WA = (msg) =>
    "https://api.whatsapp.com/send/?phone=" + SITE.phoneRaw +
    "&text=" + encodeURIComponent(msg || SITE.waText) + "&type=phone_number&app_absent=0";
  const TEL = "tel:+" + SITE.phoneRaw;
  const MAILTO = "mailto:" + SITE.email;

  /* ---- Navigation data ---- */
  const SERVICES = [
    ["airport-transfer", "Airport Transfer"],
    ["railway-station-pickup-drop", "Railway Station Pickup Drop"],
    ["local-sightseeing-cab", "Local Sightseeing Cab"],
    ["outstation-taxi", "Outstation Taxi"],
    ["round-trip-cab", "Round Trip Cab"],
    ["hotel-transfer", "Hotel Transfer"],
    ["car-rental", "Car Rental"]
  ];
  const PACKAGES = [
    ["udaipur-tour-package", "Udaipur Tour Package"],
    ["kumbhalgarh-tour-package", "Kumbhalgarh Tour Package"],
    ["chittorgarh-tour-package", "Chittorgarh Tour Package"],
    ["ajmer-tour-package", "Ajmer Tour Package"],
    ["jaipur-tour-package", "Jaipur Tour Package"],
    ["jodhpur-tour-package", "Jodhpur Tour Package"],
    ["jaisalmer-tour-package", "Jaisalmer Tour Package"],
    ["bikaner-tour-package", "Bikaner Tour Package"],
    ["mount-abu-package", "Mount Abu Package"],
    ["ranthambore-jungle-safari", "Ranthambore Jungle Safari"],
    ["golden-triangle-tour", "Golden Triangle Tour"],
    ["luxury-rajasthan-tour-packages", "Luxury Rajasthan Tour Packages"]
  ];
  const TAXI = [
    ["jaipur-taxi-service", "Jaipur Taxi Service"],
    ["jodhpur-taxi-service", "Jodhpur Taxi Service"],
    ["udaipur-taxi-service", "Udaipur Taxi Service"],
    ["jaisalmer-taxi-service", "Jaisalmer Taxi Service"],
    ["bikaner-taxi-service", "Bikaner Taxi Service"],
    ["khatu-shyam-ji-taxi-service", "Khatu Shyam Ji Taxi Service"],
    ["delhi-taxi-service", "Delhi Taxi Service"],
    ["chandigarh-taxi-services", "Chandigarh Taxi Services"]
  ];

  /* ---- Fleet data (shared by home + inner pages) ---- */
  const FLEET = [
    ["SwiftDzire.png", "Swift Dzire", "5 Seater", "4 + 1"],
    ["Toyota.png", "Toyota Etios", "Economy", "4 + 1"],
    ["Hundia.png", "Hyundai Aura", "Premium", "4 + 1"],
    ["ToyotaInnova.png", "Toyota Innova Crysta", "Premium Seating", "7 + 1"],
    ["ToyotaFortuner.png", "Toyota Fortuner", "Group", "6 + 1"],
    ["ToyotaInnova1.png", "Toyota Innova HyCross", "Luxury", "6 + 1"],
    ["Tempotravellers.png", "Tempo Traveller", "Ultra Luxury", "16 + 1"],
    ["ForceUrbania.png", "Force Urbania", "Ultra Luxury", "10 + 1"],
    ["45StrAcCoach.png", "45 Str AC Coach", "Ultra Luxury", "45 + 1"]
  ];

  /* ---- Pricing by city ---- */
  const PRICING = {
    Jaipur: [
      ["Suzuki Dzire / Toyota Etios", "1,400", "2,400", "14.00", "150.00"],
      ["Toyota Innova Crysta", "2,200", "3,800", "20.00", "250.00"],
      ["Toyota Innova Hycross", "2,500", "4,200", "22.00", "280.00"],
      ["Tempo Traveller (10–14 Seater)", "3,500", "5,500", "28.00", "350.00"],
      ["Urbania Tempo Traveller", "5,000", "8,000", "38.00", "450.00"],
      ["Luxury Coach (41 Seater)", "8,000", "14,000", "55.00", "700.00"]
    ],
    Jodhpur: [
      ["Suzuki Dzire / Toyota Etios", "1,500", "2,600", "15.00", "160.00"],
      ["Toyota Innova Crysta", "2,300", "3,900", "21.00", "260.00"],
      ["Tempo Traveller (10–14 Seater)", "3,600", "5,700", "29.00", "360.00"]
    ],
    Udaipur: [
      ["Suzuki Dzire / Toyota Etios", "1,500", "2,600", "15.00", "160.00"],
      ["Toyota Innova Crysta", "2,300", "4,000", "21.00", "260.00"],
      ["Tempo Traveller (10–14 Seater)", "3,700", "5,800", "30.00", "370.00"]
    ],
    Jaisalmer: [
      ["Suzuki Dzire / Toyota Etios", "1,600", "2,800", "16.00", "170.00"],
      ["Toyota Innova Crysta", "2,400", "4,200", "22.00", "270.00"],
      ["Tempo Traveller (10–14 Seater)", "3,800", "6,000", "31.00", "380.00"]
    ]
  };

  /* ---- Inner page content (services / packages / taxi) ---- */
  const PAGES = {
    // SERVICES
    "airport-transfer": { tag: "Service", title: "Airport Transfer", img: "Banner1.png",
      intro: "Reliable, on-time airport pickup and drop service in Jaipur and across Rajasthan. Track-flight assistance, clean AC cabs and courteous chauffeurs ensure a stress-free start or end to your journey.",
      points: ["24/7 airport pickup & drop", "Flight delay tracking — no extra charge", "Meet & greet at arrivals", "Fixed, transparent fares", "Luggage assistance included"] },
    "railway-station-pickup-drop": { tag: "Service", title: "Railway Station Pickup & Drop", img: "Banner2.png",
      intro: "Punctual railway station transfers to and from every major station in Rajasthan. Your driver tracks the train and is waiting the moment you step off the platform.",
      points: ["Pickup from all Rajasthan stations", "Train running-status tracking", "Clean, sanitised AC vehicles", "Doorstep drop service", "Affordable point-to-point fares"] },
    "local-sightseeing-cab": { tag: "Service", title: "Local Sightseeing Cab", img: "img3.png",
      intro: "Explore the forts, palaces, markets and temples of any Rajasthan city at your own pace. Hire a cab for 4 or 8 hours with a knowledgeable local driver.",
      points: ["4 Hr / 40 Km & 8 Hr / 80 Km packages", "Experienced local drivers", "Cover all top attractions", "Flexible custom itineraries", "Per-km & hourly transparent pricing"] },
    "outstation-taxi": { tag: "Service", title: "Outstation Taxi", img: "Banner3.png",
      intro: "One-way and round-trip outstation taxis to any destination from Rajasthan. Comfortable highway-ready vehicles and well-rested drivers for long-distance travel.",
      points: ["One-way & round-trip options", "Pan-India outstation coverage", "Well-maintained highway vehicles", "No hidden charges", "Multiple cab categories"] },
    "round-trip-cab": { tag: "Service", title: "Round Trip Cab", img: "img4.png",
      intro: "Book a round-trip cab for business or leisure with the same vehicle and driver throughout. Ideal for multi-city Rajasthan tours and weekend getaways.",
      points: ["Same cab & driver throughout", "Best value for multi-day trips", "Multi-city itineraries", "Driver allowance included", "Flexible return scheduling"] },
    "hotel-transfer": { tag: "Service", title: "Hotel Transfer", img: "img5.png",
      intro: "Seamless hotel-to-hotel and hotel-to-anywhere transfers across Rajasthan. Comfortable rides with help loading and unloading your luggage.",
      points: ["Door-to-door hotel transfers", "On-time, every time", "Luggage handling assistance", "AC vehicles, all categories", "Available 24/7"] },
    "car-rental": { tag: "Service", title: "Car Rental", img: "img2.png",
      intro: "Rent a car with driver in Rajasthan — by the hour, the day, or the week. Choose from sedans, SUVs, tempo travellers and luxury coaches.",
      points: ["Hourly, daily & weekly rentals", "Wide fleet selection", "Trained, verified drivers", "Best rates, no hidden charges", "Pickup from your location"] },

    // TAXI SERVICE (city)
    "jaipur-taxi-service": { tag: "Taxi Service", title: "Jaipur Taxi Service", img: "image1.png",
      intro: "Premium taxi service in the Pink City. From Amber Fort and Hawa Mahal to city transfers and outstation trips, our Jaipur cabs cover it all.",
      points: ["City sightseeing & transfers", "Amber Fort, City Palace, Hawa Mahal tours", "Airport & railway transfers", "Outstation from Jaipur", "24/7 availability"] },
    "jodhpur-taxi-service": { tag: "Taxi Service", title: "Jodhpur Taxi Service", img: "image5.png",
      intro: "Explore the Blue City with our reliable Jodhpur taxi service — Mehrangarh Fort, Jaswant Thada, Umaid Bhawan and beyond.",
      points: ["Mehrangarh Fort & Blue City tour", "Local & outstation cabs", "Airport / railway pickup", "Clean AC vehicles", "Experienced local drivers"] },
    "udaipur-taxi-service": { tag: "Taxi Service", title: "Udaipur Taxi Service", img: "image3.png",
      intro: "Discover the City of Lakes in comfort. Our Udaipur taxis take you to City Palace, Lake Pichola, Sajjangarh and the surrounding hills.",
      points: ["Lake Pichola & City Palace tours", "Sajjangarh Monsoon Palace", "Local sightseeing & transfers", "Outstation to nearby destinations", "Courteous chauffeurs"] },
    "jaisalmer-taxi-service": { tag: "Taxi Service", title: "Jaisalmer Taxi Service", img: "image6.png",
      intro: "Taxi service in the Golden City of Jaisalmer — fort tours, Sam sand dunes, desert camps and Longewala excursions.",
      points: ["Jaisalmer Fort & Patwon Ki Haveli", "Sam Sand Dunes desert safari", "Desert camp transfers", "Local & outstation rides", "Reliable, well-kept vehicles"] },
    "bikaner-taxi-service": { tag: "Taxi Service", title: "Bikaner Taxi Service", img: "image8.png",
      intro: "Comfortable Bikaner taxi service covering Junagarh Fort, Karni Mata Temple, the camel breeding farm and outstation routes.",
      points: ["Junagarh Fort & local tours", "Karni Mata (Deshnoke) temple", "Camel research farm visit", "Outstation cabs from Bikaner", "AC vehicles, fair pricing"] },
    "khatu-shyam-ji-taxi-service": { tag: "Taxi Service", title: "Khatu Shyam Ji Taxi Service", img: "image7.png",
      intro: "Dedicated taxi service for Khatu Shyam Ji darshan from Jaipur, Sikar and nearby cities. Comfortable pilgrimage travel for families and groups.",
      points: ["Direct Khatu Shyam Ji darshan trips", "Pickup from Jaipur, Sikar & nearby", "Family & group vehicles", "Round-trip same-day options", "Combine with Salasar Balaji"] },
    "delhi-taxi-service": { tag: "Taxi Service", title: "Delhi Taxi Service", img: "image2.png",
      intro: "Delhi to Rajasthan and Delhi-local taxi service. Popular for Golden Triangle tours, airport transfers and outstation trips.",
      points: ["Delhi ⇄ Jaipur / Agra transfers", "Golden Triangle tours", "Delhi airport pickup & drop", "One-way & round-trip", "All cab categories available"] },
    "chandigarh-taxi-services": { tag: "Taxi Service", title: "Chandigarh Taxi Services", img: "image4.png",
      intro: "Chandigarh taxi service for outstation routes to Rajasthan, Himachal and beyond, plus comfortable city transfers.",
      points: ["Chandigarh ⇄ Rajasthan routes", "Hill-station outstation trips", "Airport & city transfers", "Well-maintained AC fleet", "Verified, experienced drivers"] },

    // TOUR PACKAGES
    "udaipur-tour-package": { tag: "Tour Package", title: "Udaipur Tour Package", img: "image3.png",
      intro: "A romantic getaway to the City of Lakes. Visit City Palace, Lake Pichola, Jagdish Temple, Saheliyon Ki Bari and the Monsoon Palace.",
      points: ["City Palace & Crystal Gallery", "Boat ride on Lake Pichola", "Jagdish Temple & Saheliyon Ki Bari", "Sajjangarh sunset point", "Customisable 2–4 day itineraries"] },
    "kumbhalgarh-tour-package": { tag: "Tour Package", title: "Kumbhalgarh Tour Package", img: "image4.png",
      intro: "Visit the mighty Kumbhalgarh Fort — home to the world's second-longest wall — along with the Ranakpur Jain temples and wildlife sanctuary.",
      points: ["Kumbhalgarh Fort & Great Wall", "Ranakpur Jain Temples", "Wildlife sanctuary safari", "Light & sound show", "Combine with Udaipur"] },
    "chittorgarh-tour-package": { tag: "Tour Package", title: "Chittorgarh Tour Package", img: "image5.png",
      intro: "Step into Rajput valour at Chittorgarh Fort — Vijay Stambh, Rana Kumbha Palace, Padmini Palace and the legends of Mewar.",
      points: ["Chittorgarh Fort & Vijay Stambh", "Rana Kumbha & Padmini Palace", "Meera & Kalika Mata temples", "Rich Rajput history", "Day trip or multi-day tour"] },
    "ajmer-tour-package": { tag: "Tour Package", title: "Ajmer Tour Package", img: "image1.png",
      intro: "A spiritual journey to Ajmer Sharif Dargah and the holy city of Pushkar with its Brahma Temple and sacred lake.",
      points: ["Ajmer Sharif Dargah", "Pushkar Brahma Temple", "Pushkar Lake & ghats", "Ana Sagar Lake", "Combine with Jaipur tour"] },
    "jaipur-tour-package": { tag: "Tour Package", title: "Jaipur Tour Package", img: "image1.png",
      intro: "Discover the Pink City — Amber Fort, City Palace, Hawa Mahal, Jantar Mantar and the vibrant bazaars of Jaipur.",
      points: ["Amber Fort & elephant ride", "City Palace & Jantar Mantar", "Hawa Mahal photo stop", "Jal Mahal & local bazaars", "1–3 day flexible plans"] },
    "jodhpur-tour-package": { tag: "Tour Package", title: "Jodhpur Tour Package", img: "image5.png",
      intro: "Experience the Blue City — the towering Mehrangarh Fort, Jaswant Thada, Umaid Bhawan Palace and the old city markets.",
      points: ["Mehrangarh Fort", "Jaswant Thada cenotaph", "Umaid Bhawan Palace", "Clock Tower & Sardar Market", "Blue City walking lanes"] },
    "jaisalmer-tour-package": { tag: "Tour Package", title: "Jaisalmer Tour Package", img: "image6.png",
      intro: "The Golden City and Thar Desert adventure — living fort, ornate havelis, Sam sand dunes, camel safari and a desert camp night.",
      points: ["Jaisalmer living fort", "Patwon & Salim Singh Ki Haveli", "Sam Sand Dunes camel safari", "Desert camp with cultural show", "Gadisar Lake"] },
    "bikaner-tour-package": { tag: "Tour Package", title: "Bikaner Tour Package", img: "image8.png",
      intro: "Explore Bikaner's Junagarh Fort, the unique Karni Mata 'rat temple', Lalgarh Palace and the famous camel breeding farm.",
      points: ["Junagarh Fort", "Karni Mata Temple, Deshnoke", "Lalgarh Palace", "National Camel Research Centre", "Local Bikaneri cuisine"] },
    "mount-abu-package": { tag: "Tour Package", title: "Mount Abu Package", img: "image4.png",
      intro: "Rajasthan's only hill station — the exquisite Dilwara Jain Temples, Nakki Lake, Guru Shikhar and breathtaking sunset point.",
      points: ["Dilwara Jain Temples", "Nakki Lake boating", "Sunset Point & Guru Shikhar", "Achalgarh Fort", "Cool hill-station weather"] },
    "ranthambore-jungle-safari": { tag: "Tour Package", title: "Ranthambore Jungle Safari", img: "image7.png",
      intro: "A thrilling tiger safari in Ranthambore National Park, combined with the historic Ranthambore Fort and lakeside wildlife.",
      points: ["Tiger safari (canter / gypsy)", "Ranthambore Fort", "Padam Talao & wildlife", "Multiple safari zones", "Best Oct–Jun season"] },
    "golden-triangle-tour": { tag: "Tour Package", title: "Golden Triangle Tour", img: "image2.png",
      intro: "India's classic circuit — Delhi, Agra (Taj Mahal) and Jaipur — in one seamless, comfortable cab tour with experienced drivers.",
      points: ["Delhi city highlights", "Taj Mahal & Agra Fort", "Jaipur forts & palaces", "Fatehpur Sikri en route", "4–6 day curated itineraries"] },
    "luxury-rajasthan-tour-packages": { tag: "Tour Package", title: "Luxury Rajasthan Tour Packages", img: "Banner45.png",
      intro: "Premium end-to-end Rajasthan tours with luxury vehicles, heritage hotel stays and a personal chauffeur throughout your royal journey.",
      points: ["Luxury cars & coaches", "Heritage & 5-star hotel stays", "Personal chauffeur throughout", "Fully customised royal itineraries", "Priority 24/7 concierge support"] }
  };

  /* ---------- helpers ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const dd = (items) => items.map(([slug, label]) =>
    `<li><a class="dropdown-item" href="${slug}.html"><i class="bi bi-chevron-right me-1 text-danger" style="font-size:.7rem"></i>${esc(label)}</a></li>`).join("");

  /* ---------- HEADER ---------- */
  function header() {
    return `
<div class="top-bar">
  <div class="container d-flex justify-content-between align-items-center flex-wrap gap-2">
    <div class="left d-flex align-items-center gap-3 flex-wrap">
      <span class="phone-item"><i class="bi bi-telephone-fill me-1" style="color:var(--gold-lt)"></i><a href="${TEL}">${SITE.phone}</a></span>
      <span class="d-none d-md-inline"><i class="bi bi-envelope-fill me-1" style="color:var(--gold-lt)"></i><a href="${MAILTO}">${SITE.email}</a></span>
      <span class="d-none d-md-inline"><i class="bi bi-lightbulb-fill me-1" style="color:var(--gold-lt)"></i>Your Journey, Our Priority</span>
    </div>
    <div class="right">
      <a href="about-us.html">About Us</a>
      <a href="gallery.html">Gallery</a>
      <a href="contact-us.html">Contact Us</a>
      <a href="blog.html">Blog</a>
    </div>
  </div>
</div>
<nav class="navbar navbar-expand-xl site-nav">
  <div class="container">
    <div class="d-flex align-items-center gap-2">
      <a class="logo d-flex align-items-center gap-2" href="index.html" title="${SITE.name}">
        <img src="assets/img/logo.png" alt="${SITE.name} logo" style="width:64px;border-radius:50%">
        <span class="d-none d-sm-block"><span class="brand-main">${SITE.name}</span><br><span class="brand-sub">${SITE.tagline}</span></span>
      </a>
    </div>
    <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="mainNav">
      <ul class="navbar-nav ms-auto align-items-xl-center">
        <li class="nav-item"><a href="index.html" class="nav-link">Home</a></li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Services</a>
          <ul class="dropdown-menu">${dd(SERVICES)}</ul>
        </li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Tour Packages</a>
          <ul class="dropdown-menu">${dd(PACKAGES)}</ul>
        </li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Taxi Service</a>
          <ul class="dropdown-menu">${dd(TAXI)}</ul>
        </li>
        <li class="nav-item"><a href="gallery.html" class="nav-link">Gallery</a></li>
        <li class="nav-item"><a href="contact-us.html" class="nav-link">Contact Us</a></li>
        <li class="nav-item ms-2"><a href="${TEL}" class="btn-red" style="padding:9px 18px;font-size:.78rem"><i class="bi bi-telephone-fill"></i> ${SITE.phone}</a></li>
      </ul>
    </div>
  </div>
</nav>`;
  }

  /* ---------- FOOTER ---------- */
  function footer() {
    const linkList = (items, n) => items.slice(0, n).map(([s, l]) => `<li><a href="${s}.html">${esc(l)}</a></li>`).join("");
    return `
<footer class="footer">
  <div class="container">
    <div class="row g-4">
      <div class="col-lg-4 col-md-6">
        <div class="d-flex align-items-center gap-3 mb-3">
          <a href="index.html"><img src="assets/img/logo.png" alt="${SITE.name} logo" style="border-radius:50%;width:64px"></a>
          <div><div class="brand-main-ft">${SITE.name}</div><div class="brand-sub">${SITE.tagline}</div></div>
        </div>
        <p>Rajasthan Tour Cabs is a trusted name providing reliable, comfortable and professional travel services. Our mission is to ensure every traveller enjoys a smooth, safe and memorable journey — from a short city ride to a full Rajasthan tour.</p>
        <a class="btn-wa mt-2" href="${WA()}" target="_blank"><i class="bi bi-whatsapp"></i> WhatsApp Now</a>
      </div>
      <div class="col-lg-2 col-md-6 col-6">
        <h5>Services</h5>
        <ul class="flinks">${linkList(SERVICES, 6)}</ul>
      </div>
      <div class="col-lg-2 col-md-6 col-6">
        <h5>Tour Packages</h5>
        <ul class="flinks">${linkList(PACKAGES, 6)}</ul>
      </div>
      <div class="col-lg-2 col-md-6 col-6">
        <h5>Taxi Service</h5>
        <ul class="flinks">${linkList(TAXI, 6)}</ul>
      </div>
      <div class="col-lg-2 col-md-6 col-6">
        <h5>Contact Now</h5>
        <div class="fcontact"><i class="bi bi-telephone-fill"></i><a href="${TEL}" style="color:var(--gold-lt);font-weight:700">${SITE.phone}</a></div>
        <div class="fcontact"><i class="bi bi-envelope-fill"></i><a href="${MAILTO}" style="color:rgba(255,255,255,.65)">${SITE.email}</a></div>
        <div class="fcontact"><i class="bi bi-geo-alt-fill"></i><span style="font-size:.83rem">${SITE.address}</span></div>
        <div class="fcontact"><i class="bi bi-clock-fill"></i><span style="font-size:.83rem">24/7 Available</span></div>
      </div>
    </div>
  </div>
  <div class="footer-bot"><div class="container">© ${new Date().getFullYear()} ${SITE.name}. All Rights Reserved. | Best Taxi Service in Jaipur, Rajasthan, India</div></div>
</footer>
<a href="${WA()}" target="_blank" class="float-wa" title="Chat on WhatsApp"><i class="bi bi-whatsapp"></i></a>`;
  }

  /* ---------- FLEET grid (reused) ---------- */
  function fleetGrid() {
    return FLEET.map(([img, name, badge, seat]) => `
      <div class="col-md-6 col-lg-4 reveal">
        <div class="fleet-card">
          <div class="fleet-img"><img src="assets/img/${img}" alt="${esc(name)}"><div class="fleet-img-badge">${esc(badge)}</div></div>
          <div class="fleet-body">
            <h4>${esc(name)}</h4>
            <div class="fleet-feat"><i class="bi bi-snow"></i> Air Conditioner</div>
            <div class="fleet-feat"><i class="bi bi-people-fill"></i> Seating Capacity ${esc(seat)}</div>
            <div class="fleet-feat"><i class="bi bi-check-circle-fill"></i> Comfortable Seats</div>
            <a class="btn-wa" href="${WA("Hi, I want to book the " + name + ".")}" target="_blank">Book Now</a>
          </div>
        </div>
      </div>`).join("");
  }

  /* ---------- BOOKING section (reused) ---------- */
  function bookingSection() {
    return `
<section class="booking-sec" id="booking">
  <div class="container position-relative">
    <div class="row g-5">
      <div class="col-lg-5 reveal">
        <div class="sec-label">Looking for Taxi?</div>
        <h2 class="sec-title">Make Your Booking</h2>
        <div class="sec-div"></div>
        <p class="mb-4">Book a taxi for your Rajasthan tour via our quick online form. Submit the details and we'll confirm on WhatsApp instantly — AC comfort in the vehicle of your choice.</p>
        <div class="d-flex gap-3 flex-wrap">
          <div class="contact-chip"><a href="${TEL}"><i class="bi bi-telephone-fill"></i></a></div>
          <div class="contact-chip"><a href="${WA()}" target="_blank"><i class="bi bi-whatsapp"></i></a></div>
          <div class="contact-chip"><a href="${MAILTO}"><i class="bi bi-envelope-fill"></i></a></div>
        </div>
      </div>
      <form class="col-lg-7 bform reveal" id="bookingForm">
        <div class="row">
          <div class="col-md-6"><input type="text" name="FullName" placeholder="Your Name" required></div>
          <div class="col-md-6"><input type="tel" name="MobileNo" placeholder="Mobile Number" required></div>
          <div class="col-md-6"><input type="email" name="EmailId" placeholder="Email Address"></div>
          <div class="col-md-6"><input type="text" name="PickupLocation" placeholder="Pickup Location" required></div>
          <div class="col-md-6"><input type="text" name="DropLocation" placeholder="Drop Location" required></div>
          <div class="col-md-6"><input type="date" name="PickupDate" required></div>
          <div class="col-md-6"><input type="time" name="PickupTime" required></div>
          <div class="col-md-6"><select name="VehicleType"><option>Swift Dzire</option><option>Sedan</option><option>SUV / Innova</option><option>Tempo Traveller</option><option>Luxury Coach</option></select></div>
          <div class="col-md-12"><textarea name="Message" rows="2" placeholder="Message (optional)"></textarea></div>
          <div class="col-md-12"><button type="submit" id="btnSubmit" class="btn-gold"><i class="bi bi-whatsapp"></i> Book Now</button></div>
          <div class="col-md-12 mt-3"><div id="msgBox"></div></div>
        </div>
      </form>
    </div>
  </div>
</section>`;
  }

  /* ---------- WHY US (reused) ---------- */
  function whySection() {
    const cards = [
      ["bi-shield-fill-check", "Reliable Transport", "Safe and on-time, every single journey"],
      ["bi-person-badge-fill", "Pro Drivers", "Trained, polite and experienced"],
      ["bi-map-fill", "Custom Tours", "Itineraries tailored to your needs"],
      ["bi-tag-fill", "Affordable Price", "Best fares with no hidden charges"],
      ["bi-geo-alt-fill", "All Rajasthan", "Coverage across every destination"],
      ["bi-clock-fill", "24/7 Support", "Always available when you need us"]
    ];
    return `
<section class="why-sec">
  <div class="container">
    <div class="text-center mb-5 reveal">
      <div class="sec-label">Why Choose Us?</div>
      <h2 class="sec-title">Comprehensive Travel Excellence</h2>
      <div class="sec-div mx-auto"></div>
    </div>
    <div class="row g-3 justify-content-center">
      ${cards.map(([ic, h, p]) => `
      <div class="col-6 col-md-4 col-lg-2 reveal">
        <div class="why-card"><div class="why-ico"><i class="bi ${ic}"></i></div><h5>${h}</h5><p>${p}</p></div>
      </div>`).join("")}
    </div>
  </div>
</section>`;
  }

  /* ---------- INNER PAGE renderer ---------- */
  function renderInner(key) {
    const d = PAGES[key];
    const host = document.getElementById("page");
    if (!d || !host) return;
    document.title = d.title + " – " + SITE.name;
    document.querySelector('.subheader').style.backgroundImage =
      "linear-gradient(rgba(0,0,0,.62),rgba(0,0,0,.62)), url('assets/img/" + d.img + "')";
    document.getElementById("sub-title").textContent = d.title;
    document.getElementById("sub-crumb").innerHTML =
      '<a href="index.html">Home</a> / ' + esc(d.tag) + ' / ' + esc(d.title);

    host.innerHTML = `
<section class="content-sec">
  <div class="container">
    <div class="row g-5 align-items-start">
      <div class="col-lg-7 reveal">
        <div class="sec-label">${esc(d.tag)}</div>
        <h2 class="sec-title">${esc(d.title)}</h2>
        <div class="sec-div"></div>
        <p>${esc(d.intro)}</p>
        <p>At <strong>${SITE.name}</strong>, every booking comes with clean AC vehicles, verified professional drivers and transparent pricing with no hidden charges. Reserve in seconds by phone or WhatsApp.</p>
        <h5 style="font-family:'DM Sans';font-weight:700;margin:18px 0 6px">Highlights</h5>
        <ul class="checks">${d.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        <div class="d-flex gap-3 flex-wrap mt-3">
          <a class="btn-red" href="${WA("Hi, I'm interested in: " + d.title)}" target="_blank"><i class="bi bi-whatsapp"></i> Enquire on WhatsApp</a>
          <a class="btn-gold" href="${TEL}"><i class="bi bi-telephone-fill"></i> Call Now</a>
        </div>
      </div>
      <div class="col-lg-5 reveal">
        <div class="tour-img-box mb-4"><img src="assets/img/${d.img}" alt="${esc(d.title)}"></div>
        <div class="info-card">
          <h5><i class="bi bi-info-circle-fill text-danger me-1"></i> Quick Info</h5>
          <div class="row-line"><span>Service</span><strong>${esc(d.title)}</strong></div>
          <div class="row-line"><span>Availability</span><strong>24 / 7</strong></div>
          <div class="row-line"><span>Vehicles</span><strong>Sedan · SUV · Tempo</strong></div>
          <div class="row-line"><span>Coverage</span><strong>All Rajasthan</strong></div>
          <div class="row-line"><span>Phone</span><strong><a href="${TEL}" style="color:var(--red)">${SITE.phone}</a></strong></div>
        </div>
      </div>
    </div>
  </div>
</section>
<section class="fleet-sec">
  <div class="container">
    <div class="text-center mb-5 reveal">
      <div class="sec-label">Our Fleet</div>
      <h2 class="sec-title">Choose Your Vehicle</h2>
      <div class="sec-div mx-auto"></div>
    </div>
    <div class="row g-4">${fleetGrid()}</div>
  </div>
</section>`;
    host.insertAdjacentHTML("afterend", whySection() + bookingSection());
  }

  /* ---------- behaviours ---------- */
  function initSlider() {
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    if (!slides.length) return;
    let cur = 0, timer;
    const update = () => {
      slides.forEach((s, i) => s.classList.toggle("active", i === cur));
      dots.forEach((d, i) => d.classList.toggle("active", i === cur));
    };
    window.changeSlide = (dir) => { cur = (cur + dir + slides.length) % slides.length; update(); reset(); };
    window.goSlide = (i) => { cur = i; update(); reset(); };
    const reset = () => { clearInterval(timer); timer = setInterval(() => window.changeSlide(1), 4800); };
    update(); reset();
  }

  function initReveal() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("on"); });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  }

  function initPricing() {
    const sel = document.getElementById("city");
    const tbl = document.getElementById("tbl");
    if (!sel || !tbl) return;
    sel.addEventListener("change", function () {
      const rows = PRICING[this.value];
      tbl.innerHTML = rows && rows.length
        ? rows.map((r) => `<tr><td><strong>${esc(r[0])}</strong></td><td class="price-amt">₹ ${r[1]}</td><td class="price-amt">₹ ${r[2]}</td><td class="price-amt">₹ ${r[3]} /km</td><td class="price-amt">₹ ${r[4]} /hr</td></tr>`).join("")
        : '<tr><td colspan="5" class="text-center">No data available — please call us for a quote.</td></tr>';
    });
  }

  function initBooking() {
    const form = document.getElementById("bookingForm");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const f = new FormData(form);
      const g = (k) => (f.get(k) || "").toString().trim();
      const text =
        "*New Cab Booking — Rajasthan Tour Cabs*\n" +
        "Name: " + g("FullName") + "\n" +
        "Mobile: " + g("MobileNo") + "\n" +
        "Email: " + (g("EmailId") || "-") + "\n" +
        "Pickup: " + g("PickupLocation") + "\n" +
        "Drop: " + g("DropLocation") + "\n" +
        "Date: " + g("PickupDate") + " " + g("PickupTime") + "\n" +
        "Vehicle: " + g("VehicleType") + "\n" +
        "Message: " + (g("Message") || "-");
      const url = "https://api.whatsapp.com/send/?phone=" + SITE.phoneRaw + "&text=" + encodeURIComponent(text) + "&type=phone_number&app_absent=0";
      const box = document.getElementById("msgBox");
      if (box) box.innerHTML = '<div class="alert alert-success">Thank you! Opening WhatsApp to confirm your booking…</div>';
      window.open(url, "_blank");
      form.reset();
      setTimeout(() => { if (box) box.innerHTML = ""; }, 6000);
    });
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    const h = document.getElementById("site-header");
    if (h) h.innerHTML = header();
    const f = document.getElementById("site-footer");
    if (f) f.innerHTML = footer();

    const fleetHost = document.getElementById("fleet-grid");
    if (fleetHost) fleetHost.innerHTML = fleetGrid();
    const whyHost = document.getElementById("why-host");
    if (whyHost) whyHost.innerHTML = whySection();
    const bookHost = document.getElementById("booking-host");
    if (bookHost) bookHost.innerHTML = bookingSection();

    const pageKey = (document.getElementById("page") || {}).dataset?.page;
    if (pageKey) renderInner(pageKey);

    initSlider();
    initReveal();
    initPricing();
    initBooking();
  });

  // expose for any inline use
  window.RTC = { SITE, WA, PAGES };
})();
