
import { useState, useEffect } from "react";

function CookieConsent() {
  const [show, setShow] = useState(true);

  const saveChoice = (choice: string) => {
    localStorage.setItem("cookie-consent", choice);
    setShow(false);
  };

  useEffect(() => {
    const saved = localStorage.getItem("cookie-consent");

    if (saved) {
      setShow(false);
    }
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4">

      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">

        <h2 className="text-xl font-bold text-gray-900">
          Your Privacy Matters
        </h2>

        <p className="mt-3 text-sm leading-6 text-gray-600">
          We use cookies to improve your browsing experience,
          analyse website traffic and personalise content.
          You can accept or deny optional cookies.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">

          <button
            onClick={() => saveChoice("denied")}
            className="rounded-lg border border-gray-300 p-3 font-semibold text-gray-700 hover:bg-gray-100"
          >
            Deny All
          </button>

          <button
            onClick={() => saveChoice("accepted")}
            className="rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
          >
            Accept All
          </button>

        </div>

        <p className="mt-4 text-center text-xs text-gray-400">
          Your privacy is important to us.
        </p>

      </div>
    </div>
  );
}

export default CookieConsent;
