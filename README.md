# Login UI Collection

Two interactive frontend form experiments using HTML, CSS and vanilla JavaScript.

| Demo | What it demonstrates |
| --- | --- |
| [Runaway Login](runaway-login/) | Dark login form, evasive button, live input validation |
| [Sliding Auth UI](sliding-auth-ui/) | Animated login/registration panels, password visibility toggle, simulated loading state |


## Screenshots & animation

### Sliding Auth UI

| Login | Registration |
| --- | --- |
| ![Sliding login form](screenshots/sliding-login.webp) | ![Sliding registration form](screenshots/sliding-registration.webp) |

**Panel transition demo**

![Animated login and registration panel transition](screenshots/sliding-demo.gif)

### Runaway Login

<p align="center"><img src="screenshots/runaway-login.webp" width="340" alt="Dark login form with live input validation"></p>

**Moving button and validation demo**

![Runaway login interaction](screenshots/runaway-demo.gif)

These visuals show frontend interactions only, not real authentication. The animated previews use the supplied screen recordings.

## Run locally

Open `index.html` in a browser or use VS Code Live Server. Internet access is needed for the external icon libraries and Google Fonts.

## Review changes

Fixed the missing password-toggle selector and overlapping icons, blocked normal form submissions, improved the moving button behavior and narrow-screen layout, and added keyboard-accessible password toggles. Original visual concepts retained. Added a collection landing page.

## Scope

These are UI-only learning experiments, not authentication systems. No data is stored or transmitted by the form logic. Social login and recovery links are placeholders. Use fictional inputs. The original archive does not establish the provenance or license of any tutorial-derived code; add relevant attribution before publishing if applicable.

JavaScript syntax and local file references checked. Interactive browser testing is pending.
