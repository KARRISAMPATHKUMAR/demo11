import { useState } from "react";

const habitsList = ["Exercise", "Drink Water", "Read", "Journal", "Sleep Early"];

export default function HabitTracker() {
  const [habits, setHabits] = useState(
    habitsList.map((habit) => ({ name: habit, done: false }))
  );

  const toggleHabit = (index) => {
    const newHabits = [...habits];
    newHabits[index].done = !newHabits[index].done;
    setHabits(newHabits);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🌸 My Habit Tracker</h1>
      <ul style={styles.list}>
        {habits.map((habit, index) => (
          <li key={index} style={styles.item}>
            <label>
              <input
                type="checkbox"
                checked={habit.done}
                onChange={() => toggleHabit(index)}
              />
              <span style={habit.done ? styles.checked : {}}>{habit.name}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#fdf6f9",
    minHeight: "100vh",
  },
  title: {
    color: "#ff69b4",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  item: {
    margin: "10px 0",
    fontSize: "18px",
  },
  checked: {
    textDecoration: "line-through",
    color: "#888",
  },
};
