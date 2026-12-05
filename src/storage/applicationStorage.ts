import AsyncStorage from "@react-native-async-storage/async-storage";
import { type Application } from "../schemas/applicationSchema";

const STORAGE_KEY = "applications";

export const loadApplications = async () => {
  const saved = await AsyncStorage.getItem(STORAGE_KEY);

  if (saved !== null) {
    return JSON.parse(saved) as Application[];
  }

  return [];
};

export const saveApplications = async (applications: Application[]) => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
};
