import 'package:go_router/go_router.dart';
import '../screens/splash.dart';
import '../screens/login.dart';
import '../screens/signup.dart';
import '../screens/main_shell.dart';
import '../screens/booking.dart';

final appRouter = GoRouter(
  initialLocation: '/',
  routes: [
    GoRoute(path: '/', builder: (_, __) => const SplashScreen()),
    GoRoute(path: '/login', builder: (_, __) => const LoginScreen()),
    GoRoute(path: '/signup', builder: (_, __) => const SignupScreen()),
    GoRoute(path: '/home', builder: (_, __) => const MainShell()),
    GoRoute(
      path: '/booking',
      builder: (context, state) {
        final turf = state.extra as Map<String, dynamic>? ?? {};
        return BookingScreen(turf: turf);
      },
    ),
  ],
);
