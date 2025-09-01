import React from 'react';

interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  required = false,
  children,
  className = '',
}) => {
  return (
    <div className={`space-y-1 ${className}`}>
      <label className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input: React.FC<InputProps> = ({
  className = '',
  error = false,
  ...props
}) => {
  return (
    <input
      className={`
        block w-full rounded-md border px-3 py-2 text-sm
        placeholder-gray-400 shadow-sm
        focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500
        disabled:bg-gray-50 disabled:text-gray-500
        transition-colors duration-200
        ${error 
          ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
          : 'border-gray-300'
        }
        ${className}
      `}
      {...props}
    />
  );
};

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea: React.FC<TextareaProps> = ({
  className = '',
  error = false,
  ...props
}) => {
  return (
    <textarea
      className={`
        block w-full rounded-md border px-3 py-2 text-sm
        placeholder-gray-400 shadow-sm resize-vertical
        focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500
        disabled:bg-gray-50 disabled:text-gray-500
        transition-colors duration-200
        ${error 
          ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
          : 'border-gray-300'
        }
        ${className}
      `}
      {...props}
    />
  );
};

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
  options: { value: string; label: string }[];
}

export const Select: React.FC<SelectProps> = ({
  className = '',
  error = false,
  options,
  ...props
}) => {
  return (
    <select
      className={`
        block w-full rounded-md border px-3 py-2 text-sm
        shadow-sm bg-white
        focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500
        disabled:bg-gray-50 disabled:text-gray-500
        transition-colors duration-200
        ${error 
          ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
          : 'border-gray-300'
        }
        ${className}
      `}
      {...props}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};