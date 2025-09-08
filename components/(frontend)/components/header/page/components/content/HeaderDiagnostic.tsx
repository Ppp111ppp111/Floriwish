// utils
import { memo } from "react";

// hooks
import { useAppStates } from "@/hooks/useAppState/useAppState";

function HeaderDiagnostic() {
  const {
    isReady,
    auth: {
      data: { showAuth, isAuthenticated, userName },
      method: { onChangeShowAuth }
    },
    location: {
      data: { selectedCity },
      methods: { onChangeCity }
    }
  } = useAppStates();

  const handleTestRegister = () => {
    console.log("🟡 Register button clicked - triggering auth dialog");
    console.log("🟡 showAuth before:", showAuth);
    onChangeShowAuth(true);
    console.log("🟡 onChangeShowAuth(true) called");
  };

  const handleTestLogin = () => {
    console.log("🔵 Login clicked - triggering auth dialog");
    console.log("🔵 showAuth before:", showAuth);
    onChangeShowAuth(true);
    console.log("🔵 onChangeShowAuth(true) called");
  };

  const handleTestCitySelect = () => {
    console.log("🟢 City selector clicked");
    console.log("🟢 Selected city:", selectedCity);
    // Try to find and click the actual city selector
    const citySelector = document.querySelector('[data-city-selector="true"]') ||
      document.querySelector('.city-selector') ||
      document.querySelector('[class*="city"]');
    console.log("🟢 Found city selector element:", citySelector);
    if (citySelector && citySelector instanceof HTMLElement) {
      citySelector.click();
    }
  };

  const handleTestSearch = () => {
    console.log("🟣 Search clicked");
    // Test search dialog opening
    const searchElement = document.querySelector('[name="search"]') ||
      document.querySelector('[placeholder*="Search"]') ||
      document.querySelector('.search-input');
    console.log("🟣 Found search element:", searchElement);
    if (searchElement && searchElement instanceof HTMLElement) {
      searchElement.click();
    }
  };

  const handleTestSellWithUs = () => {
    console.log("🟠 Sell with Us clicked - checking route");
    const sellWithUsLink = document.querySelector('a[href="/more/vendor"]');
    console.log("🟠 Found Sell with Us link:", sellWithUsLink);
    if (sellWithUsLink) {
      console.log("🟠 Link href:", (sellWithUsLink as HTMLAnchorElement).href);
    }
  };

  return (
    <div className="fixed top-20 right-4 bg-white border-2 border-red-400 p-4 rounded-lg shadow-lg z-[60] text-sm max-w-xs">
      <h3 className="font-bold text-red-600 mb-2">🔧 Header Debug Panel</h3>
      <div className="space-y-1 text-xs mb-3 bg-gray-50 p-2 rounded">
        <div className="flex justify-between">
          <span>isReady:</span>
          <span className={isReady ? "text-green-600" : "text-red-600"}>
            {isReady ? "✅ Ready" : "❌ Not Ready"}
          </span>
        </div>
        <div className="flex justify-between">
          <span>isAuthenticated:</span>
          <span className={isAuthenticated ? "text-green-600" : "text-gray-600"}>
            {isAuthenticated ? "✅ Yes" : "❌ No"}
          </span>
        </div>
        <div className="flex justify-between">
          <span>userName:</span>
          <span className="text-blue-600">{userName || "None"}</span>
        </div>
        <div className="flex justify-between">
          <span>showAuth:</span>
          <span className={showAuth ? "text-orange-600" : "text-gray-600"}>
            {showAuth ? "🔓 Open" : "🔒 Closed"}
          </span>
        </div>
        <div className="flex justify-between">
          <span>selectedCity:</span>
          <span className="text-purple-600">{selectedCity ? selectedCity.name : "None"}</span>
        </div>
      </div>
      <div className="space-y-1 text-xs">
        <button
          onClick={handleTestRegister}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white px-2 py-1.5 rounded transition-colors"
        >
          🟡 Test Register
        </button>
        <button
          onClick={handleTestLogin}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white px-2 py-1.5 rounded transition-colors"
        >
          🔵 Test Login
        </button>
        <button
          onClick={handleTestCitySelect}
          className="w-full bg-green-500 hover:bg-green-600 text-white px-2 py-1.5 rounded transition-colors"
        >
          🟢 Test City Selector
        </button>
        <button
          onClick={handleTestSearch}
          className="w-full bg-purple-500 hover:bg-purple-600 text-white px-2 py-1.5 rounded transition-colors"
        >
          🟣 Test Search
        </button>
        <button
          onClick={handleTestSellWithUs}
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-black px-2 py-1.5 rounded transition-colors"
        >
          🟠 Test Sell with Us
        </button>
      </div>
      <div className="text-xs text-gray-500 mt-2 text-center">
        Check browser console for detailed logs
      </div>
    </div>
  );
}

export default memo(HeaderDiagnostic);