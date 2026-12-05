import { StyleSheet, Text } from "react-native";
import { STATUS_BACKGROUNDS, STATUS_COLOURS, type Status } from "../constants/statuses";

type Props = {
  status: Status;
};

const StatusBadge = ({ status }: Props) => {
  return (
    <Text
      style={[
        styles.badge,
        { color: STATUS_COLOURS[status], backgroundColor: STATUS_BACKGROUNDS[status] },
      ]}
    >
      {status}
    </Text>
  );
};

export default StatusBadge;

const styles = StyleSheet.create({
  badge: {
    fontSize: 12,
    fontWeight: "700",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    overflow: "hidden",
  },
});
