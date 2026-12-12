import { useState } from "react";
import { CLOSED_WEEKDAY, SERVICES, SLOTS } from "./services.js";

// ადგილობრივი დროით დღევანდელი თარიღის მიღება (toISOString UTC დროს იყენებს და ღამით წინა დღეს აჩვენებს)
function getLocalToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// YYYY-MM-DD სტრიქონს ვშლით რიცხვებად, რომ დროის სარტყელმა დღე არ გადაანაცვლოს
function isClosedDay(dateString) {
  if (!dateString) return false;
  const [year, month, day] = dateString.split("-").map(Number);
  const pickedDate = new Date(year, month - 1, day);
  return pickedDate.getDay() === CLOSED_WEEKDAY;
}

export default function BookingForm({ service, onService, busySlots = [] }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
  });
  const [error, setError] = useState("");
  const [dateNote, setDateNote] = useState("");

  const today = getLocalToday();
  const hasFreeSlots = SLOTS.some((slot) => !busySlots.includes(slot));

  function change(e) {
    const { name, value } = e.target;

    if (name === "date") {
      // კვირა დღის არჩევის შემთხვევაში თარიღს არ ვინახავთ და მომხმარებელს მიზეზს ვუხსნით
      if (isClosedDay(value)) {
        setForm({ ...form, date: "", time: "" });
        setDateNote("კვირა დასვენების დღეა — აირჩიე ორშაბათიდან შაბათის ჩათვლით.");
        return;
      }

      setDateNote("");
    }

    setForm({ ...form, [name]: value });
  }

  function selectSlot(slot) {
    if (busySlots.includes(slot)) return;
    setForm({ ...form, time: slot });
    setError("");
  }

  function submit(e) {
    e.preventDefault();

    if (!form.date || isClosedDay(form.date)) {
      setDateNote("კვირა დასვენების დღეა — აირჩიე ორშაბათიდან შაბათის ჩათვლით.");
      return;
    }

    if (!hasFreeSlots) {
      setError("ამ დღეს თავისუფალი საათები არ არის — აირჩიე სხვა დღე.");
      return;
    }

    if (!form.time || busySlots.includes(form.time)) {
      setError("აირჩიე თავისუფალი საათი");
      return;
    }

    setError("");
    console.log("გასაგზავნი მოთხოვნა:", { ...form, service });
  }

  return (
    <form id="booking" className="booking" onSubmit={submit}>
      <h2>ჩაწერა</h2>

      <label>
        სახელი
        <input name="name" value={form.name} onChange={change} required />
      </label>

      <label>
        ტელეფონი
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={change}
          required
        />
      </label>

      <label>
        პროცედურა
        <select
          value={service}
          onChange={(e) => onService(e.target.value)}
          required
        >
          <option value="">აირჩიე სიიდან</option>
          {SERVICES.map((s) => (
            <option key={s.n} value={s.n}>
              {s.n}, {s.p} ₾
            </option>
          ))}
        </select>
      </label>

      <label>
        დღე
        <input
          type="date"
          name="date"
          min={today}
          value={form.date}
          onChange={change}
          aria-describedby="date-help"
          required
        />
        {dateNote ? (
          <span id="date-help" className="field-error" role="alert">
            {dateNote}
          </span>
        ) : (
          <span id="date-help" className="field-hint">
            ორშაბათი–შაბათი (კვირას სალონი ისვენებს)
          </span>
        )}
      </label>

      <fieldset>
        <legend>საათი</legend>
        {hasFreeSlots ? (
          <div className="slots">
            {SLOTS.map((t) => {
              const isBusy = busySlots.includes(t);
              const isSelected = !isBusy && form.time === t;

              return (
                <button
                  type="button"
                  key={t}
                  disabled={isBusy}
                  aria-pressed={isSelected}
                  aria-label={isBusy ? `${t} — დაკავებულია` : t}
                  className={isSelected ? "slot on" : "slot"}
                  onClick={() => selectSlot(t)}
                >
                  {t}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="slots-empty" role="status">
            ამ დღეს თავისუფალი საათები არ არის
          </p>
        )}
      </fieldset>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn">მოთხოვნის გაგზავნა</button>
    </form>
  );
}