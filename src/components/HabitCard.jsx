import CalendarStrip from "./CalendarStrip";

function HabitCard({ name, streak, frequency, days }) {
  return (
    <div className="border rounded-lg p-4 shadow-md mb-4">
      <h2 className="text-xl font-bold">{name}</h2>

      <p className="text-gray-600">Frequency: {frequency}</p>

      <p className="mt-2">🔥 Streak: {streak} days</p>

      <button className="bg-green-600 text-white px-4 py-2 rounded mt-3">
        ✔ Tick Today
      </button>

      <CalendarStrip days={days} />
    </div>
  );
}

export default HabitCard;