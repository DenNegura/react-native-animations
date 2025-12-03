import ReanimatedContainer from "@/components/reanimated/ReanimatedContainer";
import { StyleSheet } from "react-native";
import Animated, {
    useAnimatedProps,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { Svg, Circle } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function AnimatedProps() {
  const r = useSharedValue<number>(20);

  const handlePress = () => {
    r.value += 10;
  };

   const animatedProps = useAnimatedProps(() => ({
    r: withTiming(r.value),
  }));
  
  return (
    <ReanimatedContainer
      title="useAnimatedProps"
      description="позволяет анимировать некоторые пропсы компонента, а не только стили"
      buttonText="Start"
      link="https://docs.swmansion.com/react-native-reanimated/docs/core/useAnimatedProps"
      onPress={handlePress}
    >
      <Svg style={styles.svg}>
        <AnimatedCircle
          cx="50%"
          cy="50%"
          fill="#b58df1"
          animatedProps={animatedProps}
        />
      </Svg>
    </ReanimatedContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  svg: {
    height: 250,
    width: '100%',
  },
});