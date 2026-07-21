# 💳 Payment API — Phase 1: Enterprise CI Pipeline

This is **Phase 1** of a 6-phase DevOps project.
We build a simple Payment REST API and set up a full CI pipeline using GitHub Actions.

---

## 📁 Project Structure

```
phase-1-ci-pipeline/
├── src/
│   ├── app.js                     # Express app entry point
│   └── routes/
│       └── payment.js             # Payment route handlers
├── tests/
│   └── payment.test.js            # Jest test suite
├── .github/
│   └── workflows/
│       └── ci.yml                 # GitHub Actions CI pipeline
├── .gitignore
├── package.json
└── README.md
```

---

## 🧠 Concepts Covered in Phase 1

| Concept | What You Learn |
|---|---|
| GitHub Actions | Automate CI on every push/PR |
| Triggers | push, pull_request, branch filters |
| Jobs | lint, test, build, security, summary |
| Steps | Individual tasks inside a job |
| Runners | ubuntu-latest VM that runs your jobs |
| Matrix Builds | Run tests on Node 18 and Node 20 |
| needs | Job dependency and ordering |
| Cache | Cache node_modules to speed up builds |
| Artifacts | Upload test reports and build output |
| Environment Variables | Pass config to workflow steps |
| Secrets | Securely store sensitive values |
| continue-on-error | Don't fail pipeline on warnings |

---

## 🔁 CI Pipeline Flow

```
git push
    │
    ▼
┌──────────────┐
│     lint     │  ← Check syntax errors
└──────┬───────┘
       │
  ┌────┴──────────────────┐
  ▼                       ▼
┌──────────────┐   ┌──────────────┐
│ test Node 18 │   │   security   │  ← Run in parallel
│ test Node 20 │   │    audit     │
└──────┬───────┘   └──────────────┘
       │
       ▼
┌──────────────┐
│    build     │  ← Verify app starts + upload artifact
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   summary    │  ← Print result of all jobs
└──────────────┘
```

---

## 🚀 Step-by-Step Setup Instructions

### Step 1 — Check Prerequisites

```bash
node -v        # v18 or v20
npm -v         # v9+
git --version  # v2+
```

---

### Step 2 — Navigate to Phase 1

```bash
cd /Users/saicandy/Downloads/payment-api/phase-1-ci-pipeline
```

---

### Step 3 — Install Dependencies

```bash
npm install
```

This installs:
- `express` — web framework
- `jest` — test runner
- `supertest` — HTTP testing library
- `jest-junit` — JUnit XML report for CI
- `nodemon` — auto-restart in dev mode

---

### Step 4 — Run the API Locally

```bash
npm start
```

You should see:
```
Payment API running on port 3000
```

Test it manually:
```bash
# Health check
curl http://localhost:3000/health

# Create a payment
curl -X POST http://localhost:3000/api/payments \
  -H "Content-Type: application/json" \
  -d '{"amount": 100, "currency": "USD", "description": "Test payment"}'

# List all payments
curl http://localhost:3000/api/payments

# Get payment by ID (replace pay_xxx with actual id)
curl http://localhost:3000/api/payments/pay_xxx

# Update payment status
curl -X PATCH http://localhost:3000/api/payments/pay_xxx/status \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}'
```

---

### Step 5 — Run Tests Locally

```bash
npm test
```

Expected output:
```
PASS tests/payment.test.js
  Health Check
    ✓ GET /health returns 200
  POST /api/payments
    ✓ creates a payment successfully
    ✓ returns 400 if amount is missing
    ✓ returns 400 if currency is missing
    ✓ returns 400 if amount is negative
  GET /api/payments
    ✓ returns list of payments
  GET /api/payments/:id
    ✓ returns 404 for non-existent payment
    ✓ returns payment by id
  PATCH /api/payments/:id/status
    ✓ updates payment status to completed
    ✓ returns 400 for invalid status
  404 Handler
    ✓ returns 404 for unknown routes

Tests: 11 passed
Coverage: ~100%
```

---

### Step 6 — Push to GitHub

#### 6a. Create a new GitHub repo
1. Go to https://github.com/new
2. Name it `payment-api`
3. Set it to **Public**
4. Do NOT check "Initialize with README"
5. Click **Create repository**

#### 6b. Initialize git and push

```bash
cd /Users/saicandy/Downloads/payment-api

git init
git add .
git commit -m "feat: phase 1 - payment api with ci pipeline"
git branch -M main
git remote add origin https://github.com/<your-username>/payment-api.git
git push -u origin main
```

> Replace `<your-username>` with your actual GitHub username.

---

### Step 7 — Watch the CI Pipeline

1. Go to your GitHub repo
2. Click the **Actions** tab
3. Click on **Payment API - CI Pipeline**
4. Watch all 5 jobs run:

```
✅ Lint & Code Quality
✅ Test (Node 18)
✅ Test (Node 20)
✅ Build & Verify
✅ Security Audit
✅ Pipeline Summary
```

---

### Step 8 — Download Artifacts

After the pipeline runs:
1. Go to **Actions** → click on the latest run
2. Scroll down to **Artifacts**
3. Download:
   - `test-results-node-18` — coverage report
   - `test-results-node-20` — coverage report
   - `payment-api-build` — production build
   - `security-audit-report` — npm audit report

---

## 🌿 Branch Strategy

| Branch | Trigger | Purpose |
|---|---|---|
| `main` | push + PR | Production code |
| `develop` | push + PR | Integration branch |
| `feature/**` | push | Feature development |

Try creating a feature branch:
```bash
git checkout -b feature/add-refund-endpoint
# make any small change
git add .
git commit -m "feat: add refund endpoint"
git push origin feature/add-refund-endpoint
```
Go to Actions tab — pipeline runs on feature branch too!

---

## 🔐 Adding Secrets to GitHub

For future phases you'll need secrets. Here's how to add them:

1. Go to repo → **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Example secrets for future phases:
   - `AWS_ROLE_ARN`
   - `DOCKER_USERNAME`
   - `SLACK_WEBHOOK_URL`

Use them in workflow like:
```yaml
env:
  AWS_ROLE_ARN: ${{ secrets.AWS_ROLE_ARN }}
```

---

## 🔥 Break It Intentionally (Learn by Doing)

### Exercise 1 — Break the lint job
Add a syntax error in `src/app.js`:
```js
const app = express(   // missing closing bracket
```
Push and watch the **lint job fail**. Then fix it.

### Exercise 2 — Break a test
In `tests/payment.test.js` change:
```js
expect(res.statusCode).toBe(200);
// to
expect(res.statusCode).toBe(999);
```
Push and watch **test job fail** on both Node 18 and 20.

### Exercise 3 — Test matrix builds
In `ci.yml` change:
```yaml
node-version: [18, 20]
# to
node-version: [18, 20, 21]
```
Push and watch **3 parallel test jobs** run.

### Exercise 4 — Test branch filters
In `ci.yml` remove `feature/**` from triggers.
Push a feature branch — notice pipeline does **NOT run**.

---

## 📡 API Reference

### Health Check
```
GET /health
Response 200: { "status": "ok", "service": "payment-api" }
```

### Create Payment
```
POST /api/payments
Body: { "amount": 100, "currency": "USD", "description": "optional" }
Response 201: { "id": "pay_xxx", "amount": 100, "currency": "USD", "status": "pending", "createdAt": "..." }
Response 400: { "error": "amount and currency are required" }
```

### List Payments
```
GET /api/payments
Response 200: { "payments": [...], "total": 2 }
```

### Get Payment by ID
```
GET /api/payments/:id
Response 200: { payment object }
Response 404: { "error": "Payment not found" }
```

### Update Payment Status
```
PATCH /api/payments/:id/status
Body: { "status": "completed" }   // pending | completed | failed
Response 200: { updated payment object }
Response 400: { "error": "status must be one of: pending, completed, failed" }
```

---

## ✅ Phase 1 Checklist

- [ ] Dependencies installed (`npm install`)
- [ ] API runs locally (`npm start`)
- [ ] All 11 tests pass (`npm test`)
- [ ] GitHub repo created
- [ ] Code pushed to GitHub
- [ ] CI pipeline runs on GitHub Actions
- [ ] All 5 jobs pass
- [ ] Artifacts downloaded and reviewed
- [ ] Tried feature branch trigger
- [ ] Completed at least 2 break-it exercises

---

## 🔜 What's Next — Phase 2

In Phase 2, we'll:
- Write a `Dockerfile` with **multi-stage builds**
- Run the API inside a Docker container
- Push the image to **GitHub Container Registry (GHCR)**
- Push the image to **AWS ECR** using **OIDC** (no stored credentials)
- Add **Trivy** vulnerability scanning

---

## 📖 Workflow YAML — Line by Line Explanation (ci.yml)

### 1. Workflow Name
```yaml
name: Payment API - CI Pipeline
```
> GitHub Actions tab లో ఈ పేరు కనిపిస్తుంది.

---

### 2. Triggers (on)
```yaml
on:
  push:
    branches:
      - main
      - develop
      - 'feature/**'
  pull_request:
    branches:
      - main
      - develop
```
> - `on` = ఎప్పుడు ఈ workflow run అవ్వాలో చెప్తుంది
> - `push` = ఎవరైనా code push చేసినప్పుడు trigger అవుతుంది
> - `pull_request` = PR create చేసినప్పుడు trigger అవుతుంది
> - `feature/**` = feature/ తో start అయ్యే అన్ని branches (feature/login, feature/payment etc.)

---

### 3. Global Environment Variables
```yaml
env:
  NODE_ENV: test
  APP_NAME: payment-api
```
> - `env` = అన్ని jobs లో available అయ్యే variables
> - `$NODE_ENV` గా ఎక్కడైనా use చేయవచ్చు

---

### 4. Job Definition
```yaml
jobs:
  lint:
    name: Lint & Code Quality
    runs-on: ubuntu-latest
```
> - `jobs` = Pipeline లో చేయవలసిన పనులు
> - `lint` = job యొక్క unique ID
> - `name` = GitHub UI లో కనిపించే పేరు
> - `runs-on: ubuntu-latest` = Ubuntu Linux VM లో run అవుతుంది

---

### 5. Checkout Step
```yaml
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
```
> - `steps` = Job లో ఒక్కొక్క పని
> - `uses: actions/checkout@v4` = GitHub Marketplace నుండి ready-made action
> - ఇది మన repo code ని runner లోకి download చేస్తుంది
> - లేకపోతే runner కి మన files తెలియవు!

---

### 6. Node.js Setup with Cache
```yaml
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
```
> - `actions/setup-node@v4` = Node.js install చేసే action
> - `node-version: 20` = Node 20 install చేయి
> - `cache: 'npm'` = node_modules cache చేయి → next run faster అవుతుంది

---

### 7. Run Command
```yaml
      - name: Install dependencies
        run: npm ci
```
> - `run` = Terminal లో directly command run చేయి
> - `npm ci` = package-lock.json చూసి exact versions install చేస్తుంది
> - `npm install` కంటే faster and reliable in CI

---

### 8. needs — Job Dependency
```yaml
  test:
    needs: lint
```
> - `needs: lint` = lint job complete అయిన తర్వాతే test job start అవుతుంది
> - లేకపోతే అన్ని jobs parallel గా run అవుతాయి

---

### 9. Matrix Build
```yaml
    strategy:
      matrix:
        node-version: [18, 20]
      fail-fast: false
```
> - `matrix` = Same job ని different configs తో run చేయి
> - `[18, 20]` = Node 18 తో ఒకసారి, Node 20 తో ఒకసారి — 2 parallel jobs!
> - `fail-fast: false` = Node 18 fail అయినా Node 20 continue అవుతుంది

---

### 10. Upload Artifact
```yaml
      - name: Upload test results
        uses: actions/upload-artifact@v4
        if: always()
        with:
          name: test-results-node-${{ matrix.node-version }}
          path: |
            coverage/
            junit.xml
          retention-days: 7
```
> - `upload-artifact` = Files ని GitHub లో save చేయి (download చేసుకోవచ్చు)
> - `if: always()` = test pass అయినా fail అయినా ఈ step run అవుతుంది
> - `retention-days: 7` = 7 రోజుల తర్వాత automatically delete అవుతుంది

---

### 11. Verify App Starts
```yaml
      - name: Verify app starts
        run: |
          node src/app.js &
          APP_PID=$!
          sleep 2
          curl -f http://localhost:3000/health || exit 1
          kill $APP_PID
```
> - `node src/app.js &` = Background లో app start చేయి (`&` = background process)
> - `APP_PID=$!` = App యొక్క process ID save చేయి
> - `sleep 2` = 2 seconds wait చేయి (app start కావడానికి time)
> - `curl -f` = Health check చేయి. Fail అయితే pipeline stop అవుతుంది
> - `kill $APP_PID` = App ని stop చేయి

---

### 12. continue-on-error
```yaml
      - name: Run npm audit
        run: npm audit --audit-level=high
        continue-on-error: true
```
> - `continue-on-error: true` = ఈ step fail అయినా pipeline continue అవుతుంది
> - Security warnings ఉన్నా pipeline fail కాదు — warning గా చూపిస్తుంది

---

### 13. Summary Job
```yaml
  summary:
    needs: [lint, test, build, security]
    if: always()
    steps:
      - name: Print Summary
        run: |
          echo "  Lint : ${{ needs.lint.result }}"
```
> - `needs: [lint, test, build, security]` = అన్ని jobs తర్వాత run అవుతుంది
> - `if: always()` = ఏదైనా fail అయినా ఈ job run అవుతుంది
> - `needs.lint.result` = lint job result (success/failure) చూపిస్తుంది

---

## 📚 Key Terms Glossary

| Term | Meaning |
|---|---|
| Workflow | A YAML file that defines your automation |
| Job | A group of steps that run on one runner |
| Step | A single task inside a job |
| Runner | The VM that executes your job (ubuntu-latest) |
| Trigger | The event that starts the workflow (push, PR) |
| Matrix | Run the same job with different configs (Node 18, 20) |
| Artifact | Files saved from a workflow run for download |
| Cache | Saved files reused across runs to speed up builds |
| Secret | Encrypted value stored in GitHub, used in workflows |
| needs | Makes one job wait for another to finish first |
| continue-on-error | Job continues even if this step fails |
