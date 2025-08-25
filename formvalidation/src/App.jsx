import { useState } from "react";
import "./App.css"; // <-- important

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    dob: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.firstName) newErrors.firstName = "First name is required";
    if (!formData.lastName) newErrors.lastName = "Last name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.phone) newErrors.phone = "Phone number is required";
    if (!formData.country) newErrors.country = "Please select a country";
    if (!formData.dob) newErrors.dob = "Date of birth is required";
    if (!formData.password) newErrors.password = "Password is required";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    if (!formData.terms)
      newErrors.terms = "You must agree to terms and conditions";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      alert("Form submitted successfully!");
    }
  };

  return (
    <div className="app-container">
      <div className="form-wrapper">
        <h2 className="form-title">Create Account</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          {/* first name */}
          <div>
            <label className="form-label">First Name *</label>
            <input
              type="text"
              name="firstName"
              className="form-input"
              value={formData.firstName}
              onChange={handleChange}
            />
            {errors.firstName && (
              <p className="error-message">{errors.firstName}</p>
            )}
          </div>

          {/* last name */}
          <div>
            <label className="form-label">Last Name *</label>
            <input
              type="text"
              name="lastName"
              className="form-input"
              value={formData.lastName}
              onChange={handleChange}
            />
            {errors.lastName && (
              <p className="error-message">{errors.lastName}</p>
            )}
          </div>

          {/* email */}
          <div>
            <label className="form-label">Email *</label>
            <input
              type="email"
              name="email"
              className="form-input"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && (
              <p className="error-message">{errors.email}</p>
            )}
          </div>

          {/* phone */}
          <div>
            <label className="form-label">Phone *</label>
            <input
              type="text"
              name="phone"
              className="form-input"
              value={formData.phone}
              onChange={handleChange}
            />
            {errors.phone && (
              <p className="error-message">{errors.phone}</p>
            )}
          </div>

          {/* country */}
          <div>
            <label className="form-label">Country *</label>
            <select
              name="country"
              className="form-input"
              value={formData.country}
              onChange={handleChange}
            >
              <option value="">Select...</option>
              <option value="usa">USA</option>
              <option value="india">India</option>
              <option value="uk">UK</option>
            </select>
            {errors.country && (
              <p className="error-message">{errors.country}</p>
            )}
          </div>

          {/* dob */}
          <div>
            <label className="form-label">Date of Birth *</label>
            <input
              type="date"
              name="dob"
              className="form-input"
              value={formData.dob}
              onChange={handleChange}
            />
            {errors.dob && (
              <p className="error-message">{errors.dob}</p>
            )}
          </div>

          {/* password */}
          <div>
            <label className="form-label">Password *</label>
            <input
              type="password"
              name="password"
              className="form-input"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && (
              <p className="error-message">{errors.password}</p>
            )}
          </div>

          {/* confirm password */}
          <div>
            <label className="form-label">Confirm Password *</label>
            <input
              type="password"
              name="confirmPassword"
              className="form-input"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && (
              <p className="error-message">{errors.confirmPassword}</p>
            )}
          </div>

          {/* terms */}
          <div className="terms-container">
            <label className="terms-label">
              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
                className="terms-checkbox"
              />
              I agree to Terms & Conditions
            </label>
            {errors.terms && (
              <p className="error-message">{errors.terms}</p>
            )}
          </div>

          {/* submit */}
          <div className="submit-container">
            <button type="submit" className="submit-button">
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;