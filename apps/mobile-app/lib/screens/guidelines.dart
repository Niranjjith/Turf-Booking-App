import 'package:flutter/material.dart';

class GuidelinesScreen extends StatelessWidget {
  const GuidelinesScreen({super.key});

  static const _contactNumber = "9876543210";
  static const _supportNumber = "9876543211";
  static const _guidelines = [
    "Bookings are available in 1-hour slots from 6:00 AM to 10:00 PM.",
    "Please arrive 10 minutes before your scheduled time.",
    "Payment can be made via Cash, UPI, Card, or Online.",
    "Cancellations must be made at least 2 hours before the slot.",
    "Bring valid ID for verification at the turf.",
    "Sports equipment is not provided; bring your own.",
    "Maintain cleanliness and respect other players.",
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [Color(0xFF0f172a), Color(0xFF1e1b4b), Color(0xFF0f172a)],
          ),
        ),
        child: SafeArea(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                const Text(
                  "Guidelines",
                  style: TextStyle(fontSize: 28, fontWeight: FontWeight.w700, color: Colors.white),
                ),
                const SizedBox(height: 8),
                Text(
                  "Turf booking rules & contact info",
                  style: TextStyle(color: Colors.white.withValues(alpha: 0.6), fontSize: 15),
                ),
                const SizedBox(height: 24),
                _buildSection("Contact Numbers", [
                  _buildContactRow("Booking", _contactNumber, Icons.event),
                  _buildContactRow("Support", _supportNumber, Icons.support_agent),
                ]),
                const SizedBox(height: 24),
                _buildSection("Booking Guidelines", _guidelines.asMap().entries.map((e) {
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Container(
                          width: 24,
                          height: 24,
                          margin: const EdgeInsets.only(right: 12),
                          decoration: BoxDecoration(
                            color: const Color(0xFF10b981).withValues(alpha: 0.2),
                            borderRadius: BorderRadius.circular(6),
                          ),
                          child: Center(
                            child: Text("${e.key + 1}", style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: Color(0xFF10b981))),
                          ),
                        ),
                        Expanded(child: Text(e.value, style: TextStyle(color: Colors.white.withValues(alpha: 0.9), fontSize: 15))),
                      ],
                    ),
                  );
                }).toList()),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildSection(String title, List<Widget> children) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: const Color(0xFF1e293b).withValues(alpha: 0.8),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: Colors.white.withValues(alpha: 0.06)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w600, color: Color(0xFF10b981))),
          const SizedBox(height: 16),
          ...children,
        ],
      ),
    );
  }

  Widget _buildContactRow(String label, String number, IconData icon) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(
              color: const Color(0xFF10b981).withValues(alpha: 0.15),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Icon(icon, color: const Color(0xFF10b981)),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(label, style: TextStyle(color: Colors.white.withValues(alpha: 0.6), fontSize: 13)),
                Text(number, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w600, color: Colors.white)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
