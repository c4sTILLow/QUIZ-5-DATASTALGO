import React, { useState } from 'react';

const FormComponent = ({ 
  fields, 
  onSubmit, 
  submitText, 
  loading,
  title,
  subtitle 
}) => {
  const [formData, setFormData] = useState(
    fields.reduce((acc, field) => ({ ...acc, [field.name]: '' }), {})
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="w-full max-w-md p-8 bg-dark-100 rounded-2xl border border-gray-800 shadow-2xl">
      {title && (
        <h1 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-primary-400 to-pink-500 bg-clip-text text-transparent">
          {title}
        </h1>
      )}
      {subtitle && (
        <p className="text-gray-400 text-center mb-8">{subtitle}</p>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-5">
        {fields.map((field) => (
          <div key={field.name} className="space-y-2">
            <label 
              htmlFor={field.name} 
              className="block text-sm font-medium text-gray-300"
            >
              {field.label}
            </label>
            <input
              type={field.type || 'text'}
              id={field.name}
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder}
              required={field.required}
              className="input-field"
              autoComplete={field.autoComplete}
            />
          </div>
        ))}
        
        <button 
          type="submit" 
          className="btn-primary w-full flex items-center justify-center gap-2 mt-6"
          disabled={loading}
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Processing...</span>
            </>
          ) : (
            submitText
          )}
        </button>
      </form>
    </div>
  );
};

export default FormComponent;
