import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from "react-native";

interface ReanimatedContainerProps {
  title: string;
  description: string;
  buttonText?: string;
  link?: string;
  onPress?: () => void;
  children: React.ReactNode;
  hideButton?: boolean;
}

const ReanimatedContainer: React.FC<ReanimatedContainerProps> = ({
  title,
  description,
  buttonText,
  link,
  onPress,
  children,
  hideButton = false
}) => {
  const onOpenLink = () => {
    link && Linking.openURL(link);
  };

  return (
    <View style={styles.root}>
      <Text
        style={[styles.title, link ? styles.link : {}]}
        onPress={onOpenLink}
      >
        {title}
      </Text>
      <Text style={styles.description}>{description}</Text>

      <View style={styles.demoArea}>{children}</View>

      {!hideButton ? (
        <TouchableOpacity style={styles.button} onPress={onPress ? onPress : () => {}}>
          <Text style={styles.buttonText}>{buttonText}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    padding: 16,
    backgroundColor: "#020617",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#E5E7EB",
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: "#9CA3AF",
    marginBottom: 16,
  },
  demoArea: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    alignSelf: "center",
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "#2563EB",
  },
  buttonText: {
    color: "#F9FAFB",
    fontWeight: "600",
  },
  link: {
    color: "#1B6EF3",
    textDecorationLine: "underline",
  },
});

export default ReanimatedContainer;
