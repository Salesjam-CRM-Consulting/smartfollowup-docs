**Last updated:** December 7, 2026  
**Publisher:** Salesjam  
**Extension namespace:** `smartfollowupforzohocrm`

This policy describes how **Smart Follow-up for Zoho CRM** (“Extension”) processes data when you install and use it.

---

## Summary

The Extension reads leads, deals, and activities in **your Zoho CRM organization** and can create a follow-up task for the record owner. Configuration and a Zoho refresh token are stored on a server operated by Salesjam. The refresh token is not sent to the browser.

We do not sell customer data. Data is processed only to provide the Extension’s functionality.

---

## Data we process

### Data stored on the Salesjam server

| Data | Purpose |
|------|---------|
| Zoho organization id, data center, API domain, time zone | Call the correct CRM and schedule runs in the organization time zone |
| OAuth refresh token, encrypted at rest | Read CRM and create tasks without a repeated login |
| Rules (module, pipeline, stages, schedule, task template, toggles) | Decide what to scan and what task to create |
| Run history (time, records found, tasks created, error text) | Show the last run in the settings widget |
| One-time sign-in code, hashed, about 2 minutes | Exchange the Zoho login for a widget session, then delete the code |

The widget session is a short-lived token in the browser. It does not contain the refresh token.

### Data read from Zoho CRM

| Data | Purpose |
|------|---------|
| Leads and deals in the stages selected by a rule | Find records with no next step |
| Tasks, and calls or meetings when the rule includes them | See whether a next step already exists |
| Record owner | Assign the new task |

### Data written to Zoho CRM

A task on the Tasks module: subject, description, due date, owner, link to the lead or deal, and three fields that mark it as created by this Extension (`Smart Follow-up`, rule id, parent record id).

---

## Third-party services

| Service | Role | Location |
|---------|------|----------|
| **Zoho CRM** | Source and destination of CRM records | Your Zoho data center |
| **Zoho Accounts** | Sign-in for the organization | Your Zoho data center |
| **Salesjam API** | Rules, schedule, encrypted refresh token | Operated by Salesjam |

---

## Legal basis and authorization

- An administrator authorizes CRM access when they click **Sign in to Zoho**.
- Runs execute only for an organization that is connected and not disconnected.
- **Disconnect Zoho** disables the organization, drops the cached access token, and replaces the stored refresh token so it can no longer be used.

---

## Data retention

| Data | Retention |
|------|-----------|
| Organization, rules, and run history | Until the organization is disconnected and the publisher deletes the rows, or until you ask for deletion |
| Refresh token | Until disconnect, until Zoho invalidates the grant, or until you ask for deletion |
| One-time sign-in code | Deleted when the session starts, or when it expires |
| Tasks created in CRM | Per your CRM retention. Uninstalling the Extension does not delete those tasks |

---

## Security

- The refresh token is encrypted before it is written to the database.
- The browser receives a session token, not the refresh token.
- CRM calls use Zoho OAuth scopes for leads, deals, tasks, calls, meetings, COQL, organization, users, fields, layouts, and pipelines.

---

## Your rights

Depending on your jurisdiction (including GDPR), you may have rights to access, correct, delete, or restrict processing of personal data.

- **CRM records:** manage them in Zoho CRM.
- **Server copy of the grant and rules:** disconnect in the widget and contact Salesjam to delete the organization row.
- **Privacy requests:** use the support email on the marketplace listing.

---

## Uninstall

When you uninstall the Extension:

- Tasks already created remain in CRM unless you delete them.
- Custom fields on Tasks may remain or be removed according to Zoho’s uninstall behavior.
- The refresh token on the Salesjam server remains until disconnect or a deletion request. Contact support if you need confirmation that the backend row was deleted.

---

## Changes

We may update this policy. The “Last updated” date will change. Continued use after an update means you accept the revised policy.

---

## Contact

**Salesjam** — see Developer Details on the [Zoho Marketplace listing](https://marketplace.zoho.com/) or the support email on the submission form.
