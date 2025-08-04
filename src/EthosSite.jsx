import { useState, useEffect } from "react";

export default function EthosSite() {
  const [darkMode, setDarkMode] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [ideas, setIdeas] = useState([]);
  const [newIdea, setNewIdea] = useState("");

  const motivationalMessages = [
    "Welcome to ETH.OS — Decentralized dreams begin here.",
    "Your vision powers the chain.",
    "Be the spark of innovation.",
    "Share your ETH.OS idea with the world."
  ];

  useEffect(() => {
    const storedIdeas = JSON.parse(localStorage.getItem("ethos_ideas")) || [];
    setIdeas(storedIdeas);
  }, []);

  useEffect(() => {
    localStorage.setItem("ethos_ideas", JSON.stringify(ideas));
  }, [ideas]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % motivationalMessages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => setDarkMode(!darkMode);
  const toggleMusic = () => setMusicOn(!musicOn);

  const handleIdeaSubmit = () => {
    if (newIdea.trim()) {
      const updatedIdeas = [newIdea.trim(), ...ideas];
      setIdeas(updatedIdeas);
      setNewIdea("");
    }
  };

  return (
    <div className={darkMode ? "bg-black text-white min-h-screen p-6" : "bg-white text-black min-h-screen p-6"}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">ETH.OS Community</h1>
        <div className="space-x-4">
          <button onClick={toggleTheme} className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded">{darkMode ? "Light" : "Dark"} Mode</button>
          <button onClick={toggleMusic} className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded">{musicOn ? "🔇 Stop" : "🎵 Play"} Music</button>
        </div>
      </div>

      {musicOn && (
        <audio autoPlay loop>
          <source src="/ethos_theme.mp3" type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      )}

      <div className="text-xl italic mb-8 transition-opacity duration-1000 ease-in-out">
        {motivationalMessages[messageIndex]}
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">💡 Share Your ETH.OS Idea</h2>
        <input
          type="text"
          value={newIdea}
          onChange={(e) => setNewIdea(e.target.value)}
          placeholder="Write your idea..."
          className="p-2 border rounded w-full mb-2 text-black"
        />
        <button
          onClick={handleIdeaSubmit}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Submit
        </button>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-2">🧠 Community Ideas</h2>
        <ul className="space-y-2">
          {ideas.map((idea, index) => (
            <li key={index} className="p-3 bg-gray-200 dark:bg-gray-800 rounded">
              {idea}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12 border-t pt-6">
        <h2 className="text-xl font-semibold mb-2">🔗 روابط رسمية</h2>
        <ul className="space-y-2">
          <li>
            <a
              href="https://ethos.vision"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              🌐 الموقع الرسمي: ethos.vision
            </a>
          </li>
          <li>
            <a
              href="https://x.com/Ethereum_OS"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              🐦 حساب X (تويتر): @Ethereum_OS
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}