import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import Swal from "sweetalert2";

const UpdateTip = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tip, setTip] = useState(null);

  useEffect(() => {
    fetch(`https://gardeners-tip-server-site.vercel.app/tips/${id}`)
      .then((res) => res.json())
      .then((data) => setTip(data))
      .catch((err) => console.error("Error loading tip:", err));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const form = e.target;

    const updatedTip = {
      title: form.title.value,
      plantType: form.plantType.value,
      difficulty: form.difficulty.value,
      description: form.description.value,
      image: form.image.value,
      category: form.category.value,
      availability: form.availability.value,
    };

    const res = await fetch(`https://gardeners-tip-server-site.vercel.app/tips/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedTip),
    });

    const result = await res.json();
    if (result.modifiedCount > 0) {
      Swal.fire("Updated!", "Your tip has been updated.", "success");
      navigate("/my-tips");
    }
  };

  if (!tip) return (
    <p className="text-center mt-20">
      <span className="loading loading-spinner loading-xs"></span>
      <span className="loading loading-spinner loading-sm"></span>
      <span className="loading loading-spinner loading-md"></span>
      <span className="loading loading-spinner loading-lg"></span>
      <span className="loading loading-spinner loading-xl"></span>
    </p>
  );

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <h2 className="text-3xl fancy-font font-bold mb-6 text-green-700 dark:text-green-200 text-center">
        🌿 Update Your Garden Tip
      </h2>

      <form
        onSubmit={handleUpdate}
        className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-6 space-y-5 border dark:border-green-900"
      >
        {/* Title */}
        <div>
          <label className="block font-medium mb-1 text-green-900 dark:text-green-100">
            Title
          </label>
          <input
            type="text"
            name="title"
            defaultValue={tip.title}
            required
            className="input input-bordered w-full dark:bg-gray-700 dark:border-green-700"
          />
        </div>

        {/* Plant Type */}
        <div>
          <label className="block font-medium mb-1 text-green-900 dark:text-green-100">
            Plant Type / Topic
          </label>
          <input
            type="text"
            name="plantType"
            defaultValue={tip.plantType}
            className="input input-bordered w-full dark:bg-gray-700 dark:border-green-700"
          />
        </div>

        {/* Difficulty & Category */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1 text-green-900 dark:text-green-100">
              Difficulty Level
            </label>
            <select
              name="difficulty"
              defaultValue={tip.difficulty}
              className="select select-bordered w-full dark:bg-gray-700 dark:border-green-700"
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>

          <div>
            <label className="block font-medium mb-1 text-green-900 dark:text-green-100">
              Category
            </label>
            <select
              name="category"
              defaultValue={tip.category}
              className="select select-bordered w-full dark:bg-gray-700 dark:border-green-700"
            >
              <option>Composting</option>
              <option>Plant Care</option>
              <option>Vertical Gardening</option>
            </select>
          </div>
        </div>

        {/* Image URL */}
        <div>
          <label className="block font-medium mb-1 text-green-900 dark:text-green-100">
            Image URL
          </label>
          <input
            type="text"
            name="image"
            defaultValue={tip.image}
            className="input input-bordered w-full dark:bg-gray-700 dark:border-green-700"
          />
        </div>

        {/* Availability */}
        <div>
          <label className="block font-medium mb-1 text-green-900 dark:text-green-100">
            Availability
          </label>
          <select
            name="availability"
            defaultValue={tip.availability}
            className="select select-bordered w-full dark:bg-gray-700 dark:border-green-700"
          >
            <option>Public</option>
            <option>Hidden</option>
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="block font-medium mb-1 text-green-900 dark:text-green-100">
            Description
          </label>
          <textarea
            name="description"
            rows="4"
            defaultValue={tip.description}
            className="textarea textarea-bordered w-full dark:bg-gray-700 dark:border-green-700"
          ></textarea>
        </div>

        <button
          type="submit"
          className="btn btn-success text-white w-full mt-4"
        >
          🌱 Update Tip
        </button>
      </form>
    </div>
  );
};

export default UpdateTip;
