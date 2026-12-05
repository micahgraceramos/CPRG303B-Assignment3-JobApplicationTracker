import { Pressable, StyleSheet, Text, View } from "react-native";
import { type Status } from "../constants/statuses";
import { COLOURS } from "../constants/theme";

export type Filter = "All" | Status;

const FILTERS: Filter[] = ["All", "Applied", "Interview", "Offer", "Rejected"];

type Props = {
  selected: Filter;
  onSelect: (filter: Filter) => void;
};

const FilterBar = ({ selected, onSelect }: Props) => {
  return (
    <View style={styles.row}>
      {FILTERS.map((filter) => (
        <Pressable
          key={filter}
          onPress={() => onSelect(filter)}
          style={[styles.button, filter === selected && styles.selected]}
        >
          <Text style={[styles.text, filter === selected && styles.selectedText]}>{filter}</Text>
        </Pressable>
      ))}
    </View>
  );
};

export default FilterBar;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 10,
  },
  button: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLOURS.border,
    borderRadius: 6,
    paddingVertical: 6,
    alignItems: "center",
    backgroundColor: COLOURS.card,
  },
  selected: {
    backgroundColor: COLOURS.button,
    borderColor: COLOURS.accent,
  },
  text: {
    fontSize: 12,
    color: COLOURS.mutedText,
  },
  selectedText: {
    color: COLOURS.buttonText,
    fontWeight: "700",
  },
});
