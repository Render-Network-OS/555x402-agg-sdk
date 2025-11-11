## Description

<!-- Provide a brief description of the changes in this PR -->

## Type of Change

<!-- Check all that apply -->

- [ ] 🎉 Feature (new functionality)
- [ ] 🐛 Bug fix (non-breaking fix)
- [ ] 🔥 Hotfix (critical production fix)
- [ ] ♻️ Refactor (code improvement, no behavior change)
- [ ] ⚡ Performance improvement
- [ ] 📚 Documentation update
- [ ] 🧪 Test addition/update
- [ ] 🔧 Configuration/infrastructure change

## Related Issues

<!-- Link related issues -->

Closes #
Relates to #

## Changes Made

<!-- Detailed list of changes -->

- Added:
  - 
- Modified:
  - 
- Removed:
  - 

## Testing

<!-- Describe testing performed -->

- [ ] Unit tests added/updated
- [ ] Integration tests pass
- [ ] E2E tests pass
- [ ] Manual testing completed
- [ ] Load testing performed (if applicable)

**Test Commands Run:**
```bash
# List commands used to test
cargo test
npm test
go test ./...
```

**Test Coverage:**
- Before: X%
- After: Y%

## Code Quality Checklist

- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated (README, API docs, etc.)
- [ ] No new compiler warnings or linter errors
- [ ] No secrets or sensitive data in code
- [ ] Error handling added for new code paths
- [ ] Logging added for important operations

## Database Changes

<!-- If this PR includes database migrations -->

- [ ] Migration script added to `db/migrations/`
- [ ] Migration is idempotent (safe to run multiple times)
- [ ] Rollback script provided (if applicable)
- [ ] Tested on dev/staging database

**Migration file:** `db/migrations/[filename].sql`

## Breaking Changes

<!-- List any breaking changes and migration steps -->

- [ ] No breaking changes
- [ ] Breaking changes (list below with migration guide)

**Breaking changes:**
- 

**Migration guide:**
```
Steps to upgrade from previous version...
```

## Deployment Notes

<!-- Any special considerations for deployment -->

- [ ] No special deployment steps
- [ ] Requires environment variable changes (list below)
- [ ] Requires manual steps (list below)
- [ ] Requires service restart
- [ ] Requires database migration

**Environment variables:**
```bash
NEW_VAR=value
```

**Manual steps:**
1. 
2. 

## Screenshots

<!-- Add screenshots for UI changes -->

**Before:**


**After:**


## Performance Impact

<!-- If applicable -->

- [ ] No performance impact
- [ ] Performance improved
- [ ] Performance impact acceptable (explain below)

**Benchmarks:**
```
Before: 
After: 
```

## Security Considerations

<!-- Security impact of changes -->

- [ ] No security impact
- [ ] Security review required
- [ ] Penetration testing required

**Security notes:**
- 

## Rollback Plan

<!-- How to rollback if this causes issues in production -->

```bash
# Steps to rollback
git revert [commit-sha]
# or
kubectl rollout undo deploy/[service-name]
```

## Reviewer Notes

<!-- Anything reviewers should pay special attention to -->

**Focus areas for review:**
- 
- 

**Questions for reviewers:**
- 
-

## Post-Merge Tasks

<!-- Tasks to complete after merge -->

- [ ] Update documentation site
- [ ] Announce in Discord/Slack
- [ ] Create follow-up issues
- [ ] Monitor metrics after deploy
- [ ] Update changelog

---

**Contributor Checklist:**
- [ ] I have read the [CONTRIBUTING.md](../CONTRIBUTING.md) guide
- [ ] My code follows the project's style guidelines
- [ ] I have performed a self-review
- [ ] I have commented complex code
- [ ] I have updated documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix/feature works
- [ ] New and existing tests pass locally
- [ ] I have checked my code for security vulnerabilities

