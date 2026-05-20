import React, { useRef, useEffect } from 'react';

/**
 * Premium 6-digit OTP passcode validation boxes
 */
const OTPInput = ({ value = '', onChange, length = 6, error, disabled = false }) => {
  const inputRefs = useRef([]);

  // Bootstrap empty array representing inputs
  const otpArray = Array(length).fill('');
  
  // Fill array with characters from the value string
  for (let i = 0; i < value.length && i < length; i++) {
    otpArray[i] = value[i];
  }

  // Sync focus on mount or code clears
  useEffect(() => {
    if (inputRefs.current[0] && !value) {
      inputRefs.current[0].focus();
    }
  }, [value]);

  const handleChange = (e, index) => {
    const val = e.target.value;
    const digit = val.replace(/\D/g, '').slice(-1); // Retain only the last entered digit

    const updatedOtp = [...otpArray];
    updatedOtp[index] = digit;
    
    const combined = updatedOtp.join('');
    onChange(combined);

    // Auto-focus next input slot if a value was entered
    if (digit && index < length - 1 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    // Focus previous input slot on Backspace key if slot is empty
    if (e.key === 'Backspace') {
      if (!otpArray[index] && index > 0 && inputRefs.current[index - 1]) {
        inputRefs.current[index - 1].focus();
        
        const updatedOtp = [...otpArray];
        updatedOtp[index - 1] = '';
        onChange(updatedOtp.join(''));
      } else {
        const updatedOtp = [...otpArray];
        updatedOtp[index] = '';
        onChange(updatedOtp.join(''));
      }
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text');
    const cleaned = pasteData.replace(/\D/g, '').slice(0, length);
    
    onChange(cleaned);
    
    // Auto-focus the last populated or final input box
    const focusIndex = Math.min(cleaned.length, length - 1);
    if (inputRefs.current[focusIndex]) {
      inputRefs.current[focusIndex].focus();
    }
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 text-center mb-4">
        Enter 6-Digit OTP Verification Code
      </label>
      
      <div 
        className="flex items-center justify-between gap-2 max-w-sm mx-auto"
        onPaste={handlePaste}
      >
        {otpArray.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            disabled={disabled}
            className={`w-12 h-14 text-center bg-slate-50/50 dark:bg-slate-900/50 border-2 ${
              error 
                ? 'border-rose-500 focus:ring-rose-500/20' 
                : 'border-slate-200 dark:border-slate-800 focus:border-teal-500 focus:ring-teal-500/20'
            } rounded-xl text-xl font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-4 transition-all duration-200 disabled:opacity-50`}
          />
        ))}
      </div>

      {error && (
        <p className="mt-3 text-sm font-medium text-rose-500 dark:text-rose-400 text-center">
          {error}
        </p>
      )}
    </div>
  );
};

export default OTPInput;
export { OTPInput };
