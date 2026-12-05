import { useRouter } from "expo-router";
import ApplicationForm from "../components/ApplicationForm";
import { useApplications } from "../context/ApplicationsContext";
import { emptyApplication, type ApplicationValues } from "../schemas/applicationSchema";

const NewApplication = () => {
  const { addApplication } = useApplications();
  const router = useRouter();

  const onSave = async (values: ApplicationValues) => {
    await addApplication(values);
    router.back();
  };

  return (
    <ApplicationForm
      defaultValues={emptyApplication}
      submitLabel="Save application"
      onSave={onSave}
    />
  );
};

export default NewApplication;
