import { useEffect, useRef, useState } from "react";
import { CLOSED_WEEKDAY, SERVICES, SLOTS } from "./services.js";
import { getBusySlots, sendBooking } from "./api.js";
import { supabase } from "./supabase.js";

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

// ვაცილებთ გამოტოვებებს, ტირეებს და არასავალდებულო +995 პრეფიქსს, რომ მხოლოდ 9 ციფრი დაგვრჩეს
function normalizeGeorgianPhone(rawValue) {
  let digits = rawValue.replace(/\D/g, "");
  if (digits.startsWith("995") && digits.length > 9) {
    digits = digits.slice(3);
  }
  return digits;
}

// ქართული მობილური ნომერი უნდა იყოს 9 ციფრი და იწყებოდეს 5-ით
function isValidGeorgianPhone(rawValue) {
  const digits = normalizeGeorgianPhone(rawValue);
  return /^5\d{8}$/.test(digits);
}

// ვალიდური 9-ნიშნა ნომრის წასაკითხ ფორმატში დალაგება (5XX XX XX XX)
function formatGeorgianPhone(rawValue) {
  const digits = normalizeGeorgianPhone(rawValue);
  if (!/^5\d{8}$/.test(digits)) return rawValue.trim();
  return `${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 7)} ${digits.slice(7, 9)}`;
}

export default function BookingForm({
  service,
  onService,
  busySlots = [],
  selectionTick = 0,
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    website: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [dateNote, setDateNote] = useState("");
  const [bookingNotice, setBookingNotice] = useState("");
  const [remoteBusySlots, setRemoteBusySlots] = useState([]);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const selectRef = useRef(null);
  const dateRef = useRef(null);
  const timeRef = useRef(null);

  const today = getLocalToday();
  const busySlotsForSelectedDate = [
    ...busySlots,
    ...remoteBusySlots,
  ];
  const hasFreeSlots = SLOTS.some(
    (slot) => !busySlotsForSelectedDate.includes(slot)
  );

  useEffect(() => {
    if (!supabase || !form.date || isClosedDay(form.date)) {
      setRemoteBusySlots([]);
      setAvailabilityLoading(false);
      return;
    }

    let cancelled = false;
    setAvailabilityLoading(true);
    getBusySlots(form.date)
      .then((slots) => {
        if (!cancelled) setRemoteBusySlots(slots);
      })
      .catch(() => {
        if (!cancelled) setRemoteBusySlots([]);
      })
      .finally(() => {
        if (!cancelled) setAvailabilityLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [form.date]);

  // როცა მომხმარებელი ფასების სიიდან პროცედურას აირჩევს, ფორმის შესაბამისი ველი წამიერად ინთება
  useEffect(() => {
    if (selectionTick === 0 || !service) return;
    const selectElement = selectRef.current;
    if (!selectElement) return;

    selectElement.classList.remove("field-flash");
    void selectElement.offsetWidth;
    selectElement.classList.add("field-flash");

    const timer = setTimeout(() => {
      selectElement.classList.remove("field-flash");
    }, 650);

    return () => clearTimeout(timer);
  }, [selectionTick, service]);

  function clearFieldError(fieldName) {
    if (!fieldErrors[fieldName]) return;
    setFieldErrors((prev) => ({ ...prev, [fieldName]: "" }));
  }

  function change(e) {
    const { name, value } = e.target;

    if (name === "date") {
      // სალონი მუშაობს კვირის ყველა დღეს.
      if (isClosedDay(value)) {
        setForm({ ...form, date: "", time: "" });
        setDateNote("ამ დღეს სალონი არ მუშაობს.");
        setBookingNotice("");
        clearFieldError("date");
        return;
      }

      setDateNote("");
      setForm({ ...form, date: value, time: "" });
      clearFieldError("date");
      setBookingNotice("");
      return;
    }

    clearFieldError(name);
    setBookingNotice("");
    setForm({ ...form, [name]: value });
  }

  function handlePhoneBlur() {
    if (!form.phone.trim()) return;
    const formatted = formatGeorgianPhone(form.phone);
    if (formatted !== form.phone) {
      setForm((prev) => ({ ...prev, phone: formatted }));
    }
  }

  function handleServiceChange(e) {
    clearFieldError("service");
    setBookingNotice("");
    onService(e.target.value);
  }

  function selectSlot(slot) {
    if (busySlotsForSelectedDate.includes(slot)) return;
    setForm({ ...form, time: slot });
    clearFieldError("time");
    setBookingNotice("");
  }

  function validateForm() {
    const errors = {};

    if (form.name.trim().length < 2) {
      errors.name = "ჩაწერე შენი სახელი, რომ ვიცოდეთ ვის დავუკავშირდეთ.";
    } else if (form.name.trim().length > 60) {
      errors.name = "სახელი უნდა შეიცავდეს არაუმეტეს 60 სიმბოლოს.";
    }

    if (!isValidGeorgianPhone(form.phone)) {
      errors.phone = "ჩაწერე 9-ნიშნა ქართული ნომერი (იწყება 5-ით, მაგ. 599 12 34 56).";
    }

    if (!service) {
      errors.service = "აირჩიე პროცედურა სიიდან.";
    }

    if (!form.date || isClosedDay(form.date)) {
      errors.date = "აირჩიე სასურველი დღე.";
    }

    if (SLOTS.length === 0) {
      errors.time = "სამუშაო საათები არ არის ხელმისაწვდომი.";
    } else if (!hasFreeSlots) {
      errors.time = "ამ დღეს თავისუფალი საათები არ არის — აირჩიე სხვა დღე.";
    } else if (!form.time || busySlotsForSelectedDate.includes(form.time)) {
      errors.time = "აირჩიე თავისუფალი საათი.";
    }

    return errors;
  }

  function focusFirstError(errors) {
    if (errors.name) {
      nameRef.current?.focus();
    } else if (errors.phone) {
      phoneRef.current?.focus();
    } else if (errors.service) {
      selectRef.current?.focus();
    } else if (errors.date) {
      dateRef.current?.focus();
    } else if (errors.time) {
      timeRef.current?.focus();
    }
  }

  async function submit(e) {
    e.preventDefault();

    if (form.website) {
      setSuccess(true);
      return;
    }

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setBookingNotice("");
      setFieldErrors(errors);
      focusFirstError(errors);
      return;
    }

    setFieldErrors({});
    setSending(true);

    const cleanedPhone = normalizeGeorgianPhone(form.phone);
    try {
      const result = await sendBooking({
        name: form.name,
        phone: cleanedPhone,
        service,
        date: form.date,
        time: form.time,
      });

      if (result.ok) {
        setSuccess(true);
        return;
      }

      if (result.reason === "taken") {
        setForm((prev) => ({ ...prev, time: "" }));
        setFieldErrors({
          time: "ეს საათი ახლახან დაიკავეს. აირჩიე სხვა.",
        });
        if (supabase && form.date) {
          try {
            setRemoteBusySlots(await getBusySlots(form.date));
          } catch {
            setRemoteBusySlots([]);
          }
        }
      } else if (result.reason === "too_many") {
        setFieldErrors({
          phone: "ამ ნომრიდან უკვე რამდენიმე მოთხოვნა გაქვს გაგზავნილი. დაგირეკავთ და დაგიდასტურებთ.",
        });
      } else {
        setBookingNotice(
          "ვერ გაიგზავნა. შეამოწმე ინტერნეტი და სცადე ისევ."
        );
      }
    } catch {
      setBookingNotice(
        "ვერ გაიგზავნა. შეამოწმე ინტერნეტი და სცადე ისევ."
      );
    } finally {
      setSending(false);
    }
  }

  if (!supabase) {
    return (
      <div id="booking" className="booking booking-unavailable" role="status">
        <h2>ჩაწერა</h2>
        <p>ონლაინ ჩაწერა დროებით მიუწვდომელია, დაგვირეკე</p>
        <a className="btn" href="tel:555050529">555 05 05 29</a>
      </div>
    );
  }

  if (success) {
    return (
      <div id="booking" className="booking booking-success" role="status">
        <h2>მოთხოვნა მიღებულია</h2>
        <p>სალონი მითითებულ ნომერზე დაგიბრუნებს ზარს ან შეტყობინებას.</p>
      </div>
    );
  }

  return (
    <form id="booking" className="booking" onSubmit={submit} noValidate>
      <h2>ჩაწერა</h2>

      <input
        className="trap"
        name="website"
        tabIndex="-1"
        aria-hidden="true"
        autoComplete="off"
        value={form.website}
        onChange={change}
      />

      <label>
        სახელი
        <input
          ref={nameRef}
          name="name"
          autoComplete="name"
          minLength={2}
          maxLength={60}
          value={form.name}
          onChange={change}
          aria-invalid={Boolean(fieldErrors.name)}
          required
        />
        {fieldErrors.name && (
          <span className="field-error" role="alert">
            {fieldErrors.name}
          </span>
        )}
      </label>

      <label>
        ტელეფონი
        <input
          ref={phoneRef}
          type="tel"
          name="phone"
          inputMode="tel"
          autoComplete="tel"
          placeholder="5XX XX XX XX"
          value={form.phone}
          onChange={change}
          onBlur={handlePhoneBlur}
          aria-invalid={Boolean(fieldErrors.phone)}
          aria-describedby="phone-help"
          required
        />
        {fieldErrors.phone ? (
          <span id="phone-help" className="field-error" role="alert">
            {fieldErrors.phone}
          </span>
        ) : (
          <span id="phone-help" className="field-hint">
            9 ციფრი, იწყება 5-ით (+995 არასავალდებულოა)
          </span>
        )}
      </label>

      <label>
        პროცედურა
        <select
          ref={selectRef}
          value={service}
          onChange={handleServiceChange}
          aria-invalid={Boolean(fieldErrors.service)}
          required
        >
          <option value="">აირჩიე სიიდან</option>
          {SERVICES.map((s) => (
            <option key={s.n} value={s.n}>
              {s.n}, {s.p} ₾
            </option>
          ))}
        </select>
        {fieldErrors.service && (
          <span className="field-error" role="alert">
            {fieldErrors.service}
          </span>
        )}
      </label>

      <label>
        დღე
        <input
          ref={dateRef}
          type="date"
          name="date"
          min={today}
          value={form.date}
          onChange={change}
          aria-invalid={Boolean(dateNote || fieldErrors.date)}
          aria-describedby="date-help"
          required
        />
        {dateNote || fieldErrors.date ? (
          <span id="date-help" className="field-error" role="alert">
            {dateNote || fieldErrors.date}
          </span>
        ) : (
          <span id="date-help" className="field-hint">
            ყოველ დღე, 10:00–18:00
          </span>
        )}
      </label>

      <fieldset ref={timeRef} tabIndex={-1}>
        <legend>საათი</legend>
        {!form.date ? (
          <>
            <p className="hint">ჯერ აირჩიე დღე</p>
            <div className="slots">
              {SLOTS.map((t) => (
                <button
                  type="button"
                  key={t}
                  disabled
                  aria-label={`${t} — ჯერ აირჩიე დღე`}
                  className="slot"
                >
                  {t}
                </button>
              ))}
            </div>
          </>
        ) : availabilityLoading ? (
          <p className="slots-empty" role="status">
            თავისუფალი საათები მოწმდება…
          </p>
        ) : hasFreeSlots ? (
          <div className="slots">
            {SLOTS.map((t) => {
              const isBusy = busySlotsForSelectedDate.includes(t);
              const isSelected = !isBusy && form.time === t;

              return (
                <button
                  type="button"
                  key={t}
                  disabled={!form.date || isBusy}
                  aria-pressed={isSelected}
                  aria-label={isBusy ? `${t} — დაკავებულია` : t}
                  className={
                    isBusy
                      ? "slot busy"
                      : isSelected
                        ? "slot on"
                        : "slot"
                  }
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
        {fieldErrors.time && (
          <p className="field-error slot-error" role="alert">
            {fieldErrors.time}
          </p>
        )}
      </fieldset>

      {bookingNotice && (
        <p className="field-hint" role="status">
          {bookingNotice}
        </p>
      )}

      <button type="submit" className="btn" disabled={sending}>
        {sending ? "იგზავნება..." : "მოთხოვნის გაგზავნა"}
      </button>
    </form>
  );
}
