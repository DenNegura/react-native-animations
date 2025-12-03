import ReanimatedContainer from "@/components/reanimated/ReanimatedContainer";
import Animated, { useSharedValue, withSpring } from "react-native-reanimated";

export default function SharedValues() {
  const width = useSharedValue(100);

  const handlePress = () => {
    width.value = width.value + 50;
    // width.value = withSpring(width.value + 50);
  };

  return (
    <ReanimatedContainer
      title="useSharedValue"
      description="определяет переменные которые хранятся в UI-потоке но к которым есть доступ через JS-поток"
      buttonText="Start"
      link="https://docs.swmansion.com/react-native-reanimated/docs/core/useSharedValue"
      onPress={handlePress}
    >
      <Animated.View
        style={{
          width: width,
          height: 100,
          backgroundColor: "violet",
        }}
      />
    </ReanimatedContainer>
  );
}
