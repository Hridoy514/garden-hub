import { useEffect, useState } from "react";
import { useParams } from "react-router";

const TipDetails = () => {
  const { id } = useParams();
  const [tip, setTip] = useState(null);

  useEffect(() => {
    fetch(`https://gardeners-tip-server-site.vercel.app/tips/${id}`)
      .then((res) => res.json())
      .then((data) => setTip(data));
  }, [id]);

  const handleLike = async () => {
    const res = await fetch(`https://gardeners-tip-server-site.vercel.app/tips/${id}/like`, {
      method: "PATCH",
    });
    const result = await res.json();
    if (result.modifiedCount) {
      setTip((prev) => ({ ...prev, totalLiked: prev.totalLiked + 1 }));
    }
  };

  if (!tip) {
    return (
      <div className="flex justify-center items-center min-h-[40vh]">
        <span className="loading loading-spinner loading-lg text-success"></span>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="bg-white dark:bg-[#1f2e24] border border-green-200 dark:border-green-800 shadow-lg rounded-2xl overflow-hidden">
        <img
          src={tip.image}
          alt={tip.title}
          className="w-full h-[250px] sm:h-[300px] md:h-[400px] object-cover"
        />

        <div className="p-6 md:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold fancy-font text-green-800 dark:text-green-100 mb-3">
            {tip.title}
          </h2>

          <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">
            <span className="font-semibold">🌱 Category:</span> {tip.category}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300 italic mb-4">
            Difficulty: {tip.difficulty}
          </div>

          <p className="text-base text-gray-800 dark:text-gray-100 mb-5 leading-relaxed">
            {tip.description}
          </p>

          <div className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            Shared by: <span className="font-semibold">{tip.userName}</span> (
            {tip.userEmail})
          </div>

          <button
            onClick={handleLike}
            className="btn btn-success btn-outline rounded-full px-5 py-2 text-sm md:text-base font-medium hover:scale-105 transition-all"
          >
            👍 Like ({tip.totalLiked || 0})
          </button>
        </div>
      </div>
    </div>
  );
};

export default TipDetails;
