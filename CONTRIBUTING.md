# Contributing to 555x402

Thank you for your interest in contributing to the 555x402 platform! This guide will help you understand our development workflow, branching strategy, and contribution standards.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Branching Strategy](#branching-strategy)
- [Development Workflow](#development-workflow)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Testing Requirements](#testing-requirements)
- [Code Review Standards](#code-review-standards)
- [Repository-Specific Guidelines](#repository-specific-guidelines)

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on the code, not the person
- Help others learn and grow

## Getting Started

### Prerequisites

- **For microservices**: Docker, kubectl, doctl
- **For Rust services**: Rust 1.84+, cargo
- **For Go services**: Go 1.21+
- **For Node services**: Node 20+, npm/pnpm
- **For infrastructure**: Terraform, Helm 3, kubectl

### Setting Up Development Environment

```bash
# Clone the repository
git clone git@github.com:Render-Network-OS/[repo-name].git
cd [repo-name]

# Install dependencies
# For Rust: cargo build
# For Go: go mod download
# For Node: npm install

# Run tests
# For Rust: cargo test
# For Go: go test ./...
# For Node: npm test
```

## Branching Strategy

We use **Git Flow** with protected branches and strict PR requirements.

### Branch Types

#### Protected Branches (No Direct Pushes)

**`main`** - Production-ready code
- Deployed to production environments
- Only accepts merges from `develop` via PR
- Requires 2 approvals
- All tests must pass
- No force pushes allowed

**`develop`** - Integration branch
- Pre-production staging
- Only accepts merges from feature/bugfix/hotfix branches via PR
- Requires 1 approval
- All tests must pass
- Automatically deployed to staging

#### Development Branches (Delete After Merge)

**`feature/[name]`** - New features
- Branch from: `develop`
- Merge into: `develop`
- Naming: `feature/user-authentication`, `feature/payment-routing`
- Example: `feature/payai-integration`

**`bugfix/[name]`** - Bug fixes
- Branch from: `develop`
- Merge into: `develop`
- Naming: `bugfix/redis-connection-leak`, `bugfix/webhook-signature`
- Example: `bugfix/kafka-timeout`

**`hotfix/[name]`** - Critical production fixes
- Branch from: `main`
- Merge into: `main` AND `develop`
- Naming: `hotfix/security-patch`, `hotfix/memory-leak`
- Example: `hotfix/rate-limit-bypass`

**`test/[name]`** - Experimental/testing
- Branch from: `develop`
- Merge into: `develop` (optional)
- Naming: `test/load-testing`, `test/new-algorithm`
- Can be deleted without merging

**`docs/[name]`** - Documentation only
- Branch from: `develop`
- Merge into: `develop`
- Naming: `docs/api-reference`, `docs/readme-update`
- Example: `docs/sdk-examples`

### Branch Naming Convention

```
<type>/<ticket-number>-<short-description>

Types:
- feature/  - New functionality
- bugfix/   - Bug fixes
- hotfix/   - Critical production fixes
- test/     - Experimental work
- docs/     - Documentation updates
- refactor/ - Code refactoring (no behavior change)
- perf/     - Performance improvements
- chore/    - Build, CI, dependencies

Examples:
- feature/AGG-123-payai-adapter
- bugfix/ROUTER-456-kafka-reconnect
- hotfix/CRITICAL-789-memory-leak
- docs/SDK-101-add-examples
- perf/INDEXER-222-batch-insert
- chore/DEPS-333-upgrade-solana-sdk
```

## Development Workflow

### 1. Create Feature Branch

```bash
# Update develop
git checkout develop
git pull origin develop

# Create feature branch
git checkout -b feature/AGG-123-payai-integration

# Make changes, commit, push
git add .
git commit -m "feat(router): add PayAI facilitator adapter"
git push origin feature/AGG-123-payai-integration
```

### 2. Keep Branch Updated

```bash
# Regularly sync with develop
git checkout develop
git pull origin develop
git checkout feature/AGG-123-payai-integration
git rebase develop

# Or merge if preferred
git merge develop
```

### 3. Create Pull Request

1. Push your branch to GitHub
2. Navigate to repository → Pull Requests → New PR
3. Base: `develop` ← Compare: `feature/AGG-123-payai-integration`
4. Fill PR template (see below)
5. Request reviewers
6. Wait for CI checks to pass
7. Address review feedback
8. Merge after approval

## Commit Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/).

### Commit Message Format

```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Formatting, missing semicolons, etc.
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `perf`: Performance improvement
- `test`: Adding or updating tests
- `build`: Build system or external dependencies
- `ci`: CI configuration files and scripts
- `chore`: Other changes that don't modify src or test files

### Scopes

- `router` - agg-facilitator-router
- `indexer` - agg-indexer
- `gateway` - api-gateway
- `hyperlink` - hyperlink services
- `session` - session-manager
- `watchdog` - agg-facilitator-watchdog
- `infra` - infrastructure/k8s/terraform
- `sdk` - SDK packages
- `docs` - documentation

### Examples

```bash
feat(router): add PayAI facilitator adapter with term mapping

Implements PayAI integration with automatic sender/recipient → payer/payee
terminology translation. Includes health check and settlement methods.

Closes #123

---

fix(indexer): handle self-signed Postgres SSL certificates

Added rejectUnauthorized: false for DigitalOcean managed Postgres
which uses self-signed certs.

Fixes #456

---

docs(sdk): add comprehensive README for AGG package

- API reference with all methods
- Examples for Express, Next.js, webhooks
- Troubleshooting section
- 700+ lines of documentation

---

perf(router): batch Redis operations for 10x throughput

Changed from sequential hSet to pipeline for facilitator health updates.
Reduces Redis round-trips from N to 1.

Benchmark: 100 facilitators
- Before: 250ms
- After: 25ms
```

## Pull Request Process

### PR Template

When creating a PR, use this template:

```markdown
## Description

[Brief description of changes]

## Type of Change

- [ ] Feature (new functionality)
- [ ] Bug fix (non-breaking fix)
- [ ] Hotfix (critical production fix)
- [ ] Refactor (code improvement, no behavior change)
- [ ] Performance improvement
- [ ] Documentation update
- [ ] Test addition/update

## Related Issues

Closes #[issue-number]
Relates to #[issue-number]

## Changes Made

- Added X
- Modified Y
- Removed Z

## Testing

- [ ] Unit tests added/updated
- [ ] Integration tests pass
- [ ] E2E tests pass
- [ ] Manual testing completed

## Checklist

- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] No new warnings/errors
- [ ] Tests added for new functionality
- [ ] All tests passing
- [ ] No secrets or sensitive data committed

## Screenshots (if applicable)

[Add screenshots for UI changes]

## Deployment Notes

[Any special deployment considerations]
```

### PR Review Requirements

**For `develop` branch:**
- ✅ 1 approval required
- ✅ All CI checks must pass
- ✅ No merge conflicts
- ✅ Branch up-to-date with base

**For `main` branch:**
- ✅ 2 approvals required
- ✅ All CI checks must pass
- ✅ Staging deployment successful
- ✅ Release notes prepared
- ✅ No merge conflicts

### CI Checks Required

All PRs must pass:
- ✅ **Unit tests** (80% coverage minimum)
- ✅ **Linting** (cargo clippy / eslint / golangci-lint)
- ✅ **Type checking** (tsc --noEmit)
- ✅ **Build** (successful Docker build)
- ✅ **Security scan** (no secrets, dependency audit)
- ✅ **Integration tests** (for infra changes)

## Testing Requirements

### Unit Tests

**Minimum coverage**: 80% for all new code

```bash
# Rust
cargo test
cargo tarpaulin --out Xml  # Coverage report

# TypeScript/Node
npm test
npm run test:coverage

# Go
go test -v -race -coverprofile=coverage.out ./...
go tool cover -html=coverage.out
```

### Integration Tests

Required for:
- Database schema changes
- API endpoint changes
- Service-to-service communication changes

### E2E Tests

Required for:
- New payment flows
- Facilitator integrations
- User-facing features

## Code Review Standards

### What Reviewers Look For

**Code Quality:**
- Clear, self-documenting code
- Appropriate comments for complex logic
- No code duplication (DRY principle)
- Error handling for all failure paths
- Consistent with existing code style

**Architecture:**
- Follows established patterns
- Proper separation of concerns
- No tight coupling
- Scalable design

**Security:**
- Input validation
- No SQL injection vulnerabilities
- Secrets via environment variables
- Proper authentication/authorization

**Performance:**
- No N+1 queries
- Efficient algorithms
- Proper indexing for database queries
- Caching where appropriate

**Tests:**
- Tests cover happy path
- Tests cover error cases
- Tests are deterministic (no flakiness)
- Test names clearly describe what they test

### Review Response Time

- **Critical hotfixes**: Within 2 hours
- **Regular PRs**: Within 24 hours
- **Large PRs (>500 lines)**: Within 48 hours

### Addressing Feedback

```bash
# Make requested changes
git add .
git commit -m "fix: address PR feedback - improve error handling"
git push origin feature/your-branch

# If you disagree with feedback, discuss in PR comments
# Be open to learning and alternative approaches
```

## Repository-Specific Guidelines

### Microservices (Router, Indexer, Gateway, etc.)

**File Structure:**
```
├── src/           # Source code
├── tests/         # Unit tests
├── Dockerfile     # Multi-stage Docker build
├── .github/
│   └── workflows/
│       ├── build-deploy.yml
│       └── ops.yml
└── README.md
```

**Required:**
- Dockerfile with multi-stage build
- Health/readiness endpoints
- Metrics endpoint (Prometheus format)
- Structured logging (JSON preferred)
- Graceful shutdown handlers

### SDKs (@555x402/*, @vap/*)

**File Structure:**
```
├── src/
│   ├── index.ts
│   └── __tests__/
├── examples/
├── package.json
├── tsconfig.json
├── README.md       # 500+ lines minimum
└── CHANGELOG.md
```

**Required:**
- Comprehensive README with examples
- TypeScript type definitions
- Semantic versioning
- Changelog updates
- npm publish workflow

### Infrastructure (555x402-infra)

**Changes Require:**
- Terraform plan output in PR
- Manifest dry-run validation
- Migration rollback script (for DB changes)
- Deployment runbook update

## Release Process

### Versioning

We use [Semantic Versioning](https://semver.org/):
- **MAJOR**: Breaking changes (v2.0.0)
- **MINOR**: New features, backward compatible (v1.1.0)
- **PATCH**: Bug fixes, backward compatible (v1.0.1)

### Creating a Release

```bash
# 1. Ensure develop is stable
git checkout develop
git pull

# 2. Create release branch
git checkout -b release/v1.2.0

# 3. Update version numbers
# - package.json (for SDKs)
# - Cargo.toml (for Rust)
# - version constants in code

# 4. Update CHANGELOG.md
# Add release notes under ## [1.2.0] - 2025-11-11

# 5. Commit
git add .
git commit -m "chore: bump version to 1.2.0"

# 6. Create PR to main
# Base: main ← Compare: release/v1.2.0

# 7. After merge, tag release
git checkout main
git pull
git tag -a v1.2.0 -m "Release v1.2.0"
git push origin v1.2.0

# 8. Merge back to develop
git checkout develop
git merge main
git push origin develop
```

### Hotfix Process

```bash
# 1. Branch from main
git checkout main
git pull
git checkout -b hotfix/critical-bug

# 2. Fix, test, commit
git commit -m "fix: critical security issue"

# 3. PR to main (fast-track approval)
# 4. After merge, also merge to develop
git checkout develop
git merge main
git push origin develop

# 5. Tag hotfix
git tag -a v1.1.1 -m "Hotfix v1.1.1"
git push origin v1.1.1
```

## Branch Protection Rules

### `main` Branch Protection

**Required status checks:**
- Unit tests (all services)
- Integration tests
- E2E tests
- Linting
- Security scan
- Build success

**Merge requirements:**
- 2 approving reviews
- All conversations resolved
- Branch up-to-date
- Signed commits (recommended)
- Linear history (rebase or squash)

**Restrictions:**
- No direct pushes (admins included)
- No force pushes
- No deletions
- Require PR

### `develop` Branch Protection

**Required status checks:**
- Unit tests
- Integration tests
- Linting
- Build success

**Merge requirements:**
- 1 approving review
- All conversations resolved
- Branch up-to-date

**Restrictions:**
- No direct pushes
- No force pushes
- No deletions
- Require PR

### Feature Branches

**Naming patterns:**
- `feature/*`
- `bugfix/*`
- `hotfix/*`
- `docs/*`
- `test/*`
- `refactor/*`
- `perf/*`
- `chore/*`

**Lifecycle:**
- Created from `develop` (or `main` for hotfixes)
- Merged back via PR
- Deleted after successful merge
- Max lifetime: 2 weeks (stale branches cleaned up)

## Setting Up Branch Protection (Admins)

### GitHub UI Method

1. Navigate to repository → Settings → Branches
2. Click "Add branch protection rule"
3. Branch name pattern: `main`
4. Enable:
   - ✅ Require pull request before merging
   - ✅ Require approvals: 2
   - ✅ Dismiss stale reviews
   - ✅ Require review from Code Owners
   - ✅ Require status checks to pass
   - ✅ Require branches to be up to date
   - ✅ Require conversation resolution
   - ✅ Require signed commits (recommended)
   - ✅ Require linear history
   - ✅ Include administrators
   - ✅ Restrict pushes (no one can push directly)
   - ✅ Restrict force pushes
   - ✅ Restrict deletions
5. Save changes
6. Repeat for `develop` with 1 approval instead of 2

### GitHub CLI Method

```bash
# Protect main branch (all repos)
repos=(
  "555x402-api-gateway"
  "555x402-hyperlink-link-service"
  "555x402-agg-indexer"
  "555x402-session-manager"
  "555x402-agg-facilitator-watchdog"
  "555x402-agg-facilitator-router"
  "555x402-infra"
  "555x402-docs"
  "555x402-agg-sdk"
  "555x402-vap-sdk"
  "555x402-hyperlink"
  "555x402-solana-express"
  "555x402-hyperlink-landing"
)

for repo in "${repos[@]}"; do
  echo "Protecting main in $repo..."
  
  # Create develop branch if doesn't exist
  gh api /repos/Render-Network-OS/$repo/git/refs/heads/main --jq .object.sha | \
  xargs -I {} gh api /repos/Render-Network-OS/$repo/git/refs \
    -f ref=refs/heads/develop -f sha={}
  
  # Protect main
  gh api /repos/Render-Network-OS/$repo/branches/main/protection \
    --method PUT \
    -f required_pull_request_reviews[required_approving_review_count]=2 \
    -f required_pull_request_reviews[dismiss_stale_reviews]=true \
    -f required_pull_request_reviews[require_code_owner_reviews]=true \
    -f required_status_checks[strict]=true \
    -f required_status_checks[contexts][]=build-push-deploy \
    -f required_status_checks[contexts][]=test \
    -f enforce_admins=true \
    -f required_linear_history=true \
    -f allow_force_pushes=false \
    -f allow_deletions=false \
    -f restrictions=null
  
  # Protect develop
  gh api /repos/Render-Network-OS/$repo/branches/develop/protection \
    --method PUT \
    -f required_pull_request_reviews[required_approving_review_count]=1 \
    -f required_pull_request_reviews[dismiss_stale_reviews]=true \
    -f required_status_checks[strict]=true \
    -f required_status_checks[contexts][]=build \
    -f required_status_checks[contexts][]=test \
    -f enforce_admins]=true \
    -f required_linear_history=true \
    -f allow_force_pushes=false
  
  echo "✓ $repo protected"
done
```

## CODEOWNERS

Create `.github/CODEOWNERS` in each repo:

```
# Global owners (review all PRs)
*       @your-github-username @team-lead

# Specific paths
/src/   @backend-team
/infra/ @devops-team
/docs/  @docs-team

# Critical files require specific approval
Dockerfile              @devops-lead
.github/workflows/      @ci-cd-lead
db/migrations/          @database-lead
```

## Creating Develop Branches

Run this script to create `develop` branches in all repos:

```bash
#!/usr/bin/env bash
set -euo pipefail

repos=(
  "555x402-api-gateway"
  "555x402-hyperlink-link-service"
  "555x402-agg-indexer"
  "555x402-session-manager"
  "555x402-agg-facilitator-watchdog"
  "555x402-agg-facilitator-router"
  "555x402-infra"
  "555x402-docs"
  "555x402-agg-sdk"
  "555x402-vap-sdk"
  "555x402-hyperlink"
  "555x402-solana-express"
  "555x402-hyperlink-landing"
)

for repo in "${repos[@]}"; do
  echo "Creating develop branch in $repo..."
  
  cd "/Users/mac/Desktop/Work/555x402/repos/$repo"
  
  # Fetch latest main
  git checkout main
  git pull origin main
  
  # Create develop from main
  git checkout -b develop 2>/dev/null || git checkout develop
  git merge main --no-edit 2>/dev/null || true
  
  # Push develop
  git push -u origin develop
  
  echo "✓ $repo develop branch created"
done

echo "All develop branches created!"
```

## Example Contribution Flow

### Scenario: Adding PayAI Integration

```bash
# 1. Start from develop
git checkout develop
git pull origin develop

# 2. Create feature branch
git checkout -b feature/AGG-234-payai-adapter

# 3. Implement
# - Add src/facilitators/payai.rs
# - Update Cargo.toml
# - Add tests/payai_tests.rs

# 4. Commit incrementally
git add src/facilitators/payai.rs
git commit -m "feat(router): add PayAI facilitator adapter structure"

git add tests/payai_tests.rs
git commit -m "test(router): add PayAI adapter unit tests"

git add Cargo.toml
git commit -m "build(router): add async-trait dependency for PayAI"

# 5. Run tests locally
cargo test
cargo clippy

# 6. Push
git push origin feature/AGG-234-payai-adapter

# 7. Create PR on GitHub
# Base: develop ← Compare: feature/AGG-234-payai-adapter

# 8. Wait for CI and reviews

# 9. Address feedback
git add .
git commit -m "fix: address PR feedback - improve error handling"
git push

# 10. Squash and merge after approval

# 11. Delete branch
git checkout develop
git pull
git branch -d feature/AGG-234-payai-adapter
```

## Common Scenarios

### Rebasing onto Develop

```bash
git checkout develop
git pull origin develop
git checkout feature/your-branch
git rebase develop

# Resolve conflicts if any
git add .
git rebase --continue

# Force push (your feature branch only!)
git push origin feature/your-branch --force-with-lease
```

### Splitting Large PRs

If your PR is >500 lines:

```bash
# Split into smaller PRs
git checkout -b feature/part-1-data-model
# Move only data model changes
git commit -m "feat: add data model for PayAI"
git push origin feature/part-1-data-model
# Create PR

git checkout develop
git checkout -b feature/part-2-api-client
# Move API client code
# Create separate PR
```

### Emergency Hotfix

```bash
# Critical production bug found!

# 1. Branch from main
git checkout main
git pull origin main
git checkout -b hotfix/security-patch-789

# 2. Fix
git commit -m "fix: patch SQL injection vulnerability"

# 3. PR to main (mark as hotfix, request fast-track review)
# 4. After merge to main, immediately merge to develop
git checkout develop
git pull origin develop
git merge main
git push origin develop
```

## Getting Help

- **Questions**: Open a GitHub Discussion
- **Bugs**: Create an Issue with reproduction steps
- **Features**: Create an Issue with use case description
- **Security**: Email security@rendernet.work (do not open public issue)

## Recognition

Contributors will be:
- Listed in repository contributors page
- Mentioned in release notes
- Acknowledged in documentation (for significant contributions)

Thank you for contributing to 555x402! 🙏

