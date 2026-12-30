/**
 * CustomSelect Component
 * 
 * A custom dropdown component with full styling control to fix browser-specific
 * rendering issues like uneven borders in the dropdown list.
 */

import { useState, useRef, useEffect, useMemo, useCallback } from 'react';

interface CustomSelectProps<T extends string> {
  value: T;
  options: { value: T; label: string; disabled?: boolean }[];
  onChange: (value: T) => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  filterable?: boolean;
  filterPlaceholder?: string;
}

export function CustomSelect<T extends string>({
  value,
  options,
  onChange,
  size = 'sm',
  className = '',
  disabled = false,
  filterable = false,
  filterPlaceholder = 'Filter…',
}: CustomSelectProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [filterQuery, setFilterQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

  // Derive selected option from props (controlled component pattern)
  const selectedOption = useMemo(
    () => options.find(opt => opt.value === value) || options[0] || null,
    [value, options]
  );
  const dropdownRef = useRef<HTMLDivElement>(null);
  const filterInputRef = useRef<HTMLInputElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base',
  };

  const filteredOptions = useMemo(() => {
    if (!filterable || !filterQuery.trim()) return options;
    const query = filterQuery.toLowerCase();
    return options.filter(opt => opt.label.toLowerCase().includes(query));
  }, [options, filterable, filterQuery]);

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
    setFilterQuery('');
    setHighlightedIndex(-1);
  }, []);

  const handleSelect = useCallback((option: { value: T; label: string }) => {
    onChange(option.value);
    closeDropdown();
  }, [onChange, closeDropdown]);

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
      closeDropdown();
    }
  }, [closeDropdown]);

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [handleClickOutside]);

  useEffect(() => {
    if (isOpen && filterable) {
      filterInputRef.current?.focus();
    }
  }, [isOpen, filterable]);

  // Handle keyboard navigation
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isOpen) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex(prev => {
          const filtered = filteredOptions;
          if (filtered.length === 0) return -1;
          return prev < filtered.length - 1 ? prev + 1 : 0; // Wrap around
        });
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => {
          const filtered = filteredOptions;
          if (filtered.length === 0) return -1;
          return prev > 0 ? prev - 1 : filtered.length - 1; // Wrap around
        });
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0 && highlightedIndex < filteredOptions.length) {
          const option = filteredOptions[highlightedIndex];
          if (!option.disabled) {
            onChange(option.value);
            closeDropdown();
          }
        }
        break;
      case 'Escape':
        e.preventDefault();
        closeDropdown();
        break;
      case 'Home':
        e.preventDefault();
        setHighlightedIndex(0);
        break;
      case 'End':
        e.preventDefault();
        setHighlightedIndex(filteredOptions.length - 1);
        break;
    }
  }, [isOpen, highlightedIndex, filteredOptions, onChange, closeDropdown]);

  useEffect(() => {
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, handleKeyDown]);

  // Update highlighted index when filtered options change
  useEffect(() => {
    if (highlightedIndex >= filteredOptions.length) {
      setHighlightedIndex(filteredOptions.length - 1);
    }
  }, [filteredOptions.length, highlightedIndex]);

  const selectedLabel = selectedOption ? selectedOption.label : options[0]?.label || '';

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        type="button"
        className={`w-full flex items-center justify-between bg-gradient-subtle border border-k8s-border rounded-lg text-k8s-text 
                   focus:outline-none focus:ring-2 focus:ring-k8s-blue/40 transition-all shadow-soft ${sizeClasses[size]}
                   ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:border-k8s-link/30 hover-lift'}`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        disabled={disabled}
      >
        <span className="truncate">{selectedLabel}</span>
        <svg 
          className={`w-4 h-4 ml-2 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-k8s-surface/90 backdrop-blur-lg border border-k8s-border rounded-lg shadow-xl shadow-black/10 overflow-hidden animate-[fadeIn_0.15s_ease-out]">
          {filterable && (
            <div className="p-2 border-b border-k8s-border/60">
              <input
                ref={filterInputRef}
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') closeDropdown();
                }}
                placeholder={filterPlaceholder}
                aria-label={filterPlaceholder}
                className="w-full bg-gradient-subtle border border-k8s-border rounded-md px-2.5 py-1.5 text-sm text-k8s-text
                           placeholder:text-k8s-muted/50 focus:outline-none focus:ring-2 focus:ring-k8s-blue/40"
              />
            </div>
          )}
          <ul
            ref={listboxRef}
            className="max-h-60 overflow-y-auto"
            role="listbox"
            aria-activedescendant={highlightedIndex >= 0 && filteredOptions[highlightedIndex] ? `option-${highlightedIndex}` : undefined}
          >
            {filteredOptions.length === 0 ? (
              <li className="px-3 py-2 text-sm text-k8s-muted">No matches</li>
            ) : (
              filteredOptions.map((option, index) => (
                <li
                  key={option.value}
                  id={`option-${index}`}
                  className={`px-3 py-2 text-sm cursor-pointer transition-all
                             ${option.value === selectedOption?.value
                               ? 'bg-gradient-accent/10 text-k8s-link font-medium border-l-2 border-l-k8s-link'
                               : highlightedIndex === index
                                 ? 'bg-gradient-accent/10 text-k8s-link font-medium border-l-2 border-l-k8s-link'
                                 : 'hover:bg-k8s-border/20 hover:border-l-2 hover:border-l-k8s-link/30 text-k8s-text border-l-2 border-l-transparent'}
                             ${option.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                  onClick={() => !option.disabled && handleSelect(option)}
                  role="option"
                  aria-selected={option.value === selectedOption?.value}
                  aria-disabled={option.disabled}
                >
                  {option.label}
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
