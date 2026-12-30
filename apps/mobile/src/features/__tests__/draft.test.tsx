import { expect, it } from "@jest/globals";
import { Pressable, Text } from "react-native";
import { act, fireEvent, render, screen } from "@testing-library/react-native";
import { useDraft } from "../draft";
function Probe() {
  const meal = useDraft((s) => s.meal);
  return (
    <Pressable onPress={() => useDraft.getState().setMeal("晚餐")}>
      <Text>{meal}</Text>
    </Pressable>
  );
}
it("changes the meal and clears the ephemeral draft", async () => {
  useDraft.getState().clear();
  await render(<Probe />);
  await fireEvent.press(screen.getByText("早餐"));
  expect(screen.getByText("晚餐")).toBeTruthy();
  await act(() => {
    useDraft.getState().setNote("示例草稿");
  });
  expect(useDraft.getState().note).toBe("示例草稿");
  await act(() => useDraft.getState().clear());
  expect(useDraft.getState().note).toBe("");
  expect(screen.getByText("早餐")).toBeTruthy();
});
