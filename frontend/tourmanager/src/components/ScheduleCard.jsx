import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import EnquiryModal from './EnquiryModal';

const ScheduleCard = () => {
  const { id } = useParams();
  const [packageDetail, setPackageDetail] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState(null);
  const [selectedScheduleId, setSelectedScheduleId] = useState(null);
  const [selectedPackageName, setSelectedPackageName] = useState(null);
  const [selectedScheduleName, setSelectedScheduleName] = useState(null);

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        const res = await axiosInstance.get(`/packages/${id}/`);
        setPackageDetail(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchPackage();
  }, [id]);

  if (!packageDetail) return <div className="text-center p-6">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden mb-6">
        <img
          src={packageDetail.photo}
          alt={packageDetail.title}
          className="w-full h-64 object-cover"
        />
        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold">{packageDetail.title}</h1>
            <button
                onClick={() => {
                    setSelectedPackageId(packageDetail.id);
                    setSelectedScheduleId(null);
                    setSelectedPackageName(packageDetail.title);
                    setSelectedScheduleName(null);
                    setModalOpen(true);
                }}
                className="bg-blue-600 text-white px-4 py-2 text-sm rounded hover:bg-blue-700 whitespace-nowrap"
                >
                Enquiry
            </button>
          </div>
          <p className="text-gray-600 mb-2">
            {packageDetail.source_city_name}, {packageDetail.source_country_name} ➝ {packageDetail.destination_city_name}, {packageDetail.destination_country_name}
          </p>
          <p className="text-gray-700 mb-4">{packageDetail.description}</p>
          <h2 className="text-xl font-semibold mb-2">Terms & Conditions</h2>
          <p className="text-gray-600">{packageDetail.terms}</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-4">Schedules</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {packageDetail.schedules?.length > 0 ? (
          packageDetail.schedules.map(schedule => (
            <div key={schedule.id} className="bg-white shadow-md rounded-lg overflow-hidden">
              <img
                src={schedule.photo}
                alt={schedule.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-lg font-semibold">{schedule.title}</h3>
                  <button
                    onClick={() => {
                      setSelectedPackageId(packageDetail.id);
                      setSelectedScheduleId(schedule.id);
                      setSelectedPackageName(packageDetail.title);
                      setSelectedScheduleName(schedule.title);
                      setModalOpen(true);
                    }}
                    className="bg-blue-600 text-white px-3 py-1 text-sm rounded hover:bg-blue-700 whitespace-nowrap"
                  >
                    Enquiry
                  </button>
                </div>
                <p className="text-sm text-gray-500 mb-1">
                  {schedule.from_date} to {schedule.to_date}
                </p>
                <p className="text-gray-700 mb-2">{schedule.description}</p>
                <p className="font-semibold text-blue-600">₹{schedule.amount}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-gray-500">No schedules available.</div>
        )}
      </div>
      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        packageId={selectedPackageId}
        scheduleId={selectedScheduleId}
        packageName={selectedPackageName}
        scheduleName={selectedScheduleName}
      />
    </div>
    
  );
};

export default ScheduleCard;
