import { useEffect, useRef, useState } from "react";
import { SERVICES, SLOTS, WORKING_HOURS } from "./services.js";
import { getBookingSchedule, getBusySlots, sendBooking } from "./api.js";
import { supabase } from "./supabase.js";

// ადგილობრივი დროით დღევანდელი თარიღის მიღება (toISOString UTC დროს იყენებს და ღამით წინა დღეს აჩვენებს)
function getLocalToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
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
  const [bookingNotice, setBookingNotice] = useState("");
  const [remoteBusySlots, setRemoteBusySlots] = useState([]);
  const [daySchedule, setDaySchedule] = useState({
    day: "",
    isClosed: false,
    shiftEnd: null,
  });
  const [scheduleLoading, setScheduleLoading] = useState(false);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const selectRef = useRef(null);
  const dateRef = useRef(null);
  const timeRef = useRef(null);

  const today = getLocalToday();
  const schedule =
    daySchedule.day === form.date
      ? daySchedule
      : { day: form.date, isClosed: false, shiftEnd: null };
  const busySlotsForSelectedDate = [
    ...busySlots,
    ...remoteBusySlots,
  ];
  const isSlotUnavailable = (slot) =>
    schedule.isClosed ||
    (schedule.shiftEnd && slot >= schedule.shiftEnd) ||
    busySlotsForSelectedDate.includes(slot);
  const hasFreeSlots = SLOTS.some(
    (slot) => !isSlotUnavailable(slot)
  );

  useEffect(() => {
    if (!supabase || !form.date) return;

    let cancelled = false;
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

  useEffect(() => {
    if (!supabase || !form.date) return;

    let cancelled = false;
    getBookingSchedule(form.date)
      .then((result) => {
        if (!cancelled) setDaySchedule({ day: form.date, ...result });
      })
      .catch(() => {
        if (!cancelled) {
          setDaySchedule({ day: form.date, isClosed: false, shiftEnd: null });
        }
      })
      .finally(() => {
        if (!cancelled) setScheduleLoading(false);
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
      setForm({ ...form, date: value, time: "" });
      setDaySchedule({ day: value, isClosed: false, shiftEnd: null });
      setScheduleLoading(Boolean(value));
      setAvailabilityLoading(Boolean(value));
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
    if (isSlotUnavailable(slot)) return;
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

    if (!form.date) {
      errors.date = "აირჩიე სასურველი დღე.";
    } else if (schedule.isClosed) {
      errors.date = "დღე დახურულია. აირჩიე სხვა დღე.";
    }

    if (SLOTS.length === 0) {
      errors.time = "სამუშაო საათები არ არის ხელმისაწვდომი.";
    } else if (schedule.isClosed) {
      errors.time = "დღე დახურულია. აირჩიე სხვა დღე.";
    } else if (!hasFreeSlots) {
      errors.time = "ამ დღეს თავისუფალი საათები არ არის — აირჩიე სხვა დღე.";
    } else if (!form.time || isSlotUnavailable(form.time)) {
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
      let latestSchedule = { isClosed: false, shiftEnd: null };
      try {
        latestSchedule = await getBookingSchedule(form.date);
      } catch {
        // Failed schedule reads preserve the normal availability.
      }

      setDaySchedule({ day: form.date, ...latestSchedule });

      if (latestSchedule.isClosed) {
        setFieldErrors({
          date: "დღე დახურულია. აირჩიე სხვა დღე.",
          time: "დღე დახურულია. აირჩიე სხვა დღე.",
        });
        setBookingNotice("");
        return;
      }

      if (latestSchedule.shiftEnd && form.time >= latestSchedule.shiftEnd) {
        setFieldErrors({
          time: `სამუშაო საათები ${latestSchedule.shiftEnd}-ზე სრულდება. აირჩიე უფრო ადრეული დრო.`,
        });
        setBookingNotice("");
        return;
      }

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
          phone: "ამ ნომრიდან უკვე რამდენიმე მოთხოვნაა გაგზავნილი. სალონი დაგიკავშირდება.",
        });
      } else {
        setBookingNotice(
          "მოთხოვნა ვერ გაიგზავნა. შეამოწმე ინტერნეტკავშირი და სცადე თავიდან."
        );
      }
    } catch {
      setBookingNotice(
        "მოთხოვნა ვერ გაიგზავნა. შეამოწმე ინტერნეტკავშირი და სცადე თავიდან."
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
          aria-invalid={Boolean(schedule.isClosed || fieldErrors.date)}
          aria-describedby="date-help"
          required
        />
        {schedule.isClosed || fieldErrors.date ? (
          <span id="date-help" className="field-error" role="alert">
            {schedule.isClosed ? "დღე დახურულია" : fieldErrors.date}
          </span>
        ) : (
          <span id="date-help" className="field-hint">
            სამუშაო საათები: {WORKING_HOURS.start}–{schedule.shiftEnd || WORKING_HOURS.end}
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
        ) : availabilityLoading || scheduleLoading ? (
          <p className="slots-empty" role="status">
            თავისუფალი საათები მოწმდება…
          </p>
        ) : schedule.isClosed ? (
          <p className="slots-empty schedule-closed" role="status">
            დღე დახურულია
          </p>
        ) : hasFreeSlots ? (
          <div className="slots">
            {SLOTS.map((t) => {
              const isBusy = busySlotsForSelectedDate.includes(t);
              const isAfterShiftEnd = schedule.shiftEnd && t >= schedule.shiftEnd;
              const isUnavailable = isBusy || isAfterShiftEnd;
              const isSelected = !isUnavailable && form.time === t;

              return (
                <button
                  type="button"
                  key={t}
                  disabled={!form.date || isUnavailable}
                  aria-pressed={isSelected}
                  aria-label={
                    isBusy
                      ? `${t} — დაკავებულია`
                      : isAfterShiftEnd
                        ? `${t} — სამუშაო საათები ${schedule.shiftEnd}-ზე სრულდება`
                        : t
                  }
                  className={
                    isUnavailable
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
