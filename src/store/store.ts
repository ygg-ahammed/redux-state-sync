import { configureStore } from '@reduxjs/toolkit';
import { createStateSyncMiddleware, initMessageListener } from 'redux-state-sync';
import counterReducer from './counterSlice';
import todoReducer from './todoSlice';

// Configuration for redux-state-sync
const stateSyncConfig = {
  // Actions to broadcast across tabs
  // By default, all actions are broadcasted except the blacklisted ones
  blacklist: ['persist/PERSIST', 'persist/REHYDRATE'],
  // You can also use whitelist to only sync specific actions
  // whitelist: ['counter/increment', 'counter/decrement', 'todos/addTodo'],
};

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    todos: todoReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types from redux-state-sync
        ignoredActions: ['RECEIVE_INIT'],
      },
    }).concat(createStateSyncMiddleware(stateSyncConfig)),
});

// Initialize the message listener for cross-tab communication
if (typeof window !== 'undefined') {
  initMessageListener(store);
}

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
