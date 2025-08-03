import { Link } from 'react-router-dom';

const PackageCard = ({ pkg, showButton = false }) => {
  const cardContent = (
    <div className="bg-white rounded-lg shadow-md overflow-hidden h-full flex flex-col 
                 transform transition duration-300 hover:scale-[1.03] hover:shadow-xl">
      <img
        src={pkg.photo}
        alt={pkg.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
            <h2 className="text-xl font-semibold flex-1">
                {pkg.title}
            </h2>

            {showButton && (
                <Link
                to={`/packages/${pkg.id}`}
                className="ml-4 min-w-[120px] text-center bg-blue-500 text-white text-sm px-3 py-1 rounded hover:bg-blue-600"
                >
                View Schedule
                </Link>
            )}
        </div>
        <p className="text-gray-600 text-sm mb-2">
          {pkg.source_city_name} to {pkg.destination_city_name}
        </p>
        <p className="text-gray-700 text-sm">
          {pkg.description?.slice(0, 100)}...
        </p>
      </div>
    </div>
  );

  // On homepage, wrap whole card in <Link>
  return showButton ? cardContent : (
    <Link to={`/packages/${pkg.id}`} className="block">
      {cardContent}
    </Link>
  );
};

export default PackageCard;
