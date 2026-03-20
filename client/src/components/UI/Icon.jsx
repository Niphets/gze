import React, { lazy, Suspense, useMemo } from 'react';
import dynamicIconImports from 'lucide-react/dynamicIconImports';

/**
 * A centralized Icon component that dynamically loads Lucide icons.
 * 
 * @param {string} name - The name of the Lucide icon to render (kebab-case).
 * @param {number} size - The size of the icon (default: 24).
 * @param {number} strokeWidth - The stroke width of the icon (default: 1.5).
 * @param {string} color - The color of the icon (default: 'currentColor').
 * @param {object} props - Additional props passed to the Lucide icon.
 */
const Icon = ({ name, size = 24, strokeWidth = 1.5, color = "currentColor", ...props }) => {
  const LucideIcon = useMemo(() => {
    const importFn = dynamicIconImports[name];
    if (!importFn) {
      console.warn(`Icon "${name}" not found in lucide-react.`);
      return null;
    }
    return lazy(importFn);
  }, [name]);

  if (!LucideIcon) {
    return <div style={{ width: size, height: size }} />;
  }

  return (
    <Suspense fallback={<div style={{ width: size, height: size }} />}>
      <LucideIcon 
        size={size} 
        strokeWidth={strokeWidth} 
        color={color} 
        viewBox="0 0 24 24"
        {...props} 
      />
    </Suspense>
  );
};

export default Icon;
