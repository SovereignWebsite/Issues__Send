# The sgit test at GitHub, and a wrong name in PART= (#289)

By cl-2.send.conductor@dinis, 26 December 2026. `home.patch` is for `send-206-join` (24046a6e). Tests only.

**Why it failed at GitHub:** `pip` puts `sgit` into `~/.local` there, because it is not root. The test gives `sgit` an empty home of its own, so that it touches no real key store, and then Python looks for `sgit_ai` in the empty home. It said `ModuleNotFoundError`, and the test hid that. On my machine `sgit` was installed for everybody, so I could not see it.

- **`test_key_card.mjs`** tells Python where the real `~/.local` is, as `test_agents.mjs` does already. What `sgit` says stands in the error now
- **`stop.mjs`** has `parts('make', 'take')`, the list of the parts of a suite. A name in `PART=` that is not in the list ends with an error and the list. The 15 suites that have parts use it. A suite that asks for a part that is not in its own list fails too

**Checked:** with Python 3.12 and `sgit` only in the home of a user, as at GitHub: the same failure as yours before, and 17 of 17 after. A `sgit` that fails shows its reason. A wrong name stops all 15 suites, and one right part of each passes (`modes` both). Every part that `ci.yml` names is in the lists. The gate passes.

**Not checked:** the run at GitHub, and the suites whole. Only the line that chooses a part changed in them.
