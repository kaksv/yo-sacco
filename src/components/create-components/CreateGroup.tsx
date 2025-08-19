import React, { useState } from 'react';
import { X, Users, Calendar, DollarSign, FileText } from 'lucide-react';
import { addDays, format } from 'date-fns';
// import { stellarService } from '../services/stellar';

interface CreateGroupProps {
    // walletAddress: string;
    onClose: () => void;
    onSuccess: () => void;
  }

  export const CreateGroup: React.FC<CreateGroupProps> = ({ 
    // walletAddress, 
    onClose, 
    onSuccess 
  }) => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        targetAmount: '',
        deadline: format(addDays(new Date(), 60), 'yyyy-MM-dd')
      });
      const [isSubmitting, setIsSubmitting] = useState(false);
      const [errors, setErrors] = useState<{ [key: string]: string }>({});

      const validateForm = () => {
        const newErrors: { [key: string]: string } = {};
    
        if (!formData.name.trim()) {
          newErrors.name = 'Group name is required';
        }
    
        if (!formData.description.trim()) {
          newErrors.description = 'Description is required';
        }
    
        const amount = parseFloat(formData.targetAmount);
        if (!amount || amount <= 0) {
          newErrors.targetAmount = 'Please enter a valid target amount';
        }
    
        const deadline = new Date(formData.deadline);
        if (deadline <= new Date()) {
          newErrors.deadline = 'Deadline must be in the future';
        }
    
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
      };

      const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!validateForm()) return;
    
        setIsSubmitting(true);
        try {
          const deadline = Math.floor(new Date(formData.deadline).getTime() / 1000);
        //   const result = await stellarService.createGroupSavings(
        //     walletAddress,
        //     formData.name,
        //     formData.description,
        //     parseFloat(formData.targetAmount),
        //     deadline
        //   );
    
        //   if (result.success) {
        //     onSuccess();
        //     onClose();
        //   } else {
        //     alert('Failed to create group: ' + result.error);
        //   }
        } catch (error) {
          console.error('Failed to create group:', error);
          alert('Failed to create group');
        } finally {
          setIsSubmitting(false);
        }
      };

      const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        
        // Clear error when user starts typing
        if (errors[name]) {
          setErrors(prev => ({ ...prev, [name]: '' }));
        }
      };

      return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <Users className="h-6 w-6 text-purple-600" />
              <h2 className="text-xl font-semibold text-gray-900">Create Group Savings</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Group Name *
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                  errors.name ? 'border-red-300' : ''
                }`}
                placeholder="e.g., Team Vacation Fund"
              />
            </div>
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                errors.description ? 'border-red-300' : ''
              }`}
              placeholder="Describe the group savings purpose..."
            />
            {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
          </div>

          <div>
            <label htmlFor="targetAmount" className="block text-sm font-medium text-gray-700 mb-2">
              Target Amount (XLM) *
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="number"
                id="targetAmount"
                name="targetAmount"
                value={formData.targetAmount}
                onChange={handleChange}
                step="0.01"
                min="0"
                className={`w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                  errors.targetAmount ? 'border-red-300' : ''
                }`}
                placeholder="0.00"
              />
            </div>
            {errors.targetAmount && <p className="mt-1 text-sm text-red-600">{errors.targetAmount}</p>}
          </div>

          <div>
            <label htmlFor="deadline" className="block text-sm font-medium text-gray-700 mb-2">
              Deadline *
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="date"
                id="deadline"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                min={format(addDays(new Date(), 1), 'yyyy-MM-dd')}
                className={`w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                  errors.deadline ? 'border-red-300' : ''
                }`}
              />
            </div>
            {errors.deadline && <p className="mt-1 text-sm text-red-600">{errors.deadline}</p>}
          </div>

          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-purple-800 mb-2">Group Savings Rules:</h3>
            <ul className="text-sm text-purple-700 space-y-1">
              <li>• Anyone can join and contribute</li>
              <li>• Funds distributed proportionally to contributions</li>
              <li>• Success: 1% fee, Failure: 5% penalty</li>
              <li>• Share the group ID with others to invite them</li>
            </ul>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Creating...' : 'Create Group'}
            </button>
          </div>
        </form>
        </div>
        </div>
      );
  }