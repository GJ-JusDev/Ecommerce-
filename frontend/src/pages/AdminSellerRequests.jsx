import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Check, X, Clock, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminSellerRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [activeTab, setActiveTab] = useState('pending');
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchRequests();
  }, [activeTab, user, navigate]);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const endpoint = activeTab === 'pending' ? '/api/admin/seller-requests' : '/api/admin/seller-requests/all';
      const response = await fetch(endpoint, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch seller requests');
      }

      let data = await response.json();

      // Filter by tab
      if (activeTab === 'approved') {
        data = data.filter((req) => req.status === 'approved');
      } else if (activeTab === 'rejected') {
        data = data.filter((req) => req.status === 'rejected');
      }

      setRequests(data);
    } catch (error) {
      toast.error('Failed to load seller requests');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (requestId) => {
    try {
      const response = await fetch(`/api/admin/seller-requests/${requestId}/approve`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to approve request');
      }

      toast.success('Seller request approved successfully');
      setShowDetailModal(false);
      setSelectedRequest(null);
      fetchRequests();
    } catch (error) {
      toast.error(error.message || 'Failed to approve request');
    }
  };

  const handleReject = async (requestId) => {
    if (!rejectionReason.trim()) {
      toast.error('Please provide a rejection reason');
      return;
    }

    try {
      const response = await fetch(`/api/admin/seller-requests/${requestId}/reject`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ rejectionReason }),
      });

      if (!response.ok) {
        throw new Error('Failed to reject request');
      }

      toast.success('Seller request rejected');
      setShowDetailModal(false);
      setSelectedRequest(null);
      setRejectionReason('');
      fetchRequests();
    } catch (error) {
      toast.error(error.message || 'Failed to reject request');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
            <Clock size={14} /> Pending
          </span>
        );
      case 'approved':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
            <Check size={14} /> Approved
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
            <X size={14} /> Rejected
          </span>
        );
      default:
        return null;
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Access Denied</h1>
          <p className="text-gray-600">You don't have permission to access this page</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Seller Registration Requests</h1>
          <p className="text-gray-600 mt-2">Review and manage seller applications</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-200">
          {['pending', 'approved', 'rejected'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)} ({requests.length})
            </button>
          ))}
        </div>

        {/* Requests List */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-gray-600">Loading...</div>
          </div>
        ) : requests.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center">
            <AlertCircle className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Requests Found</h3>
            <p className="text-gray-600">
              {activeTab === 'pending'
                ? 'No pending seller requests at the moment'
                : `No ${activeTab} seller requests`}
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {requests.map((request) => (
              <div key={request._id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{request.businessName}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Applicant: {request.userId?.name || 'Unknown'} ({request.email})
                    </p>
                    <p className="text-sm text-gray-600">Phone: {request.businessPhone}</p>
                  </div>
                  <div className="text-right">
                    {getStatusBadge(request.status)}
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(request.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-700 line-clamp-2">{request.businessDescription}</p>
                </div>

                <button
                  onClick={() => {
                    setSelectedRequest(request);
                    setShowDetailModal(true);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Detail Modal */}
        {showDetailModal && selectedRequest && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-96 overflow-y-auto">
              {/* Modal Header */}
              <div className="flex justify-between items-center p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">Seller Application Details</h2>
                <button
                  onClick={() => {
                    setShowDetailModal(false);
                    setSelectedRequest(null);
                    setRejectionReason('');
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6">
                {/* Business Information */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Business Information</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Business Name</p>
                      <p className="font-medium text-gray-900">{selectedRequest.businessName}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Business Phone</p>
                      <p className="font-medium text-gray-900">{selectedRequest.businessPhone}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-gray-600">Business Description</p>
                      <p className="font-medium text-gray-900">{selectedRequest.businessDescription}</p>
                    </div>
                    {selectedRequest.businessWebsite && (
                      <div className="col-span-2">
                        <p className="text-gray-600">Website</p>
                        <a
                          href={selectedRequest.businessWebsite}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {selectedRequest.businessWebsite}
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Address Information */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Business Address</h3>
                  <div className="text-sm text-gray-900 space-y-1">
                    <p>{selectedRequest.businessAddress?.street}</p>
                    <p>
                      {selectedRequest.businessAddress?.city}, {selectedRequest.businessAddress?.state}{' '}
                      {selectedRequest.businessAddress?.zipCode}
                    </p>
                    <p>{selectedRequest.businessAddress?.country}</p>
                  </div>
                </div>

                {/* Owner Information */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Owner Information</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Name</p>
                      <p className="font-medium text-gray-900">{selectedRequest.name}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Email</p>
                      <p className="font-medium text-gray-900">{selectedRequest.email}</p>
                    </div>
                  </div>
                </div>

                {/* Bank Details */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Bank Details</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Account Name</p>
                      <p className="font-medium text-gray-900">{selectedRequest.bankAccountName}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Bank Code</p>
                      <p className="font-medium text-gray-900">{selectedRequest.bankCode}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-gray-600">Account Number</p>
                      <p className="font-medium text-gray-900">****{selectedRequest.bankAccountNumber.slice(-4)}</p>
                    </div>
                  </div>
                </div>

                {/* Status Information */}
                {selectedRequest.status !== 'pending' && (
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm font-semibold text-gray-900 mb-2">Status</p>
                    {getStatusBadge(selectedRequest.status)}
                    {selectedRequest.rejectionReason && (
                      <div className="mt-3 p-3 bg-red-50 rounded border border-red-200">
                        <p className="text-xs font-semibold text-red-900">Rejection Reason:</p>
                        <p className="text-sm text-red-800 mt-1">{selectedRequest.rejectionReason}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Rejection Reason Input (only for pending) */}
                {selectedRequest.status === 'pending' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Rejection Reason (if rejecting)
                    </label>
                    <textarea
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      placeholder="Provide a reason for rejection..."
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  {selectedRequest.status === 'pending' ? (
                    <>
                      <button
                        onClick={() => {
                          setShowDetailModal(false);
                          setSelectedRequest(null);
                          setRejectionReason('');
                        }}
                        className="flex-1 px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition-colors font-medium"
                      >
                        Close
                      </button>
                      <button
                        onClick={() => handleReject(selectedRequest._id)}
                        className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium flex items-center justify-center gap-2"
                      >
                        <X size={18} /> Reject
                      </button>
                      <button
                        onClick={() => handleApprove(selectedRequest._id)}
                        className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2"
                      >
                        <Check size={18} /> Approve
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => {
                        setShowDetailModal(false);
                        setSelectedRequest(null);
                      }}
                      className="w-full px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition-colors font-medium"
                    >
                      Close
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
