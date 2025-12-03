import ReanimatedContainer from "@reanimated/ReanimatedContainer";
import React from "react";
import { Dimensions, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";

const DISTANCE = 500;
const DURATION = 1200;

export default function EasingScreen() {
  const [visible, setVisible] = React.useState({
    linear: true,
    easeIn: true,
    easeOut: true,
    easeInOut: true,
    bounce: true,
    elastic: true,
  });

  const linearX = useSharedValue(0); // Движение с постоянной скоростью без ускорений и замедлений.
  const easeInX = useSharedValue(0); // Медленный старт - плавное ускорение к концу.
  const easeOutX = useSharedValue(0); // Быстрый старт - плавное замедление к концу.
  const easeInOutX = useSharedValue(0); // Медленно в начале - быстрее в середине - мягко в конце.
  const bounceX = useSharedValue(0); // Анимация с отскоком в конце (как мяч).
  const elasticX = useSharedValue(0); // Упругое движение: перелёт точки + обратный рывок + колебания.

  // стили
  const linearStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: linearX.value }],
  }));

  const easeInStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: easeInX.value }],
  }));

  const easeOutStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: easeOutX.value }],
  }));

  const easeInOutStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: easeInOutX.value }],
  }));

  const bounceStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: bounceX.value }],
  }));

  const elasticStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: elasticX.value }],
  }));

  const startAnimations = () => {
    linearX.value = 0;
    easeInX.value = 0;
    easeOutX.value = 0;
    easeInOutX.value = 0;
    bounceX.value = 0;
    elasticX.value = 0;

    linearX.value = withRepeat(
      withTiming(DISTANCE, {
        duration: DURATION,
        easing: Easing.linear,
      }),
      -1,
      true
    );

    easeInX.value = withRepeat(
      withTiming(DISTANCE, {
        duration: DURATION,
        easing: Easing.in(Easing.quad),
      }),
      -1,
      true
    );

    easeOutX.value = withRepeat(
      withTiming(DISTANCE, {
        duration: DURATION,
        easing: Easing.out(Easing.quad),
      }),
      -1,
      true
    );

    easeInOutX.value = withRepeat(
      withTiming(DISTANCE, {
        duration: DURATION,
        easing: Easing.inOut(Easing.quad),
      }),
      -1,
      true
    );

    bounceX.value = withRepeat(
      withTiming(DISTANCE, {
        duration: DURATION,
        easing: Easing.bounce,
      }),
      -1,
      true
    );

    elasticX.value = withRepeat(
      withTiming(DISTANCE, {
        duration: DURATION,
        easing: Easing.elastic(1),
      }),
      -1,
      true
    );
  };

  const toggleVisible = (key: keyof typeof visible) => {
    setVisible((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <ReanimatedContainer
      title="Easing и withTiming"
      description="Сравнение разных easing-функций при одинаковом времени и расстоянии. Можно скрывать/показывать строки, анимации продолжают работать."
      link="https://docs.swmansion.com/react-native-reanimated/docs/animations/withTiming"
      buttonText="Start / Restart"
      onPress={startAnimations}
    >
      <View style={styles.root}>
        <View style={styles.checkboxContainer}>
          <Checkbox
            label="linear"
            checked={visible.linear}
            onToggle={() => toggleVisible("linear")}
          />
          <Checkbox
            label="easeIn (quad)"
            checked={visible.easeIn}
            onToggle={() => toggleVisible("easeIn")}
          />
          <Checkbox
            label="easeOut (quad)"
            checked={visible.easeOut}
            onToggle={() => toggleVisible("easeOut")}
          />
          <Checkbox
            label="easeInOut (quad)"
            checked={visible.easeInOut}
            onToggle={() => toggleVisible("easeInOut")}
          />
          <Checkbox
            label="bounce"
            checked={visible.bounce}
            onToggle={() => toggleVisible("bounce")}
          />
          <Checkbox
            label="elastic(1)"
            checked={visible.elastic}
            onToggle={() => toggleVisible("elastic")}
          />
        </View>
        <View style={styles.list}>
          {visible.linear && (
            <Row label="linear">
              <Animated.View style={[styles.box, linearStyle]} />
            </Row>
          )}

          {visible.easeIn && (
            <Row label="easeIn (quad)">
              <Animated.View style={[styles.box, easeInStyle]} />
            </Row>
          )}

          {visible.easeOut && (
            <Row label="easeOut (quad)">
              <Animated.View style={[styles.box, easeOutStyle]} />
            </Row>
          )}

          {visible.easeInOut && (
            <Row label="easeInOut (quad)">
              <Animated.View style={[styles.box, easeInOutStyle]} />
            </Row>
          )}

          {visible.bounce && (
            <Row label="bounce">
              <Animated.View style={[styles.box, bounceStyle]} />
            </Row>
          )}

          {visible.elastic && (
            <Row label="elastic(1)">
              <Animated.View style={[styles.box, elasticStyle]} />
            </Row>
          )}
        </View>
      </View>
    </ReanimatedContainer>
  );
}

// простейший "checkbox"
function Checkbox({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <Pressable style={styles.checkboxRow} onPress={onToggle}>
      <View style={[styles.checkbox, checked && styles.checkboxChecked]} />
      <Text style={styles.checkboxLabel}>{label}</Text>
    </Pressable>
  );
}

// строка: текст + дорожка с box-ом
function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <View>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingTop: 8,
    justifyContent: "center",
  },
  checkboxContainer: {
    paddingVertical: 24,
    flexDirection: "row",
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
    marginHorizontal: 12,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#6B7280",
    marginRight: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },
  checkboxLabel: {
    fontSize: 14,
    color: "#bdbec0ff",
  },
  list: {
    paddingTop: 8,
    paddingBottom: 24,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  rowLabel: {
    width: 110,
    fontSize: 13,
    color: "#bdbec0ff",
  },
  box: {
    width: 100,
    height: 100,
    borderRadius: 20,
    backgroundColor: "#6366F1",
  },
});
