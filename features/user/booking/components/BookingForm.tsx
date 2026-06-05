// features/user/booking/components/BookingForm.tsx
"use client"

import { useState } from "react"
import { Calendar, Home, Layout, Sun, Users } from "lucide-react"

export function BookingForm() {
  const [date, setDate] = useState("")
  const [guests, setGuests] = useState("2 Guests")
  const [selectedTime, setSelectedTime] = useState("19:00")
  const [seating, setSeating] = useState("Indoor")

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [occasion, setOccasion] = useState("None")

  const timeSlots = [
    "18:00",
    "18:30",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
    "21:00",
    "21:30",
  ]

  const seatingPreferences = [
    {
      id: "Indoor",
      label: "Indoor",
      desc: "Climate-controlled dining room.",
      icon: Home,
    },
    {
      id: "Terrace",
      label: "Terrace",
      desc: "Outdoor with garden views.",
      icon: Sun,
    },
    {
      id: "Booth",
      label: "Booth",
      desc: "Private & secluded setting.",
      icon: Layout,
    },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(
      `Reservation Confirmed for ${name} on ${date} at ${selectedTime} (${seating})`
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 grid grid-cols-1 lg:grid-cols-5 gap-8 text-gray-800 max-w-5xl mx-auto -mt-32 relative z-20"
    >
      {/* CỘT TRÁI: SELECT DETAILS (Chiếm 3/5 độ rộng) */}
      <div className="lg:col-span-3 space-y-6">
        <div className="flex items-center gap-2 border-b pb-3">
          <Calendar className="h-5 w-5 text-gray-700" />
          <h3 className="text-base font-bold text-gray-900">Select Details</h3>
        </div>

        {/* Date & Guests Picker */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="w-full border rounded-lg p-2.5 text-sm bg-white focus:ring-1 focus:ring-black focus:outline-none"
            />
          </div>
          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              Guests
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full border rounded-lg p-2.5 text-sm bg-white focus:ring-1 focus:ring-black focus:outline-none cursor-pointer"
            >
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>4 Guests</option>
              <option>6 Guests</option>
            </select>
          </div>
        </div>

        {/* Available Times Buttons */}
        <div>
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
            Available Times
          </label>
          <div className="grid grid-cols-4 gap-2 mt-2">
            {timeSlots.map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => setSelectedTime(time)}
                className={`py-2 text-xs font-medium rounded-lg border transition-all ${
                  selectedTime === time
                    ? "bg-black text-white border-black font-bold shadow-sm"
                    : "bg-gray-50 text-gray-800 border-gray-200 hover:bg-gray-100"
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* Seating Preference Cards */}
        <div>
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
            Seating Preference
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
            {seatingPreferences.map((pref) => {
              const IconComp = pref.icon
              return (
                <div
                  key={pref.id}
                  onClick={() => setSeating(pref.id)}
                  className={`border rounded-xl p-3 cursor-pointer transition-all flex flex-col justify-between min-h-[90px] ${
                    seating === pref.id
                      ? "bg-[#0f172a] text-white border-[#0f172a] shadow-md"
                      : "bg-white text-gray-800 border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <IconComp
                      className={`h-4 w-4 ${
                        seating === pref.id
                          ? "text-orange-400"
                          : "text-gray-500"
                      }`}
                    />
                    <span className="text-xs font-bold">{pref.label}</span>
                  </div>
                  <p
                    className={`text-[10px] leading-tight mt-2 ${
                      seating === pref.id ? "text-gray-400" : "text-gray-400"
                    }`}
                  >
                    {pref.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* CỘT PHẢI: CONTACT DETAILS (Chiếm 2/5 độ rộng, bọc box xám nhạt) */}
      <div className="lg:col-span-2 bg-gray-50/70 p-5 rounded-xl border border-gray-100 flex flex-col justify-between space-y-4">
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-gray-900 border-b pb-2">
            Contact Details
          </h3>

          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border bg-white rounded-lg p-2 text-sm focus:ring-1 focus:ring-black focus:outline-none"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border bg-white rounded-lg p-2 text-sm focus:ring-1 focus:ring-black focus:outline-none"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              required
              placeholder="+1 (555) 000-0000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border bg-white rounded-lg p-2 text-sm focus:ring-1 focus:ring-black focus:outline-none"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
              Special Occasion
            </label>
            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="w-full border bg-white rounded-lg p-2 text-sm focus:ring-1 focus:ring-black focus:outline-none cursor-pointer"
            >
              <option>None</option>
              <option>Birthday</option>
              <option>Anniversary</option>
              <option>Business Dinner</option>
            </select>
          </div>
        </div>

        {/* Pricing Summary & Action Submit */}
        <div className="pt-4 border-t border-gray-200 space-y-3">
          <div className="flex justify-between text-xs font-semibold text-gray-600">
            <span>Service Charge</span>
            <span>$0.00</span>
          </div>
          <button
            type="submit"
            className="w-full bg-black text-white text-xs font-bold uppercase tracking-wider py-3 px-4 rounded-lg hover:bg-gray-900 transition-colors shadow-md"
          >
            Confirm Reservation
          </button>
          <p className="text-[9px] text-gray-400 text-center leading-tight">
            By confirming, you agree to our 24-hour cancellation policy.
          </p>
        </div>
      </div>
    </form>
  )
}
