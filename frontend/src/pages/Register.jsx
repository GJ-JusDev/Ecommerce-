import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { User, Mail, Lock, UserPlus, AlertCircle, Check, Store, X } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showSellerModal, setShowSellerModal] = useState(false);
  const [userId, setUserId] = useState(null);
  const [sellerData, setSellerData] = useState({
    businessName: '',
    businessDescription: '',
    businessPhone: '',
    businessWebsite: '',
    businessAddress: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
    },
    bankAccountName: '',
    bankAccountNumber: '',
    bankCode: '',
  });
  const [sellerLoading, setSellerLoading] = useState(false);
  const [sellerErrors, setSellerErrors] = useState({});
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!name) newErrors.name = 'Full name is required';
    if (!email) newErrors.email = 'Email is required';
    if (!password) newErrors.password = 'Password is required';
    if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (email && !email.includes('@')) newErrors.email = 'Invalid email address';
    return newErrors;
  };

  const validateSellerForm = () => {
    const newErrors = {};
    if (!sellerData.businessName) newErrors.businessName = 'Business name is required';
    if (!sellerData.businessDescription) newErrors.businessDescription = 'Business description is required';
    if (!sellerData.businessPhone) newErrors.businessPhone = 'Business phone is required';
    if (!sellerData.businessAddress.street) newErrors.street = 'Street address is required';
    if (!sellerData.businessAddress.city) newErrors.city = 'City is required';
    if (!sellerData.businessAddress.state) newErrors.state = 'State is required';
    if (!sellerData.businessAddress.zipCode) newErrors.zipCode = 'Zip code is required';
    if (!sellerData.businessAddress.country) newErrors.country = 'Country is required';
    if (!sellerData.bankAccountName) newErrors.bankAccountName = 'Bank account name is required';
    if (!sellerData.bankAccountNumber) newErrors.bankAccountNumber = 'Bank account number is required';
    if (!sellerData.bankCode) newErrors.bankCode = 'Bank code is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    try {
      setLoading(true);
      setErrors({});
      const response = await register(name, email, password);
      
      // Get user ID from response
      const userIdFromResponse = response?.user?.id || response?.id;
      
      if (userIdFromResponse) {
        setUserId(userIdFromResponse);
        setShowSellerModal(true);
      } else {
        navigate('/login');
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Registration failed';
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleSellerChange = (e) => {
    const { name, value } = e.target;
    
    if (name.includes('address.')) {
      const addressField = name.split('.')[1];
      setSellerData({
        ...sellerData,
        businessAddress: {
          ...sellerData.businessAddress,
          [addressField]: value,
        },
      });
    } else {
      setSellerData({
        ...sellerData,
        [name]: value,
      });
    }
    
    if (sellerErrors[name]) {
      setSellerErrors({
        ...sellerErrors,
        [name]: '',
      });
    }
  };

  const handleSellerSubmit = async (e) => {
    e.preventDefault();

    const formErrors = validateSellerForm();
    if (Object.keys(formErrors).length > 0) {
      setSellerErrors(formErrors);
      return;
    }

    try {
      setSellerLoading(true);
      setSellerErrors({});

      const response = await fetch('/api/auth/seller-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          name,
          email,
          ...sellerData,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      toast.success('Seller application submitted! Waiting for admin approval.');
      setShowSellerModal(false);
      navigate('/login');
    } catch (err) {
      const errorMsg = err.message || 'Seller registration failed';
      toast.error(errorMsg);
    } finally {
      setSellerLoading(false);
    }
  };

  const passwordStrength = password ? (password.length >= 8 ? 'strong' : password.length >= 6 ? 'medium' : 'weak') : '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mb-4">
              <UserPlus className="text-blue-600" size={24} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Join MenStyle</h1>
            <p className="text-gray-600 mt-2">Create your account and start shopping</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3.5 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setErrors({ ...errors, name: '' });
                  }}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle size={14} />
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 text-gray-400" size={20} />
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors({ ...errors, email: '' });
                  }}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle size={14} />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 text-gray-400" size={20} />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors({ ...errors, password: '' });
                  }}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                    errors.password ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
              </div>
              {password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        passwordStrength === 'strong' ? 'w-full bg-green-500' :
                        passwordStrength === 'medium' ? 'w-2/3 bg-yellow-500' :
                        'w-1/3 bg-red-500'
                      }`}
                    />
                  </div>
                  <span className="text-xs font-medium text-gray-600">
                    {passwordStrength === 'strong' ? '✓ Strong' : 
                     passwordStrength === 'medium' ? 'Medium' : 'Weak'}
                  </span>
                </div>
              )}
              {errors.password && (
                <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle size={14} />
                  {errors.password}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 text-gray-400" size={20} />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setErrors({ ...errors, confirmPassword: '' });
                  }}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                    errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {password && confirmPassword && password === confirmPassword && (
                  <Check className="absolute right-3 top-3.5 text-green-500" size={20} />
                )}
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle size={14} />
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Terms */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-gray-300 mt-1" required />
              <span className="text-sm text-gray-700">
                I agree to the <a href="#" className="text-blue-600 hover:text-blue-700">Terms of Service</a> and <a href="#" className="text-blue-600 hover:text-blue-700">Privacy Policy</a>
              </span>
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? 'Creating account...' : 'Create Account'}
              {!loading && <UserPlus size={18} />}
            </button>

            {/* Apply as Seller Button */}
            <button
              type="button"
              onClick={() => {
                const formErrors = validateForm();
                if (Object.keys(formErrors).length === 0) {
                  setShowSellerModal(true);
                } else {
                  setErrors(formErrors);
                  toast.error('Please complete the registration form first');
                }
              }}
              disabled={loading}
              className="w-full py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-3"
            >
              {loading ? 'Processing...' : 'Apply as Seller'}
              {!loading && <Store size={18} />}
            </button>
          </form>

          {/* Sign In Link */}
          <p className="text-center mt-8 text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 hover:text-blue-700 font-semibold">
              Sign in
            </Link>
          </p>
        </div>

        {/* Trust Badge */}
        <p className="text-center text-gray-600 text-sm mt-6">
          🔒 Your data is secure and encrypted
        </p>

        {/* Seller Registration Modal */}
        {showSellerModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-96 overflow-y-auto">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <Store className="text-green-600" size={28} />
                  <h2 className="text-2xl font-bold text-gray-900">Seller Registration</h2>
                </div>
                <button
                  onClick={() => setShowSellerModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSellerSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Business Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Business Name *
                    </label>
                    <input
                      type="text"
                      name="businessName"
                      placeholder="Your Business Name"
                      value={sellerData.businessName}
                      onChange={handleSellerChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                        sellerErrors.businessName ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {sellerErrors.businessName && (
                      <p className="mt-1 text-xs text-red-600">{sellerErrors.businessName}</p>
                    )}
                  </div>

                  {/* Business Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Business Phone *
                    </label>
                    <input
                      type="tel"
                      name="businessPhone"
                      placeholder="Your Business Phone"
                      value={sellerData.businessPhone}
                      onChange={handleSellerChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                        sellerErrors.businessPhone ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {sellerErrors.businessPhone && (
                      <p className="mt-1 text-xs text-red-600">{sellerErrors.businessPhone}</p>
                    )}
                  </div>

                  {/* Business Website */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Business Website
                    </label>
                    <input
                      type="url"
                      name="businessWebsite"
                      placeholder="https://yourbusiness.com"
                      value={sellerData.businessWebsite}
                      onChange={handleSellerChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                    />
                  </div>

                  {/* Bank Code */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Bank Code *
                    </label>
                    <input
                      type="text"
                      name="bankCode"
                      placeholder="Bank Code"
                      value={sellerData.bankCode}
                      onChange={handleSellerChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                        sellerErrors.bankCode ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {sellerErrors.bankCode && (
                      <p className="mt-1 text-xs text-red-600">{sellerErrors.bankCode}</p>
                    )}
                  </div>
                </div>

                {/* Business Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Business Description *
                  </label>
                  <textarea
                    name="businessDescription"
                    placeholder="Describe your business and what you sell"
                    value={sellerData.businessDescription}
                    onChange={handleSellerChange}
                    rows={3}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                      sellerErrors.businessDescription ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {sellerErrors.businessDescription && (
                    <p className="mt-1 text-xs text-red-600">{sellerErrors.businessDescription}</p>
                  )}
                </div>

                {/* Address Section */}
                <div className="border-t border-gray-200 pt-4">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Business Address</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Street *</label>
                      <input
                        type="text"
                        name="address.street"
                        placeholder="Street Address"
                        value={sellerData.businessAddress.street}
                        onChange={handleSellerChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                          sellerErrors.street ? 'border-red-500' : 'border-gray-300'
                        }`}
                      />
                      {sellerErrors.street && <p className="mt-1 text-xs text-red-600">{sellerErrors.street}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">City *</label>
                      <input
                        type="text"
                        name="address.city"
                        placeholder="City"
                        value={sellerData.businessAddress.city}
                        onChange={handleSellerChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                          sellerErrors.city ? 'border-red-500' : 'border-gray-300'
                        }`}
                      />
                      {sellerErrors.city && <p className="mt-1 text-xs text-red-600">{sellerErrors.city}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">State *</label>
                      <input
                        type="text"
                        name="address.state"
                        placeholder="State"
                        value={sellerData.businessAddress.state}
                        onChange={handleSellerChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                          sellerErrors.state ? 'border-red-500' : 'border-gray-300'
                        }`}
                      />
                      {sellerErrors.state && <p className="mt-1 text-xs text-red-600">{sellerErrors.state}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Zip Code *</label>
                      <input
                        type="text"
                        name="address.zipCode"
                        placeholder="Zip Code"
                        value={sellerData.businessAddress.zipCode}
                        onChange={handleSellerChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                          sellerErrors.zipCode ? 'border-red-500' : 'border-gray-300'
                        }`}
                      />
                      {sellerErrors.zipCode && <p className="mt-1 text-xs text-red-600">{sellerErrors.zipCode}</p>}
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium text-gray-700 mb-1">Country *</label>
                      <input
                        type="text"
                        name="address.country"
                        placeholder="Country"
                        value={sellerData.businessAddress.country}
                        onChange={handleSellerChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                          sellerErrors.country ? 'border-red-500' : 'border-gray-300'
                        }`}
                      />
                      {sellerErrors.country && <p className="mt-1 text-xs text-red-600">{sellerErrors.country}</p>}
                    </div>
                  </div>
                </div>

                {/* Bank Details Section */}
                <div className="border-t border-gray-200 pt-4">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Bank Details</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Account Name *
                      </label>
                      <input
                        type="text"
                        name="bankAccountName"
                        placeholder="Bank Account Name"
                        value={sellerData.bankAccountName}
                        onChange={handleSellerChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                          sellerErrors.bankAccountName ? 'border-red-500' : 'border-gray-300'
                        }`}
                      />
                      {sellerErrors.bankAccountName && (
                        <p className="mt-1 text-xs text-red-600">{sellerErrors.bankAccountName}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Account Number *
                      </label>
                      <input
                        type="text"
                        name="bankAccountNumber"
                        placeholder="Bank Account Number"
                        value={sellerData.bankAccountNumber}
                        onChange={handleSellerChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                          sellerErrors.bankAccountNumber ? 'border-red-500' : 'border-gray-300'
                        }`}
                      />
                      {sellerErrors.bankAccountNumber && (
                        <p className="mt-1 text-xs text-red-600">{sellerErrors.bankAccountNumber}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Modal Actions */}
                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => {
                      setShowSellerModal(false);
                      navigate('/login');
                    }}
                    className="flex-1 py-2 px-4 bg-gray-300 text-gray-800 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
                  >
                    Skip for Now
                  </button>
                  <button
                    type="submit"
                    disabled={sellerLoading}
                    className="flex-1 py-2 px-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {sellerLoading ? 'Submitting...' : 'Submit Application'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}