import { Stack } from "expo-router";
import { PaperProvider } from "react-native-paper";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { theme } from "../src/utils/theme";
import { Appbar } from "../src/components/AppBar";
import { BottomNav } from "../src/components/BottomNav";

const client = new QueryClient();

export default function Layout() {
  return (
    <QueryClientProvider client={client}>
      <PaperProvider theme={theme}>
        <Stack
          screenOptions={{
            header: (props) => <Appbar {...props} />,
          }}
        />
        <BottomNav />
      </PaperProvider>
    </QueryClientProvider>
  );
}
