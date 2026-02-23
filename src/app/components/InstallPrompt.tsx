import { useEffect, useState } from "react";
import { X, Download, Share } from "lucide-react";
import { Button } from "./ui/button";

export function InstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Check if iOS
    const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(iOS);

    // Listen for the beforeinstallprompt event
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`User response to the install prompt: ${outcome}`);
      setDeferredPrompt(null);
      setShowPrompt(false);
    }
  };

  const handleClose = () => {
    setShowPrompt(false);
  };

  if (!showPrompt && !isIOS) {
    return null;
  }

  return (
    <div className="fixed bottom-24 left-0 right-0 mx-auto max-w-md px-4 z-50">
      <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-4">
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-start gap-3">
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Download className="w-6 h-6 text-white" />
          </div>
          
          <div className="flex-1 pr-6">
            <h3 className="font-semibold text-gray-900 mb-1">Install UniFind App</h3>
            
            {isIOS ? (
              <div className="text-sm text-gray-600">
                <p className="mb-2">Install this app on your iPhone:</p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Tap the Share button <Share className="w-4 h-4 inline" /></li>
                  <li>Scroll and tap "Add to Home Screen"</li>
                  <li>Tap "Add"</li>
                </ol>
              </div>
            ) : (
              <>
                <p className="text-sm text-gray-600 mb-3">
                  Add UniFind to your home screen for quick access and offline use.
                </p>
                <Button onClick={handleInstall} size="sm" className="w-full">
                  Install App
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
