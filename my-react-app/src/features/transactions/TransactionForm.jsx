import React, { useState } from 'react';
// 1. Swap Contexts for Services
import { TypeService } from '../../services/TypeService';
import { CategoryService } from '../../services/CategoryService';
import { useService } from '../../hooks/useService';

import { TransactionModel, validateTransaction } from '../../models/Transaction';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import DateTimePicker from '../../components/ui/DateTimePicker';
import TagSelect from '../../components/ui/TagSelect';
import Button from '../../components/ui/Button';

export default function TransactionForm({ onSave }) {
  // 2. Subscribe to the services needed for the form options
  const typeService = useService(TypeService);
  const catService = useService(CategoryService);

  const types = typeService.getAll();
  const categories = catService.getAll();

  const [formData, setFormData] = useState(TransactionModel());

  // 3. Relational Filtering: Only show categories matching the selected Type
  const filteredCategories = categories.filter(
    c => Number(c.typeId) === Number(formData.typeId)
  );

  const updateField = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value,
      // If Type changes (e.g., Income to Expense), clear selected categories
      ...(name === 'typeId' ? { categoryIds: [] } : {}) 
    }));
  };

  const toggleCategory = (id) => {
    const idNum = Number(id);
    setFormData(prev => ({
      ...prev,
      categoryIds: prev.categoryIds.includes(idNum)
        ? prev.categoryIds.filter(i => i !== idNum)
        : [...prev.categoryIds, idNum]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // The Manager/Service handles the actual saving logic, 
    // but we can still validate the model here for immediate UI feedback.
    const check = validateTransaction(formData);
    if (!check.isValid) return alert(check.error);
    
    onSave(formData);
    
    // Reset form after successful save
    setFormData(TransactionModel());
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 border bg-white mb-3 shadow-sm">
      <div className="row g-2 align-items-end">
        <div className="col-md-4">
          <DateTimePicker 
            label="Date" 
            type="date"  // Only shows the Date picker, no time!
            value={formData.date} 
            onChange={e => updateField('date', e.target.value)} 
          />
        </div>
        <div className="col-md-4">
          <Select 
            label="Type" 
            value={formData.typeId} 
            options={types} 
            onChange={e => updateField('typeId', e.target.value)} 
          />
        </div> 
        <div className="col-md-4">
          <Input 
            label="Amount" 
            type="number" 
            value={formData.amount} 
            onChange={e => updateField('amount', e.target.value)} 
          />
        </div>               
      </div>

      <div className="mt-3">
        <TagSelect 
          label="Categories" 
          options={filteredCategories} 
          selectedIds={formData.categoryIds} 
          onToggle={toggleCategory} 
        />
      </div>

      <div className="mt-2">
        <Input 
          label="Remark" 
          value={formData.remark} 
          onChange={e => updateField('remark', e.target.value)} 
        />
      </div>

      <div className="mt-3 d-flex justify-content-end">
        <Button type="submit">Save Transaction</Button>
      </div>
    </form>
  );
}