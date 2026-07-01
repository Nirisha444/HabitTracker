import Header from "./components/Header";
import Form from "./components/Form";
import HabitList from "./components/HabitList";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />

      <div className="h-[91vh]">
        <Form />
        <HabitList />
      </div>

      <Footer />
    </>
  );
}

export default App;