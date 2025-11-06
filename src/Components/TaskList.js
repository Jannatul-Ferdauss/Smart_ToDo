import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, query, where, orderBy, onSnapshot } from "firebase/firestore";

function TaskList({ user }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, "tasks"),
      where("uid", "==", user.uid),
      orderBy("dueDate")
    );

    const unsub = onSnapshot(q, (snapshot) =>
      setTasks(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })))
    );
    return unsub;
  }, [user]);

  return (
    <div className="task-list">
      <h3>Your Tasks</h3>
      {tasks.map((t) => (
        <div key={t.id} className="task-card">
          <h4>{t.task}</h4>
          <p>Category: {t.category}</p>
          <p>Due: {t.dueDate}</p>
        </div>
      ))}
    </div>
  );
}
export default TaskList;
