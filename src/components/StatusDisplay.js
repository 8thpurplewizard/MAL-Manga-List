const StatusDisplay = ({ status }) => (
  <p className="mb-4 text-center text-gray-600 dark:text-red-200">
    Status: <span className="font-semibold">{status}</span>
  </p>
);

export default StatusDisplay;
