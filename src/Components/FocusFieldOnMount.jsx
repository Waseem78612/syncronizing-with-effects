import { useEffect, useRef } from "react";

export default function FocusFieldOnMount({ value, onChange }) {
  const ref = useRef(null);

  // ✅ Fix: Use useEffect to focus after mount
  useEffect(() => {
    ref.current.focus(); // Now ref.current exists!
  }, []); // Empty array = run only on mount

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
          <span className="text-blue-500 dark:text-blue-400">🎯</span>
          <span>Focus</span>
          <span>Field</span>
          <span>on</span>
          <span>Mount</span>
        </h1>
        <p
          className="
          text-[clamp(0.75rem,2.5vw,1.125rem)]
          text-gray-600 dark:text-gray-400
        "
        >
          Automatically focus input when component mounts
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
          <div className="text-lg sm:text-2xl mb-1">🎯</div>
          <div className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">
            Auto-Focus
          </div>
          <div className="text-xs sm:text-base md:text-lg font-bold text-blue-600 dark:text-blue-400">
            On Mount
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
            useRef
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
          <div className="text-lg sm:text-2xl mb-1">🔄</div>
          <div className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">
            useEffect
          </div>
          <div className="text-xs sm:text-base md:text-lg font-bold text-purple-600 dark:text-purple-400">
            Once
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
            {value ? "Typing" : "Ready"}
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

        {/* Auto-Focus Indicator */}
        <div
          className="
          mb-6
          flex items-center gap-3
          p-3 sm:p-4
          bg-green-50 dark:bg-green-900/20
          rounded-lg
          border border-green-200 dark:border-green-800
        "
        >
          <div
            className="
            w-3 h-3 sm:w-4 sm:h-4
            bg-green-500
            rounded-full
            animate-pulse
          "
          ></div>
          <span
            className="
            text-[clamp(0.75rem,2vw,0.875rem)] sm:text-[clamp(0.875rem,2.5vw,1rem)]
            text-green-700 dark:text-green-300
          "
          >
            ✨ Input is auto-focused on mount! Start typing immediately.
          </span>
        </div>

        {/* Input Field */}
        <div className="mb-4">
          <label
            className="
            block
            text-[clamp(0.75rem,2vw,0.875rem)] sm:text-[clamp(0.875rem,2.5vw,1rem)]
            font-medium
            text-gray-700 dark:text-gray-300
            mb-2
          "
          >
            Type something here (auto-focused):
          </label>
          <input
            ref={ref}
            type="text"
            value={value}
            onChange={onChange}
            placeholder="Start typing..."
            className="
              w-full
              px-4 py-3 sm:px-5 sm:py-4
              text-[clamp(0.875rem,2.5vw,1rem)] sm:text-[clamp(1rem,3vw,1.125rem)]
              bg-gray-50 dark:bg-gray-900
              text-gray-900 dark:text-gray-100
              placeholder-gray-400 dark:placeholder-gray-500
              border border-gray-300 dark:border-gray-600
              rounded-lg
              focus:outline-none focus:ring-2
              focus:ring-blue-500 dark:focus:ring-blue-400
              focus:border-transparent
              transition-all duration-200
            "
          />
        </div>

        {/* Current Value Display */}
        {value && (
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
            <span className="text-lg">📝</span>
            <div>
              <strong>Current input:</strong> "{value}"
            </div>
          </div>
        )}

        {/* Hint */}
        <div
          className="
          mt-4
          text-[clamp(0.625rem,1.5vw,0.75rem)] sm:text-[clamp(0.75rem,2vw,0.875rem)]
          text-gray-500 dark:text-gray-400
          italic
        "
        >
          💡 The input field automatically receives focus when this component
          loads.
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
          How Auto-Focus on Mount Works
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
              Create Ref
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
              const ref = useRef(null);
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
              Focus in useEffect (after mount)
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
              useEffect(() ={">"} {"{"}
              {"\n"} ref.current.focus();
              {"\n}"}, []); // Empty array = run once after mount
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
              Attach Ref to Input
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
              &lt;input ref={"{"}ref{"}"} value={"{"}value{"}"} onChange={"{"}
              onChange{"}"} /&gt;
            </code>
          </div>

          {/* Key Points */}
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
                ✅ Why useEffect?
              </h5>
              <ul
                className="
                space-y-1
                text-[clamp(0.625rem,1.5vw,0.75rem)]
                text-green-600 dark:text-green-300
              "
              >
                <li>• Ref is available after render</li>
                <li>• Runs once after mount</li>
                <li>• No focus on re-renders</li>
              </ul>
            </div>
            <div
              className="
              p-3
              bg-blue-50 dark:bg-blue-900/20
              rounded-lg
              border border-blue-200 dark:border-blue-800
            "
            >
              <h5
                className="
                font-semibold text-blue-700 dark:text-blue-400
                mb-2
                text-[clamp(0.75rem,2vw,0.875rem)]
              "
              >
                🎯 Use Cases
              </h5>
              <ul
                className="
                space-y-1
                text-[clamp(0.625rem,1.5vw,0.75rem)]
                text-blue-600 dark:text-blue-300
              "
              >
                <li>• Search inputs</li>
                <li>• Login forms</li>
                <li>• Modal first inputs</li>
              </ul>
            </div>
          </div>

          {/* Common Mistake */}
          <div
            className="
            p-3 sm:p-4
            bg-red-50 dark:bg-red-900/20
            rounded-lg
            border border-red-200 dark:border-red-800
            text-[clamp(0.75rem,2vw,0.875rem)]
            text-red-700 dark:text-red-300
          "
          >
            <span className="font-bold">⚠️ Common Mistake:</span> Trying to
            focus directly in render (ref.current.focus() in return) will fail
            because ref is null during initial render.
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
        ✨ Focus on Mount • Auto-focus with useEffect
      </div>
    </div>
  );
}
