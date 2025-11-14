import React, { useState } from 'react';
import AddDoctorModal from './dashboard/modals/AddDoctorModal';
import AddClinicModal from './dashboard/modals/AddClinicModal';
import EditClinicModal from './dashboard/modals/EditClinicModal';
import AddSessionModal from './dashboard/modals/AddSessionModal';

const DoctorSchedule = ({ darkMode }) => {
  const [currentView, setCurrentView] = useState('scheduleList');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedClinic, setSelectedClinic] = useState(null);
  const [modals, setModals] = useState({
    addDoctor: false,
    addClinic: false,
    editClinic: false,
    addSession: false
  });

  const [doctors, setDoctors] = useState([
    { 
      id: 1, 
      name: 'Dr. Arias Reyes', 
      specialization: 'Internal Medicine', 
      license: 'PRC-175803', 
      contact: '0917-345-6789',
      education: 'UST Faculty of Medicine',
      gender: 'Male',
      dob: '1988-03-10',
      experience: '15 years'
    },
    { 
      id: 2, 
      name: 'Dr. Adrian Reyes', 
      specialization: 'General Practice', 
      license: 'MED-123456', 
      contact: '0917-234-4567',
      education: 'University of the Philippines',
      gender: 'Male', 
      dob: '1985-07-15',
      experience: '12 years'
    },
  ]);

  const [clinics, setClinics] = useState([
    { 
      id: 1, 
      name: 'CityHealth Clinic', 
      address: 'Makati City', 
      opening: '08:00 AM', 
      closing: '05:00 PM', 
      contact: '0917-321-1111' 
    }
  ]);

  const [sessions, setSessions] = useState([
    { 
      id: 1, 
      day: 'Monday', 
      clinic: 'CityHealth Clinic', 
      session: 'Morning', 
      start: '08:00 AM', 
      end: '12:00 PM' 
    },
    { 
      id: 2, 
      day: 'Tuesday', 
      clinic: 'MediCare Center', 
      session: 'Afternoon', 
      start: '02:00 PM', 
      end: '06:00 PM' 
    },
  ]);

  const openModal = (modalName) => {
    setModals(prev => ({ ...prev, [modalName]: true }));
  };

  const closeModal = (modalName) => {
    setModals(prev => ({ ...prev, [modalName]: false }));
  };

  const handleManageDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setCurrentView('manage');
  };

  const handleEditClinic = (clinic) => {
    setSelectedClinic(clinic);
    openModal('editClinic');
  };

  const handleAddDoctor = (doctorData) => {
    const newDoctor = {
      id: doctors.length + 1,
      name: `Dr. ${doctorData.firstName} ${doctorData.lastName}`,
      specialization: doctorData.specialization,
      license: doctorData.licenseNumber,
      contact: doctorData.contactNumber,
      education: 'Medical School',
      gender: 'Male',
      dob: doctorData.dateOfBirth,
      experience: '0 years'
    };
    setDoctors(prev => [...prev, newDoctor]);
    closeModal('addDoctor');
  };

  const handleAddClinic = (clinicData) => {
    const newClinic = {
      id: clinics.length + 1,
      name: clinicData.name,
      address: clinicData.address,
      opening: `${clinicData.openingHours} AM`,
      closing: `${clinicData.closingHours} PM`,
      contact: clinicData.contactNumber
    };
    setClinics(prev => [...prev, newClinic]);
    closeModal('addClinic');
  };

  const handleAddSession = (sessionData) => {
    const newSession = {
      id: sessions.length + 1,
      day: sessionData.dayOfWeek.charAt(0).toUpperCase() + sessionData.dayOfWeek.slice(1),
      clinic: sessionData.clinic === 'cityhealth' ? 'CityHealth Clinic' : 'MediCare Center',
      session: sessionData.sessionType.charAt(0).toUpperCase() + sessionData.sessionType.slice(1),
      start: `${sessionData.startTime} ${sessionData.sessionType === 'morning' ? 'AM' : 'PM'}`,
      end: `${sessionData.endTime} ${sessionData.sessionType === 'morning' ? 'AM' : 'PM'}`
    };
    setSessions(prev => [...prev, newSession]);
    closeModal('addSession');
  };

  const handleEditClinicSubmit = (clinicData) => {
    setClinics(prev => prev.map(clinic => 
      clinic.id === selectedClinic?.id 
        ? { ...clinic, ...clinicData }
        : clinic
    ));
    closeModal('editClinic');
  };

  const handleDeleteClinic = (clinicId) => {
    if (window.confirm('Are you sure you want to delete this clinic?')) {
      setClinics(prev => prev.filter(clinic => clinic.id !== clinicId));
    }
  };

  const handleDeleteSession = (sessionId) => {
    if (window.confirm('Are you sure you want to delete this session?')) {
      setSessions(prev => prev.filter(session => session.id !== sessionId));
    }
  };

  return (
    <div className="space-y-6">
      {currentView === 'scheduleList' ? (
        <ScheduleListView 
          darkMode={darkMode}
          doctors={doctors}
          onAddDoctor={() => openModal('addDoctor')}
          onManageDoctor={handleManageDoctor}
        />
      ) : (
        <ManageDoctorView 
          darkMode={darkMode}
          doctor={selectedDoctor}
          clinics={clinics}
          sessions={sessions}
          onBack={() => setCurrentView('scheduleList')}
          onAddClinic={() => openModal('addClinic')}
          onEditClinic={handleEditClinic}
          onAddSession={() => openModal('addSession')}
          onDeleteClinic={handleDeleteClinic}
          onDeleteSession={handleDeleteSession}
        />
      )}

      {/* Modals */}
      <AddDoctorModal 
        isOpen={modals.addDoctor}
        onClose={() => closeModal('addDoctor')}
        onSubmit={handleAddDoctor}
        darkMode={darkMode}
      />

      <AddClinicModal 
        isOpen={modals.addClinic}
        onClose={() => closeModal('addClinic')}
        onSubmit={handleAddClinic}
        darkMode={darkMode}
      />

      <EditClinicModal 
        isOpen={modals.editClinic}
        onClose={() => closeModal('editClinic')}
        onSubmit={handleEditClinicSubmit}
        darkMode={darkMode}
        clinicData={selectedClinic}
      />

      <AddSessionModal 
        isOpen={modals.addSession}
        onClose={() => closeModal('addSession')}
        onSubmit={handleAddSession}
        darkMode={darkMode}
      />
    </div>
  );
};

const ScheduleListView = ({ darkMode, doctors, onAddDoctor, onManageDoctor }) => {
  return (
    <>
      <div className={`rounded-xl p-6 shadow-sm border ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <div className="flex justify-between items-center mb-6">
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Doctor Schedule
          </h1>
          <button 
            onClick={onAddDoctor}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
          >
            + Add Doctor
          </button>
        </div>
        
        <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Doctor Schedule
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={darkMode ? 'bg-gray-700' : 'bg-gray-50'}>
              <tr>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Doctor Name</th>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Specialization</th>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>License</th>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Contact</th>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((doctor, index) => (
                <tr key={doctor.id} className={`border-b ${
                  darkMode ? 'border-gray-700' : 'border-gray-100'
                }`}>
                  <td className={`py-3 px-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {doctor.name}
                  </td>
                  <td className={`py-3 px-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {doctor.specialization}
                  </td>
                  <td className={`py-3 px-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {doctor.license}
                  </td>
                  <td className={`py-3 px-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {doctor.contact}
                  </td>
                  <td className="py-3 px-4">
                    <button 
                      onClick={() => onManageDoctor(doctor)}
                      className="text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

const ManageDoctorView = ({ darkMode, doctor, clinics, sessions, onBack, onAddClinic, onEditClinic, onAddSession, onDeleteClinic, onDeleteSession }) => {
  return (
    <div className="space-y-6">
      <button 
        onClick={onBack}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
          darkMode 
            ? 'border-gray-600 text-gray-300 hover:border-blue-400 hover:text-blue-400' 
            : 'border-gray-300 text-blue-600 hover:border-blue-500 hover:text-blue-700'
        }`}
      >
        ← Back to Schedule
      </button>

      {/* Doctor Information */}
      <div className={`rounded-xl p-6 shadow-sm border ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Doctor Information
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="w-20 h-20 bg-yellow-100 dark:bg-yellow-900 rounded-xl flex items-center justify-center text-3xl">
            👨‍⚕️
          </div>
          
          <div className="space-y-3">
            <div>
              <div className={`text-sm font-medium mb-1 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                Name
              </div>
              <div className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                {doctor?.name || 'Dr. Arias Reyes'}
              </div>
            </div>
            
            <div>
              <div className={`text-sm mb-1 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                Specialization
              </div>
              <div className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                {doctor?.specialization || 'Internal Medicine'}
              </div>
            </div>
            
            <div>
              <div className={`text-sm mb-1 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                License Number
              </div>
              <div className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                {doctor?.license || 'PRC-175803'}
              </div>
            </div>
            
            <div>
              <div className={`text-sm mb-1 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                Experience
              </div>
              <div className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                {doctor?.experience || '15 years'}
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <div>
              <div className={`text-sm mb-1 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                Education
              </div>
              <div className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                {doctor?.education || 'UST Faculty of Medicine'}
              </div>
            </div>
            
            <div>
              <div className={`text-sm mb-1 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                Gender
              </div>
              <div className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                {doctor?.gender || 'Male'}
              </div>
            </div>
            
            <div>
              <div className={`text-sm mb-1 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                Date of Birth
              </div>
              <div className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                {doctor?.dob || '1988-03-10'}
              </div>
            </div>
            
            <div>
              <div className={`text-sm mb-1 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                Contact
              </div>
              <div className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                {doctor?.contact || '0917-345-6789'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Affiliated Clinics */}
      <div className={`rounded-xl p-6 shadow-sm border ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Affiliated Clinics
          </h3>
          <button 
            onClick={onAddClinic}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            + Add Clinic
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={darkMode ? 'bg-gray-700' : 'bg-gray-50'}>
              <tr>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Clinic Name</th>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Address</th>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Opening Hours</th>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Closing Hours</th>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Contact</th>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {clinics.map((clinic) => (
                <tr key={clinic.id} className={`border-b ${
                  darkMode ? 'border-gray-700' : 'border-gray-100'
                }`}>
                  <td className={`py-3 px-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {clinic.name}
                  </td>
                  <td className={`py-3 px-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {clinic.address}
                  </td>
                  <td className={`py-3 px-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {clinic.opening}
                  </td>
                  <td className={`py-3 px-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {clinic.closing}
                  </td>
                  <td className={`py-3 px-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {clinic.contact}
                  </td>
                  <td className="py-3 px-4">
                    <button 
                      onClick={() => onEditClinic(clinic)}
                      className="text-blue-600 hover:text-blue-700 mr-3 transition-colors"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => onDeleteClinic(clinic.id)}
                      className="text-red-600 hover:text-red-700 transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Doctor Sessions */}
      <div className={`rounded-xl p-6 shadow-sm border ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Doctor Sessions
          </h3>
          <button 
            onClick={onAddSession}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            + Add Session
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={darkMode ? 'bg-gray-700' : 'bg-gray-50'}>
              <tr>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Day</th>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Clinic</th>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Session</th>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Start Time</th>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>End Time</th>
                <th className={`text-left py-3 px-4 text-sm font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((session) => (
                <tr key={session.id} className={`border-b ${
                  darkMode ? 'border-gray-700' : 'border-gray-100'
                }`}>
                  <td className={`py-3 px-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {session.day}
                  </td>
                  <td className={`py-3 px-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {session.clinic}
                  </td>
                  <td className={`py-3 px-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {session.session}
                  </td>
                  <td className={`py-3 px-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {session.start}
                  </td>
                  <td className={`py-3 px-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {session.end}
                  </td>
                  <td className="py-3 px-4">
                    <button className="text-blue-600 hover:text-blue-700 mr-3 transition-colors">
                      Edit
                    </button>
                    <button 
                      onClick={() => onDeleteSession(session.id)}
                      className="text-red-600 hover:text-red-700 transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DoctorSchedule;