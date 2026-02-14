$dirs = @(
    "apps/mobile-app/lib",
    "apps/admin-panel/src",
    "server/src",
    "shared",
    "docs",
    "scripts"
)

foreach ($dir in $dirs) {
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
}

# ---------- BACKEND ----------
$backendDirs = @(
    "server/src/config",
    "server/src/middlewares",
    "server/src/utils",
    "server/src/jobs",
    "server/src/tests",
    "server/src/modules/auth",
    "server/src/modules/users",
    "server/src/modules/turfs",
    "server/src/modules/courts",
    "server/src/modules/bookings",
    "server/src/modules/payments",
    "server/src/modules/reviews",
    "server/src/modules/admin"
)

foreach ($dir in $backendDirs) {
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
}

$backendFiles = @(
    "server/src/app.ts",
    "server/src/server.ts",
    "server/src/routes.ts",

    "server/src/config/env.ts",
    "server/src/config/db.ts",
    "server/src/config/jwt.ts",
    "server/src/config/payment.ts",

    "server/src/middlewares/auth.middleware.ts",
    "server/src/middlewares/role.middleware.ts",
    "server/src/middlewares/error.middleware.ts",

    "server/src/utils/apiError.ts",
    "server/src/utils/logger.ts",
    "server/src/utils/date.ts",

    "server/src/jobs/releaseExpiredLocks.job.ts",
    "server/src/jobs/refund.job.ts",

    "server/src/modules/auth/auth.controller.ts",
    "server/src/modules/auth/auth.service.ts",
    "server/src/modules/auth/auth.routes.ts",
    "server/src/modules/auth/auth.schema.ts",

    "server/src/modules/users/user.model.ts",
    "server/src/modules/users/user.service.ts",
    "server/src/modules/users/user.controller.ts",

    "server/src/modules/turfs/turf.model.ts",
    "server/src/modules/turfs/turf.controller.ts",
    "server/src/modules/turfs/turf.routes.ts",
    "server/src/modules/turfs/turf.service.ts",

    "server/src/modules/courts/court.model.ts",
    "server/src/modules/courts/court.service.ts",

    "server/src/modules/bookings/booking.model.ts",
    "server/src/modules/bookings/booking.controller.ts",
    "server/src/modules/bookings/booking.routes.ts",
    "server/src/modules/bookings/booking.service.ts",
    "server/src/modules/bookings/booking.lock.ts",

    "server/src/modules/payments/payment.controller.ts",
    "server/src/modules/payments/payment.service.ts",
    "server/src/modules/payments/payment.webhook.ts",

    "server/src/modules/reviews/review.model.ts",
    "server/src/modules/reviews/review.service.ts",

    "server/src/modules/admin/admin.routes.ts",
    "server/src/modules/admin/admin.service.ts",

    "server/package.json",
    "server/tsconfig.json"
)

foreach ($file in $backendFiles) {
    New-Item -ItemType File -Force -Path $file | Out-Null
}

# ---------- FLUTTER APP ----------
$flutterDirs = @(
    "apps/mobile-app/lib/core/config",
    "apps/mobile-app/lib/core/constants",
    "apps/mobile-app/lib/core/theme",
    "apps/mobile-app/lib/core/network",

    "apps/mobile-app/lib/features/auth/data",
    "apps/mobile-app/lib/features/auth/domain",
    "apps/mobile-app/lib/features/auth/presentation",

    "apps/mobile-app/lib/features/turfs/data",
    "apps/mobile-app/lib/features/turfs/domain",
    "apps/mobile-app/lib/features/turfs/presentation",

    "apps/mobile-app/lib/features/bookings/data",
    "apps/mobile-app/lib/features/bookings/domain",
    "apps/mobile-app/lib/features/bookings/presentation",

    "apps/mobile-app/lib/features/payments",
    "apps/mobile-app/lib/features/profile",

    "apps/mobile-app/lib/shared/widgets",
    "apps/mobile-app/lib/shared/utils",

    "apps/mobile-app/lib/router"
)

foreach ($dir in $flutterDirs) {
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
}

$flutterFiles = @(
    "apps/mobile-app/lib/main.dart",
    "apps/mobile-app/lib/core/network/api_client.dart",
    "apps/mobile-app/lib/router/app_router.dart",
    "apps/mobile-app/pubspec.yaml"
)

foreach ($file in $flutterFiles) {
    New-Item -ItemType File -Force -Path $file | Out-Null
}

# ---------- ADMIN PANEL ----------
$adminDirs = @(
    "apps/admin-panel/src/api",
    "apps/admin-panel/src/auth",
    "apps/admin-panel/src/modules/dashboard",
    "apps/admin-panel/src/modules/turfs",
    "apps/admin-panel/src/modules/bookings",
    "apps/admin-panel/src/modules/payments",
    "apps/admin-panel/src/modules/users",
    "apps/admin-panel/src/modules/reports",
    "apps/admin-panel/src/components/layout",
    "apps/admin-panel/src/components/ui",
    "apps/admin-panel/src/hooks",
    "apps/admin-panel/src/store",
    "apps/admin-panel/src/routes",
    "apps/admin-panel/src/utils"
)

foreach ($dir in $adminDirs) {
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
}

$adminFiles = @(
    "apps/admin-panel/src/main.tsx",
    "apps/admin-panel/src/App.tsx",
    "apps/admin-panel/src/api/axios.ts",
    "apps/admin-panel/src/auth/ProtectedRoute.tsx",
    "apps/admin-panel/package.json",
    "apps/admin-panel/vite.config.ts"
)

foreach ($file in $adminFiles) {
    New-Item -ItemType File -Force -Path $file | Out-Null
}

# ---------- SHARED ----------
$sharedDirs = @(
    "shared/types",
    "shared/validators",
    "shared/constants"
)

foreach ($dir in $sharedDirs) {
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
}

$sharedFiles = @(
    "shared/types/user.ts",
    "shared/types/turf.ts",
    "shared/types/booking.ts",
    "shared/types/payment.ts",
    "shared/validators/booking.schema.ts",
    "shared/validators/auth.schema.ts"
)

foreach ($file in $sharedFiles) {
    New-Item -ItemType File -Force -Path $file | Out-Null
}

# ---------- ROOT FILES ----------
New-Item -ItemType File -Force -Path "README.md" | Out-Null

Write-Host "✅ Folder structure created successfully."
