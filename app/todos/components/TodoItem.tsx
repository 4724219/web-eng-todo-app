import type { Todo } from "@/lib/types"; 
import { ToggleButton } from "./ToggleButton";

type TodoItemProps = { todo: Todo }; 

export function TodoItem({ todo }: TodoItemProps) { 
    return (
    <li> 
        <span>
            <ToggleButton id={todo.id} completed={todo.completed} /> 
            {todo.title}：{todo.completed ? "完了" : "未完了"}</span> 
    </li> 
  ); 
}