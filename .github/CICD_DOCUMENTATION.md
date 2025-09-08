# CI/CD Pipeline Configuration

This document describes the CI/CD pipeline setup for the B2B-Revamp-UI project.

## Branch Strategy

This project uses a **single-branch strategy** with only the `main` branch:

- **`main`**: Production-ready code that gets automatically deployed to production

## Workflow Overview

### 1. Main CI/CD Pipeline (`ci.yml`)
**Triggers:** 
- Push to `main` branch
- Pull requests to `main` branch

**Jobs:**
1. **Lint & Type Check** - ESLint and TypeScript validation
2. **Security Audit** - npm audit for vulnerabilities  
3. **Build** - Next.js build with artifact upload
4. **Bundle Analysis** - Webpack bundle size analysis
5. **Performance Test** - Lighthouse CI performance metrics
6. **Deploy Production** - Vercel deployment to production (main branch only)
7. **Notify** - Slack notifications for deployment status

### 2. Pull Request Checks (`pr-checks.yml`)
**Triggers:** Pull requests to `main` branch

**Jobs:**
- PR title format validation (conventional commits)
- Lint only changed files
- TODO/FIXME comment detection
- Bundle size impact analysis
- Auto-reviewer assignment
- Code quality checks
- Accessibility testing

### 3. Security Scanning (`security.yml`)
**Triggers:**
- Push to `main` branch
- Pull requests to `main` branch  
- Daily at 3 AM UTC

**Jobs:**
- SAST (Static Application Security Testing)
- Dependency vulnerability scanning
- Secrets detection
- Container security (if Docker is used)
- Security alert notifications

### 4. Scheduled Maintenance (`maintenance.yml`)
**Triggers:** Weekly on Sundays at 2 AM UTC

**Jobs:**
- Dependency update checks
- Security vulnerability scanning
- Performance baseline recording
- Code cleanup automation

## Deployment Strategy

### Production Deployment
- **Trigger**: Push to `main` branch
- **Target**: Vercel production environment
- **Automatic**: Yes, after all checks pass

### Preview Deployments
- **Trigger**: Pull requests to `main` branch
- **Target**: Vercel preview URLs
- **Purpose**: Testing changes before merge

## Required Secrets

Configure these secrets in your GitHub repository settings:

```bash
# Vercel Deployment
VERCEL_TOKEN=your_vercel_token
VERCEL_ORG_ID=your_org_id  
VERCEL_PROJECT_ID=your_project_id

# Notifications (Optional)
SLACK_WEBHOOK_URL=your_slack_webhook

# Security Tools (Optional)
SNYK_TOKEN=your_snyk_token
SEMGREP_APP_TOKEN=your_semgrep_token
GITLEAKS_LICENSE=your_gitleaks_license
```

## Workflow Features

### Quality Gates
- TypeScript compilation must pass
- ESLint checks must pass
- Security audit must pass (no high/critical vulnerabilities)
- Performance thresholds must be met

### Security Features
- Automated dependency vulnerability scanning
- Secret detection in code changes
- Security-focused ESLint rules
- Regular security audits

### Performance Monitoring
- Bundle size analysis and alerts
- Lighthouse performance testing
- Performance regression detection

### Notifications
- Slack alerts for deployment status
- GitHub issues created for security/maintenance items
- PR status checks

## Best Practices

1. **Conventional Commits**: Use conventional commit format for PR titles
2. **Small PRs**: Keep pull requests focused and small
3. **Code Reviews**: All changes require review before merging
4. **Security First**: Address security issues immediately
5. **Performance Monitoring**: Monitor bundle size and performance metrics

## Troubleshooting

### Failed Deployments
1. Check the GitHub Actions logs
2. Verify all required secrets are configured
3. Ensure Vercel project is properly linked
4. Check for TypeScript or lint errors

### Security Alerts
1. Review security scan results
2. Update vulnerable dependencies
3. Address any detected secrets or security issues
4. Re-run security scans after fixes

### Performance Issues
1. Check Lighthouse scores in CI
2. Analyze bundle size reports
3. Optimize large dependencies
4. Review performance baseline trends
