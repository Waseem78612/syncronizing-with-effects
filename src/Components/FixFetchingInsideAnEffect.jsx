import { useState, useEffect } from "react";

export default function FixFetchingInsideAnEffect() {
  const [person, setPerson] = useState("Alice");
  const [bio, setBio] = useState(null);

  useEffect(() => {
    let ignore = false;
    setBio(null);

    fetchBio(person).then((result) => {
      if (!ignore) {
        setBio(result);
      }
    });

    return () => {
      ignore = true;
    };
  }, [person]);

  return (
    <div
      className="
      min-h-fit h-auto max-h-full
      w-full max-w-2xl mx-auto
      p-5
      bg-gradient-to-br from-gray-50 to-gray-100
      dark:from-gray-900 dark:to-gray-800
      text-gray-900 dark:text-gray-100
      rounded-2xl shadow-xl dark:shadow-gray-900/50
      transition-all duration-300
      my-6 md:my-8 lg:my-10
    "
    >
      {/* Header Section */}
      <div
        className="
        text-center mb-8 md:mb-10 lg:mb-12
        pb-4 md:pb-5 lg:pb-6
        border-b-2 border-gray-300 dark:border-gray-700
      "
      >
        <h1
          className="
          text-[clamp(1.5rem,5vw,3.5rem)]
          font-bold
          text-gray-800 dark:text-white
          mb-3
          flex flex-wrap items-center justify-center gap-x-2 gap-y-1
        "
        >
          <span className="text-blue-500 dark:text-blue-400">🔄</span>
          <span>Fetching</span>
          <span>Inside</span>
          <span>an</span>
          <span>Effect</span>
        </h1>
        <p
          className="
          text-[clamp(0.75rem,2.5vw,1.125rem)]
          text-gray-600 dark:text-gray-400
        "
        >
          Handling race conditions with cleanup function
        </p>
      </div>

      {/* Stats Cards */}
      <div
        className="
        grid grid-cols-2 sm:grid-cols-4
        gap-2 sm:gap-4
        mb-8 md:mb-10 lg:mb-12
      "
      >
        <div
          className="
          p-2 sm:p-4
          bg-white dark:bg-gray-800
          rounded-lg sm:rounded-xl
          border border-gray-200 dark:border-gray-700
          shadow-md
          text-center
          hover:shadow-lg transition-shadow
        "
        >
          <div className="text-lg sm:text-2xl mb-1">👤</div>
          <div className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">
            Person
          </div>
          <div className="text-xs sm:text-base md:text-lg font-bold text-blue-600 dark:text-blue-400">
            {person}
          </div>
        </div>

        <div
          className="
          p-2 sm:p-4
          bg-white dark:bg-gray-800
          rounded-lg sm:rounded-xl
          border border-gray-200 dark:border-gray-700
          shadow-md
          text-center
          hover:shadow-lg transition-shadow
        "
        >
          <div className="text-lg sm:text-2xl mb-1">📦</div>
          <div className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">
            useEffect
          </div>
          <div className="text-xs sm:text-base md:text-lg font-bold text-green-600 dark:text-green-400">
            Active
          </div>
        </div>

        <div
          className="
          p-2 sm:p-4
          bg-white dark:bg-gray-800
          rounded-lg sm:rounded-xl
          border border-gray-200 dark:border-gray-700
          shadow-md
          text-center
          hover:shadow-lg transition-shadow
        "
        >
          <div className="text-lg sm:text-2xl mb-1">⚡</div>
          <div className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">
            Status
          </div>
          <div className="text-xs sm:text-base md:text-lg font-bold text-purple-600 dark:text-purple-400">
            {bio ? "Loaded" : "Loading"}
          </div>
        </div>

        <div
          className="
          p-2 sm:p-4
          bg-white dark:bg-gray-800
          rounded-lg sm:rounded-xl
          border border-gray-200 dark:border-gray-700
          shadow-md
          text-center
          hover:shadow-lg transition-shadow
        "
        >
          <div className="text-lg sm:text-2xl mb-1">🔄</div>
          <div className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">
            Race Condition
          </div>
          <div className="text-xs sm:text-base md:text-lg font-bold text-pink-600 dark:text-pink-400">
            Fixed
          </div>
        </div>
      </div>

      {/* Main Demo Section */}
      <div
        className="
        min-h-fit h-auto max-h-full
        w-full
        mb-8 md:mb-10 lg:mb-12
        p-4 sm:p-6
        bg-white dark:bg-gray-800
        rounded-xl
        border border-gray-200 dark:border-gray-700
        shadow-lg
      "
      >
        <h2
          className="
          text-[clamp(1.125rem,4vw,1.875rem)]
          font-semibold
          text-gray-800 dark:text-white
          mb-6
          flex items-center gap-2
        "
        >
          <span className="text-blue-500 dark:text-blue-400">🧪</span>
          Interactive Demo
        </h2>

        {/* Select Dropdown */}
        <div className="mb-6">
          <label
            className="
            block
            text-[clamp(0.75rem,2vw,0.875rem)] sm:text-[clamp(0.875rem,2.5vw,1rem)]
            font-medium
            text-gray-700 dark:text-gray-300
            mb-2
          "
          >
            Select a person to fetch their bio:
          </label>
          <select
            value={person}
            onChange={(e) => setPerson(e.target.value)}
            className="
              w-full sm:w-64
              px-4 py-3 sm:px-5 sm:py-4
              text-[clamp(0.75rem,2vw,0.875rem)] sm:text-[clamp(0.875rem,2.5vw,1rem)]
              bg-gray-50 dark:bg-gray-900
              text-gray-900 dark:text-gray-100
              border border-gray-300 dark:border-gray-600
              rounded-lg
              focus:outline-none focus:ring-2
              focus:ring-blue-500 dark:focus:ring-blue-400
              focus:border-transparent
              transition-all duration-200
              cursor-pointer
            "
          >
            <option value="Alice">👩 Alice</option>
            <option value="Bob">👨 Bob</option>
            <option value="Taylor">🧑 Taylor</option>
          </select>
        </div>

        {/* Bio Display */}
        <div
          className="
          min-h-[100px] sm:min-h-[120px]
          p-4 sm:p-5
          bg-gray-50 dark:bg-gray-900/50
          rounded-lg
          border border-gray-200 dark:border-gray-700
          flex items-center justify-center
        "
        >
          {bio === null ? (
            <div className="flex flex-col items-center gap-3">
              {/* Loading Spinner */}
              <div
                className="
                w-8 h-8 sm:w-10 sm:h-10
                border-4 border-blue-200 dark:border-blue-900
                border-t-blue-500 dark:border-t-blue-400
                rounded-full
                animate-spin
              "
              ></div>
              <span
                className="
                text-[clamp(0.75rem,2vw,0.875rem)] sm:text-[clamp(0.875rem,2.5vw,1rem)]
                text-gray-500 dark:text-gray-400
                animate-pulse
              "
              >
                Loading {person}'s bio...
              </span>
            </div>
          ) : (
            <p
              className="
              text-[clamp(0.875rem,2.5vw,1rem)] sm:text-[clamp(1rem,3vw,1.125rem)]
              text-gray-700 dark:text-gray-300
              italic
              text-center
            "
            >
              "{bio}"
            </p>
          )}
        </div>

        {/* Info Message */}
        <div
          className="
          mt-4
          p-3 sm:p-4
          bg-blue-50 dark:bg-blue-900/20
          rounded-lg
          border border-blue-200 dark:border-blue-800
          text-[clamp(0.75rem,2vw,0.875rem)] sm:text-[clamp(0.875rem,2.5vw,1rem)]
          text-blue-700 dark:text-blue-300
          flex items-start gap-2
        "
        >
          <span className="text-lg">ℹ️</span>
          <div>
            <strong>Try this:</strong> Quickly switch between people. The
            cleanup function prevents showing outdated bios (race condition
            fixed!). Bob's bio takes 2 seconds to load.
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div
        className="
        min-h-fit h-auto max-h-full
        w-full
        p-4 sm:p-6
        bg-white dark:bg-gray-800
        rounded-xl
        border border-gray-200 dark:border-gray-700
        shadow-lg
      "
      >
        <h3
          className="
          text-[clamp(1rem,3.5vw,1.5rem)]
          font-semibold
          text-gray-800 dark:text-white
          mb-4
          flex items-center gap-2
        "
        >
          <span className="text-blue-500 dark:text-blue-400">📚</span>
          How the Cleanup Works
        </h3>

        <div className="space-y-4">
          {/* Step 1 */}
          <div
            className="
            p-3 sm:p-4
            bg-green-50 dark:bg-green-900/20
            rounded-lg
            border border-green-200 dark:border-green-800
          "
          >
            <h4
              className="
              font-semibold text-green-700 dark:text-green-400
              mb-2
              flex items-center gap-2
              text-[clamp(0.875rem,2.5vw,1rem)]
            "
            >
              <span>1️⃣</span>
              The Flag Pattern
            </h4>
            <code
              className="
              block
              p-2 sm:p-3
              bg-gray-900 dark:bg-gray-950
              rounded-lg
              text-green-400
              font-mono text-[clamp(0.625rem,1.5vw,0.75rem)]
              overflow-x-auto
            "
            >
              {`let ignore = false;`}
            </code>
          </div>

          {/* Step 2 */}
          <div
            className="
            p-3 sm:p-4
            bg-blue-50 dark:bg-blue-900/20
            rounded-lg
            border border-blue-200 dark:border-blue-800
          "
          >
            <h4
              className="
              font-semibold text-blue-700 dark:text-blue-400
              mb-2
              flex items-center gap-2
              text-[clamp(0.875rem,2.5vw,1rem)]
            "
            >
              <span>2️⃣</span>
              Check Before Updating
            </h4>
            <code
              className="
              block
              p-2 sm:p-3
              bg-gray-900 dark:bg-gray-950
              rounded-lg
              text-blue-400
              font-mono text-[clamp(0.625rem,1.5vw,0.75rem)]
              overflow-x-auto
            "
            >
              {`if (!ignore) { setBio(result); }`}
            </code>
          </div>

          {/* Step 3 */}
          <div
            className="
            p-3 sm:p-4
            bg-purple-50 dark:bg-purple-900/20
            rounded-lg
            border border-purple-200 dark:border-purple-800
          "
          >
            <h4
              className="
              font-semibold text-purple-700 dark:text-purple-400
              mb-2
              flex items-center gap-2
              text-[clamp(0.875rem,2.5vw,1rem)]
            "
            >
              <span>3️⃣</span>
              Cleanup on Unmount/Update
            </h4>
            <code
              className="
              block
              p-2 sm:p-3
              bg-gray-900 dark:bg-gray-950
              rounded-lg
              text-purple-400
              font-mono text-[clamp(0.625rem,1.5vw,0.75rem)]
              overflow-x-auto
            "
            >
              {`return () => { ignore = true; };`}
            </code>
          </div>

          {/* Problem & Solution */}
          <div
            className="
            grid grid-cols-1 sm:grid-cols-2
            gap-3 sm:gap-4
            mt-4
          "
          >
            <div
              className="
              p-3
              bg-red-50 dark:bg-red-900/20
              rounded-lg
              border border-red-200 dark:border-red-800
            "
            >
              <h5
                className="
                font-semibold text-red-700 dark:text-red-400
                mb-2
                text-[clamp(0.75rem,2vw,0.875rem)]
              "
              >
                ❌ Without Cleanup
              </h5>
              <p
                className="
                text-[clamp(0.625rem,1.5vw,0.75rem)]
                text-red-600 dark:text-red-300
              "
              >
                Fast clicks can show outdated bios (race condition)
              </p>
            </div>
            <div
              className="
              p-3
              bg-green-50 dark:bg-green-900/20
              rounded-lg
              border border-green-200 dark:border-green-800
            "
            >
              <h5
                className="
                font-semibold text-green-700 dark:text-green-400
                mb-2
                text-[clamp(0.75rem,2vw,0.875rem)]
              "
              >
                ✅ With Cleanup
              </h5>
              <p
                className="
                text-[clamp(0.625rem,1.5vw,0.75rem)]
                text-green-600 dark:text-green-300
              "
              >
                Only the latest request updates the state
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        className="
        mt-8 md:mt-10 lg:mt-12
        pt-4 md:pt-5 lg:pt-6
        border-t-2 border-gray-300 dark:border-gray-700
        text-center
        text-[clamp(0.625rem,1.5vw,0.875rem)]
        text-gray-500 dark:text-gray-400
      "
      >
        ✨ Fetching Inside useEffect • Race condition fixed with cleanup
      </div>
    </div>
  );
}

async function fetchBio(person) {
  const delay = person === "Bob" ? 2000 : 200;
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("This is " + person + "’s bio.");
    }, delay);
  });
}
