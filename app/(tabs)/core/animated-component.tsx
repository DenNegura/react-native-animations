import ReanimatedContainer from "@/components/reanimated/ReanimatedContainer";
import React from "react";
import { StyleSheet, TextInput, TextInputProps } from "react-native";
import Animated, {
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

// eslint-disable-next-line react/display-name
const MyTextInput = React.forwardRef(
  (props: TextInputProps, ref: React.LegacyRef<TextInput>) => {
    return <TextInput ref={ref} {...props} />;
  }
);

const AnimatedTextInput = Animated.createAnimatedComponent(MyTextInput);

export default function AnimatedComponent() {
  const width = useSharedValue(200);

  const handlePress = () => {
    width.value = withSpring(width.value + 50);
  };

  return (
    <ReanimatedContainer
      title="useAnimatedProps"
      description="позволяет анимировать некоторые пропсы компонента, а не только стили"
      buttonText="Start"
      link="https://docs.swmansion.com/react-native-reanimated/docs/core/useAnimatedProps"
      onPress={handlePress}
    >
      <AnimatedTextInput
        style={{ ...styles.input, width }}
        placeholder="Type here"
      />
    </ReanimatedContainer>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 50,
    backgroundColor: "#eee",
    borderRadius: 8,
    paddingHorizontal: 12,
  },
});
