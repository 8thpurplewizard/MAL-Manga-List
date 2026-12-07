const Panel = ({ children }) => (
  <section className="w-full flex-1 rounded-lg bg-white p-8 text-gray-800 shadow-xl dark:bg-gray-700 dark:text-red-200">
    {children}
  </section>
);

export default Panel;
