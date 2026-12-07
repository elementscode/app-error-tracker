import { test, assert, session, ForbiddenError, db } from "@elements/app";
import { projectOrThrow } from "#app/shared/services/projects";

test("projects", () => {
  test("only members can open a project's pages", () => {
    // Emails are unique and other test files insert users too.
    let email = `u.${crypto.randomUUID().slice(0, 8)}@t.dev`;
    let user = db.query<{ id: string }>`insert into users (email, name, passwordHash) values (${email}, 'U', 'x') returning id`.firstOrThrow().id;
    let projectId = db.query<{ id: string }>`insert into projects (name) values ('P') returning id`.firstOrThrow().id;
    session.login({ userId: user, userName: "U" });

    let threw = false;
    try {
      projectOrThrow(projectId);
    } catch (err) {
      threw = true;
      assert(err instanceof ForbiddenError, `got ${err}`);
    }
    assert(threw);

    db.query`insert into projectMembers (projectId, userId) values (${projectId}, ${user})`;
    assert(projectOrThrow(projectId).name === "P");
  });
});
