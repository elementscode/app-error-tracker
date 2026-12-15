![Error Tracker: A project's unresolved issues with seven-day charts, event counts, user counts and assignees.](.github/error-tracker.png)

# Error Tracker

An open source error tracker for a web app team, with a paste-in snippet, issues grouped by stack trace, charts for each issue and email alerts. Use the error tracker as it is, or ask an AI agent such as Claude Code for each change your team needs.

**[Run the error tracker on your machine](https://elements.dev/apps/error-tracker)**

The app's code is open source and MIT licensed. You pay for the Elements tooling, and a free trial gets you started. Need help? Write to hello@elements.dev.

## Features

- **Snippet.** Paste one script tag into a site. Uncaught errors and unhandled promise rejections from every visitor's browser arrive in the project.
- **Grouped issues.** Events with the same stack trace become one issue. The issue list shows the event count, the user count, a seven-day chart and when the issue was first and last seen.
- **Issue detail.** Each issue shows its events over 24 hours or seven days, the stack trace with the failing line, and the browsers, operating systems, releases and URLs behind the events.
- **Triage.** A member assigns an issue to a teammate, resolves it or ignores it. A resolved issue that happens again opens again and is marked Regressed.
- **Email alerts.** Every member of a project gets an email when a new issue appears and when a resolved issue comes back.
- **Projects and members.** Each project has its own key and its own issues. A member adds a teammate to a project by email.

## Elements

You continue building the error tracker with your own AI agent and the Elements tooling.

Elements is a build server, full stack framework, Postgres database and deployment, engineered as one system. This error tracker is built with these parts of Elements:

- **Live tables.** Issues, events and charts update on every open issue list and issue page when a new error arrives or a member changes an issue.
- **Sign-in and sessions.** Accounts for the team, and projects that only their members can open.
- **Jobs.** A background job sends the alert email for each new or regressed issue.
- **Email.** The alert email names the project, the error, the release and the browser, and links to the issue.
- **RPC functions.** The browser calls server functions directly, such as the one that creates a project or adds a member.
- **Migrations.** SQL files define the tables and the sample data, and the build applies each file.

The build server checks the agent's work as the agent builds: it type checks the server and browser code, applies migrations and reports each error to the agent. A security mistake, such as calling a server-only function from the browser, is a compile error. The agent reads the report and fixes its own mistakes before it tells you a feature is done. The same checks run on every feature you ask for next.
