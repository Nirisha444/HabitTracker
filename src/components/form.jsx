export default function Form() {

   return (
      <form className="flex flex-col justify-center max-w-lg mx-auto px-4 space-y-6 mt-8">

         <div>
            <label htmlFor="habit-name" className="mb-2 text-slate-900 font-medium inline-block">
               Habit Name
            </label>

            <input
               type="text"
               id="habit-name"
               placeholder="e.g. Drink Water"
               className="px-3 py-2 text-base text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-green-600"
            />
         </div>

         <div>
            <label htmlFor="frequency" className="mb-2 text-slate-900 font-medium inline-block">
               Frequency
            </label>

            <select
               id="frequency"
               className="px-3 py-2 text-base text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-green-600"
            >
               <option>Daily</option>
               <option>Weekly</option>
            </select>
         </div>

         <button
            type="submit"
            className="bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
         >
            Add Habit
         </button>

      </form>
   );
}