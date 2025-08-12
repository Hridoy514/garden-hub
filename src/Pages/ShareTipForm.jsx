import { useContext, useState } from "react";
import { AuthContext } from "../authProviders/AuthProvider";
import Swal from "sweetalert2";

const ShareTipForm = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const handleAddTip = async (e) => {
    e.preventDefault();
    const form = e.target;
    setLoading(true);

    const tipData = {
      title: form.title.value,
      topic: form.topic.value,
      difficulty: form.difficulty.value,
      description: form.description.value,
      image: form.image.value,
      category: form.category.value,
      availability: form.availability.value,
      userName: user.displayName,
      userEmail: user.email,
      totalLiked: 0,
      createdAt: new Date(),
    };

    try {
      const res = await fetch("https://gardeners-tip-server-site.vercel.app/tips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tipData),
      });

      const result = await res.json();
      if (result.insertedId) {
        Swal.fire("Success", "🌿 Tip shared successfully!", "success");
        form.reset();
      }
    } catch (error) {
      Swal.fire("Error", "Something went wrong!", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-lime-100 to-emerald-100 dark:from-gray-800 dark:via-gray-900 dark:to-black px-4 py-20 transition-all duration-300 rounded-2xl">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-xl border border-green-200 dark:border-green-900">
        <h2 className="text-3xl font-extrabold text-center mb-6 text-green-700 dark:text-green-200">
          🌿 Share a Garden Tip
        </h2>

        <form onSubmit={handleAddTip} className="space-y-4">
          <input
            name="title"
            type="text"
            placeholder="Tip Title"
            className="input-styled"
            required
          />
          <input
            name="topic"
            type="text"
            placeholder="Plant Type / Topic"
            className="input-styled"
            required
          />

          <select name="difficulty" className="input-styled" required>
            <option value="">Select Difficulty</option>
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>

          <textarea
            name="description"
            rows="4"
            placeholder="Description..."
            className="input-styled"
            required
          />

          <input
            name="image"
            type="text"
            placeholder="Image URL"
            className="input-styled"
            required
          />

          <select name="category" className="input-styled" required>
            <option value="">Select Category</option>
            <option>Composting</option>
            <option>Plant Care</option>
            <option>Vertical Gardening</option>
            <option>Balcony Gardening</option>
          </select>

          <select name="availability" className="input-styled" required>
            <option value="">Select Availability</option>
            <option value="public">Public</option>
            <option value="hidden">Hidden</option>
          </select>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              value={user.displayName}
              readOnly
              className="input-styled bg-gray-100 dark:bg-gray-700"
            />
            <input
              type="email"
              value={user.email}
              readOnly
              className="input-styled bg-gray-100 dark:bg-gray-700"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition"
          >
            {loading ? "Submitting..." : "🌸 Share Tip"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ShareTipForm;
