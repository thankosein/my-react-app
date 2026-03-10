import React, { useState } from 'react';
import { TransactionService } from '../../services/TransactionService';
import { useService } from '../../hooks/useService';
import TransactionForm from './TransactionForm';
import TransactionList from './TransactionList';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import { Plus } from 'lucide-react';

export default function TransactionManager() {
  const service = useService(TransactionService);
  const transactions = service.getAll();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSave = (formData) => {
    const result = TransactionService.addTransaction(formData);
    if (result.success) {
      setIsModalOpen(false);
    } else {
      alert(result.error);
    }
  };

  return (
    <div className="d-flex flex-column gap-2">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h6 className="text-muted small m-0">Recent Activity</h6>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <div className="d-flex align-items-center gap-1">
            <Plus size={14} />
            <span>Add New Transaction</span>
          </div>
        </Button>
      </div>

      <TransactionList 
        transactions={transactions} 
        onDelete={service.remove} 
      />

      <Modal 
        title="New Transaction Entry" 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
      >
        <TransactionForm onSave={handleSave} onCancel={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
}