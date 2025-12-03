import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDecay,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import ReanimatedContainer from "@reanimated/ReanimatedContainer";

const DURATION = 1000;
const DELAY = 500;

const text = ["React", "Native", "Reanimated"];

export default function DelayScreen() {
  const [isShown, setShown] = useState<boolean>(false);

  const opacity1 = useSharedValue<number>(0);
  const opacity2 = useSharedValue<number>(0);
  const opacity3 = useSharedValue<number>(0);

  const start = () => {
    if (isShown) {
      opacity3.value = withDelay(
        0 * DELAY,
        withTiming(0, { duration: DURATION })
      );
      opacity2.value = withDelay(
        1 * DELAY,
        withTiming(0, { duration: DURATION })
      );
      opacity1.value = withDelay(
        2 * DELAY,
        withTiming(0, { duration: DURATION })
      );
    } else {
      opacity1.value = withDelay(
        0 * DELAY,
        withTiming(1, { duration: DURATION })
      );
      opacity2.value = withDelay(
        1 * DELAY,
        withTiming(1, { duration: DURATION })
      );
      opacity3.value = withDelay(
        2 * DELAY,
        withTiming(1, { duration: DURATION })
      );
    }

    setShown(!isShown);
  };

  return (
    <ReanimatedContainer
      title="withDelay"
      description="откладывает запуск анимации на указанное число миллисекунд."
      buttonText={isShown ? 'Hide' : 'Show'}
      link="https://docs.swmansion.com/react-native-reanimated/docs/animations/withDelay"
      onPress={start}
    >
      <View style={styles.container}>
        <View style={styles.text}>
          <Animated.Text
            style={[styles.label, { opacity: opacity1 }]}
          >
            {text[0]}
          </Animated.Text>
          <Animated.Text
            style={[styles.label, { opacity: opacity2 }]}
          >
            {text[1]}
          </Animated.Text>
          <Animated.Text
            style={[styles.label, { opacity: opacity3 }]}
          >
            {text[2]}
          </Animated.Text>
        </View>
      </View>
    </ReanimatedContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    flexDirection: "column",
  },
  text: {
    flexDirection: "row",
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  label: {
    fontSize: 42,
    textAlign: "center",
    fontWeight: "bold",
    marginRight: 8,
    color: "#E5E7EB"
  },
  divider: {
    borderRightWidth: 1,
    borderRightColor: "#ddd",
  },
  animatedBorder: {
    height: 8,
    width: 64,
    backgroundColor: "tomato",
    borderRadius: 20,
  },
});
