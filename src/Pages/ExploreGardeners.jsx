import { useEffect, useState } from "react";

const ExploreGardeners = () => {
  const [gardeners, setGardeners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("https://gardeners-tip-server-site.vercel.app/gardeners")
      .then((res) => res.json())
      .then((data) =>
        setGardeners(
          Array.isArray(data)
            ? data
            : Array.isArray(data.gardeners)
            ? data.gardeners
            : []
        )
      )
      .catch((err) => console.error("Error fetching gardeners:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <span className="loading loading-spinner loading-lg text-success"></span>
      </div>
    );
  }

  return (
    <section className="min-h-screen py-14 px-4 sm:px-6 lg:px-10 bg-base-100 text-base-content transition-all duration-300">
      <div className="text-center mb-12 max-w-3xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold fancy-font text-primary mb-4 leading-tight">
          👩‍🌾 Explore Our Gardeners
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
          Meet the plant heroes who help our community grow — filled with
          wisdom, passion, and roots in nature.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
        {gardeners.map((g) => (
          <div
            key={g._id}
            className="rounded-2xl bg-white dark:bg-[#1f2e24] shadow-md hover:shadow-xl border border-green-100 dark:border-green-800 transition-all"
          >
            <div className="flex flex-col items-center p-6 text-center">
              <img
                src={g.image}
                alt={g.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-success shadow-lg mb-4"
              />
              <h3 className="text-xl font-bold text-green-800 dark:text-green-200">
                {g.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">
                {g.gender} • Age {g.age}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 italic mt-1">
                {g.experience}
              </p>

              <div className="mt-3 text-sm text-success">
                <span className="font-medium">Shared Tips:</span>{" "}
                {g.totalTips || Math.floor(Math.random() * 10) + 1}
              </div>

              <span
                className={`mt-4 inline-block px-4 py-1 rounded-full text-xs font-semibold ${
                  g.status === "active"
                    ? "bg-green-100 text-green-800 dark:bg-green-800 dark:text-white"
                    : "bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                }`}
              >
                {g.status.charAt(0).toUpperCase() + g.status.slice(1)}
              </span>
            </div>
            <div className="bg-gradient-to-r from-green-50 to-emerald-100 dark:from-emerald-900 dark:to-green-900 py-2 px-4 text-center text-sm text-green-700 dark:text-green-100 font-medium rounded-b-2xl">
              🌿 Cultivating kindness & chlorophyll
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExploreGardeners;
