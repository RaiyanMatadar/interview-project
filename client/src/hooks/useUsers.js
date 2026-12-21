import { useEffect, useState } from 'react';
import {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
} from '../api/users';

const PAGE_SIZE = 8;

function filterAndSortUsers(users, searchQuery, sortBy) {
  const query = searchQuery.trim().toLowerCase();

  let filteredUsers = users;
  if (query) {
    filteredUsers = users.filter((user) => {
      const matchesName = user.name.toLowerCase().includes(query);
      const matchesEmail = user.email.toLowerCase().includes(query);
      const matchesPhone = user.phone.toLowerCase().includes(query);
      return matchesName || matchesEmail || matchesPhone;
    });
  }

  const sortedUsers = [...filteredUsers];
  sortedUsers.sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    }
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return sortedUsers;
}

export function useUsers(onToast) {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQueryState] = useState('');
  const [sortBy, setSortByState] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);

  async function loadUsers() {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchUsers();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to load users.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  const visibleUsers = filterAndSortUsers(users, searchQuery, sortBy);
  const totalPages = Math.max(1, Math.ceil(visibleUsers.length / PAGE_SIZE));

  // Move back a page if deleting the last item leaves the current page empty
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const paginatedUsers = visibleUsers.slice(startIndex, startIndex + PAGE_SIZE);

  function handleSearchChange(value) {
    setSearchQueryState(value);
    setCurrentPage(1);
  }

  function handleSortChange(value) {
    setSortByState(value);
    setCurrentPage(1);
  }

  async function handleAddUser(userData) {
    setIsSubmitting(true);
    try {
      const createdUser = await createUser(userData);
      setUsers((prevUsers) => [createdUser, ...prevUsers]);
      setCurrentPage(1);
      onToast('User added successfully.', 'success');
      return createdUser;
    } catch (err) {
      onToast(err.message || 'Failed to add user.', 'error');
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleEditUser(id, userData) {
    setIsSubmitting(true);
    try {
      const updatedUser = await updateUser(id, userData);
      setUsers((prevUsers) =>
        prevUsers.map((user) => (user.id === id ? updatedUser : user))
      );
      onToast('User updated successfully.', 'success');
      return updatedUser;
    } catch (err) {
      onToast(err.message || 'Failed to update user.', 'error');
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteUser(id) {
    setIsSubmitting(true);
    try {
      await deleteUser(id);
      setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
      onToast('User deleted.', 'success');
    } catch (err) {
      onToast(err.message || 'Failed to delete user.', 'error');
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    totalUsers: users.length,
    filteredCount: visibleUsers.length,
    paginatedUsers,
    isLoading,
    error,
    isSubmitting,
    searchQuery,
    setSearchQuery: handleSearchChange,
    sortBy,
    setSortBy: handleSortChange,
    currentPage,
    setCurrentPage,
    totalPages,
    pageSize: PAGE_SIZE,
    handleRetry: loadUsers,
    handleAddUser,
    handleEditUser,
    handleDeleteUser,
  };
}
