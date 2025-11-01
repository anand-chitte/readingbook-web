const GenericPage = ({ title }) => {
  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
      <p className="mt-2 text-gray-600">This is a placeholder page for the {title} section.</p>
      {/* You can build out the specific content for each page here */}
    </div>
  );
};

export default GenericPage;