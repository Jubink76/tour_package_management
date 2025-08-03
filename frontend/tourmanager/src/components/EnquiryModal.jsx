import React, { useState, useEffect } from 'react';
import { enquiryApi } from '../api/enquiryApi'; // adjust path
import { useNavigate } from 'react-router-dom';
const EnquiryModal = ({
  isOpen,
  onClose,
  packageId = null,
  packageName = '',
  scheduleId = null,
  scheduleName = ''
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    package: null,
    schedule: null,
  });

  // Populate formData with ids when modal opens
  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({
        ...prev,
        package: packageId || null,
        schedule: scheduleId || null
      }));
    }
  }, [isOpen, packageId, scheduleId]);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const navigate = useNavigate()

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await enquiryApi(formData);
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
        package: null,
        schedule: null,
      });
      navigate('/thanks');
      onClose();
    } catch (error) {
      console.error(error);
      alert('Failed to submit enquiry.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 backdrop-blur-sm bg-black/20 flex items-center justify-center">
      <div className="bg-white w-full max-w-lg rounded-lg shadow-lg p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-500 hover:text-red-500 text-xl"
        >
          &times;
        </button>
        <h2 className="text-2xl font-semibold mb-4">Send an Enquiry</h2>

        {/* Optional context info */}
        {packageName && (
          <div className="text-sm mb-2 text-gray-700">
            Enquiring about package: <span className="font-medium">{packageName}</span>
          </div>
        )}
        {scheduleName && (
          <div className="text-sm mb-4 text-gray-700">
            Schedule: <span className="font-medium">{scheduleName}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            required
            rows="4"
            value={formData.message}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
          >
            Submit Enquiry
          </button>
        </form>
      </div>
    </div>
  );
};

export default EnquiryModal;
