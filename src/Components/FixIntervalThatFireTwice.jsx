import { useState, useEffect } from "react";

export default function FixIntervalThatFireTwice() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;

    function onTick() {
      setCount((c) => c + 1);
    }

    const intervalId = setInterval(onTick, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setCount(0);
    setIsRunning(true);
  };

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
          <span className="text-blue-500 dark:text-blue-400">⏱️</span>
          <span>Interval</span>
          <span>Counter</span>
          <span>with</span>
          <span>Controls</span>
        </h1>
        <p
          className="
          text-[clamp(0.75rem,2.5vw,1.125rem)]
          text-gray-600 dark:text-gray-400
        "
        >
          Start, Stop, and Reset your counter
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
          <div className="text-lg sm:text-2xl mb-1">⏱️</div>
          <div className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">
            Interval
          </div>
          <div className="text-xs sm:text-base md:text-lg font-bold text-blue-600 dark:text-blue-400">
            1s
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
            Cleanup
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
            Updates
          </div>
          <div className="text-xs sm:text-base md:text-lg font-bold text-purple-600 dark:text-purple-400">
            {count}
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
          <div className="text-xs sm:text-base md:text-lg font-bold text-pink-600 dark:text-pink-400">
            {isRunning ? "Running" : "Stopped"}
          </div>
        </div>
      </div>

      {/* Counter Display */}
      <div
        className="
        min-h-fit h-auto max-h-full
        w-full
        mb-8 md:mb-10 lg:mb-12
        p-6 sm:p-8 md:p-10
        bg-white dark:bg-gray-800
        rounded-xl
        border border-gray-200 dark:border-gray-700
        shadow-lg
        text-center
      "
      >
        <h2
          className="
          text-[clamp(1rem,3vw,1.25rem)] sm:text-[clamp(1.125rem,3.5vw,1.5rem)]
          font-semibold
          text-gray-800 dark:text-white
          mb-4
        "
        >
          Current Count
        </h2>

        <div
          className={`
          text-[clamp(3rem,10vw,6rem)] sm:text-[clamp(4rem,12vw,8rem)]
          font-bold
          text-blue-600 dark:text-blue-400
          mb-2
          ${isRunning ? "animate-pulse" : ""}
        `}
        >
          {count}
        </div>

        <p
          className="
          text-[clamp(0.75rem,2vw,0.875rem)] sm:text-[clamp(0.875rem,2.5vw,1rem)]
          text-gray-500 dark:text-gray-400
        "
        >
          {isRunning ? "Counting every second" : "Counter paused"}
        </p>

        {/* Timer Progress Bar - Only show when running */}
        {isRunning && (
          <div className="mt-6">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-600 dark:text-gray-400">
                Next update in
              </span>
              <span className="text-gray-600 dark:text-gray-400">1s</span>
            </div>
            <div
              className="
              w-full
              h-2
              bg-gray-200 dark:bg-gray-700
              rounded-full
              overflow-hidden
            "
            >
              <div
                className="
                h-full
                bg-gradient-to-r from-blue-500 to-blue-600
                dark:from-blue-600 dark:to-blue-700
                rounded-full
                animate-[progress_1s_linear_infinite]
              "
                style={{ width: "100%" }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* Control Buttons */}
      <div
        className="
        grid grid-cols-1 sm:grid-cols-3
        gap-3 sm:gap-4
        mb-8 md:mb-10 lg:mb-12
      "
      >
        <button
          onClick={handleStart}
          disabled={isRunning}
          className={`
            w-full
            px-4 py-3 sm:px-6 sm:py-4
            text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
            font-semibold
            rounded-lg
            shadow-md hover:shadow-lg
            transition-all duration-200
            transform hover:scale-[1.02]
            flex items-center justify-center gap-2
            relative overflow-hidden group
            ${
              isRunning
                ? "bg-gray-400 dark:bg-gray-600 cursor-not-allowed opacity-50"
                : "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 dark:from-green-600 dark:to-green-700 dark:hover:from-green-700 dark:hover:to-green-800 text-white"
            }
          `}
        >
          {!isRunning && (
            <span className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
          )}
          <span className="relative flex items-center gap-2">
            <span>▶️</span>
            <span>Start</span>
          </span>
        </button>

        <button
          onClick={handleStop}
          disabled={!isRunning}
          className={`
            w-full
            px-4 py-3 sm:px-6 sm:py-4
            text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
            font-semibold
            rounded-lg
            shadow-md hover:shadow-lg
            transition-all duration-200
            transform hover:scale-[1.02]
            flex items-center justify-center gap-2
            relative overflow-hidden group
            ${
              !isRunning
                ? "bg-gray-400 dark:bg-gray-600 cursor-not-allowed opacity-50"
                : "bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 dark:from-yellow-600 dark:to-yellow-700 dark:hover:from-yellow-700 dark:hover:to-yellow-800 text-white"
            }
          `}
        >
          {isRunning && (
            <span className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
          )}
          <span className="relative flex items-center gap-2">
            <span>⏸️</span>
            <span>Stop</span>
          </span>
        </button>

        <button
          onClick={handleReset}
          className="
            w-full
            px-4 py-3 sm:px-6 sm:py-4
            text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
            font-semibold
            bg-gradient-to-r from-blue-500 to-blue-600
            hover:from-blue-600 hover:to-blue-700
            dark:from-blue-600 dark:to-blue-700
            dark:hover:from-blue-700 dark:hover:to-blue-800
            text-white
            rounded-lg
            shadow-md hover:shadow-lg
            transition-all duration-200
            transform hover:scale-[1.02]
            flex items-center justify-center gap-2
            relative overflow-hidden group
          "
        >
          <span className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
          <span className="relative flex items-center gap-2">
            <span>🔄</span>
            <span>Reset</span>
          </span>
        </button>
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
          How the Controls Work
        </h3>

        <div className="space-y-4">
          {/* Step 1 */}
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
              <span>1️⃣</span>
              Conditional Interval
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
              useEffect(() ={">"} {"{"}
              {"\n"} if (!isRunning) return;
              {"\n"} // start interval...
              {"\n}"}, [isRunning]);
            </code>
          </div>

          {/* Step 2 */}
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
              <span>2️⃣</span>
              Control Functions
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
              const handleStart = () ={">"} setIsRunning(true);
              {"\n"}const handleStop = () ={">"} setIsRunning(false);
              {"\n"}const handleReset = () ={">"} {"{"}
              {"\n"} setCount(0);
              {"\n"} setIsRunning(true);
              {"\n}"};
            </code>
          </div>

          {/* Current Status */}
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
              <span>📊</span>
              Current Status
            </h4>
            <div
              className="
              grid grid-cols-2 gap-2
              text-[clamp(0.75rem,2vw,0.875rem)]
            "
            >
              <div
                className="
                p-2
                bg-gray-100 dark:bg-gray-700
                rounded-lg
                text-center
              "
              >
                <span className="block text-gray-500 dark:text-gray-400">
                  Counter
                </span>
                <span className="font-bold text-gray-800 dark:text-white">
                  {count}
                </span>
              </div>
              <div
                className="
                p-2
                bg-gray-100 dark:bg-gray-700
                rounded-lg
                text-center
              "
              >
                <span className="block text-gray-500 dark:text-gray-400">
                  Status
                </span>
                <span
                  className={`
                  font-bold
                  ${
                    isRunning
                      ? "text-green-600 dark:text-green-400"
                      : "text-yellow-600 dark:text-yellow-400"
                  }
                `}
                >
                  {isRunning ? "Running" : "Stopped"}
                </span>
              </div>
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
        ✨ Interval Counter with Controls • Start, Stop, and Reset
      </div>

      {/* Animation Keyframes */}
      <style>
        {`
          @keyframes progress {
            0% { width: 0%; }
            100% { width: 100%; }
          }
        `}
      </style>
    </div>
  );
}
