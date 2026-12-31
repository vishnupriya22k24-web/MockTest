import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = '@littlecoders/users';
const SESSION_KEY = '@littlecoders/current-session';

const AuthContext = createContext(null);

const normalizeText = (value) => String(value || '').trim();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    let active = true;

    const restoreSession = async () => {
      try {
        const [usersJson, sessionJson] = await Promise.all([
          AsyncStorage.getItem(USERS_KEY),
          AsyncStorage.getItem(SESSION_KEY),
        ]);
        const users = usersJson ? JSON.parse(usersJson) : [];
        const session = sessionJson ? JSON.parse(sessionJson) : null;
        const savedUser = session?.userId
          ? users.find((user) => user.id === session.userId)
          : null;

        if (session && !savedUser) {
          await AsyncStorage.removeItem(SESSION_KEY);
        }

        if (active) {
          setCurrentUser(savedUser || null);
          setAuthError('');
        }
      } catch {
        try {
          await AsyncStorage.removeItem(SESSION_KEY);
        } catch {
          // The session state will still fall back to logged out.
        }
        if (active) {
          setCurrentUser(null);
          setAuthError('Could not restore your saved session.');
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    restoreSession();
    return () => {
      active = false;
    };
  }, []);

  const getUsers = async () => {
    const usersJson = await AsyncStorage.getItem(USERS_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
  };

  const register = async ({ name, username, email, age, password }) => {
    setAuthError('');
    const normalizedName = normalizeText(name);
    const normalizedUsername = normalizeText(username).toLowerCase();
    const normalizedEmail = normalizeText(email).toLowerCase();

    try {
      const users = await getUsers();
      const duplicate = users.find(
        (user) =>
          user.username.toLowerCase() === normalizedUsername ||
          user.email.toLowerCase() === normalizedEmail,
      );

      if (duplicate) {
        const field =
          duplicate.username.toLowerCase() === normalizedUsername
            ? 'Username'
            : 'Email';
        const message = `${field} is already registered. Try logging in or use a different ${field.toLowerCase()}.`;
        setAuthError(message);
        return { ok: false, error: message };
      }

      const user = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        name: normalizedName,
        username: normalizedUsername,
        email: normalizedEmail,
        age: Number(age),
        password,
      };
      const nextUsers = [...users, user];

      await AsyncStorage.setItem(USERS_KEY, JSON.stringify(nextUsers));
      await AsyncStorage.setItem(
        SESSION_KEY,
        JSON.stringify({ userId: user.id }),
      );
      setCurrentUser(user);
      setAuthError('');
      return { ok: true, user };
    } catch {
      const message = 'Registration could not be saved. Please try again.';
      setAuthError(message);
      return { ok: false, error: message };
    }
  };

  const login = async ({ identity, password }) => {
    setAuthError('');
    const normalizedIdentity = normalizeText(identity).toLowerCase();

    try {
      const users = await getUsers();
      const user = users.find(
        (item) =>
          item.email.toLowerCase() === normalizedIdentity ||
          item.username.toLowerCase() === normalizedIdentity,
      );

      if (!user || user.password !== password) {
        const message =
          'Incorrect email/username or password. Please check your details and try again.';
        setAuthError(message);
        return { ok: false, error: message };
      }

      await AsyncStorage.setItem(
        SESSION_KEY,
        JSON.stringify({ userId: user.id }),
      );
      setCurrentUser(user);
      setAuthError('');
      return { ok: true, user };
    } catch {
      const message = 'Login could not be completed. Please try again.';
      setAuthError(message);
      return { ok: false, error: message };
    }
  };

  const logout = async () => {
    setAuthError('');
    try {
      await AsyncStorage.removeItem(SESSION_KEY);
      setCurrentUser(null);
      return { ok: true };
    } catch {
      const message = 'Logout could not be completed. Please try again.';
      setAuthError(message);
      return { ok: false, error: message };
    }
  };

  const value = useMemo(
    () => ({
      currentUser,
      isAuthenticated: Boolean(currentUser),
      isLoading,
      authError,
      clearAuthError: () => setAuthError(''),
      register,
      login,
      logout,
    }),
    [currentUser, isLoading, authError],
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
