import { StyleSheet, Text, View } from "react-native";
import { STATUSES, STATUS_COLOURS } from "../constants/statuses";
import { COLOURS } from "../constants/theme";
import { type Application } from "../schemas/applicationSchema";

type Props = {
  applications: Application[];
};

const SummaryBar = ({ applications }: Props) => {
  return (
    <View style={styles.bar}>
      <View style={styles.item}>
        <Text style={styles.count}>{applications.length}</Text>
        <Text style={styles.label}>Total</Text>
      </View>
      {STATUSES.map((status) => (
        <View key={status} style={styles.item}>
          <Text style={[styles.count, { color: STATUS_COLOURS[status] }]}>
            {applications.filter((application) => application.status === status).length}
          </Text>
          <Text style={styles.label}>{status}</Text>
        </View>
      ))}
    </View>
  );
};

export default SummaryBar;

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: COLOURS.card,
    borderWidth: 1,
    borderColor: COLOURS.border,
    borderRadius: 8,
    paddingVertical: 10,
    marginBottom: 10,
  },
  item: {
    flex: 1,
    alignItems: "center",
  },
  count: {
    fontSize: 20,
    fontWeight: "700",
    color: COLOURS.text,
  },
  label: {
    fontSize: 11,
    color: COLOURS.mutedText,
  },
});
