import React from 'react';
import type { User } from '../../../types';
import { COLORS } from '../../../constants/color';

interface ManageUsersTableProps {
  users: User[];
  onBack: () => void;
}

export const UsersList: React.FC<ManageUsersTableProps> = ({
  users,
  onBack,
}) => {
  return (
    <div className="p-2 bg-gray-50 min-h-screen">
      <div className="-mx-6 -mt-6 px-6 py-3 mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          User Management
        </h1>
        <p className="text-sm text-gray-600">
          {users.length} {users.length === 1 ? 'user' : 'users'} found
        </p>
      </div>

      <button
        onClick={onBack}
        className={`text-sm mb-2 ${COLORS.primary.text} font-medium hover:underline`}
      >
        ← Back
      </button>

      <div className="bg-white rounded border border-gray-300 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-300">
              <th className="px-4 py-3 text-left text-sm font-semibold">Name</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Email</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Role</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Status</th>
              <th className="px-4 py-3 w-10"></th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {users.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                  No users found
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 ${user.avatarColor} rounded flex items-center justify-center text-white font-semibold text-sm`}
                      >
                        {user.avatar}
                      </div>
                      <span className="text-sm font-medium">{user.name}</span>
                    </div>
                  </td>

                  <td className="px-4 py-3 text-sm text-gray-700">{user.email}</td>

                  <td className="px-4 py-3">
                    <span className={`px-2.5 py-1 rounded text-xs font-medium ${
                      user.role === 'Administrator' 
                        ? 'bg-indigo-100 text-indigo-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {user.role}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    <span className={`px-2.5 py-1 rounded text-xs font-medium ${
                      user.isActive 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-right">
                    <button className="text-gray-400 hover:text-gray-600 p-1">
                      ⋮
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};