import React from 'react';
import { Phone } from 'lucide-react';

/**
 * Premium, interactive Phone Number input component
 */
const PhoneInput = ({ value, onChange, error, placeholder = 'Enter mobile number', disabled = false }) => {
  
  const handleInputChange = (e) => {
    const rawValue = e.target.value;
    // Strip any non-digit character to ensure only numbers are submitted
    const cleaned = rawValue.replace(/\D/g, '');
    
    // Limit to 10 characters max
    const truncated = cleaned.slice(0, 10);
    
    onChange(truncated);
  };

  // Human-readable formatted string display: XXXXX XXXXX
  const getFormattedValue = () => {
    if (!value) return '';
    if (value.length <= 5) return value;
    return `${value.slice(0, 5)} ${value.slice(5)}`;
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
        Mobile Phone Number
      </label>
      
      <div className="relative rounded-xl shadow-sm">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Phone className="h-5 w-5 text-teal-600 dark:text-teal-500" />
        </div>
        
        <span className="absolute inset-y-0 left-0 pl-12 flex items-center text-slate-500 font-medium text-base select-none border-r border-slate-200 dark:border-slate-700 pr-3 my-2.5">
          +91
        </span>

        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          value={getFormattedValue()}
          onChange={handleInputChange}
          disabled={disabled}
          placeholder={placeholder}
          className={`block w-full pl-28 pr-4 py-3.5 bg-slate-50/50 dark:bg-slate-900/50 border ${
            error 
              ? 'border-rose-500 focus:ring-rose-500 focus:border-rose-500' 
              : 'border-slate-200 dark:border-slate-800 focus:ring-teal-500 focus:border-teal-500'
          } rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 font-semibold text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-opacity-25 transition-all duration-200 disabled:opacity-50`}
        />
      </div>

      {error && (
        <p className="mt-1.5 text-sm font-medium text-rose-500 dark:text-rose-400">
          {error}
        </p>
      )}
    </div>
  );
};

export default PhoneInput;
export { PhoneInput };
