---
order: 41
key: "PLAN"
art: "checklist"
title: "Check a Terraform plan for surprises before you apply it"
topic: "Cloud and servers"
summary: "One prompt that lists what will be destroyed, opened up or made more expensive, and ends with go, stop or ask."
name: "Terraform plan check"
what: "A second reader for your plan, before apply."
problem: "Is this Terraform plan safe to apply?"
fix: "A short risk list and a go, stop or ask."
time: "5 min"
needs: ["A coding agent such as Claude Code", "Terraform", "jq"]
---

## What it does

Terraform builds cloud resources from text files. A **plan** is its list of what it is about to change. Long plans are easy to skim, and one line can delete a database. This prompt makes your agent read the plan and pull out the risky parts. It never applies anything. It uses [terraform show](https://developer.hashicorp.com/terraform/cli/commands/show), which prints a saved plan.

## Set it up

You need Terraform and [jq](https://jqlang.org/download/), a small tool that picks fields out of JSON. Run these in your Terraform folder to save a plan:

```
terraform plan -out=tfplan
terraform show -no-color tfplan
```

**A plan file can hold passwords and keys in plain text.** The normal view hides values marked as sensitive, but `terraform show -json` prints them in full. Do not paste the JSON into a chat, and do not commit `tfplan` to git. HashiCorp explains this in [managing sensitive data](https://developer.hashicorp.com/terraform/language/manage-sensitive-data).

## The prompt to copy

```
Review the Terraform plan in [folder] before I apply it. The plan file is
[tfplan]. This is for [dev / staging / production].

Rules:
- Never run apply, destroy, import or any "terraform state" command.
- Never print the full JSON or any password, key or token.
- To list the changes, run:
  terraform show -json [tfplan] | jq -r '.resource_changes[]
    | select(.change.actions != ["no-op"])
    | "\(.change.actions | join("+"))  \(.address)  \(.change.replace_paths // [] | map(join(".")) | join(","))"'
- For details, use: terraform show -no-color [tfplan]

Report, with the resource address and the line that shows it:
1. Destroyed or replaced, and whether data would be lost
2. Opened to the internet (public access, 0.0.0.0/0, ::/0, public buckets)
3. Wider permissions (new roles, admin rights, "*" in a policy)
4. Likely to cost more (bigger sizes, more copies, new paid services).
   Do not guess prices. Tell me where to check them.

End with one word, GO, STOP or ASK, and the reason. Say what you
could not tell from the plan.
```

## What good looks like

This is a real result of the list command, from a small test using only local files, not a cloud account:

```
delete  local_file.backup
delete+create  local_file.config  file_permission,content
```

So one file is removed, and another is deleted and made again because its permission and content changed. The normal view showed that the plan widened that permission from `0600` (only the owner can read it) to `0666` (anyone on the machine can read and write it).

A good report lists both, flags the permission, and says STOP or ASK. In the same test, the normal view showed the file content as `(sensitive value)`, while the JSON contained the password as plain text.

Your plan will be longer. Check that every `delete` in the command output also appears in the report.

## Ask next

```
For each replaced resource, which setting forces the replacement? Is there a
way to change it in place?
```

```
What data do I need to back up before this? Give me the steps, do not run them.
```

```
Suggest a change to the .tf files that removes the risk. Show the diff only.
```

## Common mistakes

- **Treating GO as approval.** The report is a second opinion. You still read the destroy lines yourself.
- **Reading only the summary line.** `1 to add, 2 to destroy` does not tell you what gets lost.
- **Missing replacements.** `-/+` or `delete+create` means the old resource is removed first.
- **Reviewing one plan and applying another.** Apply the saved file you reviewed, not a fresh plan.
- **Leaving plan files around.** Delete `tfplan` when you finish.
