# Fix 403 Error - Quick Steps

## You're logged in as: `udhayakiran` ✅

## The Problem
npm requires **Two-Factor Authentication (2FA)** or a **granular access token** to publish packages.

## Quick Fix - Enable 2FA

### Step 1: Enable 2FA on npm
1. Go to: https://www.npmjs.com/settings/udhayakiran/security
2. Find "Two-Factor Authentication" section
3. Click "Enable 2FA"
4. Use an authenticator app (Google Authenticator, Authy, etc.)
5. Scan QR code and save backup codes

### Step 2: Publish with 2FA
```bash
npm publish
```
When prompted, enter the 6-digit code from your authenticator app.

---

## Alternative: Use Access Token

### Step 1: Create Token
1. Go to: https://www.npmjs.com/settings/udhayakiran/tokens
2. Click "Generate New Token"
3. Select "Granular Access Token"
4. Name it: "publish-token"
5. Set permission: **Publish** ✅
6. Click "Generate Token"
7. **Copy the token** (starts with `npm_`)

### Step 2: Login with Token
```bash
npm login
```
- Username: `udhayakiran`
- Password: (your npm password)
- Email: (your npm email)
- **One-Time Password**: Paste the token you copied

### Step 3: Publish
```bash
npm publish
```

---

## Check Package Name Availability

The name `toast-message` might be taken. Check:
https://www.npmjs.com/package/toast-message

**If taken, use a scoped package:**

1. Update `package.json`:
```json
{
  "name": "@udhayakiran/toast-message",
  "publishConfig": {
    "access": "public"
  }
}
```

2. Rebuild:
```bash
npm run build
```

3. Publish:
```bash
npm publish --access public
```

---

## Recommended: Enable 2FA (Most Secure)

2FA is the best option because:
- ✅ More secure
- ✅ Required by npm for publishing
- ✅ Protects your account
- ✅ Works for all future publishes

