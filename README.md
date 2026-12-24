# Student Dashboard, Part 2

A student dashboard that remembers. It saves the theme, the display name and the tasks in localStorage, keeps the task filter in the URL, and shows a live clock and an offline warning.

**Live site:** [https://ahmedzyan11.github.io/student-dashboard-part2/](https://ahmedzyan11.github.io/student-dashboard-part2/)

![Screenshot of the finished Student Dashboard with tasks, filter buttons and a clock](screenshot.png)

## Features

1. Light/dark theme and saved display name, with a Forget me button
2. Task list: add, mark done and delete, saved as JSON in localStorage
3. Task filter (All, Pending, Done) stored in the URL with `?filter=`
4. Live clock and an offline banner
5. Safe output: user text is always shown with `textContent`

## Run it locally

1. Clone the repository: `git clone https://github.com/ahmedzyan11/student-dashboard-part2.git`
2. Open the folder in VS Code
3. Right-click `index.html` and choose Open with Live Server