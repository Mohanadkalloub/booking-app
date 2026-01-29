"use client";

import { bookingData, IBooking } from "@/data/data";
import { useState } from "react";

export default function Booking() {
  const [bookings, setBookings] = useState<IBooking[]>(bookingData);

  const [name, setName] = useState("");
  const [date, setDate] = useState("");

  function addBooking() {
    if (!name.trim() || !date) return;
    setBookings([
      ...bookings,
      { id: Date.now(), name, date, status: "Pending" },
    ]);
    setName("");
    setDate("");
  }

  function toggleStatus(id: number) {
    setBookings(
      bookings.map((b) =>
        b.id === id
          ? { ...b, status: b.status === "Pending" ? "Approved" : "Pending" }
          : b,
      ),
    );
  }

  const approvedCount = bookings.filter((b) => b.status === "Approved").length;

  return (
    <main className="max-w-6xl mx-auto px-6 py-24">
      <div className="mb-12">
        <h1 className="text-3xl font-bold mb-2">Booking System</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Manage bookings, approve requests, and track status in real time.
        </p>
      </div>

      <section className="grid md:grid-cols-3 gap-6 mb-12">
        <StatCard title="Total Bookings" value={bookings.length} />
        <StatCard title="Approved Bookings" value={approvedCount} />
        <StatCard
          title="Pending Bookings"
          value={bookings.length - approvedCount}
        />
      </section>

      <section className="mb-10 flex gap-3 flex-wrap">
        <input
          type="text"
          placeholder="Customer Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 border rounded-lg px-4 py-2 bg-transparent"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border rounded-lg px-4 py-2 bg-transparent"
        />
        <button
          onClick={addBooking}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          Add Booking
        </button>
      </section>

      <section className="border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 dark:bg-gray-900">
            <tr>
              <th className="text-left px-6 py-3 text-sm font-semibold">
                Customer
              </th>
              <th className="text-left px-6 py-3 text-sm font-semibold">
                Date
              </th>
              <th className="text-left px-6 py-3 text-sm font-semibold">
                Status
              </th>
              <th className="px-6 py-3" />
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr
                key={b.id}
                className="border-t hover:bg-gray-50 dark:hover:bg-gray-900 transition"
              >
                <td className="px-6 py-4">{b.name}</td>
                <td className="px-6 py-4">{b.date}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      b.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {b.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => toggleStatus(b.id)}
                    className="text-blue-500 hover:underline text-sm"
                  >
                    Toggle Status
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="border rounded-xl p-6">
      <p className="text-sm text-gray-500 mb-2">{title}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}
