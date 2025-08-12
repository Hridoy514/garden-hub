import { useEffect, useState } from "react";

const FeaturedGardeners = () => {
  const [gardeners, setGardeners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("https://gardeners-tip-server-site.vercel.app/featured-gardeners")
      .then((res) => res.json())
      .then((data) => setGardeners(data))
      .catch((err) => console.error("Error loading featured gardeners:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <span className="loading loading-spinner loading-lg text-success"></span>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto py-14 px-4 sm:px-6 md:px-10 bg-base-100 text-base-content transition-all duration-300">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold fancy-font text-primary mb-4">
          🌟 Featured Gardeners
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Meet the most active plant lovers who keep our community green and
          growing.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {gardeners.map((g) => (
          <div
            key={g._id}
            className="rounded-2xl bg-white dark:bg-[#1f2e24] shadow-md hover:shadow-xl border border-green-100 dark:border-green-700 overflow-hidden transition-all"
          >
            <div className="flex flex-col items-center text-center p-6">
              <img
                src={g.image}
                alt={g.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-success shadow-lg mb-3"
              />
              <h3 className="text-lg sm:text-xl font-semibold text-green-800 dark:text-green-200">
                {g.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">
                {g.experience}
              </p>
              <span className="mt-3 px-4 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-700 dark:text-white">
                Active
              </span>
            </div>
            <div className="bg-gradient-to-r from-green-50 to-emerald-100 dark:from-green-800 dark:to-green-900 py-2 px-4 text-center text-xs text-green-700 dark:text-green-100 font-medium rounded-b-2xl">
              🌱 Inspiring Green Growth
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedGardeners;
