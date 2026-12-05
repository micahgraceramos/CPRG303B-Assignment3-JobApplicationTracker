import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { type Application, type ApplicationValues } from "../schemas/applicationSchema";
import { loadApplications, saveApplications } from "../storage/applicationStorage";

type ApplicationsValue = {
  applications: Application[];
  loading: boolean;
  addApplication: (values: ApplicationValues) => Promise<void>;
  updateApplication: (id: string, values: ApplicationValues) => Promise<void>;
  removeApplication: (id: string) => Promise<void>;
};

const ApplicationsContext = createContext<ApplicationsValue | undefined>(undefined);

type Props = {
  children: ReactNode;
};

const ApplicationsProvider = ({ children }: Props) => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const saved = await loadApplications();
        setApplications(saved);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const save = async (next: Application[]) => {
    setApplications(next);
    await saveApplications(next);
  };

  const addApplication = async (values: ApplicationValues) => {
    const newApplication: Application = { ...values, id: Date.now().toString() };
    await save([...applications, newApplication]);
  };

  const updateApplication = async (id: string, values: ApplicationValues) => {
    const next = applications.map((application) =>
      application.id === id ? { ...values, id } : application
    );
    await save(next);
  };

  const removeApplication = async (id: string) => {
    const next = applications.filter((application) => application.id !== id);
    await save(next);
  };

  return (
    <ApplicationsContext.Provider
      value={{ applications, loading, addApplication, updateApplication, removeApplication }}
    >
      {children}
    </ApplicationsContext.Provider>
  );
};

export const useApplications = (): ApplicationsValue => {
  const value = useContext(ApplicationsContext);

  if (value === undefined) {
    throw new Error("useApplications was called outside an ApplicationsProvider");
  }

  return value;
};

export default ApplicationsProvider;
