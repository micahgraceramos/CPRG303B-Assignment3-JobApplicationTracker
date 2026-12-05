import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { STATUSES, STATUS_BACKGROUNDS, STATUS_COLOURS } from "../constants/statuses";
import { COLOURS } from "../constants/theme";
import { applicationSchema, type ApplicationValues } from "../schemas/applicationSchema";
import Field from "./Field";

type Props = {
  defaultValues: ApplicationValues;
  submitLabel: string;
  onSave: (values: ApplicationValues) => Promise<void>;
  onDelete?: () => void;
};

const ApplicationForm = ({ defaultValues, submitLabel, onSave, onDelete }: Props) => {
  const {
    control,
    handleSubmit,
    watch,
    trigger,
    formState: { errors, isValid, isSubmitting },
  } = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),
    mode: "onTouched",
    defaultValues,
  });

  const status = watch("status");
  const interviewDate = watch("interviewDate");
  const offerAmount = watch("offerAmount");

  const showInterviewDate = status === "Interview" || interviewDate !== "";
  const showOfferAmount = status === "Offer" || offerAmount !== "";

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.body}
        keyboardShouldPersistTaps="handled"
      >
        <Controller
          control={control}
          name="company"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Company *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="e.g. Apple"
              error={errors.company?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="jobTitle"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Job title *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="e.g. Junior Developer"
              error={errors.jobTitle?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="location"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Location *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="A city, or Remote"
              error={errors.location?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="dateApplied"
          rules={{ deps: ["interviewDate"] }}
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Date applied *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="YYYY-MM-DD"
              keyboardType="numbers-and-punctuation"
              error={errors.dateApplied?.message}
            />
          )}
        />

        <Text style={styles.label}>Status *</Text>
        <Controller
          control={control}
          name="status"
          render={({ field }) => (
            <View style={styles.statusRow}>
              {STATUSES.map((s) => (
                <Pressable
                  key={s}
                  onPress={() => {
                    field.onChange(s);
                    trigger(["interviewDate", "offerAmount"]);
                  }}
                  style={[
                    styles.statusOption,
                    field.value === s && {
                      backgroundColor: STATUS_BACKGROUNDS[s],
                      borderColor: STATUS_COLOURS[s],
                    },
                  ]}
                >
                  <Text style={[styles.statusText, field.value === s && { color: STATUS_COLOURS[s] }]}>
                    {s}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        />
        {errors.status && <Text style={styles.error}>{errors.status.message}</Text>}

        {showInterviewDate && (
          <Controller
            control={control}
            name="interviewDate"
            render={({ field: { value, onChange, onBlur } }) => (
              <Field
                label={status === "Interview" ? "Interview date *" : "Interview date"}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder="YYYY-MM-DD"
                keyboardType="numbers-and-punctuation"
                error={errors.interviewDate?.message}
              />
            )}
          />
        )}

        {showOfferAmount && (
          <Controller
            control={control}
            name="offerAmount"
            render={({ field: { value, onChange, onBlur } }) => (
              <Field
                label="Offer amount ($ per year) *"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder="e.g. 65000"
                keyboardType="number-pad"
                error={errors.offerAmount?.message}
              />
            )}
          />
        )}

        <View style={styles.salaryRow}>
          <View style={styles.salaryBox}>
            <Controller
              control={control}
              name="salaryMin"
              rules={{ deps: ["salaryMax"] }}
              render={({ field: { value, onChange, onBlur } }) => (
                <Field
                  label="Salary min"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder="e.g. 55000"
                  keyboardType="number-pad"
                  error={errors.salaryMin?.message}
                />
              )}
            />
          </View>
          <View style={styles.salaryBox}>
            <Controller
              control={control}
              name="salaryMax"
              render={({ field: { value, onChange, onBlur } }) => (
                <Field
                  label="Salary max"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder="e.g. 70000"
                  keyboardType="number-pad"
                  error={errors.salaryMax?.message}
                />
              )}
            />
          </View>
        </View>

        <Controller
          control={control}
          name="contactEmail"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Contact email"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="recruiter@company.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              error={errors.contactEmail?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="notes"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Notes"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Anything worth remembering"
              hint={`${value.length}/500`}
              multiline
              error={errors.notes?.message}
            />
          )}
        />

        <Pressable
          style={[styles.button, (!isValid || isSubmitting) && styles.buttonOff]}
          disabled={!isValid || isSubmitting}
          onPress={() => handleSubmit(onSave)()}
        >
          <Text style={styles.buttonText}>{isSubmitting ? "Saving…" : submitLabel}</Text>
        </Pressable>

        {onDelete && (
          <Pressable style={styles.deleteButton} onPress={onDelete}>
            <Text style={styles.deleteText}>Delete application</Text>
          </Pressable>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default ApplicationForm;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLOURS.background,
  },
  body: {
    padding: 16,
    paddingBottom: 40,
  },
  label: {
    fontSize: 14,
    color: COLOURS.text,
    marginBottom: 4,
  },
  statusRow: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 14,
  },
  statusOption: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLOURS.border,
    borderRadius: 6,
    paddingVertical: 8,
    alignItems: "center",
    backgroundColor: COLOURS.card,
  },
  statusText: {
    fontSize: 13,
    color: COLOURS.mutedText,
  },
  salaryRow: {
    flexDirection: "row",
    gap: 10,
  },
  salaryBox: {
    flex: 1,
  },
  error: {
    fontSize: 13,
    color: COLOURS.error,
    marginBottom: 14,
  },
  button: {
    backgroundColor: COLOURS.button,
    borderRadius: 8,
    padding: 14,
    alignItems: "center",
    marginTop: 6,
  },
  buttonOff: {
    opacity: 0.5,
  },
  buttonText: {
    color: COLOURS.buttonText,
    fontSize: 16,
    fontWeight: "700",
  },
  deleteButton: {
    borderWidth: 1,
    borderColor: STATUS_COLOURS.Rejected,
    borderRadius: 8,
    padding: 14,
    alignItems: "center",
    marginTop: 10,
  },
  deleteText: {
    color: STATUS_COLOURS.Rejected,
    fontSize: 16,
  },
});
