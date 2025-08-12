import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../authProviders/AuthProvider";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";

const MyTips = () => {
  const { user } = useContext(AuthContext);
  const [tips, setTips] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.email) {
      fetch(`https://gardeners-tip-server-site.vercel.app/my-tips?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => setTips(data));
    }
  }, [user?.email]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won’t be able to recover this tip!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#38a169",
      cancelButtonColor: "#e53e3e",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://gardeners-tip-server-site.vercel.app/tips/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire("Deleted!", "Your tip has been removed.", "success");
              setTips((prev) => prev.filter((tip) => tip._id !== id));
            }
          });
      }
    });
  };

  const handleUpdate = (id) => {
    navigate(`/update-tip/${id}`);
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      <h2 className="text-3xl font-bold mb-6 text-primary fancy-font">
        📝 My Garden Tips
      </h2>

      {tips.length === 0 ? (
        <p className="text-center text-gray-600">No tips shared yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full border">
            <thead className="bg-green-100 dark:bg-green-800 text-green-900 dark:text-white">
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Visibility</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tips.map((tip) => (
                <tr key={tip._id}>
                  <td>{tip.title}</td>
                  <td>{tip.category}</td>
                  <td>
                    <span
                      className={`badge ${
                        tip.availability === "Public"
                          ? "badge-success"
                          : "badge-ghost"
                      }`}
                    >
                      {tip.availability}
                    </span>
                  </td>
                  <td className="flex items-center gap-3 justify-center py-3">
                    <button
                      onClick={() => handleUpdate(tip._id)}
                      className="btn btn-sm btn-outline btn-primary"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDelete(tip._id)}
                      className="btn btn-sm btn-outline btn-error"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyTips;
