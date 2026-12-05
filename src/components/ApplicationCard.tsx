import { Pressable, StyleSheet, Text, View } from "react-native";
import { STATUS_COLOURS, type Status } from "../constants/statuses";
import { COLOURS } from "../constants/theme";
import { getToday } from "../schemas/applicationSchema";
import { daysSinceText } from "../utils/dates";
import StatusBadge from "./StatusBadge";

type Props = {
  company: string;
  jobTitle: string;
  status: Status;
  dateApplied: string;
  interviewDate: string;
  onPress: () => void;
};

const ApplicationCard = ({
  company,
  jobTitle,
  status,
  dateApplied,
  interviewDate,
  onPress,
}: Props) => {
  const showInterview = status === "Interview" && interviewDate !== "";

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.topRow}>
        <Text style={styles.company}>{company}</Text>
        <StatusBadge status={status} />
      </View>

      <Text style={styles.jobTitle}>{jobTitle}</Text>

      {showInterview && (
        <Text style={[styles.interview, { color: STATUS_COLOURS.Interview }]}>
          {interviewDate >= getToday()
            ? `Upcoming interview: ${interviewDate}`
            : `Interviewed on ${interviewDate}`}
        </Text>
      )}

      <Text style={styles.date}>
        {dateApplied} · {daysSinceText(dateApplied)}
      </Text>
    </Pressable>
  );
};

export default ApplicationCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLOURS.card,
    borderWidth: 1,
    borderColor: COLOURS.border,
    borderRadius: 8,
    padding: 12,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  company: {
    fontSize: 17,
    fontWeight: "700",
    color: COLOURS.text,
  },
  jobTitle: {
    fontSize: 15,
    color: COLOURS.text,
    marginTop: 2,
  },
  interview: {
    fontSize: 14,
    marginTop: 6,
  },
  date: {
    fontSize: 13,
    color: COLOURS.mutedText,
    marginTop: 6,
  },
});
