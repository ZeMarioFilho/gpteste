<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Store uploaded lesson media as Lovable Assets pointers and resolve their URLs through the central content links map so lesson pages and the library share the same files.
- Store uploaded teaching-plan PDFs as Lovable Assets pointers in the central content links map so downloads use the same asset-resolution flow as lesson materials.
- Quiz data is accessed only through server functions using the admin client; students are identified by an id in localStorage (no auth) by the professor's choice, so quiz tables have RLS with no client policies.
- Answer keys and explanations are returned only after an answer is submitted (practice) or the exam is finished; question delivery strips them.
- Non-repetition: `draw_questions` SQL function excludes questions viewed since the filter's cycle start (`student_cycles`), so views are shared across modes and filters.
- Answers and exam items store `question_version`; imports that change content create a new `question_versions` row so past results never change.
- Admin area (/admin) uses Cloud sign-in plus `has_role(admin)`; the professor's email gets admin via an auth.users trigger.
- Import validation lives in `src/lib/quiz-schema.ts` and runs both in the browser preview and again on the server.
