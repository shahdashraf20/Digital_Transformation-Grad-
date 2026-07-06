import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AuthProvider from "./Context/AuthProvider";
import ChatProvider from "./Context/ChatProvider";

// create ONCE (important)
const queryClient = new QueryClient();

export default function AppProviders({ children }) {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <ChatProvider>
          {children}
        </ChatProvider>
      </QueryClientProvider>
    </AuthProvider>
  );
}