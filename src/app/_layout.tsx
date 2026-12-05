import { Stack } from "expo-router";
import { COLOURS } from "../constants/theme";
import ApplicationsProvider from "../context/ApplicationsContext";

const RootLayout = () => {
  return (
    <ApplicationsProvider>
      <Stack
        screenOptions={{
          headerTintColor: COLOURS.accent,
          headerStyle: { backgroundColor: COLOURS.card },
        }}
      >
        <Stack.Screen name="index" options={{ title: "TrackMyJob" }} />
        <Stack.Screen name="new" options={{ title: "New Application" }} />
        <Stack.Screen name="application/[id]" options={{ title: "Edit Application" }} />
      </Stack>
    </ApplicationsProvider>
  );
};

export default RootLayout;
