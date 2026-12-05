import { useLocalSearchParams, useRouter } from "expo-router";
import { Alert, StyleSheet, Text, View } from "react-native";
import ApplicationForm from "../../components/ApplicationForm";
import { COLOURS } from "../../constants/theme";
import { useApplications } from "../../context/ApplicationsContext";
import { type ApplicationValues } from "../../schemas/applicationSchema";

const EditApplication = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { applications, loading, updateApplication, removeApplication } =
    useApplications();
  const router = useRouter();

  const application = applications.find((a) => a.id === id);

  if (loading) {
    return <View style={styles.screen} />;
  }

  if (application === undefined) {
    return (
      <View style={[styles.screen, styles.centre]}>
        <Text style={styles.message}>This application could not be found.</Text>
      </View>
    );
  }

  const onSave = async (values: ApplicationValues) => {
    await updateApplication(application.id, values);
    router.back();
  };

  const onDelete = () => {
    Alert.alert("Delete application?", "This cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await removeApplication(application.id);
          router.back();
        },
      },
    ]);
  };

  return (
    <ApplicationForm
      defaultValues={application}
      submitLabel="Save changes"
      onSave={onSave}
      onDelete={onDelete}
    />
  );
};

export default EditApplication;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLOURS.background,
  },
  centre: {
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  message: {
    fontSize: 16,
    color: COLOURS.mutedText,
    textAlign: "center",
  },
});
