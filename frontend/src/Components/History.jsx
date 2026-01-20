const History = ({ history }) => {
  if (!history.length) return null;

  return (
    <div className="mt-8">
      <h3 className="text-sm font-semibold mb-2">Conversion History</h3>

      <ul className="space-y-1 text-xs text-gray-700 dark:text-gray-300">
        {history.map((item, i) => (
          <li
            key={i}
            className="flex justify-between border-b pb-1"
          >
            <span className="truncate">{item.name}</span>
            <span className="font-medium">{item.format}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default History;
