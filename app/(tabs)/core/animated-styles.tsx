import ReanimatedContainer from "@/components/reanimated/ReanimatedContainer";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

export default function AnimatedStyles() {
  const translateX = useSharedValue<number>(0);

  const handlePress = () => {
    translateX.value += 50;
  };

  const animatedStyles = useAnimatedStyle(() => ({
    transform: [{ translateX: withSpring(translateX.value * 2) }],
  }));

  return (
    <ReanimatedContainer
      title="useAnimatedStyle"
      description="возвращает анимированный объект стилей, который нужно передать в свойство style того Animated-компонента, который вы хотите анимировать"
      buttonText="Start"
      link="https://docs.swmansion.com/react-native-reanimated/docs/core/useAnimatedStyle"
      onPress={handlePress}
    >
      <Animated.View
        style={[
          {
            width: 100,
            height: 100,
            backgroundColor: "violet",
          },
          animatedStyles,
        ]}
      />
    </ReanimatedContainer>
  );
}
