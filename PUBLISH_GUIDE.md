# Publishing Guide - Fixing 403 Error

## The Error
```
403 Forbidden - Two-factor authentication or granular access token with bypass 2fa enabled is required to publish packages.
```

## Solution Options

### Option 1: Enable 2FA on npm (Recommended)

1. **Go to npm website:**
   - Visit https://www.npmjs.com/
   - Log in to your account

2. **Enable 2FA:**
   - Click on your profile picture (top right)
   - Go to "Account Settings"
   - Navigate to "Two-Factor Authentication" section
   - Click "Enable 2FA"
   - Follow the setup instructions (use an authenticator app like Google Authenticator)

3. **After enabling 2FA, try publishing again:**
   ```bash
   npm publish
   ```
   - You'll be prompted for your 2FA code during publish

### Option 2: Create an Access Token (Alternative)

1. **Create a token:**
   - Go to https://www.npmjs.com/settings/YOUR_USERNAME/tokens
   - Click "Generate New Token"
   - Select "Granular Access Token"
   - Set permissions: **Publish** (and Read if needed)
   - Set expiration (or leave as "No expiration")
   - Click "Generate Token"
   - **Copy the token immediately** (you won't see it again!)

2. **Use the token:**
   ```bash
   npm login
   ```
   - Username: your npm username
   - Password: your npm password
   - Email: your npm email
   - **One-Time Password (OTP)**: Paste your access token here

3. **Publish:**
   ```bash
   npm publish
   ```

### Option 3: Use npm login with 2FA

If you already have 2FA enabled:

```bash
npm login
```

When prompted:
- Username: your npm username
- Password: your npm password
- Email: your npm email
- **One-Time Password**: Enter the 6-digit code from your authenticator app

Then publish:
```bash
npm publish
```

## Additional Checks

### 1. Check if package name is available
The name `toast-message` might already be taken. Check at:
https://www.npmjs.com/package/toast-message

If taken, you can:
- Use a scoped package: `@yourusername/toast-message`
- Choose a different name

### 2. If using scoped package, make it public

If you change to a scoped package, add to `package.json`:
```json
{
  "name": "@yourusername/toast-message",
  "publishConfig": {
    "access": "public"
  }
}
```

### 3. Verify you're logged in

```bash
npm whoami
```

Should show your npm username.

### 4. Check npm registry

```bash
npm config get registry
```

Should show: `https://registry.npmjs.org/`

## Quick Fix Commands

```bash
# 1. Check login status
npm whoami

# 2. If not logged in, login
npm login

# 3. Verify package name availability (check in browser)
# https://www.npmjs.com/package/toast-message

# 4. If name is taken, update package.json with new name or scoped name
# Then rebuild
npm run build

# 5. Publish
npm publish
# Or for scoped packages:
npm publish --access public
```

## Troubleshooting

- **Still getting 403?** Make sure 2FA is enabled on your npm account
- **Token not working?** Generate a new token with "Publish" permissions
- **Package name conflict?** Use a scoped package name like `@yourusername/toast-message`

