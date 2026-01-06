import React, { useState, useEffect } from 'react';
import { MoreVertical, Pencil, Trash2, X } from 'lucide-react';
import type { User } from '../../../types';
import { COLORS } from '../../../constants/color';

interface ManageUsersTableProps {
  users: User[];
  onBack: () => void;
  onEdit?: (user: User) => void;
  onDelete?: (userId: string) => void;
}

export const UsersList: React.FC<ManageUsersTableProps> = ({
  users,
  onBack,
  onEdit,
  onDelete,
}) => {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [menuStyle, setMenuStyle] = useState<{ top: number; left: number } | null>(null);

  // Close menu when scrolling
  useEffect(() => {
    const handleScroll = () => setOpenMenuId(null);
    window.addEventListener('scroll', handleScroll, true);
    return () => window.removeEventListener('scroll', handleScroll, true);
  }, []);

  const toggleMenu = (userId: string, event: React.MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();

    if (openMenuId === userId) {
      setOpenMenuId(null);
      return;
    }

    const spaceBelow = window.innerHeight - rect.bottom;
    const top = spaceBelow < 150 ? rect.top - 90 : rect.bottom; 
    const left = rect.right - 140; 

    setMenuStyle({ top, left });
    setOpenMenuId(userId);
  };

  const handleEdit = (user: User) => {
    setOpenMenuId(null);
    if (onEdit) {
      onEdit(user);
    } else {
      console.log('Edit user:', user);
    }
  };

  const handleDeleteClick = (userId: string) => {
    setOpenMenuId(null);
    setDeleteConfirmId(userId);
  };

  const handleDeleteConfirm = (userId: string) => {
    if (onDelete) {
      onDelete(userId);
    } else {
      console.log('Delete user:', userId);
    }
    setDeleteConfirmId(null);
  };

  const handleDeleteCancel = () => {
    setDeleteConfirmId(null);
  };

  return (
    <div className="p-2 bg-gray-50 min-h-screen">
      <div className="-mx-6 -mt-6 px-6 py-3 mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">User Management</h1>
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
              <th className="px-4 py-3 text-left text-sm font-semibold">Target</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Status</th>
              <th className="px-4 py-3 text-center text-sm font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {users.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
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
                    <span
                      className={`px-2.5 py-1 rounded text-xs font-medium ${
                        user.role === 'Admin'
                          ? 'bg-indigo-100 text-indigo-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-sm text-gray-700">
                    {typeof user.salesTarget?.monthlyTarget === 'number'
                      ? user.salesTarget.monthlyTarget.toLocaleString('en-US', {
                          style: 'currency',
                          currency: 'USD',
                          maximumFractionDigits: 0,
                        })
                      : '-'}
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={`px-2.5 py-1 rounded text-xs font-medium ${
                        user.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-center relative">
                    <button
                      onClick={(e) => toggleMenu(user.id, e)}
                      className="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-100 transition-colors"
                    >
                      <MoreVertical size={18} />
                    </button>

                    {/* Dropdown Menu */}
                    {openMenuId === user.id && menuStyle && (
                      <>
                        {/* Backdrop */}
                        <div
                          className="fixed inset-0 z-10"
                          onClick={() => setOpenMenuId(null)}
                        />

                        {/* Menu */}
                        <div
                          className="fixed z-20 w-40 bg-white rounded-lg shadow-lg border border-gray-200 py-1"
                          style={{ top: menuStyle.top, left: menuStyle.left }}
                        >
                          <button
                            onClick={() => handleEdit(user)}
                            className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                          >
                            <Pencil size={14} />
                            Edit User
                          </button>
                          <button
                            onClick={() => handleDeleteClick(user.id)}
                            className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                          >
                            <Trash2 size={14} />
                            Delete User
                          </button>
                        </div>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Trash2 size={20} className="text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Delete User</h3>
                <p className="text-sm text-gray-600">
                  Are you sure you want to delete this user? This action cannot be undone.
                </p>
              </div>
              <button
                onClick={handleDeleteCancel}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={handleDeleteCancel}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteConfirm(deleteConfirmId)}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
