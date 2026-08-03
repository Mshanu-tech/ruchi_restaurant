import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Users, CalendarDays, Clock } from "lucide-react";

export default function ReservationForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const [done, setDone] = useState(false);

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 900));
    setDone(true);
    reset();
    setTimeout(() => setDone(false), 4000);
  };

  const inputClass = (err) =>
    `w-full px-4 py-3 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-chili/30 transition-colors ${
      err ? "border-chili" : "border-ink/10 focus:border-chili"
    }`;

  return (
    <div className="relative bg-white rounded-3xl p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
      <AnimatePresence>
        {done && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 bg-white rounded-3xl flex flex-col items-center justify-center text-center p-8"
          >
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5 }}>
              <CheckCircle2 size={56} className="text-curry mb-4" />
            </motion.div>
            <h3 className="font-display text-2xl font-semibold">Table Reserved!</h3>
            <p className="text-ink/55 text-sm mt-2">We'll confirm on WhatsApp / call shortly. See you at Saffron House.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <h3 className="font-display text-2xl font-semibold mb-1">Reserve a Table</h3>
      <p className="text-ink/50 text-sm mb-6">Takes less than a minute.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <input
              placeholder="Full name"
              className={inputClass(errors.name)}
              {...register("name", { required: true, minLength: 2 })}
            />
            {errors.name && <p className="text-xs text-chili mt-1">Please enter your name.</p>}
          </div>
          <div>
            <input
              placeholder="Phone number"
              className={inputClass(errors.phone)}
              {...register("phone", { required: true, pattern: /^[0-9+\s-]{10,14}$/ })}
            />
            {errors.phone && <p className="text-xs text-chili mt-1">Enter a valid phone number.</p>}
          </div>
        </div>

        <div>
          <input
            type="email"
            placeholder="Email (optional)"
            className={inputClass(errors.email)}
            {...register("email", { pattern: /^\S+@\S+\.\S+$/ })}
          />
          {errors.email && <p className="text-xs text-chili mt-1">Enter a valid email.</p>}
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div className="relative">
            <Users size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/30" />
            <select className={inputClass(errors.guests) + " pl-9 appearance-none"} {...register("guests", { required: true })}>
              <option value="">Guests</option>
              {[1,2,3,4,5,6,"7+"].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div className="relative">
            <CalendarDays size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/30" />
            <input type="date" className={inputClass(errors.date) + " pl-9"} {...register("date", { required: true })} />
          </div>
          <div className="relative">
            <Clock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/30" />
            <input type="time" className={inputClass(errors.time) + " pl-9"} {...register("time", { required: true })} />
          </div>
        </div>

        <textarea
          placeholder="Special request (optional)"
          rows={3}
          className={inputClass(false)}
          {...register("request")}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 rounded-xl bg-chili text-cream font-semibold shadow-lg shadow-chili/25 hover:-translate-y-0.5 transition-all disabled:opacity-60"
        >
          {isSubmitting ? "Booking..." : "Confirm Reservation"}
        </button>
      </form>
    </div>
  );
}
