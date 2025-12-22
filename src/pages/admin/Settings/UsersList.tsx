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
      <div className=" -mx-6 -mt-6 px-6 py-3 mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">
            User Management
        </h1>
      </div>

      <button
        onClick={onBack}
        className={`text-sm mb-2 ${COLORS.primary.text} font-medium`}
      >
        ← Back
      </button>

      <div className="bg-white rounded border border-gray-300 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-300">
              <th className="px-4 py-3 text-left text-sm font-semibold">Name</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Login</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Role</th>
              <th className="px-4 py-3 w-10"></th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 ${user.avatarColor} rounded flex items-center justify-center text-white font-semibold text-sm`}
                    >
                      {user.avatar}
                    </div>
                    <span className="text-sm">{user.name}</span>
                  </div>
                </td>

                <td className="px-4 py-3 text-sm">{user.email}</td>

                <td className="px-4 py-3">
                  <span className="px-2.5 py-0.5 rounded text-xs bg-gray-200 text-gray-700">
                    {user.role}
                  </span>
                </td>

                <td className="px-4 py-3 text-right">
                  <button className="text-gray-400 hover:text-gray-600">
                    ⋮
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
