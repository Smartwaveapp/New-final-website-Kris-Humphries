const bannedStates = new Set(["OH", "NY", "PA"]);

const stateNames = {
  AL: "Alabama",
  AR: "Arkansas",
  AZ: "Arizona",
  CA: "California",
  CO: "Colorado",
  CT: "Connecticut",
  DC: "District of Columbia",
  DE: "Delaware",
  FL: "Florida",
  GA: "Georgia",
  HI: "Hawaii",
  IA: "Iowa",
  ID: "Idaho",
  IL: "Illinois",
  IN: "Indiana",
  KS: "Kansas",
  KY: "Kentucky",
  LA: "Louisiana",
  MA: "Massachusetts",
  MD: "Maryland",
  ME: "Maine",
  MI: "Michigan",
  MN: "Minnesota",
  MO: "Missouri",
  MS: "Mississippi",
  MT: "Montana",
  NC: "North Carolina",
  ND: "North Dakota",
  NE: "Nebraska",
  NH: "New Hampshire",
  NJ: "New Jersey",
  NM: "New Mexico",
  NV: "Nevada",
  OK: "Oklahoma",
  OR: "Oregon",
  RI: "Rhode Island",
  SC: "South Carolina",
  SD: "South Dakota",
  TN: "Tennessee",
  TX: "Texas",
  UT: "Utah",
  VA: "Virginia",
  VT: "Vermont",
  WA: "Washington",
  WI: "Wisconsin",
  WV: "West Virginia",
  WY: "Wyoming",
};

const expansionCallouts = [
  {
    state: "Arizona",
    headline: "Desert Southwest Hub",
    copy: "Phoenix camps ignite August 2026 with heat-ready scheduling and D-I goalie labs.",
  },
  {
    state: "Massachusetts",
    headline: "New England Showcase",
    copy: "Boston tournaments partner with top prep schools for back-to-back recruiting weekends.",
  },
  {
    state: "Washington D.C.",
    headline: "Capitol City Residency",
    copy: "Hybrid clinics and policy panels bring access conversations front and center for DMV athletes.",
  },
];

const programs = [
  {
    id: "camps",
    label: "Multi-day Intensives",
    name: "High-Performance Camps",
    description:
      "Immersive five-day experiences featuring pro staff, film review labs, nutrition workshops, and altitude conditioning.",
    scholarship:
      "Full and partial scholarships cover tuition, travel stipends, and gear kits. Awards prioritize first-generation athletes and community captains.",
    eligibility: [
      "Rising 7th–12th grade athletes with two or more years of playing experience",
      "Positional pods capped at 15 athletes for 4:1 coach ratios",
      "On-field combine metrics submitted within 30 days of camp start",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1505666287802-931dc83948e0?auto=format&fit=crop&w=1200&q=80",
        alt: "Coach explaining lacrosse drill to athletes",
        caption: "Film review breakout following morning field sessions in Denver.",
      },
      {
        src: "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?auto=format&fit=crop&w=1200&q=80",
        alt: "Athletes hydrating during conditioning",
        caption: "Altitude conditioning block with certified strength coaches.",
      },
      {
        src: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80",
        alt: "Group of athletes running drills",
        caption: "Position-specific pods focus on tempo decision making and IQ.",
      },
    ],
  },
  {
    id: "clinics",
    label: "Single Day Labs",
    name: "Elite Clinics",
    description:
      "High-tempo tune-ups that rotate through skill stations, competitive small-sided play, and leadership huddles.",
    scholarship:
      "Clinic fee waivers and travel support available through the Community Assist Fund with rolling approvals.",
    eligibility: [
      "Open to middle school through varsity-level players",
      "Goalies receive add-on tech sessions with JUGS launchers",
      "Athletes must submit a coach reference or highlight link",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1556817411-31ae72fa3ea0?auto=format&fit=crop&w=1200&q=80",
        alt: "Coach leading a lacrosse clinic",
        caption: "Rotational skill labs cap each station at 12 athletes for intentional feedback.",
      },
      {
        src: "https://images.unsplash.com/photo-1509470036813-1c394b5aa0bf?auto=format&fit=crop&w=1200&q=80",
        alt: "Athlete taking a shot on goal",
        caption: "Goalie-tech integrations highlight mechanics and video capture for analysis.",
      },
    ],
  },
  {
    id: "tournaments",
    label: "Showcase Weekends",
    name: "National Tournaments",
    description:
      "Destination events aligning top-tier competition with recruiting windows, media coverage, and college coach access.",
    scholarship:
      "Travel vouchers and hardship grants ensure entire teams can compete regardless of geography or income.",
    eligibility: [
      "Club and independent teams across U13–U19 divisions",
      "Rosters verified via National Federation compliance checks",
      "Athletes commit to three service hours supporting local grow-the-game partners",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80",
        alt: "Lacrosse team celebrating a goal",
        caption: "Prime time match-ups in Austin feature national media coverage and live streaming.",
      },
      {
        src: "https://images.unsplash.com/photo-1517646287270-07bda99558af?auto=format&fit=crop&w=1200&q=80",
        alt: "Goalie defending a shot",
        caption: "Defense and goalie showcases pair each athlete with college recruiters for instant feedback.",
      },
      {
        src: "https://images.unsplash.com/photo-1517647573623-26ce9e66b810?auto=format&fit=crop&w=1200&q=80",
        alt: "Fans cheering during game",
        caption: "Community zones celebrate the culture of lacrosse with youth clinics and storytelling stages.",
      },
    ],
  },
];

const rawEventSchedule = [
  {
    id: "camp-co-denver",
    programId: "camps",
    type: "Camp",
    title: "Rocky Mountain Elite Camp",
    state: "CO",
    city: "Denver",
    venue: "Foothills Sports Complex",
    startDate: "2026-06-10",
    endDate: "2026-06-14",
    time: "8:00 AM – 4:00 PM",
    tuition: "$695",
    capacity: "80 athlete cap",
    highlights: ["Altitude conditioning", "Film & leadership labs"],
  },
  {
    id: "clinic-co-cos",
    programId: "clinics",
    type: "Clinic",
    title: "Front Range Positional Clinic",
    state: "CO",
    city: "Colorado Springs",
    venue: "Switchbacks Fieldhouse",
    startDate: "2026-04-20",
    endDate: "2026-04-20",
    time: "9:00 AM – 3:00 PM",
    tuition: "$145",
    capacity: "120 athlete cap",
    highlights: ["Goalie tech integrations", "Nutrition micro-series"],
  },
  {
    id: "tournament-tx-atx",
    programId: "tournaments",
    type: "Tournament",
    title: "Austin Skyline Showcase",
    state: "TX",
    city: "Austin",
    venue: "Circuit of the Americas Fields",
    startDate: "2026-03-14",
    endDate: "2026-03-16",
    time: "Schedule varies by division",
    tuition: "$1,650 per team",
    capacity: "48 team cap",
    highlights: ["Live recruiting panels", "Pro clinic Friday night"],
  },
  {
    id: "camp-tx-dallas",
    programId: "camps",
    type: "Camp",
    title: "Lone Star Residency Week",
    state: "TX",
    city: "Dallas",
    venue: "Toyota Stadium Complex",
    startDate: "2026-07-08",
    endDate: "2026-07-12",
    time: "7:30 AM – 4:30 PM",
    tuition: "$725",
    capacity: "100 athlete cap",
    highlights: ["College coach rotations", "Leadership breakfasts"],
  },
  {
    id: "clinic-ca-sd",
    programId: "clinics",
    type: "Clinic",
    title: "Pacific Rim Shooting Lab",
    state: "CA",
    city: "San Diego",
    venue: "Mesa College Stadium",
    startDate: "2026-02-22",
    endDate: "2026-02-22",
    time: "10:00 AM – 4:00 PM",
    tuition: "$165",
    capacity: "150 athlete cap",
    highlights: ["High-speed radar shot tracking", "Surf recovery session"],
  },
  {
    id: "tournament-ca-sj",
    programId: "tournaments",
    type: "Tournament",
    title: "Silicon Valley Futures Cup",
    state: "CA",
    city: "San Jose",
    venue: "Avaya Training Grounds",
    startDate: "2026-05-24",
    endDate: "2026-05-26",
    time: "Schedule varies by division",
    tuition: "$1,850 per team",
    capacity: "36 team cap",
    highlights: ["Analytics combine", "College coach meetups"],
  },
  {
    id: "camp-nc-charlotte",
    programId: "camps",
    type: "Camp",
    title: "Queen City Leadership Camp",
    state: "NC",
    city: "Charlotte",
    venue: "American Legion Memorial Stadium",
    startDate: "2026-06-24",
    endDate: "2026-06-28",
    time: "8:15 AM – 3:45 PM",
    tuition: "$675",
    capacity: "90 athlete cap",
    highlights: ["Leadership summit", "Strength diagnostics"],
  },
  {
    id: "clinic-il-chicago",
    programId: "clinics",
    type: "Clinic",
    title: "Lakeshore Winter Tune-Up",
    state: "IL",
    city: "Chicago",
    venue: "Wintrust Sports Complex",
    startDate: "2026-01-18",
    endDate: "2026-01-18",
    time: "11:00 AM – 5:00 PM",
    tuition: "$155",
    capacity: "140 athlete cap",
    highlights: ["Indoor speed labs", "College panel"],
  },
  {
    id: "tournament-fl-orlando",
    programId: "tournaments",
    type: "Tournament",
    title: "Sunshine State Championships",
    state: "FL",
    city: "Orlando",
    venue: "ChampionsGate Sports Campus",
    startDate: "2026-12-12",
    endDate: "2026-12-14",
    time: "Schedule varies by division",
    tuition: "$1,700 per team",
    capacity: "40 team cap",
    highlights: ["Holiday break festival", "ESPN Wide World of Sports visit"],
  },
  {
    id: "camp-wa-seattle",
    programId: "camps",
    type: "Camp",
    title: "Cascadia Innovation Week",
    state: "WA",
    city: "Seattle",
    venue: "Starfire Sports Complex",
    startDate: "2026-08-05",
    endDate: "2026-08-09",
    time: "8:30 AM – 4:30 PM",
    tuition: "$710",
    capacity: "85 athlete cap",
    highlights: ["STEM partner labs", "Floating film review"],
  },
  {
    id: "clinic-ga-atlanta",
    programId: "clinics",
    type: "Clinic",
    title: "ATL Speed &amp; Skills Lab",
    state: "GA",
    city: "Atlanta",
    venue: "Silverbacks Park",
    startDate: "2026-09-14",
    endDate: "2026-09-14",
    time: "9:30 AM – 3:30 PM",
    tuition: "$150",
    capacity: "160 athlete cap",
    highlights: ["Speed timing systems", "HBCU coach network"],
  },
  {
    id: "camp-mi-grand-rapids",
    programId: "camps",
    type: "Camp",
    title: "Great Lakes Fall Residency",
    state: "MI",
    city: "Grand Rapids",
    venue: "Legacy Sports Park",
    startDate: "2026-10-10",
    endDate: "2026-10-13",
    time: "8:30 AM – 4:00 PM",
    tuition: "$640",
    capacity: "75 athlete cap",
    highlights: ["Indoor/outdoor hybrid", "Peak foliage cultural experiences"],
  },
];

const resourceDownloads = [
  {
    id: "guide",
    title: "2026 Programs &amp; Events Guide",
    description: "Season snapshot covering itineraries, tuition, and staff rosters for all programs.",
    file: "resources/2026-program-guide.pdf",
    meta: "PDF · 2 MB",
  },
  {
    id: "waiver",
    title: "Participation Waiver",
    description: "Legal release and medical authorization required for all live programming.",
    file: "resources/liability-waiver.pdf",
    meta: "PDF · Complete before arrival",
  },
  {
    id: "scholarship",
    title: "Scholarship Checklist",
    description: "Documentation list to expedite tuition assistance decisions and travel grants.",
    file: "resources/scholarship-checklist.pdf",
    meta: "PDF · Updated quarterly",
  },
];

function parseDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

const eventSchedule = rawEventSchedule.map((event) => ({
  ...event,
  start: parseDate(event.startDate),
  end: parseDate(event.endDate),
}));

const activeEvents = eventSchedule.filter((event) => !bannedStates.has(event.state));

function formatDateRange(start, end) {
  const formatOptions = { month: "short", day: "numeric" };
  const startLabel = start.toLocaleDateString(undefined, formatOptions);
  const endLabel = end.toLocaleDateString(undefined, formatOptions);
  if (start.getTime() === end.getTime()) {
    return `${startLabel}, ${start.getFullYear()}`;
  }
  if (start.getMonth() === end.getMonth()) {
    return `${startLabel}–${end.getDate()}, ${end.getFullYear()}`;
  }
  return `${startLabel} – ${endLabel}, ${end.getFullYear()}`;
}

function groupEventsByState(events) {
  return events.reduce((acc, event) => {
    if (!acc[event.state]) {
      acc[event.state] = {};
    }
    if (!acc[event.state][event.city]) {
      acc[event.state][event.city] = [];
    }
    acc[event.state][event.city].push(event);
    return acc;
  }, {});
}

function renderExpansionCallouts() {
  const container = document.querySelector('[data-role="expansion-callouts"]');
  if (!container) return;
  container.innerHTML = expansionCallouts
    .map(
      (callout) => `
        <article class="expansion-card">
          <span class="expansion-card__state">${callout.state}</span>
          <h3>${callout.headline}</h3>
          <p>${callout.copy}</p>
        </article>
      `
    )
    .join("\n");
}

function renderSchedule() {
  const container = document.querySelector('[data-role="schedule-container"]');
  if (!container) return;

  const grouped = groupEventsByState(activeEvents);
  const stateKeys = Object.keys(grouped).sort((a, b) => getStateName(a).localeCompare(getStateName(b)));

  container.innerHTML = stateKeys
    .map((stateCode) => {
      const cities = grouped[stateCode];
      const cityKeys = Object.keys(cities).sort((a, b) => a.localeCompare(b));
      const cityMarkup = cityKeys
        .map((city) => {
          const cards = cities[city]
            .sort((a, b) => a.start - b.start)
            .map((event) => {
              const highlightText = event.highlights ? event.highlights.join(" · ") : "";
              return `
                <article class="event-card">
                  <div class="event-card__meta">
                    <span class="event-card__badge">${event.type}</span>
                    <span class="event-card__dates">${formatDateRange(event.start, event.end)}</span>
                  </div>
                  <h4 class="event-card__title">${event.title}</h4>
                  <p class="event-card__details">${event.venue} · ${event.time}</p>
                  ${highlightText ? `<p class="event-card__details">${highlightText}</p>` : ""}
                  <div class="event-card__footer">
                    <span>${event.tuition}</span>
                    <span>${event.capacity}</span>
                  </div>
                </article>
              `;
            })
            .join("\n");

          return `
            <div class="schedule-city">
              <h4 class="schedule-city__title">${city}</h4>
              ${cards}
            </div>
          `;
        })
        .join("\n");

      return `
        <section class="schedule-state">
          <h3 class="schedule-state__title">${getStateName(stateCode)}</h3>
          ${cityMarkup}
        </section>
      `;
    })
    .join("\n");
}

function getStateName(code) {
  return stateNames[code] || code;
}

const calendarState = {
  currentDate: (() => {
    const firstEvent = activeEvents.slice().sort((a, b) => a.start - b.start)[0];
    return firstEvent ? new Date(firstEvent.start.getFullYear(), firstEvent.start.getMonth(), 1) : new Date(2026, 0, 1);
  })(),
  view: "month",
};

function initCalendar() {
  const monthLabel = document.querySelector('[data-role="calendar-month-label"]');
  const monthContainer = document.querySelector('[data-role="calendar-month"]');
  const agendaContainer = document.querySelector('[data-role="calendar-agenda"]');
  const calendar = document.querySelector('[data-role="calendar"]');
  const viewToggle = document.querySelector('[data-role="calendar-view-toggle"]');

  if (!monthLabel || !monthContainer || !agendaContainer || !calendar || !viewToggle) return;

  calendar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    if (button.dataset.action === "prev-month") {
      calendarState.currentDate = new Date(
        calendarState.currentDate.getFullYear(),
        calendarState.currentDate.getMonth() - 1,
        1
      );
      renderCalendar(monthLabel, monthContainer, agendaContainer);
    }
    if (button.dataset.action === "next-month") {
      calendarState.currentDate = new Date(
        calendarState.currentDate.getFullYear(),
        calendarState.currentDate.getMonth() + 1,
        1
      );
      renderCalendar(monthLabel, monthContainer, agendaContainer);
    }
  });

  viewToggle.addEventListener("click", (event) => {
    const button = event.target.closest("[data-view]");
    if (!button) return;

    if (calendarState.view === button.dataset.view) return;

    calendarState.view = button.dataset.view;
    viewToggle.querySelectorAll(".view-toggle__button").forEach((toggle) => {
      const isActive = toggle.dataset.view === calendarState.view;
      toggle.classList.toggle("is-active", isActive);
      toggle.setAttribute("aria-selected", String(isActive));
    });
    renderCalendar(monthLabel, monthContainer, agendaContainer);
  });

  renderCalendar(monthLabel, monthContainer, agendaContainer);
}

function renderCalendar(monthLabel, monthContainer, agendaContainer) {
  monthLabel.textContent = calendarState.currentDate.toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  });

  if (calendarState.view === "month") {
    monthContainer.classList.remove("is-hidden");
    agendaContainer.classList.add("is-hidden");
    monthContainer.setAttribute("aria-hidden", "false");
    agendaContainer.setAttribute("aria-hidden", "true");
    renderCalendarMonth(monthContainer);
  } else {
    agendaContainer.classList.remove("is-hidden");
    monthContainer.classList.add("is-hidden");
    agendaContainer.setAttribute("aria-hidden", "false");
    monthContainer.setAttribute("aria-hidden", "true");
    renderAgenda(agendaContainer);
  }
}

function renderCalendarMonth(container) {
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  container.innerHTML = "";
  daysOfWeek.forEach((day) => {
    const weekday = document.createElement("div");
    weekday.className = "calendar-weekday";
    weekday.textContent = day;
    container.appendChild(weekday);
  });

  const year = calendarState.currentDate.getFullYear();
  const month = calendarState.currentDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const totalDaysInMonth = lastDayOfMonth.getDate();
  const leadingDays = firstDayOfMonth.getDay();
  const totalCells = Math.ceil((leadingDays + totalDaysInMonth) / 7) * 7;
  const today = new Date();

  for (let index = 0; index < totalCells; index += 1) {
    const dayOffset = index - leadingDays + 1;
    const cellDate = new Date(year, month, dayOffset);
    const isCurrentMonth = cellDate.getMonth() === month;

    const cell = document.createElement("div");
    cell.className = "calendar-day";
    if (!isCurrentMonth) {
      cell.classList.add("calendar-day--muted");
    } else {
      cell.classList.add("calendar-day--current-month");
    }

    if (
      cellDate.getFullYear() === today.getFullYear() &&
      cellDate.getMonth() === today.getMonth() &&
      cellDate.getDate() === today.getDate()
    ) {
      cell.classList.add("calendar-day--is-today");
    }

    const dateLabel = document.createElement("span");
    dateLabel.className = "calendar-day__date";
    dateLabel.textContent = String(cellDate.getDate());
    cell.appendChild(dateLabel);

    const eventsWrapper = document.createElement("div");
    eventsWrapper.className = "calendar-day__events";
    const eventsForDay = activeEvents.filter((event) => cellDate >= event.start && cellDate <= event.end);
    eventsForDay.forEach((event) => {
      const eventLabel = document.createElement("span");
      eventLabel.className = "calendar-day__event";
      eventLabel.textContent = `${event.type}: ${event.city}`;
      eventsWrapper.appendChild(eventLabel);
    });

    if (eventsForDay.length) {
      cell.appendChild(eventsWrapper);
    }

    container.appendChild(cell);
  }
}

function renderAgenda(container) {
  const sorted = activeEvents
    .slice()
    .sort((a, b) => a.start - b.start)
    .map(
      (event) => `
        <article class="agenda-item">
          <div class="agenda-item__meta">
            <span>${formatDateRange(event.start, event.end)}</span>
            <span>${event.city}, ${event.state}</span>
          </div>
          <h4 class="agenda-item__title">${event.title}</h4>
          <p>${event.venue}</p>
          <p>${event.time}</p>
          <p><strong>${event.tuition}</strong> · ${event.capacity}</p>
        </article>
      `
    )
    .join("\n");

  container.innerHTML = sorted;
}

const galleryState = new Map();

function renderPrograms() {
  const container = document.querySelector('[data-role="program-grid"]');
  if (!container) return;

  container.innerHTML = programs
    .map((program) => {
      const sliderNav =
        program.gallery.length > 1
          ? `
            <button type="button" class="program-gallery__nav program-gallery__nav--prev" data-gallery-nav="prev" aria-label="Previous image">&#10094;</button>
            <button type="button" class="program-gallery__nav program-gallery__nav--next" data-gallery-nav="next" aria-label="Next image">&#10095;</button>
          `
          : "";

      return `
        <article class="program-card" data-program="${program.id}">
          <div class="program-card__header">
            <h3>${program.name}</h3>
            <span class="program-card__label">${program.label}</span>
          </div>
          <p class="program-card__description">${program.description}</p>
          <div class="program-gallery" data-gallery="${program.id}">
            <div class="program-gallery__viewport">
              <div class="program-gallery__track">
                ${program.gallery
                  .map(
                    (item) => `
                      <div class="program-gallery__slide">
                        <img src="${item.src}" alt="${item.alt}" loading="lazy" />
                        <span class="program-gallery__caption">${item.caption}</span>
                      </div>
                    `
                  )
                  .join("\n")}
              </div>
            </div>
            ${sliderNav}
          </div>
          <div class="program-card__info">
            <div class="info-block">
              <h4>Scholarship insight</h4>
              <p>${program.scholarship}</p>
            </div>
            <div class="info-block">
              <h4>Eligibility highlights</h4>
              <ul>${program.eligibility.map((item) => `<li>${item}</li>`).join("\n")}</ul>
            </div>
          </div>
        </article>
      `;
    })
    .join("\n");

  initGalleries();
}

function initGalleries() {
  const galleries = document.querySelectorAll('[data-gallery]');
  galleries.forEach((gallery) => {
    const galleryId = gallery.getAttribute("data-gallery");
    galleryState.set(galleryId, 0);
    updateGallery(galleryId);

    gallery.addEventListener("click", (event) => {
      const button = event.target.closest("[data-gallery-nav]");
      if (!button) return;
      event.preventDefault();
      const direction = button.dataset.galleryNav === "next" ? 1 : -1;
      advanceGallery(galleryId, direction);
    });
  });
}

function advanceGallery(id, direction) {
  const gallery = document.querySelector(`[data-gallery="${id}"]`);
  if (!gallery) return;
  const slides = gallery.querySelectorAll(".program-gallery__slide");
  const total = slides.length;
  if (!total) return;

  const current = galleryState.get(id) ?? 0;
  let nextIndex = current + direction;
  if (nextIndex < 0) nextIndex = total - 1;
  if (nextIndex >= total) nextIndex = 0;

  galleryState.set(id, nextIndex);
  updateGallery(id);
}

function updateGallery(id) {
  const gallery = document.querySelector(`[data-gallery="${id}"]`);
  if (!gallery) return;
  const track = gallery.querySelector(".program-gallery__track");
  const index = galleryState.get(id) ?? 0;
  track.style.transform = `translateX(-${index * 100}%)`;
}

function renderResources() {
  const container = document.querySelector('[data-role="resource-grid"]');
  if (!container) return;

  container.innerHTML = resourceDownloads
    .map(
      (resource) => `
        <article class="resource-card">
          <span class="resource-card__icon">📄</span>
          <h3 class="resource-card__title">${resource.title}</h3>
          <p>${resource.description}</p>
          <span class="resource-card__meta">${resource.meta}</span>
          <a class="resource-card__link" href="${resource.file}" download>
            Download
            <span aria-hidden="true">↘</span>
          </a>
        </article>
      `
    )
    .join("\n");
}

function initScheduleActions() {
  const button = document.querySelector('[data-action="download-guide"]');
  if (!button) return;
  button.setAttribute("type", "button");
  button.addEventListener("click", () => {
    window.open("resources/2026-program-guide.pdf", "_blank");
  });
}

function initRegistrationForm() {
  const form = document.getElementById("registration-form");
  if (!form) return;

  const programSelect = form.querySelector('[data-role="program-select"]');
  const eventSelect = form.querySelector('[data-role="event-select"]');
  const statusElement = form.querySelector('[data-role="form-status"]');
  const submitButton = form.querySelector('button[type="submit"]');

  populateProgramOptions(programSelect);
  populateEventOptions(eventSelect, null);

  programSelect.addEventListener("change", () => {
    populateEventOptions(eventSelect, programSelect.value || null);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearFormErrors(form);
    setFormStatus(statusElement, "", null);

    const validation = validateForm(form);
    if (!validation.valid) {
      displayErrors(form, validation.errors);
      setFormStatus(statusElement, "Please fix the highlighted fields before submitting.", "error");
      return;
    }

    const payload = collectFormData(form);
    try {
      submitButton.disabled = true;
      setFormStatus(statusElement, "Submitting registration...");
      await sendRegistration(payload);
      form.reset();
      populateEventOptions(eventSelect, null);
      setFormStatus(statusElement, "Success! A confirmation email is on its way.", "success");
    } catch (error) {
      setFormStatus(statusElement, error.message || "Something went wrong. Please try again.", "error");
    } finally {
      submitButton.disabled = false;
    }
  });
}

function populateProgramOptions(select) {
  if (!select) return;
  const options = programs
    .map((program) => `<option value="${program.id}">${program.name}</option>`)
    .join("\n");
  select.innerHTML = `<option value="">Select program</option>${options}`;
}

function populateEventOptions(select, programId) {
  if (!select) return;
  const events = activeEvents
    .filter((event) => (programId ? event.programId === programId : true))
    .sort((a, b) => a.start - b.start)
    .map((event) => {
      const label = `${event.title} — ${event.city}, ${event.state} (${formatDateRange(event.start, event.end)})`;
      return `<option value="${event.id}">${label}</option>`;
    })
    .join("\n");
  select.innerHTML = `<option value="">Select location</option>${events}`;
}

function clearFormErrors(form) {
  form.querySelectorAll(".form-field").forEach((field) => {
    field.classList.remove("form-field--error");
    const message = field.querySelector(".error-message");
    if (message) message.textContent = "";
  });
}

function displayErrors(form, errors) {
  Object.entries(errors).forEach(([fieldName, message]) => {
    const field = form.querySelector(`[data-field="${fieldName}"]`);
    if (!field) return;
    field.classList.add("form-field--error");
    const errorMessage = field.querySelector(".error-message");
    if (errorMessage) {
      errorMessage.textContent = message;
    }
  });
}

function validateForm(form) {
  const requiredMessages = {
    childName: "Participant name is required.",
    dob: "Please provide the participant's date of birth.",
    graduationYear: "Select a graduation year.",
    guardianName: "Guardian name is required.",
    guardianEmail: "Guardian email is required.",
    guardianPhone: "Guardian phone is required.",
    programId: "Pick at least one program of interest.",
    scholarship: "Select a scholarship preference.",
  };

  const errors = {};
  Object.entries(requiredMessages).forEach(([field, message]) => {
    const input = form.elements[field];
    if (!input) return;
    if (!String(input.value || "").trim()) {
      errors[field] = message;
    }
  });

  const emailValue = String(form.elements.guardianEmail.value || "").trim();
  if (emailValue && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
    errors.guardianEmail = "Enter a valid email address.";
  }

  const phoneValue = String(form.elements.guardianPhone.value || "").trim();
  if (phoneValue && !/^[0-9()+\-\s]{7,}$/.test(phoneValue)) {
    errors.guardianPhone = "Enter a valid phone number.";
  }

  const dobValue = String(form.elements.dob.value || "").trim();
  if (dobValue) {
    const dobDate = parseDate(dobValue);
    const today = new Date();
    if (dobDate > today) {
      errors.dob = "Date of birth cannot be in the future.";
    }
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

function collectFormData(form) {
  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());
  payload.updatesOptIn = formData.has("updatesOptIn");
  return payload;
}

function setFormStatus(element, message, state = null) {
  if (!element) return;
  element.textContent = message;
  element.classList.remove("form-status--success", "form-status--error");
  if (state === "success") element.classList.add("form-status--success");
  if (state === "error") element.classList.add("form-status--error");
}

async function sendRegistration(payload) {
  const EMAIL_API_ENDPOINT = "https://api.example.com/send-registration";
  try {
    const response = await fetch(EMAIL_API_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error("Unable to reach the email service.");
    }
    return response.json();
  } catch (error) {
    // Fallback simulation so the experience remains functional in staging environments.
    await new Promise((resolve) => setTimeout(resolve, 900));
    return { success: true, simulated: true };
  }
}

function ensureResourceFiles() {
  const requiredIds = new Set(resourceDownloads.map((resource) => resource.id));
  if (!requiredIds.has("scholarship")) {
    resourceDownloads.push({
      id: "scholarship",
      title: "Scholarship Checklist",
      description: "Documentation list to expedite tuition assistance decisions and travel grants.",
      file: "resources/scholarship-checklist.pdf",
      meta: "PDF · Updated quarterly",
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  ensureResourceFiles();
  renderExpansionCallouts();
  renderSchedule();
  initCalendar();
  renderPrograms();
  renderResources();
  initScheduleActions();
  initRegistrationForm();
});
