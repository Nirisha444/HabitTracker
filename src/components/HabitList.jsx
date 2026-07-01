import HabitCard from "./HabitCard";

function HabitList() {
  return (
    <div className="max-w-lg mx-auto mt-8">
      <HabitCard
        name="Drink Water"
        frequency="Daily"
        streak={5}
        days={["✔", "✔", "✖", "✔", "✔", "✖", "✔"]}
      />

      <HabitCard
        name="Exercise"
        frequency="Daily"
        streak={3}
        days={["✔", "✖", "✔", "✔", "✖", "✔", "✔"]}
      />

      <HabitCard
        name="Read Book"
        frequency="Weekly"
        streak={7}
        days={["✔", "✔", "✔", "✔", "✔", "✔", "✔"]}
      />
    </div>
  );
}

export default HabitList;