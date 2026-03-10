import React, { useState, useRef, useEffect, useMemo } from 'react';
import { X } from 'lucide-react';

const TagSelect = ({ label, options = [], selectedIds = [], onToggle }) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const filtered = useMemo(() => {
    return options.filter(opt => 
      opt.name.toLowerCase().includes(query.toLowerCase()) && 
      !selectedIds.includes(opt.id)
    );
  }, [options, query, selectedIds]);

  useEffect(() => { setActiveIndex(0); }, [filtered.length]);

  useEffect(() => {
    const clickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', clickOutside);
    return () => document.removeEventListener('mousedown', clickOutside);
  }, []);

  const handleSelect = (opt) => {
    if (!opt) return;
    onToggle(opt.id);
    setQuery('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Backspace' && query === '' && selectedIds.length > 0) {
      onToggle(selectedIds[selectedIds.length - 1]);
    }
    if (isOpen && filtered.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(prev => (prev + 1) % filtered.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(prev => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault();
        handleSelect(filtered[activeIndex]);
      }
    }
  };

  return (
    <div className="mb-2 position-relative" ref={containerRef}>
      {label && <label className="small fw-bold text-muted d-block mb-0" style={{ fontSize: '10px' }}>{label}</label>}
      <div 
        className={`d-flex flex-wrap gap-1 border p-1 bg-white align-items-center ${isOpen ? 'border-primary' : ''}`}
        style={{ minHeight: '32px', cursor: 'text' }}
        onClick={() => inputRef.current?.focus()}
      >
        {selectedIds.map(id => {
          const item = options.find(o => o.id === id);
          return (
            <span key={id} className="badge bg-primary d-flex align-items-center gap-1 rounded-0" style={{ fontSize: '10px' }}>
              {item?.name}
              <X size={10} style={{ cursor: 'pointer' }} onClick={(e) => { e.stopPropagation(); onToggle(id); }} />
            </span>
          );
        })}
        <input 
          ref={inputRef}
          type="text"
          className="border-0 flex-grow-1"
          style={{ fontSize: '12px', outline: 'none', height: '20px' }}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setIsOpen(true); }}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsOpen(true)}
          placeholder={selectedIds.length === 0 ? "Search..." : ""}
        />
      </div>
      {isOpen && filtered.length > 0 && (
        <div className="position-absolute w-100 border bg-white shadow" style={{ zIndex: 1050, maxHeight: '150px', overflowY: 'auto' }}>
          {filtered.map((opt, i) => (
            <div 
              key={opt.id}
              className={`px-2 py-1 ${i === activeIndex ? 'bg-primary text-white' : ''}`}
              style={{ fontSize: '12px', cursor: 'pointer' }}
              onMouseEnter={() => setActiveIndex(i)}
              onMouseDown={(e) => { e.preventDefault(); handleSelect(opt); }}
            >
              {opt.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TagSelect;