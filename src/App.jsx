import "./App.css";
import FocusFieldOnMount from "./Components/FocusFieldOnMount";
import FocusFieldConditionally from "./Components/FocusFieldConditionally";
import FixIntervalThatFireTwice from "./Components/FixIntervalThatFireTwice";
import FixFetchingInsideAnEffect from "./Components/FixFetchingInsideAnEffect";
function App() {
  return (
    <>
      <h1
        className="
  text-2xl sm:text-3xl md:text-4xl lg:text-5xl
  font-bold
  text-gray-800 dark:text-gray-100
  text-center
  mb-4 sm:mb-6 md:mb-8
"
      >
        Synchronizing With Effects
      </h1>
      <FocusFieldOnMount />
      <FocusFieldConditionally />
      <FixIntervalThatFireTwice />
      <FixFetchingInsideAnEffect />
    </>
  );
}

export default App;
