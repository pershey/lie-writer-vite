function TopPage({ onStart }) {
  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold mb-4">うそまぜライター</h1>
      <button
        className="bg-blue-600 text-white px-6 py-3 rounded"
        onClick={onStart}
      >
        ✏️ 新しく書く
      </button>
    </div>
  );
}
export default TopPage;
