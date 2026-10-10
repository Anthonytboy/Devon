// ============================================
// IMPORTS - Libraries and dependencies
// ============================================
import React, { useState } from 'react'; // React library and useState hook for state management
import { ToastContainer, toast } from 'react-toastify'; // Toast notifications for success/error messages
import 'react-toastify/dist/ReactToastify.css'; // CSS styling for toast notifications

// ============================================
// INTERFACE - Type definition for form data
// ============================================
// This defines the structure of our form data
// It ensures TypeScript knows what type each field should be
interface FormDataType {
  companyName: string; // Text input for company name
  fullName: string; // Text input for full name
  email: string; // Text input for email address
  companyAddress: string; // Text area for company address
  state: string; // Dropdown selection for state
  phoneNumber: string; // Text input for phone number
  gender: string; // Radio button selection (Male, Female, Other)
  paymentMethods: string[]; // Array of selected payment methods (checkboxes)
  registrationType: string; // Radio button for registration type
  documentTypes: string[]; // Array of selected document types (checkboxes)
  photoUpload: File | null; // File object for uploaded photo, or null if not uploaded
}

const Form = () => {
  // ============================================
  // STATE MANAGEMENT - Using React hooks
  // ============================================

  // formData: Stores all the form field values
  // setFormData: Function to update formData
  // useState<FormDataType>(): Initializes with FormDataType interface
  const [formData, setFormData] = useState<FormDataType>({
    companyName: '', // Initialize as empty string
    fullName: '', // Initialize as empty string
    email: '', // Initialize as empty string
    companyAddress: '', // Initialize as empty string
    state: '', // Initialize as empty string
    phoneNumber: '', // Initialize as empty string
    gender: '', // Initialize as empty string
    paymentMethods: [], // Initialize as empty array
    registrationType: '', // Initialize as empty string
    documentTypes: [], // Initialize as empty array
    photoUpload: null, // Initialize as null (no file chosen yet)
  });

  // errors: Stores validation error messages for each field
  // Object key = field name, value = error message
  const [errors, setErrors] = useState<Record<string, string>>({});

  // isSubmitting: Boolean to track if form is currently being submitted
  // Used to disable button and show "Submitting..." text while processing
  const [isSubmitting, setIsSubmitting] = useState(false);
  // ============================================
  // CONFIGURATION - FormSpree endpoint
  // ============================================
  // Replace 'YOUR_FORM_ID' with your actual FormSpree ID from formspree.io
  // This is where the form data will be sent to
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xnpnzvdg';

  // ============================================
  // DATA OPTIONS - Pre-defined arrays for form fields
  // ============================================

  // Payment method options for checkboxes
  // User can select multiple options
  const paymentMethodOptions = [
    'Credit Card', // Common payment method
    'Debit Card', // Another payment method
    'Bank Transfer', // Direct bank transfer
    'PayPal', // Online payment service
    'Cryptocurrency', // Digital currency option
  ];

  // Registration type options for radio buttons
  // User can select only ONE option
  const registrationTypeOptions = [
    'Individual', // Single person registration
    'Business', // Company/business registration
    'Non-Profit', // Non-profit organization registration
  ];

  // Document type options for checkboxes
  // User can select multiple document types
  const documentTypeOptions = [
    'ID Card', // National ID card
    'Passport', // International passport
    'Driver License', // Driver's license
    'Business License', // Business registration document
    'Tax Certificate', // Tax compliance document
  ];

  // List of all Nigerian states
  // Used in the state dropdown select field
  const statesList = [
    'Lagos',
    'Abuja',
    'Kano',
    'Kaduna',
    'Rivers',
    'Oyo',
    'Enugu',
    'Edo',
    'Katsina',
    'Sokoto',
    'Kebbi',
    'Zamfara',
    'Plateau',
    'Taraba',
    'Bauchi',
    'Gombe',
    'Adamawa',
    'Borno',
    'Yobe',
    'Jigawa',
    'Kogi',
    'Kwara',
    'Osun',
    'Ogun',
    'Ondo',
    'Ekiti',
    'Cross River',
    'Akwa Ibom',
    'Calabar',
    'Bayelsa',
    'Delta',
    'Imo',
    'Abia',
    'Ebonyi',
    'Anambra',
    'Nasarawa',
    'Federal Capital Territory',
  ];

  // ============================================
  // VALIDATION FUNCTION
  // ============================================
  // Checks if all form fields are filled correctly
  // Returns TRUE if form is valid, FALSE if there are errors
  // Also stores error messages in the errors state
  const validateForm = (): boolean => {
    // Create empty errors object to collect validation messages
    const newErrors: Record<string, string> = {};

    // Check Company Name: must not be empty (trim removes whitespace)
    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company Name is required';
    }

    // Check Full Name: must not be empty
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    }

    // Check Email: must not be empty AND must match email format
    // RegEx pattern: checks for format like something@something.something
    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = 'Valid email is required';
    }

    // Check Company Address: must not be empty
    if (!formData.companyAddress.trim()) {
      newErrors.companyAddress = 'Company Address is required';
    }

    // Check State: must be selected (not empty string)
    if (!formData.state) {
      newErrors.state = 'State is required';
    }

    // Check Phone Number: must not be empty AND must be at least 10 digits
    // RegEx pattern: allows +, digits, spaces, hyphens, and parentheses
    if (
      !formData.phoneNumber.trim() ||
      !/^\+?[\d\s-()]{10,}$/.test(formData.phoneNumber)
    ) {
      newErrors.phoneNumber = 'Valid phone number is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ============================================
  // EVENT HANDLERS - Functions that handle user interactions
  // ============================================

  // Handle text input, select dropdown, and textarea changes
  // Called when user types in: Company Name, Full Name, Email, Address, Phone, State
  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target; // Get field name and new value from event

    // Update formData with the new value
    setFormData({
      ...formData, // Keep all existing form data
      [name]: value, // Update only the field that changed
    });

    // Clear error message for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' }); // Remove error message
    }
  };

  // Handle payment method checkboxes
  // Called when user clicks a payment method checkbox
  const handlePaymentMethodChange = (method: string) => {
    // Check if this method is already selected
    const updatedMethods = formData.paymentMethods.includes(method)
      ? // If selected: remove it from array (uncheck)
        formData.paymentMethods.filter((m) => m !== method)
      : // If not selected: add it to array (check)
        [...formData.paymentMethods, method];

    // Update formData with new payment methods array
    setFormData({ ...formData, paymentMethods: updatedMethods });

    // Clear error message for payment methods when user selects one
    if (errors.paymentMethods) {
      setErrors({ ...errors, paymentMethods: '' });
    }
  };

  // Handle document type checkboxes
  // Called when user clicks a document type checkbox
  const handleDocumentTypeChange = (docType: string) => {
    // Check if this document type is already selected
    const updatedDocs = formData.documentTypes.includes(docType)
      ? // If selected: remove it from array (uncheck)
        formData.documentTypes.filter((d) => d !== docType)
      : // If not selected: add it to array (check)
        [...formData.documentTypes, docType];

    // Update formData with new document types array
    setFormData({ ...formData, documentTypes: updatedDocs });

    // Clear error message for document types when user selects one
    if (errors.documentTypes) {
      setErrors({ ...errors, documentTypes: '' });
    }
  };

  // Handle photo file upload
  // Called when user selects a file from the file input
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; // Get the first file from the file input

    if (file) {
      // Only process if a file was selected
      // Update formData with the selected file object
      setFormData({ ...formData, photoUpload: file });

      // Clear error message for photo when user uploads a file
      if (errors.photoUpload) {
        setErrors({ ...errors, photoUpload: '' });
      }
    }
  };

  // ============================================
  // FORM SUBMISSION FUNCTION
  // ============================================
  // Called when user clicks the Submit button
  const handleSubmit = async (e: React.FormEvent) => {
    // Prevent default form submission behavior (page reload)
    e.preventDefault();

    // First, validate the form
    if (!validateForm()) {
      // If validation fails, show error toast message
      toast.error('Please fix all errors before submitting', {
        position: 'top-right', // Show in top right corner
        autoClose: 3000, // Auto-close after 3 seconds
      });
      return; // Stop execution, don't submit
    }

    // Set submitting state to true (button becomes disabled, text changes)
    setIsSubmitting(true);

    try {
      // Create FormData object to handle file uploads
      // Regular JSON can't send files, so we use FormData
      const submitData = new FormData();

      // Add all form fields to the FormData object
      submitData.append('companyName', formData.companyName);
      submitData.append('fullName', formData.fullName);
      submitData.append('email', formData.email);
      submitData.append('companyAddress', formData.companyAddress);
      submitData.append('state', formData.state);
      submitData.append('phoneNumber', formData.phoneNumber);
      submitData.append('gender', formData.gender);
      // Join payment methods array into a string: "Credit Card, PayPal, Bank Transfer"
      submitData.append('paymentMethods', formData.paymentMethods.join(', '));
      submitData.append('registrationType', formData.registrationType);
      // Join document types array into a string
      submitData.append('documentTypes', formData.documentTypes.join(', '));

      // Add the photo file if one was uploaded
      if (formData.photoUpload) {
        submitData.append('photoUpload', formData.photoUpload);
      }

      // Send the form data to FormSpree using fetch
      // fetch is a built-in API for making HTTP requests
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST', // POST method sends data to the server
        body: submitData, // The form data we prepared
        headers: {
          'Accept': 'application/json'
        }
      });

      // Check if the request was successful (status 200-299)
      if (response.ok) {
        // Show success toast message
        toast.success(
          'Form submitted successfully! A confirmation has been sent to your email.',
          {
            position: 'top-right',
            autoClose: 4000, // Show for 4 seconds
          },
        );

        // Reset the form after 4 seconds (give user time to see success message)
        setTimeout(() => {
          setFormData({
            companyName: '',
            fullName: '',
            email: '',
            companyAddress: '',
            state: '',
            phoneNumber: '',
            gender: '',
            paymentMethods: [],
            registrationType: '',
            documentTypes: [],
            photoUpload: null,
          });
          setErrors({}); // Clear all error messages
        }, 4000);
      } else {
        // If request failed, show error message
        toast.error('Failed to submit form. Please try again.', {
          position: 'top-right',
          autoClose: 3000,
        });
      }
    } catch (error) {
      // Catch any unexpected errors (network error, etc.)
      console.error('Form submission error:', error);
      toast.error('An error occurred. Please try again.', {
        position: 'top-right',
        autoClose: 3000,
      });
    } finally {
      // Always run this code after try/catch, whether success or failure
      // Set submitting to false to re-enable the submit button
      setIsSubmitting(false);
    }
  };

  // ============================================
  // JSX MARKUP - The visual form UI
  // ============================================
  // Tailwind CSS is used for styling (class names like bg-, px-, py-, etc.)

  return (
    // Outer wrapper: Full screen background with gradient color
    <div className="min-h-screen bg-[#f4eda3] py-5 px-2">
      {/* ToastContainer: Shows toast notifications at the top-right */}
      <ToastContainer />

      {/* Main form container: White box with shadow and rounded corners */}
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-3 border-2 border-yellow-400">
        {/* Form subtitle */}
        <p className="text-center text-gray-600 mb-8">
          Please fill in all the required information below
        </p>

        {/* The actual form element */}
        <form id="application" onSubmit={handleSubmit} className="space-y-6 ">
          {/* ===== TEXT INPUT FIELDS ===== */}

          {/* Company Name Field */}
          <div>
            {/* Label: Tells user what this field is for */}
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Company Name *
            </label>

            {/* Input field: Where user types company name */}
            <input
              type="text" // Text input type
              name="companyName" // Name must match the key in formData object
              value={formData.companyName} // Current value from state
              onChange={handleInputChange} // Function to call when user types
              placeholder="Enter company name" // Gray text hint
              // Conditional styling: border color changes to red if there's an error
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                errors.companyName ? 'border-red-500' : 'border-gray-300'
              }`}
            />

            {/* Error message: Only shows if companyName has an error */}
            {errors.companyName && (
              <p className="text-red-500 text-sm mt-1">{errors.companyName}</p>
            )}
          </div>

          {/* Full Name Field - Same pattern as Company Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                errors.fullName ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.fullName && (
              <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
            )}
          </div>

          {/* Email Field - Same pattern but with type="email" */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email *
            </label>
            <input
              type="email" // Browser validates email format
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Company Address Field - Uses textarea instead of input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Company Address *
            </label>
            {/* Textarea: Multi-line text input for longer text */}
            <textarea
              name="companyAddress"
              value={formData.companyAddress}
              onChange={handleInputChange}
              placeholder="Enter your company address"
              rows={3} // Height in number of lines
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                errors.companyAddress ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.companyAddress && (
              <p className="text-red-500 text-sm mt-1">
                {errors.companyAddress}
              </p>
            )}
          </div>

          {/* ===== SELECT DROPDOWN FIELD ===== */}

          {/* State Field - Dropdown select */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              State *
            </label>
            {/* Select dropdown: User chooses from predefined list */}
            <select
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                errors.state ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              {/* Default option: Shows when nothing is selected */}
              <option value="">Select a state</option>

              {/* .map() loops through statesList array and creates an option for each */}
              {statesList.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
            {errors.state && (
              <p className="text-red-500 text-sm mt-1">{errors.state}</p>
            )}
          </div>

          {/* Phone Number Field - Similar to other text inputs but type="tel" */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Phone Number *
            </label>
            <input
              type="tel" // Telephone input - shows numeric keyboard on mobile
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              placeholder="Enter your phone number"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                errors.phoneNumber ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.phoneNumber && (
              <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>
            )}
          </div>

          {/* ===== RADIO BUTTON FIELD ===== */}

          {/* Gender Field - Radio buttons (user selects only ONE) */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Gender *
            </label>
            {/* Create radio button for each gender option */}
            <div className="space-y-2">
              {['Male', 'Female', 'Other'].map((option) => (
                <label key={option} className="flex items-center">
                  {/* Radio input: User can select only one option in this group */}
                  <input
                    type="radio" // Radio button type - only one can be selected
                    name="gender" // Same name groups them together
                    value={option}
                    checked={formData.gender === option} // Checked if this value matches state
                    onChange={handleInputChange}
                    className="w-4 h-4 text-indigo-600 cursor-pointer"
                  />
                  {/* Display text for the radio button */}
                  <span className="ml-2 text-gray-700">{option}</span>
                </label>
              ))}
            </div>
            {errors.gender && (
              <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
            )}
          </div>

          {/* ===== CHECKBOX FIELD (MULTIPLE SELECT) ===== */}

          {/* Payment Methods - Checkboxes (user can select MULTIPLE) */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Payment Methods * (Select at least one)
            </label>
            {/* Create checkbox for each payment method */}
            <div className="space-y-2">
              {paymentMethodOptions.map((method) => (
                <label key={method} className="flex items-center">
                  {/* Checkbox: User can select multiple options */}
                  <input
                    type="checkbox" // Checkbox type - multiple can be selected
                    checked={formData.paymentMethods.includes(method)} // Checked if in array
                    onChange={() => handlePaymentMethodChange(method)} // Custom handler
                    className="w-4 h-4 text-indigo-600 rounded cursor-pointer"
                  />
                  {/* Display text for the checkbox */}
                  <span className="ml-2 text-gray-700">{method}</span>
                </label>
              ))}
            </div>
            {errors.paymentMethods && (
              <p className="text-red-500 text-sm mt-1">
                {errors.paymentMethods}
              </p>
            )}
          </div>

          {/* ===== ANOTHER RADIO BUTTON FIELD ===== */}

          {/* Registration Type - Radio buttons (user selects only ONE) */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Type of Registration *
            </label>
            {/* Create radio button for each registration type */}
            <div className="space-y-2">
              {registrationTypeOptions.map((type) => (
                <label key={type} className="flex items-center">
                  <input
                    type="radio"
                    name="registrationType" // Same name groups them
                    value={type}
                    checked={formData.registrationType === type}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-indigo-600 cursor-pointer"
                  />
                  <span className="ml-2 text-gray-700">{type}</span>
                </label>
              ))}
            </div>
            {errors.registrationType && (
              <p className="text-red-500 text-sm mt-1">
                {errors.registrationType}
              </p>
            )}
          </div>

          {/* ===== ANOTHER CHECKBOX FIELD (MULTIPLE SELECT) ===== */}

          {/* Document Types - Checkboxes (user can select MULTIPLE) */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Document Types * (Select at least one)
            </label>
            {/* Create checkbox for each document type */}
            <div className="space-y-2">
              {documentTypeOptions.map((docType) => (
                <label key={docType} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.documentTypes.includes(docType)} // Checked if in array
                    onChange={() => handleDocumentTypeChange(docType)} // Custom handler
                    className="w-4 h-4 text-indigo-600 rounded cursor-pointer"
                  />
                  <span className="ml-2 text-gray-700">{docType}</span>
                </label>
              ))}
            </div>
            {errors.documentTypes && (
              <p className="text-red-500 text-sm mt-1">
                {errors.documentTypes}
              </p>
            )}
          </div>

          {/* ===== FILE UPLOAD FIELD ===== */}

          {/* Photo Upload - File input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Upload Photo *
            </label>
            {/* Upload area with dashed border */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              {/* Hidden file input - styled with custom UI */}
              <input
                type="file" // File upload input
                accept="image/*" // Only accept image files
                onChange={handleFileUpload}
                className="hidden" // Hidden from view
                id="photoInput" // Used by label's htmlFor
              />

              {/* Custom label that triggers file input when clicked */}
              <label htmlFor="photoInput" className="cursor-pointer">
                <div className="text-gray-600">
                  {formData.photoUpload ? (
                    // Show filename if file was selected
                    <p className="text-green-600 font-semibold">
                      ✓ {formData.photoUpload.name}
                    </p>
                  ) : (
                    // Show upload instructions if no file selected
                    <>
                      <p className="text-lg mb-2">📤 Click to upload photo</p>
                      <p className="text-sm text-gray-500">
                        JPG, PNG or GIF (Max 5MB)
                      </p>
                    </>
                  )}
                </div>
              </label>
            </div>
            {errors.photoUpload && (
              <p className="text-red-500 text-sm mt-1">{errors.photoUpload}</p>
            )}
          </div>

          {/* ===== SUBMIT BUTTON ===== */}

          {/* Submit Button - Submits the entire form */}
          <button
            type="submit" // Triggers handleSubmit when clicked
            disabled={isSubmitting} // Button disabled while submitting
            className="w-full bg-yellow-400 hover:bg-yellow-700 disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded-lg transition duration-200 transform hover:scale-105"
          >
            {/* Show different text based on isSubmitting state */}
            {isSubmitting ? 'Submitting...' : 'Submit Form'}
          </button>
        </form>

        {/* ===== FOOTER INFO BOX ===== */}
        {/* Blue info box at bottom with instructions */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
          <p className="text-sm text-gray-700">
            <span className="font-semibold">Note:</span> All fields marked with
            * are required. Please ensure you fill out the form completely
            before submitting.
          </p>
        </div>
      </div>
    </div>
  );
};

// Export the Form component so it can be used in other files
export default Form;
