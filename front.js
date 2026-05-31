// App.jsx
import Body from "./components/Body";

function App() {
  return (
    <div className="app-container">
      {/* Header */}
      <header className="flex justify-between items-center p-4 bg-white shadow-md">
        <h1 className="text-2xl font-black text-orange-500 tracking-wide">
          BiteDash.
        </h1>
        <div className="font-medium text-gray-600">Bengaluru 📍</div>
      </header>
      
      {/* Main Content */}
      <Body />
    </div>
  );
}
