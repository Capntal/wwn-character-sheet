// src/templates/ComponentTemplate.jsx

/**
 * COMPONENT TEMPLATE - Use this as a starting point for new components
 * 
 * This template provides a consistent structure that makes components easier to:
 * - Read and understand for AI and human developers
 * - Debug and maintain
 * - Test and document
 * - Refactor and extend
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import './ComponentTemplate.css';

/**
 * ComponentTemplate - Brief description of what this component does
 * 
 * @param {Object} props - Component props
 * @param {string} props.requiredProp - Description of required prop
 * @param {function} props.onRequiredCallback - Description of required callback
 * @param {string} [props.optionalProp='default'] - Description of optional prop
 * @param {function} [props.onOptionalCallback] - Description of optional callback
 * @returns {JSX.Element} Component JSX
 */
const ComponentTemplate = ({
  // Required props
  requiredProp,
  onRequiredCallback,
  
  // Optional props with defaults
  optionalProp = 'default',
  onOptionalCallback = null,
  
  // Destructure other props as needed
  ...otherProps
}) => {
  
  // ===== STATE MANAGEMENT =====
  const [localState, setLocalState] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // ===== COMPUTED VALUES =====
  const computedValue = useMemo(() => {
    // Expensive calculations here
    return requiredProp?.someExpensiveOperation || '';
  }, [requiredProp]);
  
  // ===== EVENT HANDLERS =====
  const handleLocalAction = useCallback((value) => {
    setLocalState(value);
    onRequiredCallback?.(value);
  }, [onRequiredCallback]);
  
  const handleAsyncAction = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Async operation here
      const result = await someAsyncOperation();
      onOptionalCallback?.(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [onOptionalCallback]);
  
  // ===== EFFECTS =====
  useEffect(() => {
    // Effect logic here
    // Include cleanup if needed
    return () => {
      // Cleanup logic
    };
  }, [requiredProp]);
  
  // ===== HELPER FUNCTIONS =====
  const formatDisplayValue = (value) => {
    // Local helper functions for rendering
    return value?.toString().toUpperCase() || '';
  };
  
  // ===== RENDER HELPERS =====
  const renderErrorState = () => (
    <div className="error-state">
      <span className="error-message">{error}</span>
      <button onClick={() => setError(null)}>Dismiss</button>
    </div>
  );
  
  const renderLoadingState = () => (
    <div className="loading-state">
      <span>Loading...</span>
    </div>
  );
  
  const renderMainContent = () => (
    <div className="main-content">
      <h3>{formatDisplayValue(requiredProp)}</h3>
      <input
        type="text"
        value={localState}
        onChange={(e) => handleLocalAction(e.target.value)}
        placeholder="Enter value..."
      />
      <button onClick={handleAsyncAction} disabled={isLoading}>
        Trigger Action
      </button>
    </div>
  );
  
  // ===== MAIN RENDER =====
  if (error) return renderErrorState();
  if (isLoading) return renderLoadingState();
  
  return (
    <div className="component-template">
      <div className="component-header">
        <h2>Component Title</h2>
      </div>
      
      <div className="component-body">
        {renderMainContent()}
      </div>
      
      <div className="component-footer">
        <small>Optional footer content</small>
      </div>
    </div>
  );
};

// ===== PROP VALIDATION (if using PropTypes) =====
ComponentTemplate.propTypes = {
  // Define prop types here if using PropTypes library
};

export default ComponentTemplate;

// ===== USAGE EXAMPLES =====
/*
// Basic usage:
<ComponentTemplate
  requiredProp="value"
  onRequiredCallback={(value) => console.log(value)}
/>

// With optional props:
<ComponentTemplate
  requiredProp="value"
  onRequiredCallback={(value) => console.log(value)}
  optionalProp="custom"
  onOptionalCallback={(result) => handleResult(result)}
/>
*/