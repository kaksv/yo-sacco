import React, { useState, useEffect } from 'react';
import { PlusCircle, Target, Users, TrendingUp, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { 
    SavingsGoal, 
    GroupSavings, 
    // WalletState 
} from '../../types/stellar';
// import { stellarService } from '../services/stellar';

interface DashboardProps {
    // wallet: WalletState;
    onCreateGoal: () => void;
    onCreateGroup: () => void;
  }

  export const Dashboard: React.FC<DashboardProps> = ({ 
    // wallet, 
    onCreateGoal, 
    onCreateGroup 
  }) => {
    const [goals, setGoals] = useState<SavingsGoal[]>([]);
    const [groups, setGroups] = useState<GroupSavings[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // if (wallet.isConnected) {
        //   loadUserData();
        // }
      }, []);

    //   const loadUserData = async () => {
    //     setLoading(true);
    //     try {
    //       const [goalsResult, groupsResult] = await Promise.all([
    //         stellarService.getUserGoals(wallet.address),
    //         stellarService.getUserGroups(wallet.address)
    //       ]);
    
    //       if (goalsResult.success) {
    //         setGoals(goalsResult.data);
    //       }
    //       if (groupsResult.success) {
    //         setGroups(groupsResult.data);
    //       }
    //     } catch (error) {
    //       console.error('Failed to load user data:', error);
    //     } finally {
    //       setLoading(false);
    //     }
    //   };

    //   const handleContribution = async (goalId: number, amount: number, isGroup: boolean = false) => {
    //     try {
    //       const result = isGroup 
    //         ? await stellarService.contributeToGroup(wallet.address, goalId, amount)
    //         : await stellarService.contributeToGoal(wallet.address, goalId, amount);
          
    //       if (result.success) {
    //         await loadUserData(); // Refresh data
    //         alert('Contribution successful!');
    //       } else {
    //         alert('Contribution failed: ' + result.error);
    //       }
    //     } catch (error) {
    //       console.error('Contribution error:', error);
    //       alert('Contribution failed');
    //     }
    //   };

    //   const handleClaim = async (id: number, isGroup: boolean = false) => {
    //     try {
    //       const result = isGroup
    //         ? await stellarService.claimGroupSavings(wallet.address, id)
    //         : await stellarService.claimIndividualGoal(wallet.address, id);
          
    //       if (result.success) {
    //         await loadUserData(); // Refresh data
    //         alert('Claim successful!');
    //       } else {
    //         alert('Claim failed: ' + result.error);
    //       }
    //     } catch (error) {
    //       console.error('Claim error:', error);
    //       alert('Claim failed');
    //     }
    //   };

      const getStatusColor = (status: string) => {
        switch (status) {
          case 'completed': return 'text-green-600 bg-green-50';
          case 'expired': return 'text-red-600 bg-red-50';
          case 'claimed': return 'text-blue-600 bg-blue-50';
          default: return 'text-yellow-600 bg-yellow-50';
        }
      };

      const totalSavings = goals.reduce((sum, goal) => sum + goal.currentAmount, 0) +
      groups.reduce((sum, group) => sum + (group.userContribution || 0), 0);

      return (
        <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Savings</p>
              <p className="text-2xl font-bold text-gray-900">
                {/* {totalSavings.toFixed(2)} */}
                120.2
                 XLM</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Individual Goals</p>
              <p className="text-2xl font-bold text-gray-900">
                {/* {goals.length} */}
                4
                </p>
            </div>
            <Target className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Group Savings</p>
              <p className="text-2xl font-bold text-gray-900">
                {/* {groups.length} */}
                10
                </p>
            </div>
            <Users className="h-8 w-8 text-purple-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Wallet Balance</p>
              <p className="text-2xl font-bold text-gray-900">
                {/* {wallet.balance.toFixed(2)}  */}
                40
                XLM</p>
            </div>
            <div className="h-8 w-8 bg-yellow-100 rounded-full flex items-center justify-center">
              <span className="text-yellow-600 font-bold text-sm">XLM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-4">
        <button
          onClick={onCreateGoal}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <PlusCircle size={20} />
          Create Individual Goal
        </button>
        <button
          onClick={onCreateGroup}
          className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Users size={20} />
          Create Group Savings
        </button>
      </div>

      {/* Individual Goals */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Individual Goals</h2>
        {goals.length === 0 ? (
          <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Target className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-gray-600">No individual goals yet. Create your first savings goal!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {goals.map((goal) => (
              <div key={goal.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{goal.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(goal.status)}`}>
                    {goal.status}
                  </span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{goal.description}</p>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium">{goal.progress}%</span>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(goal.progress, 100)}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {goal.currentAmount.toFixed(2)} / {goal.targetAmount.toFixed(2)} XLM
                    </span>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Clock size={12} />
                      <span>{goal.daysRemaining} days</span>
                    </div>
                  </div>
                  
                  <div className="pt-4 space-y-2">
                    {goal.status === 'active' && (
                      <div className="flex gap-2">
                        <input
                          type="number"
                          placeholder="Amount"
                          className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              const amount = parseFloat((e.target as HTMLInputElement).value);
                            //   if (amount > 0) {
                            //     handleContribution(goal.id, amount);
                            //     (e.target as HTMLInputElement).value = '';
                            //   }
                            }
                          }}
                        />
                        <button
                        //   onClick={() => {
                        //     const input = document.querySelector(`input[placeholder="Amount"]`) as HTMLInputElement;
                        //     const amount = parseFloat(input.value);
                        //     if (amount > 0) {
                        //       handleContribution(goal.id, amount);
                        //       input.value = '';
                        //     }
                        //   }}
                          className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                        >
                          Add
                        </button>
                      </div>
                    )}
                    
                    {(goal.status === 'completed' || goal.status === 'expired') && (
                      <button
                        // onClick={() => handleClaim(goal.id)}
                        className="w-full px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Claim Funds
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Group Savings */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Group Savings</h2>
        {groups.length === 0 ? (
          <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Users className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-gray-600">No group savings yet. Join or create a group!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groups.map((group) => (
              <div key={group.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{group.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(group.status)}`}>
                    {group.status}
                  </span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{group.description}</p>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium">{group.progress}%</span>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(group.progress, 100)}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {group.currentAmount.toFixed(2)} / {group.targetAmount.toFixed(2)} XLM
                    </span>
                    <span className="text-gray-600">{group.memberCount} members</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Your contribution:</span>
                    <span className="font-medium">{group.userContribution?.toFixed(2)} XLM</span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-gray-600 text-sm">
                    <Clock size={12} />
                    <span>{group.daysRemaining} days remaining</span>
                  </div>
                  
                  <div className="pt-4 space-y-2">
                    {group.status === 'active' && (
                      <div className="flex gap-2">
                        <input
                          type="number"
                          placeholder="Amount"
                          className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              const amount = parseFloat((e.target as HTMLInputElement).value);
                            //   if (amount > 0) {
                            //     handleContribution(group.id, amount, true);
                            //     (e.target as HTMLInputElement).value = '';
                            //   }
                            }
                          }}
                        />
                        <button
                          onClick={() => {
                            const input = document.querySelector(`input[placeholder="Amount"]`) as HTMLInputElement;
                            const amount = parseFloat(input.value);
                            // if (amount > 0) {
                            //   handleContribution(group.id, amount, true);
                            //   input.value = '';
                            // }
                          }}
                          className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                        >
                          Add
                        </button>
                      </div>
                    )}
                    
                    {(group.status === 'completed' || group.status === 'expired') && (
                      <button
                        // onClick={() => handleClaim(group.id, true)}
                        className="w-full px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
                      >
                        Claim Share
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
      );

  }