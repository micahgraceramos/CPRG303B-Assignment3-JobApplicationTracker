import { StyleSheet, Text, TextInput, View } from "react-native";
import { COLOURS } from "../constants/theme";

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  onBlur: () => void;
  error?: string;
  hint?: string;
  placeholder?: string;
  keyboardType?: "default" | "number-pad" | "email-address" | "numbers-and-punctuation";
  autoCapitalize?: "none" | "sentences";
  autoCorrect?: boolean;
  maxLength?: number;
  multiline?: boolean;
};

const Field = ({
  label,
  value,
  onChangeText,
  onBlur,
  error,
  hint,
  placeholder,
  keyboardType = "default",
  autoCapitalize = "sentences",
  autoCorrect = true,
  maxLength,
  multiline = false,
}: Props) => {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.inputMultiline, error && styles.inputError]}
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        placeholder={placeholder}
        placeholderTextColor="#A9A4B8"
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={autoCorrect}
        maxLength={maxLength}
        multiline={multiline}
      />
      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : hint ? (
        <Text style={styles.hint}>{hint}</Text>
      ) : null}
    </View>
  );
};

export default Field;

const styles = StyleSheet.create({
  field: {
    marginBottom: 14,
  },
  label: {
    fontSize: 14,
    color: COLOURS.text,
    marginBottom: 4,
  },
  input: {
    backgroundColor: COLOURS.card,
    borderWidth: 1,
    borderColor: COLOURS.border,
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
    color: COLOURS.text,
  },
  inputMultiline: {
    height: 90,
    textAlignVertical: "top",
  },
  inputError: {
    borderColor: COLOURS.error,
    backgroundColor: COLOURS.errorBackground,
  },
  hint: {
    fontSize: 12,
    color: COLOURS.mutedText,
    marginTop: 4,
  },
  error: {
    fontSize: 13,
    color: COLOURS.error,
    marginTop: 4,
  },
});
