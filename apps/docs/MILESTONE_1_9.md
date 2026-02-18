Milestone 1–9 Freeze Document

Gym / Membership SaaS – Foundation Phase

1. Purpose of this document

This document freezes the state of the system after completing Milestones 1–9.

It exists to:

Prevent scope drift

Lock architectural decisions

Provide a stable base before Member, Product, and Payment systems are introduced

Everything below is considered stable and intentional.

2. Authentication & Session Handling
Authentication model

Email + password authentication

Passwords hashed (bcrypt)

Sessions managed via HTTP-only cookies

No JWT stored in localStorage

Backend is the source of truth

Key endpoints

POST /api/auth/login

POST /api/auth/logout

GET /api/auth/me

Behavior

Unauthenticated users are redirected to /login

Auth state is verified server-side on every protected request

Frontend never “assumes” login based on local state

3. Roles & RBAC
Defined roles

ADMIN

TRAINER

Enforcement

Backend:

protect middleware ensures authentication

requireRole([...]) enforces authorization

Frontend:

Route protection via Next.js App Router layouts

UI elements rendered conditionally by role

Rules

TRAINER can never access /admin

ADMIN has full access

Role checks are never client-only

4. Route Protection Strategy (App Router)
Layout-based guards

/dashboard/* → authenticated users only

/admin/* → authenticated ADMIN only

Benefits

No duplicated auth logic in pages

Pages are UI-only

Security is centralized and predictable

5. Invite System (Trainer Onboarding)
Invite lifecycle

Admin creates invite with:

Email

Role

Backend generates:

Secure token

Expiry timestamp

used = false

Invite link shared externally (email/manual)

Invitee opens /invite/:token

Password is set

User account created

Invite marked used

Invitee logs in normally via /login

Properties

Invites are single-use

Expired or used tokens are rejected

No passwords are ever sent by admin

6. Admin Panel
Admin capabilities

View all users

View all invites (Used / Pending)

Create invites (role selection)

Copy invite links

See invite status in real time

Admin panel access

Accessible via /admin

Visible in navigation only for ADMIN

Fully blocked for TRAINER (even via direct URL)

7. Dashboards (Chunk 9)
Common behavior

/dashboard is the default landing page for all roles

Trainer dashboard

Clean, minimal UI

No admin references

Placeholder messaging for future features

Admin dashboard

Summary metrics:

Total users

Total trainers

Pending invites

Shortcut to Admin Panel

Clear indication of admin privileges

8. Navigation & UX (Chunk 8.5)
Role-aware navigation

Admin sees:

Dashboard

Admin Panel

Trainer sees:

Dashboard only

Logout

Always available

Clears server session

Redirects to /login

9. What is intentionally NOT implemented yet

The following are explicitly out of scope as of Milestone 9:

Members (end customers)

Products / memberships

Payments (Authorize.net)

Class scheduling

Check-ins

Analytics

Notifications

These depend on future data model decisions and must not be implemented prematurely.

10. Stability guarantee

From this milestone onward:

Auth logic must not be rewritten

RBAC rules must not be loosened

Invite lifecycle must not be bypassed

Route protection must remain layout-based

All future features must build on top of this foundation, not replace it.

11. Milestone status

Milestones 1–9: COMPLETE and FROZEN

Any changes require an explicit design decision and documentation update.

End of document