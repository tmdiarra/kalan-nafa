'use strict';
/* Authorization engine: role-based plus relationship-based access control, deny by default.
   Every route asks `can(actor, action, target)`; the rules below are the single source of truth.
   Relationships:
     guardian(a, s)  a is a parent linked to student s (created by a, or linked with s's own link code)
     teaches(a, s)   a is the teacher of a class that s belongs to
     creator(a, s)   a created the account of s (managed account)
   A pending teacher (not yet approved by an administrator) has the rights of a plain signed-in user only. */

function createPolicy(db) {
  const qGuardian = db.prepare('SELECT 1 FROM guardians WHERE guardian_id = ? AND student_id = ?');
  const qTeaches = db.prepare('SELECT 1 FROM class_members m JOIN classes c ON c.id = m.class_id WHERE c.teacher_id = ? AND m.student_id = ?');
  const guardian = (a, s) => a.role === 'parent' && !!qGuardian.get(a.id, s.id);
  const teaches = (a, s) => a.role === 'teacher' && a.status === 'active' && !!qTeaches.get(a.id, s.id);
  const creator = (a, s) => s.created_by === a.id;
  const self = (a, t) => !!t && a.id === t.id;
  const admin = (a) => a.role === 'admin' && a.status === 'active';
  const activeTeacher = (a) => a.role === 'teacher' && a.status === 'active';
  const student = (t) => !!t && t.role === 'student';

  const RULES = {
    /* learner progress */
    'progress:read': (a, t) => student(t) && (self(a, t) || guardian(a, t) || teaches(a, t) || admin(a)),
    'progress:write': (a, t) => student(t) && self(a, t),
    /* students managed by parents and teachers */
    'student:create': (a) => a.role === 'parent' || activeTeacher(a) || admin(a),
    'student:view': (a, t) => student(t) && (self(a, t) || guardian(a, t) || teaches(a, t) || admin(a)),
    'student:update': (a, t) => student(t) && (self(a, t) || guardian(a, t) || (teaches(a, t) && creator(a, t)) || admin(a)),
    /* A teacher may reset only the accounts they created, so a parent-created or self-registered account cannot be
       taken over from a class roster. Guardians were authorised by the student (link code) or created the account. */
    'student:reset-password': (a, t) => student(t) && (guardian(a, t) || (teaches(a, t) && creator(a, t)) || admin(a)),
    'student:delete': (a, t) => student(t) && ((guardian(a, t) && creator(a, t)) || admin(a)),
    'student:unlink': (a, t) => student(t) && guardian(a, t),
    /* classes */
    'class:create': (a) => activeTeacher(a),
    'class:manage': (a, c) => !!c && ((activeTeacher(a) && c.teacher_id === a.id) || admin(a)),
    'class:join': (a) => a.role === 'student',
    /* own account */
    'self:delete': (a) => !(a.role === 'student' && a.created_by),   /* a managed pupil is deleted by the adult who created it */
    /* administration */
    'admin:users': (a) => admin(a),
    'admin:audit': (a) => admin(a)
  };

  function can(actor, action, target) {
    if (!actor || actor.status === 'disabled') return false;
    const rule = RULES[action];
    if (!rule) throw new Error('unknown action ' + action);
    try { return !!rule(actor, target); } catch (e) { return false; }
  }
  return { can, guardian, teaches, creator, RULES };
}

module.exports = { createPolicy };
