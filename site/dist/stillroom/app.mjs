import { WORKSHOPS, SESSIONS, BookingError, createBooking, filterWorkshops, sessionsFor, participantLimit, bookingSummary, updateBooking, formatMoney, formatDate } from "./booking.mjs";

const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.7" /></svg>';
const sun = '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 5v54M5 32h54M13 13l38 38M13 51 51 13" stroke="currentColor" stroke-width="1.6" /></svg>';
const check = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7" stroke="currentColor" stroke-width="1.7" /></svg>';
const minus = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h12" stroke="currentColor" stroke-width="1.5" /></svg>';
const plus = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h12M10 4v12" stroke="currentColor" stroke-width="1.5" /></svg>';
const list = document.querySelector("#workshop-list");
const reservation = document.querySelector("#reservation");
const dateFilter = document.querySelector("#date-filter");
const filterStatus = document.querySelector("#filter-status");
let state = createBooking();
let filters = { category: "all", date: "all" };
let feedback = "";

const photo = document.querySelector("#gallery-photo");
const photoTitle = document.querySelector("#photo-title");
const photoIndex = document.querySelector("#photo-index");
const photoControls = document.querySelector(".photo-controls");
const photos = [{ image: photo.src, alt: photo.alt, title: photoTitle.textContent }, ...WORKSHOPS];
let currentPhoto = 0;

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  const { image, alt, title } = photos[currentPhoto];
  photo.src = image;
  photo.alt = alt;
  photoTitle.textContent = title;
  photoIndex.textContent = `${String(currentPhoto + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
}

photoControls.addEventListener("click", (event) => {
  const button = event.target.closest("[data-step]");
  if (button) showPhoto(currentPhoto + Number(button.dataset.step));
});
photoControls.hidden = false;
showPhoto(0);

function renderWorkshops() {
  const visible = filterWorkshops(filters);
  filterStatus.textContent = `${visible.length} ${visible.length === 1 ? "workshop" : "workshops"} shown.`;
  if (!visible.length) {
    list.innerHTML = '<div class="empty-results"><h3>No workshops found</h3><p>Try a different date or clear both filters.</p><button class="text-button" type="button" data-reset-filters>Show all workshops</button></div>';
    return;
  }
  list.innerHTML = visible.map((workshop) => {
    const sessions = sessionsFor(workshop.id).filter((session) => filters.date === "all" || session.date === filters.date);
    const available = sessions.filter((session) => session.seats > 0);
    const selected = state.workshopId === workshop.id;
    const availability = !available.length
      ? '<span class="sold-out-note">Sold out on this date</span>'
      : filters.date === "all"
        ? `${available.length} ${available.length === 1 ? "date" : "dates"} available`
        : `${available[0].seats} places left`;
    const action = selected ? "Edit dates" : available.length ? "Choose dates" : "Other dates";
    return `
      <article class="workshop${selected ? " is-selected" : ""}" aria-labelledby="${workshop.id}-title">
        <img class="workshop-photo" src="${workshop.image}" width="1536" height="1024" alt="${workshop.alt}" loading="lazy" />
        <div class="workshop-content">
          <h3 id="${workshop.id}-title">${workshop.title}</h3>
          <p class="workshop-meta"><span>${workshop.duration}</span><span>${availability}</span></p>
          <p class="workshop-description">${workshop.description}</p>
        </div>
        <div class="workshop-bottom">
          <p class="workshop-price">${formatMoney(workshop.price)} <small>/ person</small></p>
          <button class="choose-workshop" type="button" data-workshop="${workshop.id}" aria-label="${action} for ${workshop.title}" aria-controls="reservation">
            <span>${action}</span>${selected ? check : arrow}
          </button>
        </div>
      </article>`;
  }).join("");
}

function bookingErrorMarkup() {
  return `<p id="booking-feedback" class="booking-error" role="alert">${feedback}</p>`;
}

function summaryMarkup(summary) {
  return `<dl class="summary-list"><div><dt>Workshop</dt><dd>${summary.workshop.title}</dd></div><div><dt>Your session</dt><dd class="summary-date">${formatDate(summary.session.date, true)}, 2026<br />${summary.session.time}</dd></div><div><dt>Participants</dt><dd>${summary.participants} ${summary.participants === 1 ? "person" : "people"} × ${formatMoney(summary.workshop.price)}</dd></div></dl><div class="booking-total"><span>Total · USD</span><strong>${formatMoney(summary.total)}</strong></div><p class="total-detail">Materials included. No added fees.</p>`;
}

function renderReservation() {
  if (!state.workshopId) {
    reservation.innerHTML = `<div class="booking-empty">${sun}<h3 id="booking-title" tabindex="-1">A little space,<br />just for you.</h3><p>Choose dates for a workshop to see session times, spaces left and your total.</p></div>`;
    return;
  }
  const workshop = WORKSHOPS.find((entry) => entry.id === state.workshopId);
  if (state.stage === "review" || state.stage === "confirmed") {
    const confirmed = state.stage === "confirmed";
    reservation.innerHTML = `
      ${confirmed ? `<div class="confirmation-mark">${check}</div>` : ""}
      <h3 id="booking-title" tabindex="-1">${confirmed ? "Demo complete" : "Review your booking"}</h3>
      ${confirmed ? '<p class="review-intro">No reservation or payment was made.</p>' : ""}
      ${summaryMarkup(bookingSummary(state))}
      ${bookingErrorMarkup()}
      <button class="button button-cream booking-primary" type="button" data-action="${confirmed ? "reset" : "confirm"}">
        ${confirmed ? "Try another workshop" : "Confirm demo booking"} ${arrow}
      </button>
      <button class="booking-secondary" type="button" data-action="edit">Modify booking</button>`;
    return;
  }
  const session = SESSIONS.find((entry) => entry.id === state.sessionId);
  const limit = participantLimit(session);
  reservation.innerHTML = `
    <h3 id="booking-title" tabindex="-1">${workshop.title}</h3>
    <p class="booking-workshop-price">${formatMoney(workshop.price)} per person · ${workshop.duration}</p>
    <form id="booking-form" novalidate>
      <fieldset class="booking-sessions" aria-describedby="booking-feedback">
        <legend>Choose your session</legend>
        ${!session ? bookingErrorMarkup() : ""}
        ${sessionsFor(workshop.id).map((entry) => `
          <label class="session">
            <input type="radio" name="session" id="session-${entry.id}" value="${entry.id}" ${entry.id === state.sessionId ? "checked" : ""} ${entry.seats === 0 ? "disabled" : ""} />
            <span class="session-label">
              <span class="radio-circle" aria-hidden="true"></span>
              <span>
                <span class="session-date">
                  <span class="session-title">${formatDate(entry.date)}</span>
                  <span class="session-seats">${entry.seats ? `${entry.seats} places left` : "Sold out"}</span>
                </span>
                <span class="session-time">${entry.time}</span>
              </span>
            </span>
          </label>`).join("")}
      </fieldset>
      <div class="quantity-row">
        <label class="quantity-label" for="participants">Participants<small>${session ? `Up to ${limit} per booking` : "Choose a session first"}</small></label>
        <div class="stepper">
          <button type="button" data-action="decrease" aria-label="Remove one participant">${minus}</button>
          <input type="number" id="participants" name="participants" min="1" max="${limit || 1}" step="1" value="${state.participants}" inputmode="numeric" aria-describedby="booking-feedback" ${!session ? "disabled" : ""} />
          <button type="button" data-action="increase" aria-label="Add one participant">${plus}</button>
        </div>
      </div>
      <div class="booking-total"><span>Total · USD</span><strong id="booking-price" aria-live="polite"></strong></div>
      <p class="total-detail"></p>
      ${session ? bookingErrorMarkup() : ""}
      <button class="button button-cream booking-primary" type="submit">Review booking ${arrow}</button>
    </form>
    <button class="booking-secondary" type="button" data-action="reset">Clear selection</button>`;
  updateTotals();
}

// Keep the controls mounted while typing so blur cannot cancel a click on Review.
function updateTotals() {
  const input = reservation.querySelector("#participants");
  const price = WORKSHOPS.find((entry) => entry.id === state.workshopId).price;
  const count = state.participants;
  reservation.querySelector('[data-action="decrease"]').disabled = input.disabled || count <= 1;
  reservation.querySelector('[data-action="increase"]').disabled = input.disabled || count >= Number(input.max);
  reservation.querySelector("#booking-price").textContent = formatMoney(price * count);
  reservation.querySelector(".total-detail").textContent = `${count} ${count === 1 ? "person" : "people"} × ${formatMoney(price)} · materials included`;
}

function readParticipants() {
  const input = reservation.querySelector("#participants");
  const message = reservation.querySelector("#booking-feedback");
  try {
    state = updateBooking(state, { type: "participants", value: input.valueAsNumber });
    feedback = "";
    input.removeAttribute("aria-invalid");
    updateTotals();
  } catch (error) {
    if (!(error instanceof BookingError)) throw error;
    input.setAttribute("aria-invalid", "true");
    feedback = error.message;
    reservation.querySelector("#booking-price").textContent = "—";
    reservation.querySelector(".total-detail").textContent = "";
  }
  message.textContent = feedback;
  return !feedback;
}

function restoreFocus(target) {
  if (!target) return;
  const element = reservation.querySelector(target);
  if (element && !element.disabled) element.focus({ preventScroll: true });
  else if (element?.disabled) reservation.querySelector("#participants")?.focus({ preventScroll: true });
}

function applyAction(action, focusTarget) {
  try {
    const previous = state;
    state = updateBooking(state, action);
    feedback = action.type === "session" && state.participants < previous.participants ? `This session has fewer places. Your group is now ${state.participants} people.` : "";
    renderReservation();
    if (["workshop", "reset"].includes(action.type)) renderWorkshops();
    restoreFocus(focusTarget);
  } catch (error) {
    if (!(error instanceof BookingError)) throw error;
    feedback = error.message;
    renderReservation();
    if (error.field === "session") restoreFocus('input[name="session"]:not(:disabled)');
    else restoreFocus(focusTarget);
  }
}

function scrollToReservation() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rect = reservation.getBoundingClientRect();
  if (window.innerWidth <= 760 || rect.top < 0 || rect.bottom > window.innerHeight) reservation.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
}

list.addEventListener("click", (event) => {
  const workshopButton = event.target.closest("[data-workshop]");
  if (workshopButton) {
    const id = workshopButton.dataset.workshop;
    applyAction(state.workshopId === id ? { type: "edit" } : { type: "workshop", id }, "#booking-title");
    if (filters.date !== "all") {
      const matching = SESSIONS.find((entry) => entry.workshopId === state.workshopId && entry.date === filters.date && entry.seats > 0);
      if (matching) applyAction({ type: "session", id: matching.id }, "#booking-title");
    }
    scrollToReservation();
  }
  if (event.target.closest("[data-reset-filters]")) resetFilters();
});

function resetFilters() {
  filters = { category: "all", date: "all" };
  document.querySelector('input[name="category"][value="all"]').checked = true;
  dateFilter.value = "all";
  renderWorkshops();
  document.querySelector('input[name="category"][value="all"]').focus();
}

document.querySelector(".category-filter").addEventListener("change", (event) => {
  filters.category = event.target.value;
  renderWorkshops();
});
dateFilter.addEventListener("change", () => {
  filters.date = dateFilter.value;
  renderWorkshops();
});
reservation.addEventListener("change", (event) => {
  if (event.target.name === "session") applyAction({ type: "session", id: event.target.value }, `#${event.target.id}`);
});
reservation.addEventListener("input", (event) => {
  if (event.target.name === "participants") readParticipants();
});
reservation.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = reservation.querySelector("#participants");
  if (!input.disabled && !readParticipants()) {
    input.focus();
    return;
  }
  applyAction({ type: "review" }, "#booking-title");
  scrollToReservation();
});
reservation.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button || button.disabled) return;
  const action = button.dataset.action;
  if (action === "increase" || action === "decrease") {
    applyAction({ type: "participants", value: state.participants + (action === "increase" ? 1 : -1) }, `[data-action="${action}"]`);
  } else {
    applyAction({ type: action }, "#booking-title");
    if (action === "reset") (document.querySelector(".choose-workshop") || dateFilter).focus();
    else scrollToReservation();
  }
});

renderWorkshops();
renderReservation();
reservation.hidden = false;
