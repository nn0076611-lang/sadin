export default function Contact() {
  return (
    <div>
      <h2 className="text-3xl mb-6">
        Share Your Thoughts
      </h2>

      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded"
        />

        <textarea
          placeholder="Your Suggestion"
          rows={4}
          className="w-full p-3 border rounded"
        />

        <button
          type="submit"
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
        >
          Submit
        </button>
      </form>
    </div>
  );
}