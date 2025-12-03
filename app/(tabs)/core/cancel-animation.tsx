import ReanimatedContainer from "@/components/reanimated/ReanimatedContainer";
import React from "react";
import { StyleSheet } from "react-native";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const LEFT = -200;
const RIGHT = 200;

export default function CancelAnimation() {
  const [isStarted, setIsStarted] = React.useState(false);

  const offset = useSharedValue<number>(LEFT);

  const animatedStyles = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.value }],
  }));

  const startAnimation = () => {
    offset.value = withRepeat(
      withTiming(offset.value > 0 ? LEFT : RIGHT, {
        duration: 1500,
      }),
      -1,
      true
    );
  };

  const handlePress = () => {
    if (!isStarted) {
      startAnimation();
      setIsStarted(true);
    } else {
      cancelAnimation(offset);
      setIsStarted(false);
    }
  };

  return (
    <ReanimatedContainer
      title="cancelAnimation"
      description="немедленно останавливает текущую анимацию для указанной shared value, прекращая все связанные тайминги, пружины, повторения и предотвращая дальнейшее изменение значения"
      buttonText={isStarted ? "Stop" : "Start"}
      link="https://docs.swmansion.com/react-native-reanimated/docs/core/cancelAnimation"
      onPress={handlePress}
    >
      <Animated.View style={[styles.box, animatedStyles]} />
    </ReanimatedContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
  },
  box: {
    height: 120,
    width: 120,
    backgroundColor: "#b58df1",
    borderRadius: 20,
    marginBottom: 30,
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
});
