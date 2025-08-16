import PillEditor from "./components/PillEditor";

/**
 * Main application component
 * Renders the pill-splitting canvas interface in a full-screen container
 */
const App = () => {
  return (
    <div className="h-screen bg-[#cbe1f7] overflow-hidden">
      <PillEditor />
    </div>
  );
};

export default App;
