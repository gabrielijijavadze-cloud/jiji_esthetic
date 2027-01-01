import { supabase } from "./supabase.js";

export async function getBusySlots(day) {
  if (!supabase) throw new Error("Supabase is not configured");

  const { data, error } = await supabase.rpc("busy_slots", { d: day });

  if (error) throw error;
  return (data || []).map((row) => row.slot);
}

export async function getBookingSchedule(day) {
  if (!supabase) throw new Error("Supabase is not configured");

  const { data, error } = await supabase.rpc("booking_schedule_for_day", {
    d: day,
  });

  if (error) throw error;

  const schedule = Array.isArray(data) ? data[0] : null;
  const shiftEnd =
    typeof schedule?.shift_end === "string" &&
    /^\d{2}:\d{2}$/.test(schedule.shift_end)
      ? schedule.shift_end
      : null;

  return {
    isClosed: schedule?.is_closed === true,
    shiftEnd,
  };
}

export async function sendBooking({ name, phone, service, date, time }) {
  if (!supabase) return { ok: false, reason: "error" };

  const { error } = await supabase.from("bookings").insert({
    name: name.trim(),
    phone,
    service,
    day: date,
    slot: time,
  });

  if (!error) return { ok: true };

  if (error.code === "23505") return { ok: false, reason: "taken" };
  if (String(error.message || "").includes("too_many_pending")) {
    return { ok: false, reason: "too_many" };
  }
  return { ok: false, reason: "error" };
}
