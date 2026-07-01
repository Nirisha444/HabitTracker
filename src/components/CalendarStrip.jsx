function CalendarStrip({ days }) {
  return (
    <div className="flex justify-between mt-4">
      <div className="text-center">
        <p>Mon</p>
        <p>{days[0]}</p>
      </div>

      <div className="text-center">
        <p>Tue</p>
        <p>{days[1]}</p>
      </div>

      <div className="text-center">
        <p>Wed</p>
        <p>{days[2]}</p>
      </div>

      <div className="text-center">
        <p>Thu</p>
        <p>{days[3]}</p>
      </div>

      <div className="text-center">
        <p>Fri</p>
        <p>{days[4]}</p>
      </div>

      <div className="text-center">
        <p>Sat</p>
        <p>{days[5]}</p>
      </div>

      <div className="text-center">
        <p>Sun</p>
        <p>{days[6]}</p>
      </div>
    </div>
  );
}

export default CalendarStrip;