import { useRouter } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import ApplicationCard from "../components/ApplicationCard";
import FilterBar, { type Filter } from "../components/FilterBar";
import SummaryBar from "../components/SummaryBar";
import { COLOURS } from "../constants/theme";
import { useApplications } from "../context/ApplicationsContext";

const Index = () => {
  const { applications, loading } = useApplications();
  const [filter, setFilter] = useState<Filter>("All");
  const router = useRouter();

  if (loading) {
    return <View style={styles.screen} />;
  }

  const sorted = [...applications].sort((a, b) => (a.dateApplied < b.dateApplied ? 1 : -1));

  let shown = sorted;
  if (filter !== "All") {
    shown = sorted.filter((application) => application.status === filter);
  }

  let emptyMessage = `No applications with the status ${filter}.`;
  if (applications.length === 0) {
    emptyMessage = "No applications yet.\nTap “Add application” to record your first one.";
  }

  return (
    <View style={styles.screen}>
      <FlatList
        data={shown}
        renderItem={({ item }) => (
          <ApplicationCard
            company={item.company}
            jobTitle={item.jobTitle}
            status={item.status}
            dateApplied={item.dateApplied}
            interviewDate={item.interviewDate}
            onPress={() => router.push(`/application/${item.id}`)}
          />
        )}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            <SummaryBar applications={applications} />
            <FilterBar selected={filter} onSelect={setFilter} />
          </View>
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<Text style={styles.empty}>{emptyMessage}</Text>}
        contentContainerStyle={styles.listContent}
      />

      <Pressable style={styles.addButton} onPress={() => router.push("/new")}>
        <Text style={styles.addText}>+ Add application</Text>
      </Pressable>
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLOURS.background,
  },
  listContent: {
    padding: 16,
  },
  separator: {
    height: 8,
  },
  empty: {
    textAlign: "center",
    color: COLOURS.mutedText,
    fontSize: 15,
    marginTop: 40,
  },
  addButton: {
    backgroundColor: COLOURS.button,
    borderRadius: 8,
    padding: 14,
    alignItems: "center",
    marginHorizontal: 16,
    marginBottom: 30,
  },
  addText: {
    color: COLOURS.buttonText,
    fontSize: 16,
    fontWeight: "700",
  },
});
