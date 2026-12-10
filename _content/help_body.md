The extension finds leads and deals with no next step and creates a task for the owner.

---

## Connect

1. Open **Settings** → Smart Follow-up. The same widget is on the **Smart Follow-up for Zoho** web tab in the left CRM menu.
2. Click **Sign in to Zoho** and approve access.
3. The organization time zone appears under the title. The schedule and the task due date use that zone.

An administrator connects the organization once. **Disconnect Zoho** removes the server’s access to CRM. Rules stay, and scheduled runs stop until someone signs in again.

---

## A rule

Each rule checks one module on its own schedule. A deal rule can be limited to one pipeline. There is one rule per module and pipeline pair.

### Which records we check

| Field | Meaning |
|-------|---------|
| **Module** | Leads or Deals |
| **Pipeline** | Deals only. **All pipelines** covers deals that are not in a pipeline already used by another rule |
| **Stages and statuses** | Lead Status for leads, Stage for deals. A record in another stage is skipped |
| **A task counts as closed in** | Checked statuses do not hold the record. Every other status counts as an open task |

A converted lead is skipped.

### When we run

| Mode | Meaning |
|------|---------|
| **Every** | Every N minutes, hours, or days. N is at least 1. The first run starts when you save. The next run is N after the start of the previous successful run |
| **At a set time** | Daily at HH:MM in the organization time zone. Days are Mon–Sun. If no day is selected, the rule runs every day. A missed minute is not replayed later the same day |

CRM is not called before the rule is due. A disabled rule does not run on the schedule. **Run now** still runs once, including for a disabled rule, and does not move the next scheduled time.

### Which task to create

The record owner receives the task.

| Field | Meaning |
|-------|---------|
| **Task name** and **Description** | Task text. Placeholders are below |
| **Due in days** | Days added to today in the organization time zone. 0 means due today |
| **Create tasks** | Off: the run only counts records and creates nothing |
| **Count calls** | A future scheduled call on this record blocks a new task |
| **Count meetings** | A future meeting that is not cancelled blocks a new task |

Placeholders:

| Code | Lead | Deal |
|------|------|------|
| `{Record_Name}` | Full Name, otherwise first and last name | Deal Name |
| `{Stage}` | Lead Status | Stage |
| `{Owner}` | Owner name | Owner name |
| `{Module}` | Leads | Deals |

The task name is cut at 255 characters.

---

## What counts as a next step

A new task is not created when the record already has:

- an open Smart Follow-up task, even if it is overdue;
- another open task due today or later in the organization time zone;
- a future scheduled call, when the rule counts calls;
- a future meeting that is not cancelled, when the rule counts meetings.

These do not block a new task:

- a task in a status you marked as closed;
- an overdue task that this extension did not create;
- a past, finished, or cancelled call;
- a past or cancelled meeting.

If the automatic task is closed and no new activity appears, the next run creates another one. An open automatic task is never duplicated.

If no closed status is selected, a completed task with a future due date still blocks the record.

---

## Run result

After **Run now**, and after a scheduled run, the list shows how many records were found and how many tasks were created.

If a module has more than 100,000 rows matching the rule, the run stops at that limit. Tasks are still created for the rows already read, and the error is `Scan stopped at the page limit`.

---

## FAQ

**Why was no task created?**  
The record is outside the selected stages, it already has a next step, the rule is off and you did not click **Run now**, or **Create tasks** is off.

**Why did a second task appear?**  
The first automatic task was closed, and the record has no new meeting, call, or open task.

**Why did an overdue task from a rep not stop a new one?**  
Only an open Smart Follow-up task, or an open task due today or later, counts. Someone else’s overdue task is not treated as the next step.

- [Інструкція українською](../help-uk/)
