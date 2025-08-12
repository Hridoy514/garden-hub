import { useEffect, useState } from "react";
import { Link } from "react-router";

const BrowseTips = () => {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://gardeners-tip-server-site.vercel.app/tips")
      .then((res) => res.json())
      .then((data) => {
        setTips(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <span className="loading loading-dots loading-lg text-green-600"></span>
      </div>
    );
  }

  return (
    <section className="px-4 py-10 max-w-6xl mx-auto">
      <h2 className="text-4xl text-center text-primary font-bold fancy-font mb-6">
        🌿 Browse Garden Tips
      </h2>

      <div className="overflow-x-auto bg-base-100 rounded-xl shadow border border-green-200 dark:border-green-800">
        <table className="table table-zebra w-full">
          <thead className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
            <tr>
              <th>#</th>
              <th>Image</th>
              <th>Title</th>
              <th>Category</th>
              <th>See More</th>
            </tr>
          </thead>
          <tbody>
            {tips.map((tip, i) => (
              <tr key={tip._id || i}>
                <td>{i + 1}</td>
                <td>
                  <img
                    src={tip.image}
                    alt={tip.title}
                    className="w-16 h-12 object-cover rounded"
                  />
                </td>
                <td>{tip.title}</td>
                <td>{tip.category}</td>
                <td>
                  <Link to={`/tips/${tip._id}`}>
                    <button className="btn btn-sm btn-success">
                      👁 See More
                    </button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default BrowseTips;
