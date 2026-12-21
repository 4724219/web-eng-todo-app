"use client";

type ToggleButtonProps = {
  id: number;
  completed: boolean;
};

export function ToggleButton({ id, completed }: ToggleButtonProps) {
  const label = completed ? "完了" : "未完了";

  return (
    <button type="button" onClick={() => console.log(id)}>
      {label}
    </button>
  );
}