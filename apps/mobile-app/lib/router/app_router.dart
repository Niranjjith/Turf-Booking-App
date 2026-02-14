import 'package:go_router/go_router.dart';
import '../screens/splash.dart';
import '../screens/login.dart';
import '../screens/signup.dart';
import '../screens/turf_list.dart';

final appRouter = GoRouter(
  initialLocation: '/',
  routes: [
    GoRoute(path: '/', builder: (_, __) => const SplashScreen()),
    GoRoute(path: '/login', builder: (_, __) => const LoginScreen()),
    GoRoute(path: '/signup', builder: (_, __) => const SignupScreen()),
    GoRoute(path: '/turfs', builder: (_, __) => const TurfListScreen()),
  ],
);
