import React from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDecay,
} from "react-native-reanimated";
import ReanimatedContainer from "@reanimated/ReanimatedContainer";

export default function DecayScreen() {
  const translateX = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const runDecay = () => {
    translateX.value = 0;
    translateX.value = withDecay({
      velocity: 800, // Начальная скорость броска. Задаёт направление и мощность движения.  
      deceleration: 0.9999, // Коэффициент замедления. Определяет, как быстро объект остановится. 
      // clamp: [-150, 350], // Останавливает decay, если значение выходит за пределы диапазона.
      // velocityFactor: 0.5, // Коэффициент, умножающий скорость. 0.5 уменьшает скорость decay на 50%.
      // rubberBandEffect: true, // Если элемент выходит за рамку clamp, то он тянется обратно.
      // rubberBandFactor: 0.5, // Только если rubberBandEffect = true. сила
    });
  };

  return (
    <ReanimatedContainer
      title="withDecay"
      description="анимация инерции: значение продолжает двигаться с заданной начальной скоростью и постепенно замедляется (имитируя физическую инерцию)."
      buttonText="run decay"
      link="https://docs.swmansion.com/react-native-reanimated/docs/animations/withDecay"
      onPress={runDecay}
    >
      <Animated.View style={[styles.box, animatedStyle]} />
    </ReanimatedContainer>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: "#F97316",
  },
});
