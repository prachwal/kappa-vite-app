import { useState } from "preact/hooks";
import viteLogo from "/vite.svg";
import { appName } from "./config/appConfig";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <div className="flex justify-center mb-6">
          <a href="https://vite.dev" target="_blank">
            <img
              src={viteLogo}
              className="h-16 w-16 hover:scale-110 transition-transform"
              alt="Vite logo"
            />
          </a>
        </div>

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          {appName.value}
        </h1>

        <div className="text-center">
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
            onClick={() => setCount(count + 1)}
          >
            count is {count}
          </button>

          <p className="mt-4 text-gray-600">
            Edit{" "}
            <code className="bg-gray-100 px-2 py-1 rounded">src/App.tsx</code>{" "}
            and save to test HMR
          </p>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Click on the Vite logo to learn more
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
