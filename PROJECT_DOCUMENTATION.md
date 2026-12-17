# Project Documentation: Student Study Planner

## 1. Introduction
The Student Study Planner is a simple web application that helps students organise academic tasks. Students can record what they need to study, assign a subject and deadline, choose a priority and track completed work.

## 2. Problem Statement
Students may find it difficult to remember multiple assignments, revision activities and deadlines. This project provides one simple place to record and monitor these tasks.

## 3. Objectives
- Create a simple and easy-to-use study task manager.
- Allow students to add, update and remove tasks.
- Organise tasks by priority and due date.
- Track completed and pending work.
- Practise HTML, CSS, JavaScript and version control.

## 4. Technologies Used
| Technology | Purpose |
|---|---|
| HTML5 | Structure and form controls |
| CSS3 | Styling and responsive layout |
| JavaScript | Application logic and interaction |
| Local Storage | Saving tasks in the browser |
| GitHub Pages | Hosting the static website |

## 5. Main Modules
1. **Task management:** adds, edits and deletes tasks.
2. **Task status:** changes a task between pending and completed.
3. **Search and filter:** finds tasks by name or subject and filters by status.
4. **Progress dashboard:** calculates total, completed, pending and completion percentage.
5. **Local data storage:** saves the task array in browser Local Storage.

## 6. Data Structure and Algorithms
The application stores tasks in a JavaScript array. Each task is an object containing an ID, name, subject, date, priority and completion status.

- `filter()` selects tasks matching the chosen status or search.
- `find()` locates a task by its ID for editing.
- `map()` updates a task without changing unrelated tasks.
- `unshift()` adds a new task at the beginning of the list.
- `filter()` is also used to remove a task.

The progress percentage is calculated as:

`(Completed tasks / Total tasks) × 100`

When there are no tasks, progress is set to 0% to avoid division by zero.

## 7. Development Methodology
A simple incremental approach was followed:
1. Identify the problem and required features.
2. Design the page structure using HTML.
3. Style the interface using CSS.
4. Implement task operations using JavaScript.
5. Add browser storage and test the features.
6. Publish the project using GitHub Pages.

## 8. Testing and Validation
The application should be checked for task creation, editing, deletion, completion, filtering, searching, progress calculation and data persistence after refreshing the page. See `TESTING.md` for the test checklist.

## 9. Limitations
- Tasks are saved only in the current browser and device.
- There is no login or cloud database.
- The application requires a modern browser with JavaScript and Local Storage enabled.

## 10. Future Scope
- Add student login and cloud synchronisation.
- Add reminders and calendar view.
- Add subjects and weekly study goals.
- Add export and import options for task data.

## 11. Conclusion
The Student Study Planner is a working beginner-level project that demonstrates front-end web development and basic programming concepts. It provides a practical way to manage study tasks while giving experience with code organisation, testing and GitHub deployment.

---
**Student details to complete before submission**

- Student Name: Amrita Karmakar
- Roll Number: ADTU/1/2025-29/BCSS/069
- Department / Course: B.Tech CSE
- Faculty Supervisor: Raj Paul
- Academic Session: 2025–2029
