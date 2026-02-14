import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../core/network/api_client.dart';
import 'package:shared_preferences/shared_preferences.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final email = TextEditingController();
  final pass = TextEditingController();

  Future<void> login() async {
    final res = await ApiClient.post("/auth/login", {
      "email": email.text,
      "password": pass.text
    });

    final prefs = await SharedPreferences.getInstance();
    await prefs.setString("token", res["token"]);
    context.go("/turfs");
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Padding(
        padding: const EdgeInsets.all(32),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Text("Login", style: TextStyle(fontSize: 24)),
            TextField(controller: email, decoration: const InputDecoration(labelText: "Email")),
            TextField(controller: pass, decoration: const InputDecoration(labelText: "Password"), obscureText: true),
            const SizedBox(height: 20),
            ElevatedButton(onPressed: login, child: const Text("Login")),
            TextButton(onPressed: () => context.go("/signup"), child: const Text("Create account"))
          ],
        ),
      ),
    );
  }
}
