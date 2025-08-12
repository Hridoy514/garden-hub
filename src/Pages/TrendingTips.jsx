import { useEffect, useState } from "react";

const TrendingTips = () => {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch("https://gardeners-tip-server-site.vercel.app/top-trending-tips")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setTips(data);
          setError(null);
        } else if (data.error) {
          setError(data.error);
          setTips([]);
        } else {
          setError("Unexpected data format");
          setTips([]);
        }
      })
      .catch(() => {
        setError("Failed to load tips");
        setTips([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleLike = async (id) => {
    try {
      const res = await fetch(
        `https://gardeners-tip-server-site.vercel.app/top-trending-tips/${id}/like`,
        {
          method: "POST",
        }
      );
      const data = await res.json();

      if (data.totalLiked !== undefined) {
        setTips((prevTips) =>
          prevTips.map((tip) =>
            tip._id === id ? { ...tip, totalLiked: data.totalLiked } : tip
          )
        );
      }
    } catch (error) {
      console.error("Like failed:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <span className="loading loading-spinner loading-lg text-success"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-600 mt-10">
        <p>Error: {error}</p>
      </div>
    );
  }

  if (!Array.isArray(tips) || tips.length === 0) {
    return (
      <div className="text-center text-gray-500 mt-10">
        <p>No tips available at the moment.</p>
      </div>
    );
  }

  return (
    <section className="max-w-7xl md:mx-auto mx-2 py-16 lg:px-10 bg-green-50 dark:bg-[#1f2e1f] rounded-2xl transition duration-300">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-12 text-green-700 dark:text-lime-300 fancy-font">
          🌱 Top Trending Gardening Tips
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.slice(0, 6).map((tip) => (
            <div
              key={tip._id}
              className="flex flex-col justify-between h-full p-6 rounded-2xl bg-white dark:bg-[#2a3b2a] border border-green-200 dark:border-lime-800 shadow hover:shadow-xl hover:scale-[1.02] transition duration-300"
            >
              <div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-green-800 dark:text-lime-200 leading-snug">
                  {tip.title}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">
                  {tip.description}
                </p>
              </div>

              <button
                onClick={() => handleLike(tip._id)}
                className="mt-6 py-2 px-4 text-sm sm:text-base rounded-full bg-lime-600 text-white hover:bg-lime-700 transition duration-200 flex items-center justify-center gap-2"
              >
                👍 Like ({tip.totalLiked || 50})
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingTips;
