import { useEffect, useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import { createAppTheme } from './theme';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import UserCard from './components/UserCard';
import UserForm from './components/UserForm';
import ConfirmDialog from './components/ConfirmDialog';
import Skeleton from './components/Skeleton';
import ErrorState from './components/ErrorState';
import EmptyState from './components/EmptyState';
import Pagination from './components/Pagination';
import Toast from './components/Toast';
import { useUsers } from './hooks/useUsers';

export default function App() {
  const [mode, setMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
  });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem('theme', mode);
  }, [mode]);

  function showToast(message, type = 'success') {
    setToast({ message, type, key: Date.now() });
  }

  function handleCloseToast(_event, reason) {
    if (reason === 'clickaway') return;
    setToast(null);
  }

  const {
    totalUsers,
    filteredCount,
    paginatedUsers,
    isLoading,
    error,
    isSubmitting,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    currentPage,
    setCurrentPage,
    totalPages,
    pageSize,
    handleRetry,
    handleAddUser,
    handleEditUser,
    handleDeleteUser,
  } = useUsers(showToast);

  function handleToggleDarkMode() {
    setMode((prevMode) => (prevMode === 'dark' ? 'light' : 'dark'));
  }

  function handleOpenAddForm() {
    setSelectedUser(null);
    setIsFormOpen(true);
  }

  function handleOpenEditForm(user) {
    setSelectedUser(user);
    setIsFormOpen(true);
  }

  function handleCloseForm() {
    setIsFormOpen(false);
    setSelectedUser(null);
  }

  async function handleSaveUser(formData) {
    if (selectedUser) {
      await handleEditUser(selectedUser.id, formData);
    } else {
      await handleAddUser(formData);
    }
  }

  async function handleDelete() {
    if (!userToDelete) return;
    try {
      await handleDeleteUser(userToDelete.id);
    } finally {
      setUserToDelete(null);
    }
  }

  function renderMainContent() {
    if (isLoading) {
      return <Skeleton count={8} />;
    }

    if (error) {
      return <ErrorState onRetry={handleRetry} />;
    }

    const hasSearch = Boolean(searchQuery.trim());

    return (
      <>
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {paginatedUsers.length === 0 ? (
          <EmptyState
            hasSearch={hasSearch}
            onClearSearch={() => setSearchQuery('')}
            onAddUser={handleOpenAddForm}
          />
        ) : (
          <>
            <Grid container spacing={2.5}>
              {paginatedUsers.map((user) => (
                <Grid key={user.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                  <UserCard
                    user={user}
                    onEdit={handleOpenEditForm}
                    onDelete={setUserToDelete}
                    isDisabled={isSubmitting}
                  />
                </Grid>
              ))}
            </Grid>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={filteredCount}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </>
    );
  }

  const theme = createAppTheme(mode);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Header
        totalUsers={totalUsers}
        isDarkMode={mode === 'dark'}
        onToggleDarkMode={handleToggleDarkMode}
        onAddUser={handleOpenAddForm}
        isDisabled={isSubmitting}
      />

      <Container maxWidth="lg" component="main" sx={{ py: 4 }}>
        {renderMainContent()}
      </Container>

      {isFormOpen && (
        <UserForm
          user={selectedUser}
          onSubmit={handleSaveUser}
          onClose={handleCloseForm}
          isSubmitting={isSubmitting}
        />
      )}

      <ConfirmDialog
        user={userToDelete}
        onConfirm={handleDelete}
        onCancel={() => setUserToDelete(null)}
        isSubmitting={isSubmitting}
      />

      <Toast toast={toast} onClose={handleCloseToast} />
    </ThemeProvider>
  );
}
