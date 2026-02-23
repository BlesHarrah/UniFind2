export function AppIconDisplay() {
  return (
    <div className="fixed bottom-4 right-4 z-50 bg-white rounded-lg shadow-lg p-3 border border-gray-200">
      <a 
        href="/icon-converter.html" 
        target="_blank"
        className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700"
      >
        <img src="/icon.svg" alt="UniFind Icon" className="w-8 h-8" />
        <span className="font-medium">Get App Icons →</span>
      </a>
    </div>
  );
}